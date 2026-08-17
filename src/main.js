import { html, React } from './ui.js';
import { App } from './App.js';
const mount=document.getElementById('root');
if (!mount) throw new Error('Application mount point is missing');
globalThis.ReactDOM.createRoot(mount).render(html`<${React.StrictMode}><${App} /><//>`);
