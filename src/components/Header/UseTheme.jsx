import { useEffect, useState } from "react";

// Small hook to persist and toggle Bootstrap theme mode.
function UseTheme(){
  // Start with saved theme, default to light mode.
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return { theme, toggleTheme };
};

export default UseTheme;
