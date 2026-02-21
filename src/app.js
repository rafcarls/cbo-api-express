const express = require("express");
const cors = require("cors");
const cboRoutes = require("./routes/cboRoutes");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("A API CBO está online!"));

app.use("/cbo", cboRoutes);

module.exports = app;
