import { useState } from "react";

function FoodDiary() {
  const [foodName, setFoodName] = useState("");
  const [mealType, setMealType] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Get logged-in user's ID automatically
    const userId = localStorage.getItem("user_id");

    if (!userId) {
      setMessage("Please login first.");
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/food-diary",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: Number(userId),
            food_name: foodName,
            meal_type: mealType,
            quantity: quantity,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Food entry added successfully! ✅");

        setFoodName("");
        setMealType("");
        setQuantity("");
      } else {
        setMessage(data.detail || "Failed to add food entry");
      }
    } catch (error) {
      setMessage("Unable to connect to server");
      console.error(error);
    }
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <div className="form-header">
          <span className="form-icon">🍎</span>

          <div>
            <h2>Food Diary</h2>
            <p>Track your daily meals and food intake.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Food Name</label>

              <input
                type="text"
                placeholder="Example: Rice, Dal, Banana"
                value={foodName}
                onChange={(event) => setFoodName(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Meal Type</label>

              <select
                value={mealType}
                onChange={(event) => setMealType(event.target.value)}
                required
              >
                <option value="">Select Meal Type</option>
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Snack">Snack</option>
              </select>
            </div>

            <div className="form-group">
              <label>Quantity</label>

              <input
                type="text"
                placeholder="Example: 2 bowls"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
                required
              />
            </div>
          </div>

          <button className="submit-btn" type="submit">
            Add Food Entry
          </button>
        </form>

        {message && (
          <p className="form-message">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default FoodDiary;