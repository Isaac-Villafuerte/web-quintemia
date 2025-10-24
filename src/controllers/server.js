// | Controllers

const path = require("path");
const root = path.join(__dirname, "../public/");


// *GETS

// ----------------------------------------------------------
const getApi = (req,res) => {
  const data = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' }
  ];
  res.json(data);
}
exports.getApi = getApi;

// ----------------------------------------------------------
const getInicio = (req,res) => {
  res.sendFile("index.html",{root})
}
exports.getInicio = getInicio;

const getContrataciones = (req,res) => {
  res.sendFile("contrataciones.html",{root})
}
exports.getContrataciones = getContrataciones;

const getMainApp = (req,res) => {
  res.sendFile("index.html",{root})
}
exports.getMainApp = getMainApp;