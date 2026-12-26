import express from "express";
import {connect} from "./config/dbconnect";
import { port } from "./config/env"
import fileupload from "express-fileupload"
import { cloudinaryConnect } from "./config/cloudinary.ts";
import uploadfile from "./routes/FileUpload";

const app = express();
app.use(express.json());

await cloudinaryConnect();
 await connect();

app.listen(port, () => {
    console.log("app is listening");
})

app.get("/", (_req, res) => {
    res.send("<h1>HELLO JI</h1>");
})

app.use(fileupload({
    useTempFiles: true,
    tempFileDir:"/tmp/",
}));
app.use("/api/v1/", uploadfile);

