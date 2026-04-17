# MoMo Backend MongoDB Integration TODO - Progress Update

## Approved Plan Steps:
1. [x] Install mongoose (done, despite PowerShell warning)
2. [x] Create models/User.js with Mongoose schema for accounts (done)
3. [x] Update app.js to connect to MongoDB Atlas (created config/db.js + connectDB call)
4. [x] Update repository/accounts.js to use User model (findByUsername, createAccount, seed existing)
5. [x] Update services/auth.js: add signup function, make signin async with repo
6. [x] Update routers/authRouter.js: add POST /auth/signup
7. [x] Implementation complete - Prêt pour test

## Progress
- Step 1 & 2 complete.

**Test Preview (after all steps):**
- `npm start`
- Postman: POST localhost:3000/auth/signup body: {"owner": "Jean Dupont", "password": "1234"}
  - username will be 'jd' (generated pseudo)
- Check MongoDB Atlas: cluster0 > momo > users collection
- Signin: POST /auth/signin {"username": "jd", "password": "1234"}

After each step completed, will update this file.

**Test commands:**
- `npm start`
- Postman POST http://localhost:3000/auth/signup { \"owner\": \"Test User\", \"password\": \"1234\" }
- POST http://localhost:3000/auth/signin { \"username\": \"pseudo-generated\", \"password\": \"1234\" }
