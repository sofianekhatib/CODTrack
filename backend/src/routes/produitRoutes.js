import express from "express";
import authMiddelware from "../middlewares/authMiddleware.js";
import uploadImage from "../utils/storeImage.js";
import validateProduct from "../validators/productValidator.js";
import validateUpdateProduct from "../validators/productValidator.js"
import productService from "../services/produitService.js";
const router = express.Router();
router.post("/:userId", uploadImage.single("image"), authMiddelware, async (req, res, next) => {
    try {
        const { error, value } = validateProduct(req.body)
        const userId = req.params.userId
        const image = req.file ? req.file.filename : null
        if (error) {
            const validateError = new Error("Validation failed")
            validateError.status = 401;
            validateError.details = error.details.map(d => d.message)
            return next(validateError)
        }
        const product = await productService.addProduct(userId, value, image)
        res.status(201).json({
            product: product
        })
    } catch (error) {
        next(error)
    }
})
router.get("/:userId", authMiddelware,async (req, res, next) => {
    try {
        const userId = req.params.userId
        const products = await productService.getAllProducts(userId)
        res.status(200).json({
            success: true,
            data: products
        })
    } catch (error) {
        next(error)
    }
})
router.delete("/:productId",authMiddelware, async (req, res, next) => {
    try {
        const productId = req.params.productId;
        const product = await productService.deleteProduct(productId)
        res.status(200).json({
            message: product.message,
            product
        })
    } catch (error) {
        next(error)
    }
})
router.patch("/:productId",authMiddelware,async (req,res,next)=>{
    try{
        const productId = req.params.productId;
        const {error , value} = validateUpdateProduct(req.body)
        if (error) {
            const validateError = new Error("Validation failed")
            validateError.status = 401;
            validateError.details = error.details.map(d => d.message)
            return next(validateError)
        }
        const product = productService.updateProduct(productId,value)
        res.status(200).json({
            message : product.message,
            product
        })
    }catch(error){
        next(error)
    }
})
export default router;