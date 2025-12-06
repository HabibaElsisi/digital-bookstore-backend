const express = require("express");

const routes = require("./routes");
const { errorHandler } = require("./middleware/error-handler.js");
require("dotenv").config();
const { limiter } = require("./middleware/express-rate-limiter.js")
const sequelize = require("./config/db");

//db connection

sequelize.authenticate()
  .then(() => console.log("✅ PostgreSQL connected successfully"))
  .catch(err => console.error("❌ Unable to connect to PostgreSQL:", err));

// Sync models (create tables if they don't exist)
sequelize.sync({ alter: true }) // alter:true updates table if needed
  .then(() => console.log("✅ Tables synced"))
  .catch(err => console.error("❌ Table sync failed:", err));
const app = express();

app.use(express.json());


app.use(limiter)


app.use("/api", routes);
app.use(errorHandler);

module.exports = app;