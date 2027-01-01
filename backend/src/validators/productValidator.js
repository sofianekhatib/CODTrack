import Joi from "joi";
const productSchema = Joi.object({
    nom: Joi.string().trim().min(2).max(100).required().messages({
        "string.empty": "Le nom du produit est obligatoire",
        "string.min": "Le nom doit contenir au moins 2 caractères",
        "string.max": "Le nom ne doit pas dépasser 100 caractères",
        "any.required": "Le nom du produit est obligatoire"
    }),

    description: Joi.string().trim().min(5).max(1000).required().messages({
        "string.empty": "La description est obligatoire",
        "string.min": "La description doit contenir au moins 5 caractères",
        "string.max": "La description ne doit pas dépasser 1000 caractères"
    }),

    prixVente: Joi.number().positive().required().messages({
        "number.base": "Le prix de vente doit être un nombre",
        "number.positive": "Le prix de vente doit être supérieur à 0",
        "any.required": "Le prix de vente est obligatoire"
    }),

    prixAchat: Joi.number().positive().required().messages({
        "number.base": "Le prix d'achat doit être un nombre",
        "number.positive": "Le prix d'achat doit être supérieur à 0",
        "any.required": "Le prix d'achat est obligatoire"
    }),

    stockInitial: Joi.number().integer().min(0).required().messages({
        "number.base": "Le stock doit être un nombre",
        "number.integer": "Le stock doit être un entier",
        "number.min": "Le stock ne peut pas être négatif",
        "any.required": "Le stock initial est obligatoire"
    }),
});
const productUpdateSchema = Joi.object({
    nom: Joi.string().trim().min(2).max(100).optional().messages({
        "string.empty": "Le nom du produit est obligatoire",
        "string.min": "Le nom doit contenir au moins 2 caractères",
        "string.max": "Le nom ne doit pas dépasser 100 caractères",
        "any.required": "Le nom du produit est obligatoire"
    }),

    description: Joi.string().trim().min(5).max(1000).optional().messages({
        "string.empty": "La description est obligatoire",
        "string.min": "La description doit contenir au moins 5 caractères",
        "string.max": "La description ne doit pas dépasser 1000 caractères"
    }),

    prixVente: Joi.number().positive().optional().messages({
        "number.base": "Le prix de vente doit être un nombre",
        "number.positive": "Le prix de vente doit être supérieur à 0",
        "any.required": "Le prix de vente est obligatoire"
    }),

    prixAchat: Joi.number().positive().optional().messages({
        "number.base": "Le prix d'achat doit être un nombre",
        "number.positive": "Le prix d'achat doit être supérieur à 0",
        "any.required": "Le prix d'achat est obligatoire"
    }),

    stockInitial: Joi.number().integer().min(0).optional().messages({
        "number.base": "Le stock doit être un nombre",
        "number.integer": "Le stock doit être un entier",
        "number.min": "Le stock ne peut pas être négatif",
        "any.required": "Le stock initial est obligatoire"
    }),
});
const validateProduct = (data) => {
    return productSchema.validate(data, { abortEarly: false, stripUnknown: true })
}
const validateUpdateProduct = (data)=>{
    return productUpdateSchema.validate(data,{abortEarly:false})
}
export default validateProduct;