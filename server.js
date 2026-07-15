// 🇹🇷 Express kütüphanesi / 🇬🇧 Express library
const express = require("express");

// 🇹🇷 CORS middleware / 🇬🇧 CORS middleware
const cors = require("cors");

// 🇹🇷 Dosya sistemi (async) / 🇬🇧 File system (async)
const fs = require("fs").promises;

// 🇹🇷 Şifre hashleme / 🇬🇧 Password hashing
const bcrypt = require("bcrypt");

// 🇹🇷 Kullanıcı dosyası / 🇬🇧 User file
const db = require("./database");

// 🇹🇷 Express uygulaması / 🇬🇧 Express app
const app = express();

app.use(cors());
app.use(express.json());

// 🇹🇷 Ana route / 🇬🇧 Root route
app.get("/", (req, res) => {
  res.send("Hello depuis ton serveur");
});

// 🇹🇷 Boutique endpoint / 🇬🇧 Boutique endpoint
app.get("/boutique", async (req, res) => {
  try {
    const data = await fs.readFile("Boutique.json", "utf-8");
    res.json(JSON.parse(data));
  } catch (error) {
    console.error(error);
    res.status(500).send("Erreur serveur");
  }
});
// 🇹🇷 Kullanıcı kayıt endpoint'i / 🇬🇧 User register endpoint
app.post("/api/register", async (req, res) => {
  try {

    // 🇹🇷 Gelen verileri al / 🇬🇧 Get data from request body
    const { nom, motdepasse, email } = req.body;


    // 🇹🇷 İsim kontrolü / 🇬🇧 Name validation
    if (!nom || !nom.trim()) {
      return res.status(400).json({
        erreur: "Nom vide"
      });
    }


    // 🇹🇷 Şifre kontrolü / 🇬🇧 Password validation
    if (!motdepasse || motdepasse.length < 3) {
      return res.status(400).json({
        erreur: "Mot de passe trop court"
      });
    }


    // 🇹🇷 Kullanıcı veritabanında var mı kontrol et / 🇬🇧 Check if user exists in database
    const [exist] = await db.query(
      "SELECT * FROM utilisateurs WHERE nom = ?",
      [nom.trim()]
    );


    // 🇹🇷 Kullanıcı zaten varsa hata gönder / 🇬🇧 If user already exists, send error
    if (exist.length > 0) {
      return res.status(409).json({
        erreur: "Nom déjà utilisé"
      });
    }


    // 🇹🇷 Şifreyi hashle / 🇬🇧 Hash the password
    const hashedPassword = await bcrypt.hash(
      motdepasse,
      10
    );


    // 🇹🇷 Kullanıcıyı MySQL veritabanına ekle / 🇬🇧 Insert user into MySQL database
    await db.query(
      "INSERT INTO utilisateurs (nom,email,motdepasse) VALUES (?,?,?)",
      [
        nom.trim(),
        email || null,
        hashedPassword
      ]
    );


    // 🇹🇷 Başarılı kayıt cevabı / 🇬🇧 Successful registration response
    res.status(201).json({
      message: "Enregistrement réussi"
    });


  } catch(error) {

    // 🇹🇷 Sunucu hatası göster / 🇬🇧 Show server error
    console.error(error);


    // 🇹🇷 Hata cevabı gönder / 🇬🇧 Send error response
    res.status(500).json({
      erreur: "Erreur serveur"
    });
  }
});

// 🇹🇷 Sunucuyu başlat / 🇬🇧 Start server
app.listen(3000, () => {
  console.log("Serveur lancé sur http://localhost:3000");
});