import fs from "node:fs/promises";
import bodyParser from "body-parser";
import express from "express";

const app = express();

app.use(express.static("./images"));
app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, PUT, POST");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

// Consultar imagens disponíveis
app.get("/available-images", async (req, res) => {

    const images = await fs.readdir("./images");

    res.status(200).json({ images });

});


app.get("/places", async (req, res) => {
  const fileContent = await fs.readFile("./data/places.json");
  const placesData = JSON.parse(fileContent);
  res.status(200).json({ places: placesData });
});

app.get("/user-places", async (req, res) => {
  const fileContent = await fs.readFile("./data/user-places.json");
  const places = JSON.parse(fileContent);
  res.status(200).json({ places });
});

app.get("/users", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);
  res.status(200).json({ users });
});

app.put("/user-places", async (req, res) => {
  const places = req.body.places;
  await fs.writeFile("./data/user-places.json", JSON.stringify(places));
  res.status(200).json({ message: "User places updated!" });
});

// rota de registo
app.post("/signup", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const newUser = req.body;
  users.push(newUser);

  await fs.writeFile("./data/users.json", JSON.stringify(users, null, 2));
  res.status(200).json({ message: "User Inserted!" });
});

// Registar novo lugar
app.post("/create-place", async (req, res) => {

    try {
        // Ler os lugares existentes
        const fileContent = await fs.readFile("./data/places.json", "utf8");
        const places = JSON.parse(fileContent);

        // Verificar se a imagem existe
        const images = await fs.readdir("./images");

        if (!images.includes(req.body.image.src)) {
            return res.status(400).json({
                message: "A imagem selecionada não existe."
            });
        }

        // Criar o novo lugar
        const newPlace = {
            id: `p${places.length + 1}`,
            title: req.body.title,
            image: {
                src: req.body.image.src,
                alt: req.body.image.alt
            }
        };

        // Adicionar o novo lugar
        places.push(newPlace);

        // Guardar os dados atualizados
        await fs.writeFile(
            "./data/places.json",
            JSON.stringify(places, null, 2)
        );

        res.status(201).json({
            message: "Lugar registado com sucesso!"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Erro ao registar o lugar."
        });
    }

});

// rota de login
app.post("/login", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const email = req.body.email;
  const password = req.body.password;

  const login = users.find((u) => u.email === email && u.password === password);

  if (!login) {
    return res.status(422).json({
      message: "Invalid credentials.",
      errors: { credentials: "Invalid email or password entered." },
    });
  }

  const AuthUser = {
    name: login.name,
    role: login.role,
  };

  res.json(AuthUser);
});

// 404
app.use((req, res) => {
  res.status(404).json({ message: "404 - Not Found" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000/places");
});
