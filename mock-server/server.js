/* eslint-disable @typescript-eslint/no-require-imports */
const jsonServer = require("json-server");
const path = require("path");

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, "db.json"));
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

server.post("/auth/login", (req, res) => {
  const { email, password } = req.body;
  const db = router.db;
  const user = db.get("users").find({ email, password }).value();

  if (!user) {
    return res.status(401).json({ message: "Неверный email или пароль" });
  }

  const { password: _, ...safeUser } = user;
  res.json({ user: safeUser, token: `token-${user.id}-${Date.now()}` });
});

server.post("/auth/register", (req, res) => {
  const { email, password, name } = req.body;
  const db = router.db;

  const existing = db.get("users").find({ email }).value();
  if (existing) {
    return res.status(409).json({ message: "Пользователь уже существует" });
  }

  const newUser = {
    id: String(Date.now()),
    email,
    password,
    name,
  };

  db.get("users").push(newUser).write();
  const { password: _, ...safeUser } = newUser;
  res.status(201).json({ user: safeUser, token: `token-${newUser.id}-${Date.now()}` });
});

server.get("/auth/me", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Не авторизован" });
  }

  const token = authHeader.slice(7);
  const userId = token.split("-")[1];
  const db = router.db;
  const user = db.get("users").find({ id: userId }).value();

  if (!user) {
    return res.status(401).json({ message: "Не авторизован" });
  }

  const { password: _, ...safeUser } = user;
  res.json(safeUser);
});

server.use(router);
server.listen(3001, () => {
  console.log("Mock API running on http://localhost:3001");
});
