import {v2 as cloudinary} from "cloudinary";
import { cloudinaryapi, cloudname, cloudsecret } from "./env.js";

export async function cloudinaryConnect () {
    try{
        cloudinary.config({ 
            cloud_name: cloudname, 
            api_key: cloudinaryapi, 
            api_secret: cloudsecret
        });
        console.log("cloudinary connection successful")
  }
  catch( error ){
    console.log(error);
  }
}
