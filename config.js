// URL del Web App de Apps Script (Implementar > Nueva implementación > Aplicación web)
const API = "https://script.google.com/macros/s/AKfycbwy38GAyHRhFXXyvKUed1bZsvSM5JQFPepwsA3c4COg5gvOuR72pjgEi-Pf8i_QxJ27nw/exec";
// text/plain evita el preflight CORS que Apps Script no soporta
const call = body => fetch(API, { method: "POST", body: JSON.stringify(body) }).then(r => r.json());
