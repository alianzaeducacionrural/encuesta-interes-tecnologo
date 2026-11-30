// URL del Web App de Apps Script (Implementar > Nueva implementación > Aplicación web)
const API = "https://script.google.com/macros/s/AKfycbwtoLDTp7a0LXtG7h6AEzJP-Saescnd7Qf89-UKj_Q3dVb1dR8a16Z_dbaUGw_viIjZvw/exec";
// text/plain evita el preflight CORS que Apps Script no soporta
const call = body => fetch(API, { method: "POST", body: JSON.stringify(body) }).then(r => r.json());
