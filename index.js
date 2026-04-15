import express from "express";
import axios from "axios";


const app = express();
const PORT = 3000;
app.set("view engine", "ejs");

app.use(express.static("public"));

// random meal api
app.get("/", async (req, res) => {
    try {
        const response = await axios.get(
            "https://www.themealdb.com/api/json/v1/1/random.php" );
        const meal = response.data.meals[0];
        res.render("index", { meal });

    } catch (error) {
        console.error(error);
        res.render("index", { meal: null });
    }
    
});


app.listen(PORT, () => {
console.log(`Server running on ${PORT}`);
});