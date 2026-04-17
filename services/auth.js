const accountsRepo = require("../repository/accounts"); // MODIFICATION: Renommé pour clarté, maintenant objet avec méthodes async
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt");

function creerPseudo(nom) {
  const nomArr = nom.split(" ");

  let pseudo = "";

  nomArr.forEach(function (string) {
    pseudo += string[0].toLocaleLowerCase();
  });

  return pseudo;
}


// MODIFICATION: Version async utilisant repository MongoDB
async function findAccount(pseudo){
  try {
    return await accountsRepo.findByUsername(pseudo);
  } catch (error) {
    console.error('Erreur findAccount:', error);
    return null;
  }
}


// nouvelle Fonction signup
async function signup(req, res) {
  const { user, password } = req.body;

  if (!user || !password) {
    return res.status(400).json({ message: "user et password requis" });
  }

  try {
    // Hash du password (pin)
    const hashedPin = await bcrypt.hash(password, 10);
    
    // Créer compte dans repo
    const newAccount = await accountsRepo.createAccount(user, hashedPin);
    
    // Générer token
    const token = jwt.sign(
      { username: newAccount.username, user: newAccount.user },
      "ucbc-ftsi-2026",
      { expiresIn: "1h" }
    );
    
    console.log(`// MODIFICATION: Nouveau compte créé: ${newAccount.username} visible dans MongoDB Atlas`);
    res.status(201).json({ 
      message: "Compte créé avec succès", 
      account: newAccount, 
      token 
    });
  } catch (error) {
    if (error.message === 'Username déjà pris') {
      res.status(409).json({ message: "Pseudo déjà utilisé" });
    } else {
      console.error('Erreur signup:', error);
      res.status(500).json({ message: "Erreur création compte" });
    }
  }
}



async function signin(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username et password requis" });
  }

  try {
    // MODIFICATION: Utilise repo async pour trouver compte par username
    const loggedAccount = await findAccount(username);
    
    if (!loggedAccount) {
      return res.status(404).json({ message: "Mauvais pseudo ou mot de passe" });
    }

    // Vérifier password
    const isAuthentic = await bcrypt.compare(password.toString(), loggedAccount.pin);
    
    if (!isAuthentic) {
      return res.status(401).json({ message: "Mauvais pseudo ou mot de passe" });
    }
    
    // Générer token (sans password en clair)
    const token = jwt.sign(
      { username: loggedAccount.username, owner: loggedAccount.owner },
      "ucbc-ftsi-2026",
      { expiresIn: "1h" }
    );


    // --- MODIFICATION : ENVOI DU COOKIE ---
    res.cookie('token', token, {
      httpOnly: true,    // Empêche le vol par script JS (XSS)
      secure: false,     // Mettre à 'true' quand tu passeras en HTTPS
      sameSite: 'Lax',   // Protection de base contre le CSRF
      maxAge: 3600000    // Durée de vie d'une heure (en ms)
    });

    // Réponse compatible existante
    res.status(200).json({ 
      loggedAccount: {
        ...loggedAccount.toObject(),
        _id: loggedAccount._id.toString() // Convert ObjectId
      }, 
      token 
    });
  } catch (error) {
    console.error('Erreur signin:', error);
    res.status(500).json({ message: "Erreur serveur" });
  }
}

module.exports = { signin, signup, findAccount };
