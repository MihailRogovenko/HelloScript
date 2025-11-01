const express = require("express");
const app = express();
app.get("/", (request, response) => {
  response.send("<h1>Hello World</h1>");
});
app;
app.listen(3000);
