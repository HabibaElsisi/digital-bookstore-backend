const { Sequelize } = require("sequelize");
require("dotenv").config(); 

const sequelize = new Sequelize(
  process.env.DB_NAME,    
  "postgres",        
  process.env.DB_PASS,   
  {
    host: "localhost", 
    dialect: "postgres",  
    logging: false        
  }
);

module.exports = sequelize;
