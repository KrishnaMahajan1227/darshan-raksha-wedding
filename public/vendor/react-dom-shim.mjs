/* Offline React 16 adapter: functional elements already become HookHost via react-shim.mjs. */
export const createRoot=(el)=>({render:(node)=>window.ReactDOM.render(node,el)});
