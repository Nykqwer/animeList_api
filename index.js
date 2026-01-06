import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;



app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended: true}));


app.get("/", async (req, res) => {
  try {
    const page = 1;

    const [resTopAnime, resTopCharacter] = await Promise.all([
      axios.get(`https://api.jikan.moe/v4/top/anime?page=${page}`),
      axios.get(`https://api.jikan.moe/v4/top/characters?page=${page}`),
    ]);

    res.render("index.ejs", {
      topAnime: resTopAnime.data.data,
      topCharacter: resTopCharacter.data.data,
      isSearch: false,
      searchQuery: ""
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).send("Error fetching data");
  }
});




app.post("/search", async (req, res) => {
  const anime = req.body.searchAnime;

  try {
    const result = await axios.get(
      `https://api.jikan.moe/v4/anime?q=${anime}&limit=20`
    );

    res.render("index.ejs", {
      animeList: result.data.data,
      topCharacter: [],          // optional: hide characters on search
      isSearch: true,
      searchQuery: anime
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send("Error fetching data");
  }
});




app.listen(port, ()=>{
    console.log(`port runnin on server ${port}`);
});