import pool from "../config/database.js";
const registerCommande = async (userId, productId, cmdData) => {
    const {
        nomClt,
        villeClt,
        telClt,
        adresseClt,
        quantite,
        fraisLivraison,
        status,
        prixVente,
        canal,
        remarque
    } = cmdData;

    const [rows] = await pool.execute(
        `INSERT INTO COMMANDES (
            userId,
            productId,
            nomClt,
            villeClt,
            telClt,
            adresseClt,
            quantite,
            fraisLivraison,
            status,
            prixVente,
            canal,
            remarque
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            userId,
            productId,
            nomClt,
            villeClt,
            telClt,
            adresseClt,
            quantite,
            fraisLivraison,
            status,
            prixVente,
            canal,
            remarque
        ]
    );

    return rows;
};
const getAllCmds = async (userId) => {
    const [cmds] = await pool.execute(
        `SELECT C.*, P.nom AS nomProduit
         FROM COMMANDES C
         INNER JOIN PRODUITS P ON C.productId = P.productId
         WHERE C.userId = ?`,
        [userId]
    );

    return cmds;
};
const delCmd = async(commandeId)=>{
    const cmd = await pool.execute("DELETE FROM COMMANDES WHERE commandeId=?",[commandeId]) 
    return cmd;
}
const getStats = async (userId)=>{
    const [stats] = await pool.execute("SELECT COUNT(*) AS total FROM COMMANDES WHERE userId=?",[userId])
    return stats[0];
}
const modifyCmd = async (commandeId, data) => {
    const {
        nomClt, telClt, villeClt, adresseClt,
        productId, quantite, status,
        prixVente, fraisLivraison, canal, remarque
    } = data;

    const [result] = await pool.execute(
        `UPDATE COMMANDES SET
            nomClt = ?,
            telClt = ?,
            villeClt = ?,
            adresseClt = ?,
            productId = ?,
            quantite = ?,
            status = ?,
            prixVente = ?,
            fraisLivraison = ?,
            canal = ?,
            remarque = ?
         WHERE commandeId = ?`,
        [
            nomClt, telClt, villeClt, adresseClt,
            productId, quantite, status,
            prixVente, fraisLivraison, canal, remarque,
            commandeId
        ]
    );
    if (result.affectedRows === 0) {
        const error = new Error("Commande introuvable");
        error.status = 404;
        throw error;
    }
};
export {registerCommande,getAllCmds,delCmd,getStats,modifyCmd}