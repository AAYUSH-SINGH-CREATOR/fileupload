import express  from "express"
import {localfileupload} from "../controllers/fileUpload.ts"

const router = express.Router();

router.post('/fileupload', localfileupload)

export default router;