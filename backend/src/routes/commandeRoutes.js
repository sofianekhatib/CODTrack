import express from "express";
import authMiddelware from "../middlewares/authMiddleware.js";
import { validateCmd } from "../validators/cmdValidator.js"
import { registerCommande, getAllCmds, delCmd, getStats ,modifyCmd} from "../services/commandeService.js"
const router = express.Router()
router.post("/:userId/:productId", authMiddelware, async (req, res, next) => {
    try {
        const userId = req.params.userId;
        const productId = req.params.productId;
        const { error, value } = validateCmd(req.body)
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                details: error.details.map((err) => ({
                    field: err.path.join("."),
                    message: err.message
                }))
            });
        }
        const cmd = await registerCommande(userId, productId, value)
        res.status(201).json({
            res: cmd
        })
    } catch (error) {
        next(error)
    }
})
router.get("/:userId", async (req, res, next) => {
    try {
        const userId = req.params.userId;
        const cmds = await getAllCmds(userId);
        const stats = await getStats(userId);

        res.status(200).json({ cmds, stats });
    } catch (error) {
        next(error);
    }
});
router.delete("/:commandeId", authMiddelware, async (req, res, next) => {
    try {
        const cmdId = req.params.commandeId;
        const cmd = await delCmd(cmdId)
        res.status(200).json({
            message: "Deleted Successfulyy"
        })
    } catch (error) {
        next(error)
    }
})
router.put("/:commandeId", authMiddelware, async (req, res, next) => {
    try {
        const cmdId = req.params.commandeId;
        const { error, value } = validateCmd(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                details: error.details.map((err) => ({
                    field: err.path.join("."),
                    message: err.message
                }))
            });
        }
        const cmd = await modifyCmd(cmdId,req.body)
        res.status(201).json({
            res: cmd
        })

    } catch (error) {
        next(error)
    }
})
export default router