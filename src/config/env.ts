import dotenv from "dotenv";
dotenv.config();

const port = Number(process.env.PORT);
const databaseUrl = process.env.DATABASE_URL;
const cloudinaryapi = Number(process.env.CLOUD_API);
const cloudname = process.env.CLOUD_NAME;
const cloudsecret = process.env.CLOUD_SECRET

if(!databaseUrl){
    throw new Error("DB url is invalid");
}

export {port , databaseUrl, cloudinaryapi, cloudname, cloudsecret};
