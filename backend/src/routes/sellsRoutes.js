import express from "express";
import authMiddelware from "../middlewares/authMiddleware.js";
import {getSells} from "../services/sellsService.js"
const router = express.Router()
router.get("/:userId", async (req, res, next) => {
    try {
        const userId = req.params.userId;
        const sells = await getSells(userId);
        res.status(200).json({
            sells
        });
    } catch (error) {
        next(error);
    }
});
export default router;