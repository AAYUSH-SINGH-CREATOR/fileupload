import express  from "express"
import {localfileupload, imageUpload} from "../controllers/fileUpload.ts"

const router = express.Router();

router.post('/fileupload', localfileupload)
router.post('/imageupload', imageUpload);

export default router;