const React = globalThis.React;
const html = globalThis.htm.bind(React.createElement);
if (!React || !globalThis.ReactDOM || !globalThis.htm) throw new Error('TaxLedger UI dependencies failed to load');
export { React, html };
