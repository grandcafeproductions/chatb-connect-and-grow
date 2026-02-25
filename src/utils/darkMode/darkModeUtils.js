export const initializeDarkMode = () => {
    const savedTheme = localStorage.getItem("dark-mode");
    const isDarkMode =
      savedTheme === "true" ||
      (savedTheme !== "false" &&
        document.documentElement.classList.contains("dark"));
      
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  };
  