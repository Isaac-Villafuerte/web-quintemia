// # Quintemia - SERVER APP

// * Requires
const express = require("express");
const app = express();
const path = require("path");
// const dotenv = require('dotenv').config();

// * Intern requires
const routes = require("./src/routes/server");
// require("./src/connection");

const { setupLogger, setLogsRoute } = require("./logger");
setupLogger();
setLogsRoute(app);

// * Variables


// * App variables
app.set("PORT", process.env.PORT || 3000)

// * App uses
app.use(express.static(path.join(__dirname,"./src/public"))); // Middleware para servir archivos estáticos desde la carpeta public React
app.use(express.urlencoded({extended: false}));
app.use(express.json()); // Middleware para manejar solicitudes JSON

// * App routes
app.use(routes);

app.listen(app.get("PORT"), ()=>{
  console.log("Aplicación iniciada en el puerto: " + app.get("PORT"));
})