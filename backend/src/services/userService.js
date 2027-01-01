import pool from "../config/database.js"
const modifyInformations = async (userId, data) => {
    const autorises = ["nom", "prenom", "email", "nomBoutique", "tel"]
    const champs = {}
    for (const champ of autorises) {
        if (data[champ] !== undefined) {
            champs[champ] = data[champ]
        }
    }
    if (Object.keys(champs).length === 0) {
        throw new Error("Veuillez renseigner au moins une information à modifier.")
    }
    if (champs.email) {
        const [users] = await pool.execute(
            "SELECT userId FROM USERS WHERE email = ? AND userId <> ?",
            [champs.email, userId]
        )
        if (users.length > 0) {
            throw new Error("Cette adresse e-mail est déjà associée à un autre compte.")
        }
    }
    const colonnes = Object.keys(champs)
    const values = Object.values(champs)
    const set = colonnes.map(col => `${col} = ?`).join(", ")
    await pool.execute(
        `UPDATE USERS SET ${set} WHERE userId = ?`,
        [...values, userId]
    )
    return {
        message: "Votre profil a été mis à jour avec succès."
    }
}
const deleteAccount = async (userId) => {
    const [users] = await pool.execute(
        "SELECT userId FROM USERS WHERE userId = ?",
        [userId]
    )
    if (users.length === 0) {
        throw new Error("Le compte que vous souhaitez supprimer n'existe pas.")
    }
    await pool.execute(
        "DELETE FROM USERS WHERE userId = ?",
        [userId]
    )
    return {
        message: "Votre compte a été supprimé avec succès."
    }
}
const getStats = async (userId) => {
    const [rows] = await pool.execute(
        `SELECT 
            COALESCE(SUM(prixVente), 0) AS totalRevenu,
            COUNT(*) AS totalProducts
         FROM PRODUITS 
         WHERE userId = ?`,
        [userId]
    );

    const [sells] = await pool.execute(
        `SELECT S.*, P.nom AS nomProduit
         FROM SELLS S
         JOIN PRODUITS P ON S.productId = P.productId
         WHERE S.userId = ?
         ORDER BY S.dateVente DESC
         LIMIT 10`,
        [userId]
    );

    return {
        totalRevenu: Number(rows[0].totalRevenu),
        totalProducts: Number(rows[0].totalProducts),
        sells
    };
};
export { modifyInformations, deleteAccount , getStats }
