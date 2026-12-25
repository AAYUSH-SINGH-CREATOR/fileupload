import mongoose from "mongoose";
import { databaseUrl } from "./env";
export async function connect () {
    try{
        await mongoose.connect(databaseUrl);
        console.log("db connection successfull");
    }
    catch(error) {
        console.error("Databse connection failed", error);
        process.exit(1);
    }
}