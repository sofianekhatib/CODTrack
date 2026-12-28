import joi from "joi"
const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s])(?=\S+$).{8,64}$/;
const telRegex = /^(05|06|07)[0-9]{8}$/;
const optRegex = /^[0-9]{5}$/;
const registerSchema = joi.object({
    nom: joi.string().trim().min(2).max(50).required(),
    prenom: joi.string().trim().min(2).max(50).required(),
    email: joi.string().trim().email().required(),
    nomBoutique: joi.string().trim().min(2).max(50).required(),
    tel: joi.string()
        .pattern(telRegex)
        .required()
        .messages({
            "string.pattern.base":
                "Le numéro de téléphone doit commencer par 05, 06 ou 07 et contenir 10 chiffres."
        }),
    password: joi.string()
        .pattern(passwordRegex)
        .required()
        .messages({
            "string.pattern.base":
                "Le mot de passe doit contenir au moins 8 caractères, une majuscule, un chiffre et un caractère spécial, sans espace."
        })
});
const loginSchema = joi.object({
    email: joi.string().trim().email().required(),
    password: joi.string().trim().required()
})
const forgotPasswordSchema = joi.object({
    email: joi.string().email().required()
})
const resetPasswordSchema = joi.object({
    email: joi.string().email().required(),
    otp: joi.string().pattern(optRegex).required(),
    newPassword: joi.string().pattern(passwordRegex).required()
})
const validateRegister = (data) => {
    return registerSchema.validate(data, { abortEarly: false })
}
const validateLogin = (data) => {
    return loginSchema.validate(data, { abortEarly: false })
}
const validateForgotPassword = (data) => {
    return forgotPasswordSchema.validate(data, { abortEarly: false })
}
const validateResetPassword = (data) => {
    return resetPasswordSchema.validate(data, { abortEarly: false })
}

export { validateRegister, validateLogin, validateForgotPassword, validateResetPassword }