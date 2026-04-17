const mongoose = require('mongoose');

// Schema for movements (subdocument)
const movementSchema = new mongoose.Schema({
  id: { type: String, required: true },
  amount: { type: Number, required: true },
  datetime: { type: String, required: true }
});

// Main User schema matching existing account structure
const userSchema = new mongoose.Schema({
  owner: { 
    type: String, 
    required: true 
  },
  username: { 
    type: String, 
    unique: true, 
    sparse: true 
  },
  movements: [movementSchema],
  interestRate: { 
    type: Number, 
    default: 1.2 
  },
  pin: { 
    type: String, 
    required: true 
  },
  currency: { 
    type: String, 
    default: 'CDF' 
  },
  locale: { 
    type: String, 
    default: 'en-US' 
  }
});

// Export the model
module.exports = mongoose.model('User', userSchema);

// MODIFICATION: New Mongoose model for MongoDB storage of accounts
