// URL del Web App de Apps Script (Implementar > Nueva implementación > Aplicación web)
const API = "https://script.google.com/macros/s/AKfycbyKT4_8v7yJXrco5zA_yqVY2Kcdb0sDNukG36xJGGQVHKSf0CMkyfE2ca24AyPwrshSUQ/exec";
// text/plain evita el preflight CORS que Apps Script no soporta
const call = body => fetch(API, { method: "POST", body: JSON.stringify(body) }).then(r => r.json());
