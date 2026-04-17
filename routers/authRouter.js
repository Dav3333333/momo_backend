const authRouter = require("express").Router();
const { signin, signup } = require("../services/auth"); // MODIFICATION: Ajouté signup

authRouter.post("/auth/signin", signin);

authRouter.post("/auth/signup", signup); // MODIFICATION NOUVELLE: Nouvel endpoint signup

module.exports = authRouter;
