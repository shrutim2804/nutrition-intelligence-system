import { useState } from "react";

function HealthProfile() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [activityLevel, setActivityLevel] = useState("");
  const [dietaryPreference, setDietaryPreference] = useState("");
  const [medicalConditions, setMedicalConditions] = useState("");
  const [dietaryRestrictions, setDietaryRestrictions] = useState("");
  const [healthGoal, setHealthGoal] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const userId = localStorage.getItem("user_id");

    if (!userId) {
      setMessage("Please login first.");
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/health-profile",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: Number(userId),
            age: Number(age),
            gender: gender,
            height: Number(height),
            weight: Number(weight),
            activity_level: activityLevel,
            dietary_preference: dietaryPreference,
            medical_conditions: medicalConditions || null,
            dietary_restrictions: dietaryRestrictions || null,
            health_goal: healthGoal,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Health profile saved successfully! ✅");

        setAge("");
        setGender("");
        setHeight("");
        setWeight("");
        setActivityLevel("");
        setDietaryPreference("");
        setMedicalConditions("");
        setDietaryRestrictions("");
        setHealthGoal("");
      } else {
        setMessage(data.detail || "Failed to save health profile");
      }
    } catch (error) {
      setMessage("Unable to connect to server");
      console.error(error);
    }
  };

  return (
    <div className="page-container">
      <div className="form-card health-card">
        <div className="form-header">
          <span className="form-icon">❤️</span>
          <div>
            <h2>Health Profile</h2>
            <p>Tell us about your health and lifestyle</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="health-form">
          <div className="form-grid">

            <div className="input-group">
              <label>Age</label>
              <input
                type="number"
                placeholder="Enter your age"
                value={age}
                onChange={(event) => setAge(event.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Gender</label>
              <select
                value={gender}
                onChange={(event) => setGender(event.target.value)}
                required
              >
                <option value="">Select gender</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">
                  Prefer not to say
                </option>
              </select>
            </div>

            <div className="input-group">
              <label>Activity Level</label>
              <select
                value={activityLevel}
                onChange={(event) =>
                  setActivityLevel(event.target.value)
                }
                required
              >
                <option value="">Select activity level</option>
                <option value="Sedentary">Sedentary</option>
                <option value="Lightly Active">Lightly Active</option>
                <option value="Moderately Active">
                  Moderately Active
                </option>
                <option value="Very Active">Very Active</option>
                <option value="Extremely Active">
                  Extremely Active
                </option>
              </select>
            </div>

            <div className="input-group">
              <label>Height (cm)</label>
              <input
                type="number"
                placeholder="Example: 160"
                value={height}
                onChange={(event) => setHeight(event.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Weight (kg)</label>
              <input
                type="number"
                placeholder="Example: 60"
                value={weight}
                onChange={(event) => setWeight(event.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Dietary Preference</label>
              <select
                value={dietaryPreference}
                onChange={(event) =>
                  setDietaryPreference(event.target.value)
                }
                required
              >
                <option value="">Select dietary preference</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Non-Vegetarian">Non-Vegetarian</option>
                <option value="Eggetarian">Eggetarian</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="input-group">
              <label>Health Goal</label>
              <select
                value={healthGoal}
                onChange={(event) =>
                  setHealthGoal(event.target.value)
                }
                required
              >
                <option value="">Select health goal</option>
                <option value="Weight Loss">Weight Loss</option>
                <option value="Weight Gain">Weight Gain</option>
                <option value="Muscle Gain">Muscle Gain</option>
                <option value="Maintain Weight">
                  Maintain Weight
                </option>
                <option value="Healthy Lifestyle">
                  Healthy Lifestyle
                </option>
                <option value="Improve Nutrition">
                  Improve Nutrition
                </option>
              </select>
            </div>

          </div>

          <div className="input-group full-width">
            <label>Medical Conditions</label>
            <input
              type="text"
              placeholder="Example: Diabetes, PCOS, None"
              value={medicalConditions}
              onChange={(event) =>
                setMedicalConditions(event.target.value)
              }
            />
          </div>

          <div className="input-group full-width">
            <label>Dietary Restrictions</label>
            <input
              type="text"
              placeholder="Example: No eggs, Gluten-free, None"
              value={dietaryRestrictions}
              onChange={(event) =>
                setDietaryRestrictions(event.target.value)
              }
            />
          </div>

          <button type="submit" className="submit-btn">
            Save Health Profile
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

export default HealthProfile;