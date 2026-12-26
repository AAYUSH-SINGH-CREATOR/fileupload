import express  from "express"
import {localfileupload, imageUpload, videoUpload} from "../controllers/fileUpload.ts"

const router = express.Router();

router.post('/fileupload', localfileupload)
router.post('/imageupload', imageUpload);
router.post('/videoupload', videoUpload);

export default router;