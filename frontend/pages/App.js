// frontend/pages/App.js
import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Home from "./pages/Home";
import AddRecipe from "./pages/AddRecipe";
import ViewRecipes from "./pages/ViewRecipes";

function App() {
  return (
    <Router>
      <div>
        <nav style={{ padding: "10px", background: "#eee" }}>
          <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
          <Link to="/add">Add Recipe</Link>
          <Link to="/recipes" style={{ marginLeft: "15px" }}>View Recipes</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddRecipe />} />
          <Route path="/recipes" element={<ViewRecipes />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
