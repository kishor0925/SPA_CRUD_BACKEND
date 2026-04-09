require('dotenv').config();

const express = require("express");
const cors = require("cors");
const dns = require("dns");
const connectDB = require('./config/db')
const routes = require('./Routes/apiRoutes')
const PORT = process.env.PORT;
const app = express();
dns.setServers(["8.8.8.8", "8.8.4.4"]);


app.use(express.json());
app.use(cors());



async function startServer() {
  await connectDB();
  app.use('/' , routes)
  app.listen(PORT, () => {
    console.log("Port Activated");
  });
}


startServer();
