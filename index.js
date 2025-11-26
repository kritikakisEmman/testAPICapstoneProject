import express from "express";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));
//seting the homepage hitting the endpoint for a random cocktail
app.get("/", async (req, res) => {
  try {
    const result = await axios.get(
      "https://www.thecocktaildb.com/api/json/v1/1/random.php"
    );
    //axios always  return the data in the data result.data
    const drink = result.data.drinks[0]; // Το σωστό data object
    const ingredients = [];
    for (let i = 1; i <= 15; i++) {
      const ingredient = drink[`strIngredient${i}`];
      const measure = drink[`strMeasure${i}`];
      if (ingredient) {
        ingredients.push({
          name: ingredient,
          amount: measure || "Not specified"
        });
      }
    }
    res.render("index.ejs", { drink, ingredients });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Error fetching data");
  }
});

app.listen(port, () => {
  console.log("Listening on port " + port);
});