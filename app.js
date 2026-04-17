// 1.Importe le module express
const express = require("express");
const connectDB = require("./config/db.js");
const cookieParser = require("cookie-parser"); // 1. MODIFICATION : Import


// 2.Execute la fonction express() et garde le résultat
const app = express();
const port = 3000;

// Démarrage asynchrone: connecter à MongoDB avant d'importer les modules qui utilisent Mongoose
(async () => {
  try {
    await connectDB();

    // Importer les modules dépendants de la DB APRES connexion
    const authRouter = require("./routers/authRouter");
    const { signin } = require("./services/auth");
    const { sendMoney, borrowMoney, getBalance } = require("./services/transactions");

    // Ce middleware permet de contourner la restriction cors du navigateur
    app.use(function (req, res, next) {
      //au lieu de * prenons le vrai lien de notre frontend
      res.setHeader("Access-Control-Allow-Origin", "http://127.0.0.1:3000");
      res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
      res.setHeader("Access-Control-Allow-Credentials", "true"); // INDISPENSABLE
      next();
    });

    // Ce middleware va permettre au serveur de lire le contenu json de la requette
    app.use(express.json());
    app.use(cookieParser()); // 3. MODIFICATION : Utilisation du middleware


    // Monter le routeur d'auth pour exposer /auth/signup et /auth/signin
    app.use(authRouter);

    app.get("/balance", getBalance);

    app.post("/signin", signin);

    app.post("/send", sendMoney);

    app.post("/borrow", borrowMoney);

    // 4.Démarre le serveur après connexion et configuration
    app.listen(port, () => {
      console.log(`Écoute sur le port ${port}`);
    });

  } catch (err) {
    console.error('Erreur au démarrage de l\'application:', err);
    process.exit(1);
  }
})();
