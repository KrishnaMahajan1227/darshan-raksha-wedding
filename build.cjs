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
// File previews embed mask images. Hosted pages can fetch them independently.
const hosted=html.replace('<link rel="stylesheet" href="local.css">','<link rel="preload" href="assets/fonts/Pinyon.woff2" as="font" type="font/woff2" crossorigin>');
const result=hosted.replace(/(src|href|srcset)="([^"]+)"/g,(all,attr,file)=>{
  if(file.startsWith('#')||file.startsWith('https:'))return all;
  if(!manifest.includes(file))throw Error('Not in publish.json: '+file);
  return attr+'="'+prefix+file+'"';
}).replace('</head>','<meta name="release" content="'+release+'">\n</head>');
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
    const adjusted=read(file).replace(resolver,'const asset = path => /^(?:https?:|data:|blob:|\\/)/.test(path) ? path : "'+prefix+'" + path;');
    new vm.Script(adjusted,{filename:file});
    fs.writeFileSync(target,adjusted);
  }else fs.copyFileSync(file,target);
}
const info={edition,release,commit:process.env.VERCEL_GIT_COMMIT_SHA||null};
fs.writeFileSync(path.join(out,'version.json'),JSON.stringify(info,null,2)+'\n');
fs.writeFileSync(path.join(out,'index.html'),result);
console.log('Invitation built in invitation-dist',info);
