import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer"

const app = express();
const port = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

// ✅ Setup EJS
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

// Route for home
app.get("/", (req, res) => {
  res.sendFile(__dirname+"/public/index.html");
});
const recipes = [
  {
    id: 1,
    name: "Avocado Toast",
    image: "/image/avacado_toast.jpeg",
    desc: "Crispy toast topped with creamy avocado."
  },
  {
    id: 2,
    name: "Cinnamon Bread",
    image: "/image/bread_cinnamon.jpeg",
    desc: "Soft bread with warm cinnamon flavor."
  },
  {
    id: 3,
    name: "Burger",
    image: "/image/burger.jpg",
    desc: "Juicy burger with fresh toppings."
  },
  {
    id: 4,
    name: "Chocolate Pudding",
    image: "/image/chocalte_pudding.jpeg",
    desc: "Rich and creamy chocolate dessert."
  },
  {
    id: 5,
    name: "Chocolate Freak Shake",
    image: "/image/choclate_freak_shake.jpeg",
    desc: "Overloaded chocolate shake for sweet lovers."
  },
  {
    id: 6,
    name: "Cookies",
    image: "/image/cookies.jpeg",
    desc: "Crunchy cookies baked to perfection."
  },
  {
    id: 7,
    name: "Fried Corn",
    image: "/image/fried_cors.jpeg",
    desc: "Crispy fried corn with spices."
  },
  {
    id: 8,
    name: "Donut",
    image: "/image/donut.jpeg",
    desc: "Soft donut with sweet glaze."
  },
  {
    id: 9,
    name: "Ice Cream",
    image: "/image/icecream.jpeg",
    desc: "Chilled creamy ice cream dessert."
  }
];




// Route for recipes
// All recipes
app.get('/recipes', (req, res) => {
  res.render("body_recipes", { recipes });
});

// Single recipe
app.get("/recipes/:id", (req, res) => {
  const id = Number(req.params.id);
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return res.status(404).send("Recipe not found");

  res.render("specific_recipe", { recipe }); // pass single recipe object
});
const storage = multer.diskStorage({
  destination: "public/image",  // ✅ OK
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage
});
app.use(upload.single("image"))

app.get("/post",(req,res)=>{
    res.render("form")
})
app.post("/post",(req,res)=>{
    const {id,name,desc}=req.body
    const imagePath="/image/"+req.file.filename
     recipes.push({
    id: Number(id),
    name,
    desc,
    image: imagePath
  });

  res.redirect("/recipes");
})
// Route to delete a recipe
app.get('/recipes/:id/delete', (req, res) => {
  const id = Number(req.params.id);
  const index = recipes.findIndex(r => r.id === id);
  
  if (index !== -1) {
    recipes.splice(index, 1); // remove from array
  }
  
  res.redirect('/recipes'); // go back to all recipes
});




app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
