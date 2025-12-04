import React, { useState } from "react";
import Menu from "./components/Menu";
import "./Recettes.css";
import TextField from "@mui/material/TextField";

function RecipeCard({ data }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="recipe-card">
      <div className="recipe-grid">

        {/* TEXT SIDE */}
        <div className="info-side">
          <h2 className="title">{data.title}</h2>

          <div className="tags">
            {data.tags.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>

          <p className="description">{data.description}</p>

          <button
            className={`recipe-button ${open ? "open" : ""}`}
            onClick={() => setOpen(!open)}
          >
            {open ? "Hide Recipe" : "See Recipe"}
          </button>
        </div>

        {/* IMAGE SIDE */}
        <div className="image-side">
          <img src={data.image} alt="dish" />
        </div>
      </div>

      {/* COLLAPSE SECTION */}
      <div className={`collapse ${open ? "open" : ""}`}>
        <div className="collapse-content">
          <h3>Ingredients:</h3>
          <ul>
            {data.ingredients.map((ing, i) => (
              <li key={i}><input type="checkbox" /> {ing}</li>
            ))}
          </ul>

          <h3>Directions:</h3>
          <ol>
            {data.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function Recettes() {
  const recipe = {
    title: "Burrata & Balsamic Roasted Tomato Crostini",
    tags: ["Dairy", "Vegetarian", "Mediterranean"],
    description: "Oven-roasted tomatoes paired with smooth burrata.",
    image: "https://assets.codepen.io/4927073/tomato_board2.png",
    ingredients: [
      "12 ounces burrata",
      "2 cups cherry tomatoes",
      "1 Tbsp olive oil",
      "1 Tbsp balsamic vinegar",
      "1 Tbsp honey",
      "1 clove garlic",
      "1 tsp thyme",
      "Salt & pepper",
      "Chili flakes",
    ],
    steps: [
      "Preheat oven.",
      "Prepare tomatoes.",
      "Slice and toast bread.",
      "Spread burrata.",
      "Bake tomatoes.",
      "Assemble.",
    ],
  };

  return (
    <div className="recettes-page">
      <Menu />

      <h1 className="section-title"></h1>

      <div className="search">
        <TextField
          id="outlined-basic"
          variant="outlined"
          fullWidth
          label="Search"
        />
      </div>

      <div className="carousel">
        <RecipeCard data={recipe} />
        <RecipeCard data={recipe} />
        <RecipeCard data={recipe} />
      </div>
    </div>
  );
}

export default Recettes;
