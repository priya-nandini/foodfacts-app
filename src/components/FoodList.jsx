import FoodCard from "./FoodCard";

function FoodList({ foods }) {
  if (!foods || foods.length === 0) {
    return <p>No results found</p>;
  }

  return (
    <div>
      {foods.map((food) => (
        <FoodCard key={food.code || Math.random()} food={food} />
      ))}
    </div>
  );
}

export default FoodList;