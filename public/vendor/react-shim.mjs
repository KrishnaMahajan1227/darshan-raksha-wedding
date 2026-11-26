/* A dependency-free static preview adapter for the local React 16 UMD runtime.
   Full source uses normal React 19 hooks when built with npm/Vite. */
const React=window.React;
let active=null;
const eq=(a,b)=>a&&b&&a.length===b.length&&a.every((x,i)=>Object.is(x,b[i]));
export class HookHost extends React.Component{
 constructor(props){super(props);this.hooks=[];this.index=0;this.pending=[];this.dead=false;}
 render(){this.index=0;this.pending=[];active=this;let out;try{out=this.props.fn(this.props.props||{})}finally{active=null}return out;}
 componentDidMount(){this.commit()}
 componentDidUpdate(){this.commit()}
 componentWillUnmount(){this.dead=true;for(const h of this.hooks)if(h&&typeof h.cleanup==='function')try{h.cleanup()}catch{}}
 commit(){for(const i of this.pending){const h=this.hooks[i];if(h.cleanup)try{h.cleanup()}catch{};h.cleanup=h.effect?.()||null;}}
}
export const useState=(init)=>{const host=active;if(!host)throw Error('useState without HookHost');const i=host.index++;if(!host.hooks[i])host.hooks[i]={value:typeof init==='function'?init():init};const value=host.hooks[i].value;return [value,(v)=>{const prev=host.hooks[i].value;const next=typeof v==='function'?v(prev):v;if(Object.is(prev,next)||host.dead)return;host.hooks[i].value=next;host.forceUpdate();}];};
export const useRef=(initial)=>{const h=active,i=h.index++;if(!h.hooks[i])h.hooks[i]={current:initial};return h.hooks[i];};
export const useMemo=(fn,deps)=>{const h=active,i=h.index++;if(!h.hooks[i]||!eq(h.hooks[i].deps,deps))h.hooks[i]={value:fn(),deps};return h.hooks[i].value;};
export const useEffect=(fn,deps)=>{const h=active,i=h.index++;if(!h.hooks[i])h.hooks[i]={deps:null,cleanup:null};const record=h.hooks[i];if(!deps||!eq(record.deps,deps)){record.deps=deps;record.effect=fn;h.pending.push(i);}};
export const useCallback=(fn,deps)=>useMemo(()=>fn,deps);
// Offline UMD React 16.0 does not provide native hooks. Wrap functional children
// in an instance-local hook host; the real Vite/React 19 build uses native hooks.
const _createElement=React.createElement.bind(React);
React.createElement=function(type,props,...children){
 // React 16.0 UMD predates object refs: bridge useRef objects to callback refs.
 if(props && props.ref && typeof props.ref==='object' && 'current' in props.ref){const r=props.ref;props={...props,ref:(element)=>{r.current=element;}};}
 if(typeof type==='function' && type!==HookHost && !type.prototype?.isReactComponent){
  return _createElement(HookHost,{fn:type,props:{...(props||{}),children}});
 }
 return _createElement(type,props,...children);
};
export default React;
