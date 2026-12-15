// create my Toggle component
function Toggle({ isActive, onToggle }) {
  return (
    // container for my toggle switch
    <label className="toggle">
      {/* checkbox keeps track of whether the extension is active */}
      <input type="checkbox" checked={isActive} onChange={onToggle} />

      {/* slider creates the toggle switch appearance */}
      <span className="toggle-slider"></span>

      {/* display whether the extension is Active or Inactive */}
      <span className="toggle-text">{isActive ? "Active" : "Inactive"}</span>
    </label>
  );
}

// export Toggle so Card.jsx can use it
export default Toggle;
