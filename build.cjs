// Production has one entry point. A legacy React tree or old dist/ cannot enter the release.
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const vm=require('node:vm');
const manifest=require('./publish.json');
const out=path.join(__dirname,'invitation-dist');
process.chdir(__dirname);
const read=f=>fs.readFileSync(f,'utf8');
const html=read('index.html');
const edition=html.match(/name="invitation-edition" content="([^"]+)"/)?.[1];
if(!edition||!html.includes('"journey.js"'))throw Error('Use the folder with the new invitation index.html as the project root.');
const hash=crypto.createHash('sha256').update(html).update(fs.readFileSync(__filename));
for(const file of manifest){
  if(!/^(?:[\w-]+\.(?:css|js)|assets\/[\w./-]+)$/.test(file)||file.includes('..'))throw Error('Unexpected publish path '+file);
  const content=fs.readFileSync(file);
  if(!content.length)throw Error(file+' is empty');
  if(file.endsWith('.js'))new vm.Script(content.toString(),{filename:file});
  hash.update(file).update(content);
}
const release=hash.digest('hex').slice(0,16);
const prefix='releases/'+release+'/';
const resolver='const asset = path => path;';
if(!read('invitation.js').includes(resolver))throw Error('Media resolver missing.');
// Deliver opening artwork, type and layout in the document itself. The browser can
// paint the cover before secondary textures, audio or chapter images arrive.
const inline = new Map([
 ['assets/fast/cover-script.woff2','font/woff2'],
 ['assets/fast/cover-italic.woff2','font/woff2'],
 ['assets/fonts/Mantra.woff','font/woff'],
 ['assets/scalloped-folio.svg','image/svg+xml']
]);
const fileURL=file=>{
  if(!manifest.includes(file))throw Error('Not in publish.json: '+file);
  return prefix+file;
};
const adjustJS=file=>file==='invitation.js' ? read(file).replace(resolver,
  'const asset = path => /^(?:https?:|data:|blob:|\\/)/.test(path) ? path : "'+prefix+'" + path;') : read(file);
const styles=[],scripts=[];
let mattes='';
let hosted=html.replace(/<link rel="stylesheet" href="([^"]+)">\s*/g,(_,file)=>{
  if(file==='local.css')return '';
  fileURL(file);
  let css=read(file);
  if(file==='light.css'){
    [css,mattes]=css.split('/* Embedded mattes */');
    if(!mattes)throw Error('Missing edge profiles');
  }
  css=css.replace(/url\((assets\/[^)]+)\)/g,(_,p)=>{
    const url=fileURL(p);
    return 'url('+(inline.has(p)?'data:'+inline.get(p)+';base64,'+fs.readFileSync(p).toString('base64'):url)+')';
  });
  styles.push(css);
  return '';
}).replace(/<script defer src="([^"]+)"><\/script>\s*/g,(_,file)=>{
  fileURL(file);
  scripts.push('<script data-entry="'+file+'">\n'+adjustJS(file).replace(/<\/script/gi,'<\\/script')+'\n</script>');
  return '';
}).replace(/(src|href|srcset)="(assets\/[^"]+)"/g,(_,attr,file)=>attr+'="'+fileURL(file)+'"');
// The same gradient orientation is used until each small paper edge is cached.
const edges=':root{--blend:var(--brush);--glass:var(--brush);--palm:var(--brush);--velvet:var(--brush);--twilight:var(--brush);--ebb:linear-gradient(90deg,black 56%,transparent 97%);--portraitRim:var(--ebb);--flow:linear-gradient(270deg,black 57%,transparent 97%);--hennaRim:var(--flow)}';
const css=styles.join('\n').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\n\s+/g,'\n');
const result=hosted.replace('</head>',()=>'<meta name="release" content="'+release+'">\n<style>'+edges+css+'</style>\n</head>')
 .replace('</body>',()=>scripts.join('\n')+'\n</body>');
// Never remove the user's old dist, src or public files.
if(fs.existsSync(out)){
  const entries=fs.readdirSync(out);
  if(entries.length && (!entries.includes('version.json') || entries.some(f=>!['index.html','version.json','releases'].includes(f)))){
    throw Error('Unexpected content in invitation-dist. Move personal files out of that directory first.');
  }
  fs.rmSync(path.join(out,'releases'),{recursive:true,force:true});
}
for(const file of manifest){
  const target=path.join(out,prefix,file);
  fs.mkdirSync(path.dirname(target),{recursive:true});
  if(file==='invitation.js'){
    const adjusted=adjustJS(file);
    new vm.Script(adjusted,{filename:file});
    fs.writeFileSync(target,adjusted);
  }else fs.copyFileSync(file,target);
}
fs.writeFileSync(path.join(out,prefix,'mattes.css'),mattes);
const info={edition,release,commit:process.env.VERCEL_GIT_COMMIT_SHA||null};
fs.writeFileSync(path.join(out,'version.json'),JSON.stringify(info,null,2)+'\n');
fs.writeFileSync(path.join(out,'index.html'),result);
console.log('Invitation built in invitation-dist',info);
