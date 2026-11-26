const fs=require('fs'),path=require('path'),ts=require('typescript');
const root=path.resolve(__dirname,'..');
function compile(file){let s=fs.readFileSync(path.join(root,file),'utf8');let js=ts.transpileModule(s,{fileName:file,compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.ESNext,jsx:ts.JsxEmit.React,esModuleInterop:true}}).outputText;
 js=js.replace(/^import .*?;\s*$/gm,'').replace(/\bexport\s+(?=(const|function|class|default))/g,'').replace(/\bdefault\s+(?=function App)/g,'');return js;}
let shim=fs.readFileSync(path.join(root,'public/vendor/react-shim.mjs'),'utf8');shim=shim.replace(/^export\s+/gm,'').replace(/^default React;?$/gm,'');
const bundle=[shim,compile('src/config/invitation.ts'),compile('src/lib/format.ts'),compile('src/lib/calendar.ts'),compile('src/App.tsx'),"ReactDOM.render(React.createElement(App),document.getElementById('root'))"].join('\n');
fs.writeFileSync(path.join(root,'reports/inmemory-bundle.js'),bundle);
console.log('bundle generated',bundle.length);
