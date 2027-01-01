import express from "express"
import { validateModify } from "../validators/userValidator.js"
import { deleteAccount, modifyInformations , getStats } from "../services/userService.js"
import authMiddleware from "../middlewares/authMiddleware.js"
const router = express.Router()
router.patch("/update/:userId", authMiddleware, async (req, res, next) => {
    try {
        const { error, value } = validateModify(req.body)
        if (error) {
            const validateError = new Error("Certaines informations sont invalides. Veuillez les vérifier.")
            validateError.status = 404;
            validateError.details = error.details.map((detail) => detail.message)
            return next(validateError)
        }
        const user = await modifyInformations(req.params.userId, value)
        res.status(200).json({
            success: true,
            message: user.message,
        })
    } catch (error) {
        next(error)
    }
})
router.delete("/delete/:userId", authMiddleware, async (req, res, next) => {
    try {
        const user = await deleteAccount(req.params.userId)
        res.status(200).json({
            success: true,
            message: user.message
        })
    } catch (error) {
        next()
    }
})
router.get("/stats/:userId",async(req,res)=>{
    try{
        const userId = req.params.userId;
        const stats = await getStats(userId);
        res.status(200).json(stats)
    }catch(error){
        next(error)
    }
})
export default router