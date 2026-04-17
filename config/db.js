const mongoose = require('mongoose');

// MongoDB Atlas URI fourni par l'utilisateur
// const MONGODB_URI = 'mongodb+srv://grace_db_user:112222JMongo@cluster0.nncf1ng.mongodb.net/momo?appName=Cluster0';
const MONGODB_URI = "mongodb+srv://davidlusenge7_db_user:dSQZu86aNxUx1H8v@cluster0.5fefmeq.mongodb.net/?appName=Cluster0";
// Fonction de connexion à MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('// MODIFICATION: MongoDB Atlas connecté avec succès ! DB: momo');
  } catch (error) {
    console.error('Erreur de connexion MongoDB:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
