const User = require('../models/User');
const mongoose = require('mongoose');

// Helper to create a pseudo from owner's name (moved here to avoid circular requires)
function creerPseudo(nom) {
  if (!nom || typeof nom !== 'string') return '';
  const nomArr = nom.split(' ');
  let pseudo = '';
  nomArr.forEach(function (string) {
    if (string && string.length > 0) pseudo += string[0].toLocaleLowerCase();
  });
  return pseudo;
}

// MODIFICATION TOTALE: Remplacé array in-memory par repository Mongoose
// Fonction pour trouver compte par username (pseudo)
async function findByUsername(username) {
  return await User.findOne({ username: username });
}

// Fonction pour créer nouveau compte
async function createAccount(user, hashedPin) {
  const pseudo = creerPseudo(user);
  
  // Vérifier si pseudo existe déjà
  const existing = await findByUsername(pseudo);
  if (existing) {
    throw new Error('Username déjà pris');
  }
  
  const newAccount = new User({
    owner: user,
    username: pseudo,
    pin: hashedPin,
  });
  
  return await newAccount.save();
}


// SEEDING: Migrer comptes existants au premier appel (une seule fois)
let seeded = false;
async function seedExistingAccounts() {
  if (seeded) return;
  
  const count = await User.countDocuments();
  if (count === 0) {
    console.log('// MODIFICATION: Seeding existing accounts into MongoDB...');
    
    // Compte 1: Kambale
    await new User({
      owner: "Kambale Mutokambali",
      username: creerPseudo("Kambale Mutokambali"), // 'km'
      movements: [
        { id: "1", amount: 200, datetime: "2019-11-18T21:31:17.178Z" },
        { id: "2", amount: 455.23, datetime: "2019-12-23T07:42:02.383Z" },
        { id: "3", amount: -306.5, datetime: "2020-01-28T09:15:04.904Z" },
        { id: "4", amount: 25000, datetime: "2020-04-01T10:17:24.185Z" },
        { id: "5", amount: -642.21, datetime: "2020-05-08T14:11:59.604Z" },
        { id: "6", amount: -133.9, datetime: "2020-05-27T17:01:17.194Z" },
        { id: "7", amount: 79.97, datetime: "2020-07-11T23:36:17.929Z" },
        { id: "8", amount: 1300, datetime: "2020-07-12T10:51:36.790Z" },
      ],
      interestRate: 1.2,
      pin: "$2b$10$VXVL.i.f70Qem1PA33k0r.c5.jE5zLJYnRSlrSLybb9R9eAFExNrm",
      currency: "CDF",
      locale: "en-US"
    }).save();
    
    // Compte 2: Kavira
    await new User({
      owner: "Kavira Esther",
      username: creerPseudo("Kavira Esther"), // 'ke'
      movements: [
        { id: "1", amount: 350, datetime: "2019-11-01T13:15:33.035Z" },
        { id: "2", amount: 7800, datetime: "2019-11-30T09:48:16.867Z" },
        { id: "3", amount: -306.5, datetime: "2019-12-25T06:04:23.907Z" },
        { id: "4", amount: 2500, datetime: "2020-04-01T10:17:24.185Z" },
        { id: "5", amount: -90, datetime: "2020-05-08T14:11:59.604Z" },
        { id: "6", amount: 120, datetime: "2020-05-27T17:01:17.194Z" },
        { id: "7", amount: 79.97, datetime: "2020-07-11T23:36:17.929Z" },
        { id: "8", amount: -1300, datetime: "2020-07-26T12:01:20.894Z" },
      ],
      interestRate: 1.5,
      pin: "$2b$10$G0TKI46t3JHSJfQMJ5myT..qaXSC..QjVy4m5cwAfPNOiuOq5KLP.",
      currency: "USD",
      locale: "en-US"
    }).save();
    
    console.log('// MODIFICATION: Seeding completé ! Comptes km et ke disponibles.');
  }
  seeded = true;
}

// Initialiser seed au chargement
seedExistingAccounts();

module.exports = {
  findByUsername,
  createAccount
};
