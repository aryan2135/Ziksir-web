import express from "express";
import { equipmentController } from "../controllers/equipment.controller";
import { protect } from "../middlewares/authMiddleware";

const router = express.Router();

router.get('/test', (req, res) => {
    res.json({ message: 'Equipment route is working!' });
})

// ← NEW ROUTE: Get all categories (MUST be before "/:id" route!)
router.get("/categories", (req, res) => equipmentController.getCategories(req, res));

router.get("/", (req, res) => equipmentController.getAllEquipment(req, res));
router.post("/", (req, res) => equipmentController.createEquipment(req, res));
router.get('/count', (req, res) => equipmentController.getTotalEquipmentCount(req, res));
router.get("/:id", (req, res) => equipmentController.getEquipmentById(req, res));
router.put("/:id", (req, res) => equipmentController.updateEquipment(req, res));
router.delete("/:id", (req, res) => equipmentController.deleteEquipment(req, res));

export default router;