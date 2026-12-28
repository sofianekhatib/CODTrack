import pool from "../config/database.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
const registerService = async (userData) => {
    const { nom, prenom, email, nomBoutique, tel, password } = userData;

    const [users] = await pool.execute(
        "SELECT userId FROM USERS WHERE email = ?",
        [email]
    );

    if (users.length > 0) {
        const error = new Error("Cet utilisateur existe déjà");
        error.status = 409;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const [result] = await pool.execute(
        `INSERT INTO USERS
        (nom, prenom, email, nomBoutique, tel, password)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [nom, prenom, email, nomBoutique, tel, hashedPassword]
    );

    return {
        userId: result.insertId,
        nom,
        prenom,
        email,
        nomBoutique,
        tel
    };
};
const loginService = async (userData) => {
    const { email, password } = userData;

    const [users] = await pool.execute(
        "SELECT userId, password, role FROM USERS WHERE email = ?",
        [email]
    );

    if (users.length === 0) {
        const error = new Error("Email ou mot de passe incorrect.");
        error.status = 401;
        throw error;
    }

    const user = users[0];

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        const error = new Error("Email ou mot de passe incorrect.");
        error.status = 401;
        throw error;
    }

    const token = jwt.sign(
        { userId: user.userId, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    return {
        userId: user.userId,
        email,
        role: user.role,
        token
    };
};
const getMeService = async (userId) => {
    const [users] = await pool.execute("SELECT userId, nom, prenom, email, nomBoutique, tel, role FROM USERS WHERE userId=?", [userId])

    if (users.length === 0) {
        return res.status(404).json({
            success: false,
            message: "Utilisateur introuvable."
        });
    }
    return {
        user: users[0]
    }
}
export { registerService, loginService, getMeService };