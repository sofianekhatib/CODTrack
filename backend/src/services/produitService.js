import pool from "../config/database.js";
const addProduct = async (userId, userData, image) => {
    const { nom, description, prixVente, prixAchat, stockInitial } = userData;
    console.log(nom, description, prixVente, prixAchat, stockInitial)
    const [products] = await pool.execute(
        `INSERT INTO PRODUITS(userId,nom, description, prixVente, prixAchat, stockInitial,image)
         VALUES(?,?,?,?,?,?,?)`,
        [userId, nom, description, prixVente, prixAchat, stockInitial, image])
    return {
        message: "The product has been added to your catalogue",
        products
    }
}
const getAllProducts = async (userId) => {
    const [products] = await pool.execute(
        `SELECT * 
         FROM PRODUITS 
         WHERE userId = ? 
         ORDER BY productId DESC`,
        [userId]
    );

    return products;
};
const deleteProduct = async (productId) => {
    const [product] = await pool.execute("SELECT productId FROM PRODUITS WHERE productId=?", [productId])
    if (product.length === 0) {
        throw new Error("This product not exist")
    }
    const [result] = await pool.execute("DELETE FROM PRODUITS WHERE productId=?", [productId])
    return {
        message: "Product deleted",
        result
    }
}
const updateProduct = async (productId,data)=>{
   const autories = ["nom","description","prixVente","prixAchat","stockInitial"]
   const champs ={}
   for(const champ of autories){
    if(data[champ]!== undefined){
        champs[champ]=data[champ]
    }
   }
   if (Object.keys(champs).length === 0) {
        throw new Error("Veuillez renseigner au moins une information à modifier.")
    }
    const colonnes = Object.keys(champs)
    const values = Object.values(champs)
    const set = colonnes.map(col => `${col}=?`).join(",");
    await pool.execute(`UPDATE PRODUITS SET ${set} WHERE productId=?`,[...values , productId])
    return {
        message : "Votre produit a été mis à jour avec succès." 
    }
}
export default { addProduct, getAllProducts, deleteProduct ,updateProduct};