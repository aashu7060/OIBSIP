:root{--bg:#101820;--panel:#1A2733;--ink:#EAF2F8;--hot:#FF6B35;--cold:#4CC9F0}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{min-height:100vh;display:grid;place-items:center;padding:24px;background:var(--bg);color:var(--ink);font-family:'Space Grotesk',Arial,sans-serif;font-size:1.125rem;line-height:1.5}
.panel{width:100%;max-width:460px;padding:36px 32px;background:var(--panel);border-top:6px solid var(--hot);border-bottom:6px solid var(--cold);border-radius:12px}
h1{font-size:1.9rem;margin-bottom:6px}
.lead{margin-bottom:24px;opacity:.8}
label{display:block;margin:16px 0 6px;font-weight:500}
input,select{width:100%;padding:12px 14px;font:inherit;color:var(--ink);background:var(--bg);border:2px solid #3A4B5C;border-radius:8px}
input:focus,select:focus,button:focus-visible{outline:3px solid var(--cold);outline-offset:2px}
button{width:100%;margin-top:24px;padding:14px;font:700 1.1rem 'Space Grotesk',Arial,sans-serif;color:#101820;background:var(--hot);border:0;border-radius:8px;cursor:pointer}
button:hover{background:var(--cold)}
.error{margin-top:20px;padding:12px 14px;background:#3B1D1D;border-left:5px solid #FF5A5A;border-radius:6px}
.results{margin-top:24px;display:grid;gap:12px}
.res{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 16px;background:var(--bg);border:2px solid #3A4B5C;border-radius:8px}
.res strong{font-family:'JetBrains Mono',monospace;font-size:1.25rem;color:var(--cold)}
.res.source{border-color:var(--hot)}
.res.source strong{color:var(--hot)}
[hidden]{display:none!important}
@media (max-width:420px){.panel{padding:28px 20px}}
