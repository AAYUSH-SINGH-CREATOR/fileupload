import dotenv from "dotenv";
dotenv.config();

const port = Number(process.env.PORT);
const databaseUrl = process.env.DATABASE_URL;

if(!databaseUrl){
    throw new Error("DB url is invalid");
}

export {port , databaseUrl};
