import express from "express"
import { validateForgotPassword, validateResetPassword } from "../validators/authValidator.js"
import { forgotPasswordService, resetPasswordService } from "../services/passwordService.js"
import AuthMiddleware from "../middlewares/authMiddleware.js"
const router = express.Router()
router.post("/forgot-password", async (req, res, next) => {
    try {
        const { error, value } = validateForgotPassword(req.body)
        if (error) {
            const validationError = new Error("Informations invalides.");
            validationError.status = 400;
            return next(validationError);
        }
        const result = await forgotPasswordService(value.email)
        res.status(200).json({
            success: true,
            message: result.message
        });
    } catch (error) {
        next(error)
    }
})
router.post("/reset-password", async (req, res, next) => {
    try {
        const { error, value } = validateResetPassword(req.body);
        if (error) {
            const validationError = new Error("Informations invalides.");
            validationError.status = 400;
            return next(validationError);
        }
        const result = await resetPasswordService(
            value.email,
            value.otp,
            value.newPassword
        );
        res.status(200).json({
            success: true,
            message: result.message
        });
    } catch (error) {
        next(error);
    }
});

export default router