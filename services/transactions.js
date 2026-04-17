const { findAccount } = require("./auth");

function sendMoney(req, res) {
  const { sender, receiver, amount } = req.body;

  const senderAccount = findAccount(sender);
  const receiverAccount = findAccount(receiver);

  if (!senderAccount)
    res.status(404).json({ message: `Le compte ${sender} n'existe pas` });

  if (!receiverAccount)
    res.status(404).json({ message: `Mauvais destinataire` });

  if (senderAccount.owner === receiverAccount.owner)
    res.status(400).json({
      message: "Vous ne pouvez effectuer une transaction vers vous-même",
    });

  if (computeBalance(senderAccount.movements) < amount)
    res.status(400).json({ message: "Votre solde est insuffisant" });

  senderAccount.movements.push({
    id: `${Math.random() * 100}`,
    amount: -amount,
    datetime: `${new Date().toISOString()}`,
  });

  receiverAccount.movements.push({
    id: `${Math.random() * 100}`,
    amount: amount,
    datetime: `${new Date().toISOString()}`,
  });

  res.status(200).json({ senderAccount, receiverAccount });
}

function borrowMoney(req, res) {
  const username = req.body.username;
  const amount = Number(req.body.amount);

  const account = findAccount(username);

  if (!account) res.status(404).json({ message: "Compte non trouvé" });

  const balance = computeBalance(account.movements);

  let borrowLimit = 0;

  if (balance >= 0 && balance <= 1000) {
    borrowLimit = (balance * 25) / 100;
  } else if (balance > 1000 && balance <= 10000) {
    borrowLimit = (balance * 50) / 100;
  } else if (balance > 10000 && balance <= 100000) {
    borrowLimit = (balance * 75) / 100;
  } else {
    borrowLimit = balance * 2;
  }

  if (amount > borrowLimit)
    res.status(400).json({
      message: `Vous ne pouvez emprunter au-délas de votre limite: ${borrowLimit}`,
    });

  account.movements.push({
    id: `${Math.random() * 100}`,
    amount: amount,
    datetime: `${new Date().toISOString()}`,
  });

  res.status(200).json({
    message: `Vous avez reçu ${amount} ${account.currency}. Votre nouveau solde est ${balance + amount}`,
  });
}

function getBalance(req, res) {
  const { username } = req.body;

  const account = findAccount(username);

  if (!account) res.status(404).json({ message: "Compte non trouvé" });

  const balance = computeBalance(account.movements);

  res.status(200).json({ message: `Solde: ${balance} ${account.currency}` });
}

function computeBalance(movements) {
  let balance = 0;

  movements.forEach((mov) => {
    balance += mov.amount;
  });

  return balance;
}

module.exports = { sendMoney, borrowMoney, getBalance };
