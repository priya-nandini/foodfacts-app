import { useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import FoodList from "./components/FoodList.jsx";

function App() {
  const [foods, setFoods] = useState([]);

  const handleSearch = async (query) => {
    try {
      const res = await fetch(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${query}&search_simple=1&action=process&json=1`
      );

      const data = await res.json();
      setFoods(data.products);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Food Facts</h1>
      <SearchBar onSearch={handleSearch} />
      <FoodList foods={foods} />
    </div>
  );
}

export default App;