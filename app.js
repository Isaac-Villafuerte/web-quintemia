// # Quintemia - SERVER APP

// * Requires
const express = require("express");
const app = express();
const path = require("path");
// const dotenv = require('dotenv').config();

// * Intern requires
const routes = require("./src/routes/server");
// require("./src/connection");

const { setupLogger } = require("./logger");
setupLogger();
// La ruta pública /logs (setLogsRoute) se retiró: exponía en internet los registros del
// servidor (errores con su stack). Los logs se leen en el servidor, en la carpeta logs/.

// * Variables


// * App variables
app.set("PORT", process.env.PORT || 3000)

// * Cabeceras de seguridad (sk-security). La CSP completa queda pendiente de probarla en el
// navegador (iframes de YouTube y recursos externos); por ahora solo frame-ancestors.
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.set({
    "Strict-Transport-Security": "max-age=63072000",
    "Content-Security-Policy": "frame-ancestors 'self'",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  });
  next();
});

// * App uses
app.use(express.static(path.join(__dirname,"./src/public"))); // Middleware para servir archivos estáticos desde la carpeta public React
app.use(express.urlencoded({extended: false}));
app.use(express.json()); // Middleware para manejar solicitudes JSON

// * App routes
app.use(routes);

app.listen(app.get("PORT"), ()=>{
  console.log("Aplicación iniciada en el puerto: " + app.get("PORT"));
})