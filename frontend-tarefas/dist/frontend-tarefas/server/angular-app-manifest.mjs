
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: false,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/tarefas"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 722, hash: '2fd2d0d8fb1401f3fc9b4bdfaf2048cd932241ead0004ab00c4d856f797a3524', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1262, hash: 'f0b3d45f790cc3f16d7c6ce90465cac805136a3ce214fabcfeeb31c1ab2fce5c', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 2739, hash: 'e64e2dae1aad8b4a482d00bcd81d6bae903afa3f0000b281e62dfcfe89706a0e', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'tarefas/index.html': {size: 3903, hash: '2bbf171b25f61812e11c418fa56b96149d42a0befb3fdc7a1cf407e30e2a4266', text: () => import('./assets-chunks/tarefas_index_html.mjs').then(m => m.default)}
  },
};
