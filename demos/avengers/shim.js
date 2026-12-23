globalThis.acquireVsCodeApi=()=>({postMessage:m=>parent.postMessage(m,location.origin)});
