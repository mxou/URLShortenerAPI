const express = require("express");
const fs = require("fs");

// Crée l'app express
const app = express();
// Permet a express de comprendre les datas json des req POST
app.use(express.json());

//==========================
// URL input endpoint
//==========================

app.post("/shorten", async (req, res) => {
  const { url } = req.body;

  // Gen de l'id de l'URL
  const id = Math.random().toString(36).substring(2, 8);

  const data = JSON.parse(fs.readFileSync("./urls.json"));

  data[id] = url;

  // Sauvegarder
  fs.writeFileSync("./urls.json", JSON.stringify(data, null, 2));

  // Renvoyer l'URL courte
  res.json({ shortUrl: `http://localhost:3000/${id}` });
});

app.listen(3000, () => console.log("http://localhost:3000"));

//==========================
// Get url endpoints
//==========================

app.get("/:id", (req, res) => {
  const id = req.params.id;

  const data = JSON.parse(fs.readFileSync("./urls.json"));
  const longUrl = data[id];

  if (!longUrl) return res.status(404).json({ error: "Pas d'URL trouvé" });

  res.redirect(longUrl);
});
