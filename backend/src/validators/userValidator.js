import joi from "joi"
const telRegex = /^(05|06|07)[0-9]{8}$/;
const modifySchema = joi.object({
    nom: joi.string().trim().min(2).max(50).optional(),
    prenom: joi.string().trim().min(2).max(50).optional(),
    email: joi.string().trim().email().optional(),
    nomBoutique: joi.string().trim().min(2).max(50).optional(),
    tel: joi.string()
        .pattern(telRegex)
        .optional()
        .messages({
            "string.pattern.base":
                "Le numéro de téléphone doit commencer par 05, 06 ou 07 et contenir 10 chiffres."
        })
}).min(1).unknown(false)
const validateModify = (data) => {
    return modifySchema.validate(data, { abortEarly: false })
}
export { validateModify }