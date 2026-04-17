import { FiArrowLeft, FiPlus } from "react-icons/fi";

export default function Find({ goBack, setPage }) {
  return (
    <div
      style={{
        width: "360px",
        margin: "0 auto",
        background: "#f5f1ec",
        minHeight: "100vh",
        paddingBottom: "70px"
      }}
    >

      {/* TOP BAR */}
      <div style={{ padding: "15px", display: "flex", alignItems: "center" }}>
        <span
          onClick={goBack}
          style={{ fontSize: "20px", cursor: "pointer" }}
        >
          ←
        </span>
        <h2 style={{ marginLeft: "10px" }}>Find Recipe</h2>
      </div>

      {/* MAIN FILTER CARD */}
      <div
        style={{
          margin: "15px",
          background: "white",
          borderRadius: "16px",
          padding: "15px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
        }}
      >

        <h3 style={{ marginBottom: "10px" }}>
          Find Recipe by Ingredients
        </h3>

        {/* INPUT */}
        <input
          placeholder="Enter ingredient"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid #ddd",
            background: "#f5f1ec",
            marginBottom: "10px"
          }}
        />

        {/* ADD INGREDIENT */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            color: "#B12A2A",
            marginBottom: "15px",
            cursor: "pointer"
          }}
        >
          <FiPlus style={{ marginRight: "5px" }} />
          Add Ingredient
        </div>

        {/* CATEGORY CHIPS */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            marginBottom: "15px"
          }}
        >
          {[
            "All",
            "Veg",
            "Non-Veg",
            "Dessert",
            "Breakfast",
            "Snacks",
            "Lunch",
            "Dinner"
          ].map((item, i) => (
            <div
              key={i}
              style={{
                padding: "6px 12px",
                borderRadius: "999px",
                background: i === 0 ? "#B12A2A" : "#f5f1ec",
                color: i === 0 ? "white" : "#333",
                fontSize: "12px",
                border: "1px solid #ddd"
              }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* COOKING TIME */}
        <label>Cooking Time</label>
        <select
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid #ddd",
            background: "#f5f1ec",
            marginTop: "6px",
            marginBottom: "15px"
          }}
        >
          <option>Any</option>
          <option>Under 15 min</option>
          <option>Under 30 min</option>
          <option>Under 1 hour</option>
        </select>

        {/* CATEGORY DROPDOWN */}
        <label>Category</label>
        <select
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid #ddd",
            background: "#f5f1ec",
            marginTop: "6px",
            marginBottom: "15px"
          }}
        >
          <option>All Categories</option>
          <option>Veg</option>
          <option>Non-Veg</option>
          <option>Dessert</option>
          <option>Breakfast</option>
          <option>Snacks</option>
        </select>

        {/* BUTTON */}
        <button
          style={{
            width: "100%",
            background: "#B12A2A",
            color: "white",
            padding: "14px",
            borderRadius: "999px",
            border: "none",
            fontWeight: "600"
          }}
        >
          Find Recipe
        </button>
      </div>

      {/* RESULTS */}
      <div style={{ padding: "0 15px" }}>
        <h3>Results</h3>

        {/* RESULT CARD */}
        <div
        onClick={() => setPage("recipe")}
        style={{
            cursor: "pointer",
            background: "white",
            borderRadius: "12px",
            overflow: "hidden",
            marginTop: "10px"
        }}
        >
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
            alt="recipe"
            style={{ width: "100%", height: "150px", objectFit: "cover" }}
          />
          <div style={{ padding: "10px" }}>
            <h4 style={{ margin: 0 }}>Chicken Tacos</h4>
            <p style={{ fontSize: "12px", color: "#555" }}>
              Delicious tacos with seasoned chicken
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}