// import my Toggle component
import Toggle from "./Toggle";

// create my Card component
function Card({ extension, onRemove, onToggle }) {
  return (
    // main container for one extension card
    <div className="card">
      {/* container for the logo and extension information */}
      <div className="card-info">
        {/* display the extension logo */}
        <img src={extension.logo} alt={extension.name} className="card-logo" />

        {/* display the extension name and description */}
        <div className="card-text">
          <h2>{extension.name}</h2>
          <p>{extension.description}</p>
        </div>
      </div>

      {/* container for the Remove button and Toggle switch */}
      <div className="card-buttons">
        {/* remove this extension when the button is clicked */}
        <button onClick={() => onRemove(extension.id)}>Remove</button>

        {/* show the active or inactive toggle for this extension */}
        <Toggle
          isActive={extension.isActive}
          onToggle={() => onToggle(extension.id)}
        />
      </div>
    </div>
  );
}

// export Card so Home.jsx can use it
export default Card;
