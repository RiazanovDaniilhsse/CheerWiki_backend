import { Router } from "express";
import * as controller from "../controllers/elementsController";
import { upload } from "../middleware/upload";

const router = Router();

router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.post("/upload", upload.array("files", 8), (req, res) => {
  const files = req.files as Express.Multer.File[];
  const urls = files.map((f) => `/uploads/${f.filename}`);
  res.json({ urls });
});
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);
router.post("/upload", upload.array("files"), (req, res) => {
  const files = req.files as Express.Multer.File[];
  const urls = files.map((f) => `/uploads/${f.filename}`);
  res.json({ urls });
});

export default router;
