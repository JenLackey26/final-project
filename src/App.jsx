// import the tools I need to create page routes
import { BrowserRouter, Routes, Route } from "react-router-dom";

// import my CSS file
import "./App.css";

// import my home page
import Home from "./pages/Home";

// create my main application
function App() {
  return (
    // allow my application to use page routing
    <BrowserRouter>
      {/* set up the pages for my application */}
      <Routes>
        {/* show my Home page when someone visits the main URL */}
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

// export App so it can be used in main.jsx
export default App;
