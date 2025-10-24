// | ROUTES

const router = require("express").Router();
const controller = require("../controllers/server");

// *GETS
// router.get("/api", controller.getApi);
router.get("/", controller.getInicio);
router.get("/contrataciones", controller.getContrataciones);

// nota: El comodín "*" debe estar al final de todos los gets para que el servidor pueda leer otras rutas o endpoints antes del comodin general, sirve para evitar conflicto con el manejo de rutas de react-router-dom
// router.get("*", controller.getMainApp);

// *POSTS

module.exports = router;