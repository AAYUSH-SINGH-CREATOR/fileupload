import file from "../models/File.ts"
import type { Request, Response } from "express";
import type { UploadedFile } from "express-fileupload";
import path from "node:path";
import fs from "node:fs"
import {v2 as cloudinary} from "cloudinary";


export const localfileupload = async (req: Request, res: Response) => {
  try {
    const uploadedFile = req.files.file as UploadedFile;
    console.log("file get  -> ", uploadedFile);

    //   const path = __dirname + "files" + Date.now();
    const uploadDir = path.join(import.meta.dirname, "files");
    fs.mkdirSync(uploadDir, { recursive: true });
    console.log("path-> ", uploadDir);
    const ext = path.extname(uploadedFile.name);
    console.log("file Type:: ", ext);
    // const filepath = path.join(uploadDir, `${Date.now()}.${uploadedFile.name.split(".").pop()}`);
    const filepath = path.join(uploadDir, `${Date.now()}${ext}`);

    await uploadedFile.mv(filepath);

    console.log("filepath->  ", filepath);

    res.status(200).json({
      success: true,
      message: 'Local file uploaded'
    })

  }
  catch (error) {
    console.log(error);
  }

}

function issupportedType(type, supportedType) {
  return supportedType.includes(type);
}

async function uploadToCloudinary(file:UploadedFile, folder:string){
  const options = {folder, resource_type: "auto" as const};
   return await cloudinary.uploader.upload(file.tempFilePath, options);
}

export const imageUpload = async(req: Request, res: Response) => {

  try{
          const {name, tags, email} = req.body;

  const uploadedFile = req.files.file as UploadedFile;

  // validation
  const supportedType = [".jpg", ".png", ".jpeg"];
  const fileType = path.extname(uploadedFile.name);

  if(!issupportedType(fileType, supportedType)){
    return res.status(400).json({
      success: false,
      message: "invalid file type"
    })
  }

  // console.log("tempFilePath:", uploadedFile.tempFilePath);

  //if file type is supported
  const response = await uploadToCloudinary(uploadedFile, "learning");
  console.log(response);

  // save to entry to db

  const entry = await file.create({
    name,
    email,
    tags,
    imageUrl:response.secure_url
  })

   res.status(200).json({
    success: true,
    message: "file uploaded successful"
   })

  }
  catch(error){
    console.log(error);
  }

}


export const videoUpload= async(req: Request, res: Response) => {

  try{
     const {name, email, tags} = req.body;

  const uploadedFile = req.files.videoFile;

  // validation
  const fileType = path.extname(uploadedFile.name);
  const supportedType =[".mp4"];
  if(!issupportedType(fileType, supportedType)){
    return res.status(400).json({
      success: false,
      message: "Invalid file type"
    })
  }

console.log(fileType);
  const response = await uploadToCloudinary(uploadedFile, "learning");
  //  console.log(response);

  if(response){
    const entry = await file.create({
      name,
      email,
      tags,
      imageUrl:response.secure_url
    })
  }

   return res.status(200).json({
    success: true,
    message: "uploaded successful"
   })

  }
  catch(error){
    console.log(error);
    res.status(400).json({
      success:false,
      message:"something went wrong"
    })
  }

}