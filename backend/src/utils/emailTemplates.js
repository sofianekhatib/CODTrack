
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

transporter.verify((error, success) => {
    if (error) {
        console.error("Erreur de connexion Gmail :", error);
    } else {
        console.log("Connexion Gmail réussie !");
    }
});

const sendOTPEmail = async (email, otp) => {
    const info = await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Réinitialisation du mot de passe CODTRACK",
        html: `
            <h2>Réinitialisation du mot de passe</h2>
            <p>Voici votre code de vérification :</p>
            <h1>${otp}</h1>
            <p>Ce code expire dans 5 minutes.</p>
        `
    });

    console.log("Email envoyé :", info.messageId);

    return info;
};

export { sendOTPEmail };
