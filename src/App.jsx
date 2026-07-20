import { useState } from "react";
import "./index.css";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import AppRoutes from "./routes/AppRoutes";

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <div className={`app ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} />

      <main className="content">
        <AppRoutes />
      </main>

      <Footer />
    </div>
  );
}

export default App;
