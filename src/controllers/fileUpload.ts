import file from "../models/File.ts"
import type { Request, Response } from "express";
import type {UploadedFile} from "express-fileupload";
import { fstat } from "node:fs";
import path from "node:path";
import fs from "node:fs"


export const localfileupload = async(req: Request, res: Response) => {
    try{
      const uploadedFile = req.files.file as UploadedFile;
  console.log("file get  -> ",uploadedFile );

//   const path = __dirname + "files" + Date.now();
const uploadDir = path.join(import.meta.dirname, "files");
fs.mkdirSync(uploadDir, {recursive: true});
   console.log("path-> ", uploadDir);
const ext = path.extname(uploadedFile.name);
   const filepath = path.join(uploadDir, `${Date.now()}.${uploadedFile.name.split(".").pop()}`);
//   file.mv(path, (err) => {
//    console.log(err);
//   } )

await uploadedFile.mv(filepath);

console.log("filepath->  ", filepath);

  res.status(200).json({
    success: true,
    message: 'Local file uploaded'
  })

    }

    catch(error){
      console.log(error); 
    }


}