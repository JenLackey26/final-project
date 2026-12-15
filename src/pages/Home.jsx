// import useState so I can keep track of my extensions and filter
import { useState } from "react";

// import the extension information from my data file
import data from "./data.js";

// import my Card component
import Card from "../components/Card";

// create my Home page
function Home() {
  // store my extensions in state
  const [extensions, setExtensions] = useState(data);

  // store which filter the user selected
  const [filter, setFilter] = useState("all");

  // remove an extension from the list
  function handleRemove(id) {
    setExtensions(extensions.filter((extension) => extension.id !== id));
  }

  // change an extension's active status
  function handleToggle(id) {
    setExtensions(
      extensions.map((extension) =>
        extension.id === id
          ? { ...extension, isActive: !extension.isActive }
          : extension,
      ),
    );
  }

  // show extensions based on the selected filter
  const filteredExtensions = extensions.filter((extension) => {
    // only show extensions that are active
    if (filter === "active") {
      return extension.isActive === true;
    }

    // only show extensions that are inactive
    if (filter === "inactive") {
      return extension.isActive === false;
    }

    // show every extension
    return true;
  });

  return (
    <div className="home">
      {/* heading and filter buttons */}
      <div className="page-heading">
        <h1>Extensions List</h1>

        {/* buttons let me choose which extensions to see */}
        <div className="filter-buttons">
          <button onClick={() => setFilter("active")}>Active</button>

          <button onClick={() => setFilter("inactive")}>Inactive</button>

          <button onClick={() => setFilter("all")}>Show All</button>
        </div>
      </div>

      {/* container for all extension cards */}
      <div className="card-container">
        {/* display each extension that matches my filter */}
        {filteredExtensions.map((extension) => (
          <Card
            key={extension.id}
            extension={extension}
            onRemove={handleRemove}
            onToggle={handleToggle}
          />
        ))}
      </div>
    </div>
  );
}

// export Home so App.jsx can display it
export default Home;
