import { FiArrowLeft, FiPlus } from "react-icons/fi";

export default function Share({ goBack, setPage }){
  return (
    <div style={{
      width: "360px",
      margin: "0 auto",
      background: "#f5f1ec",
      minHeight: "100vh",
      paddingBottom: "20px"
    }}>

      {/* TOP BAR */}
      <div style={{ padding: "15px", display: "flex", alignItems: "center" }}>
        <span onClick={goBack} style={{ fontSize: "20px", cursor: "pointer" }}>
          ←
        </span>
        <h2 style={{ marginLeft: "10px" }}>Share Recipe</h2>
      </div>

      {/* FORM */}
      <div style={{ padding: "15px" }}>

        {/* TITLE */}
        <label>Recipe Title</label>
        <input
          placeholder="Enter recipe name"
          style={inputStyle}
        />

        {/* IMAGE */}
        <label>Image URL</label>
        <input
          placeholder="Paste image link"
          style={inputStyle}
        />

        {/* INGREDIENTS */}
        <label>Ingredients</label>
        <textarea
          placeholder="Write ingredients"
          style={{ ...inputStyle, height: "80px" }}
        />

        {/* ADD INGREDIENT BUTTON */}
        <div style={addBtn}>
          <FiPlus style={{ marginRight: "5px" }} />
          Add More
        </div>

        {/* INSTRUCTIONS */}
        <label>Instructions</label>
        <textarea
          placeholder="Write steps"
          style={{ ...inputStyle, height: "100px" }}
        />

        {/* CATEGORY */}
        <label>Category</label>
        <select style={inputStyle}>
          <option>Veg</option>
          <option>Non-Veg</option>
          <option>Dessert</option>
          <option>Breakfast</option>
          <option>Snacks</option>
        </select>

        {/* TIME */}
        <label>Cooking Time</label>
        <input
          placeholder="e.g. 30 min"
          style={inputStyle}
        />

        {/* BUTTON */}
        <button
            onClick={() => setPage("posted")}
            style={submitBtn}
        >
            Post Recipe
        </button>

      </div>
    </div>
  );
}

/* 🎨 Styles (clean reuse) */

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "6px",
  marginBottom: "15px",
  borderRadius: "12px",
  border: "1px solid #ddd",
  background: "#fff",
  boxSizing: "border-box"
};

const addBtn = {
  display: "flex",
  alignItems: "center",
  color: "#B12A2A",
  marginBottom: "15px",
  cursor: "pointer"
};

const submitBtn = {
  width: "100%",
  background: "#B12A2A",
  color: "white",
  padding: "14px",
  borderRadius: "999px",
  border: "none",
  fontWeight: "600"
};