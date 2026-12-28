
import pool from "../config/database.js";
import { generateOTP } from "../utils/generateOTP.js";
import { sendOTPEmail } from "../utils/emailTemplates.js";
import bcrypt from "bcrypt";

const forgotPasswordService = async (email) => {
    const [users] = await pool.execute(
        "SELECT userId FROM USERS WHERE email = ?",
        [email]
    );

    if (users.length === 0) {
        return {
            message: "Si cette adresse existe, un code sera envoyé."
        };
    }

    const user = users[0];

    const otp = generateOTP();
    const hashOTP = await bcrypt.hash(otp, 12);

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await pool.execute(
        "DELETE FROM PASSWORD_RESETS WHERE userId = ?",
        [user.userId]
    );

    await pool.execute(
        `INSERT INTO PASSWORD_RESETS
        (userId, otp_code, expires_at, attempts)
        VALUES (?, ?, ?, 0)`,
        [user.userId, hashOTP, expiresAt]
    );

    await sendOTPEmail(email, otp);

    return {
        message: "Si cette adresse existe, un code sera envoyé."
    };
};

const resetPasswordService = async (email, otp, newPassword) => {

    const [users] = await pool.execute(
        "SELECT userId FROM USERS WHERE email = ?",
        [email]
    );

    if (users.length === 0) {
        const error = new Error("Code OTP invalide ou expiré.");
        error.status = 400;
        throw error;
    }

    const user = users[0];

    const [resets] = await pool.execute(
        `SELECT 
            passId,
            otp_code,
            expires_at,
            attempts 
        FROM PASSWORD_RESETS
        WHERE userId = ?`,
        [user.userId]
    );

    if (resets.length === 0) {
        const error = new Error("Code OTP invalide ou expiré.");
        error.status = 400;
        throw error;
    }

    const reset = resets[0];

    if (reset.attempts >= 5) {
        const error = new Error("Nombre maximal de tentatives atteint.");
        error.status = 429;
        throw error;
    }

    if (new Date(reset.expiresAt).getTime() <= Date.now()) {

        await pool.execute(
            "DELETE FROM PASSWORD_RESETS WHERE passId = ?",
            [reset.passId]
        );

        const error = new Error("Votre code OTP a expiré.");
        error.status = 400;
        throw error;
    }

    const isValid = await bcrypt.compare(otp, reset.otp_code);

    if (!isValid) {

        await pool.execute(
            `UPDATE PASSWORD_RESETS
            SET attemps = attempts + 1
            WHERE passId = ?`,
            [reset.passId]
        );

        const error = new Error("Code OTP incorrect.");
        error.status = 400;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);

    await pool.execute(
        "UPDATE USERS SET password = ? WHERE userId = ?",
        [hashedPassword, user.userId]
    );

    await pool.execute(
        "DELETE FROM PASSWORD_RESETS WHERE passId = ?",
        [reset.passId]
    );

    return {
        message: "Votre mot de passe a été réinitialisé avec succès."
    };
};

export {
    forgotPasswordService,
    resetPasswordService
};
