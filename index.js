import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.post("/forward", async (req, res) => {
  const { username, message } = req.body;
  if (!message || !username) return res.sendStatus(400);

  const allowed = ["Dan", "Bob938381"];
  if (!allowed.includes(username)) return res.sendStatus(200);

  const text = `@${username}: ${message}`;

  await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: process.env.CHAT_ID,
      text
    })
  });

  res.sendStatus(200);
});

app.get("/", (_, res) => res.send("Gamba chat forwarder running"));
app.listen(3000);
