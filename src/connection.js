const mysql = require('mysql2');
const { mysql_database } = require('./db_config')

const connection = mysql.createConnection(mysql_database);

connection.connect((err, conn)=>{
  if(err){
    console.log("DB: Ha ocurrido un error al conectarse -> " + err);
  }else{
    console.log("DB: Conexión exitosa")
    return conn;
  }
})

module.exports = connection;