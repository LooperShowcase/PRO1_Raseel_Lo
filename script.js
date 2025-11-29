const express = require("express");
const app = express();

const data = require("./data.json");

///////////////////////////////////////

app.use(express.static("public"));
  app.get("/api/data",(req , res ) => {
    res.json(data.users[2]);
  });


  /////////////////////////////////////////////
  app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
  });