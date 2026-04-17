const { findAccount } = require("./auth");

function addMovement(account, amount){
  const newMovement = {
    id : (account.movements.length + 1).toString(), 
  
  amount,
  datetime : new Date().toISOString()
  }
  account.movements.push(newMovement); 
}

function getsolde(account){
  return Array.from(account.movements.map(m => m.amount)).reduce((acc, amount) => acc + amount, 0);
}

function sendMoney(req, res) {
    const {sender , receiver, amount } = req.body

    const senderAccount = findAccount(sender); 
    const receiverAccount = findAccount(receiver); 

    addMovement(senderAccount, -amount);
    addMovement(receiverAccount, amount);

    res.status(200).json({senderAccount, receiverAccount}); 
}

module.exports = {sendMoney}; 
