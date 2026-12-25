import express from "express";
import {connect} from "./config/dbconnect";
import { port } from "./config/env"
const app = express();
app.use(express.json());

// connect();

app.listen(port, () => {
    console.log("app is listening");
})

app.get("/", (_req, res) => {
    res.send("<h1>HELLO JI</h1>");
})

