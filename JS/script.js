document.addEventListener("DOMContentLoaded", () => {
  const themeSwitcher = document.getElementById("theme-switcher");
  const body = document.body;

  // Function to apply the saved theme on page load
  const applyTheme = () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      body.classList.add("dark-theme");
    }
  };

  // Event listener for the theme switcher button
  themeSwitcher.addEventListener("click", () => {
    body.classList.toggle("dark-theme");
    // Save the user's preference to localStorage
    const currentTheme = body.classList.contains("dark-theme")
      ? "dark"
      : "light";
    localStorage.setItem("theme", currentTheme);
  });

  // Apply the theme when the page loads
  applyTheme();
});
