import Joi from "joi"
const commandeSchema = Joi.object({
    nomClt: Joi.string().trim().required(),
    villeClt: Joi.string().trim().required(),
    telClt: Joi.string().trim().required(),
    adresseClt: Joi.string().trim().required(),

    quantite: Joi.number().integer().min(1).required(),
    fraisLivraison: Joi.number().min(0).required(),

    status: Joi.string().trim().required(),
    prixVente: Joi.number().min(0).required(),

    canal: Joi.string().trim().allow("").optional(),
    remarque: Joi.string().trim().allow("").optional()
});
const validateCmd = (data)=>{
    return commandeSchema.validate(data , {abortEarly : false ,stripUnknown: true})
}
export {validateCmd}
