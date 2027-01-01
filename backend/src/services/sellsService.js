import pool from "../config/database.js"
const getSells = async (userId) => {
    const [sells] = await pool.execute(
        `SELECT S.*, P.nom AS nomProduit
         FROM SELLS S
         JOIN PRODUITS P ON S.productId = P.productId
         WHERE S.userId = ?
         ORDER BY S.dateVente DESC`,
        [userId]
    );
    return sells;
};
const getSellsStats = async (userId) => {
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
        total: stats[0].total
    };
};
export {getSells,getSellsStats}