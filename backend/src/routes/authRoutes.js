import express from "express"
import { getMeService, loginService, registerService } from "../services/authService.js"
import { validateLogin, validateRegister } from "../validators/authValidator.js";
import authMiddleware from "../middlewares/authMiddleware.js"
const router = express.Router()
router.post("/register", async (req, res, next) => {
    try {
        const { error, value } = validateRegister(req.body)
        if (error) {
            const validationError = new Error("Certaines informations sont invalides. Veuillez les vérifier.")
            validationError.status = 400;
            validationError.details = error.details.map((detail => detail.message))
            return next(validationError)
        }
        const user = await registerService(value);

        res.status(201).json({
            success: true,
            message: "Votre compte a été créé avec succès. Bienvenue sur CODTRACK !",
            user
        });

    } catch (error) {
        next(error);
    }
});
router.post("/login", async (req, res, next) => {
    try {
        const { error, value } = validateLogin(req.body)
        if (error) {
            const validateError = new Error("Certaines informations sont invalides. Veuillez les vérifier.")
            validateError.status = 409;
            validateError.details = error.details.map((detail) => detail.message)
        }
        const user = await loginService(value)
        res.cookie("token", user.token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        res.status(200).json({
            success: true,
            message: "Connexion réussie ! Bienvenue sur CODTRACK.",
            user: {
                userId: user.userId,
                email: user.email,
                role: user.role
            }
        })
    } catch (error) {
        next(error)
    }
})
router.get("/me", authMiddleware, async (req, res, next) => {
    try {
        const user = await getMeService(req.user.userId)
        res.status(200).json({
            success: true,
            user
        })
    } catch (error) {
        next()
    }
})
router.post("/logout", (req, res, next) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        });

        res.status(200).json({
            success: true,
            message: "Déconnexion réussie."
        });

    } catch (error) {
        next(error);
    }
});
export default router