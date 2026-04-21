function FoodCard({ food }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>{food.product_name || "No Name"}</h3>
      <p><strong>Brand:</strong> {food.brands || "Unknown"}</p>
    </div>
  );
}

export default FoodCard;