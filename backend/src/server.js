import express from "express";
import dotenv from "dotenv";
import pool from "./config/database.js";
import errorHandler from "./middlewares/errorHandler.js";
import authRoutes from "./routes/authRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import produitRoutes from "./routes/produitRoutes.js"
import passwordRoutes from "./routes/passwordRoutes.js"
import commandeRoutes from "./routes/commandeRoutes.js"
import sellsRoutes from "./routes/sellsRoutes.js"
import cookieParser from "cookie-parser";
import cors from "cors"
dotenv.config();

const PORT = process.env.PORT || 5000;
const app = express();
app.use(express.json());
app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);
app.use(cookieParser())
app.use("/uploads", express.static("uploads"))
app.use("/api/users", authRoutes)
app.use("/api/users", passwordRoutes)
app.use("/api/users", userRoutes)
app.use("/api/products", produitRoutes)
app.use("/api/commandes",commandeRoutes)
app.use("/api/sells", sellsRoutes);
app.use(errorHandler)
const startServer = async () => {
    try {
        await pool.query("SELECT 1");
        console.log("Connecté à MySQL (SELECT 1 OK)");

        app.listen(PORT, () => {
            console.log(`Serveur démarré sur le port ${PORT}`);
        });
    } catch (error) {
        console.error("Erreur de connexion à MySQL :", error.message);
        process.exit(1);
    }
};

startServer();
