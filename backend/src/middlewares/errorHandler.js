const errorHandler = (err, req, res, next) => {
    console.error("ERREUR :", err);
    const status = err.status || 500;
    const message = err.status ? err.message : "Problème du serveur";

    res.status(status).json({
        success: false,
        message: message,
        details: err.details || []
    });
};

export default errorHandler;