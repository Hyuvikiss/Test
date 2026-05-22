import express from "express"
import * as dishController from "../controllers/dishController.js"
import { upload } from "../middleware/upload.js" 

const router = express.Router()

router.get("/", dishController.getAll)

router.get("/:id", dishController.getOne)

router.post("/", upload.single("image"), dishController.create)

router.put("/:id", upload.single("image"), dishController.update)

router.delete("/:id", dishController.remove)


export default router