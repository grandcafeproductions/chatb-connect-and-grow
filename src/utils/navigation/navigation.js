// utils/navigation.js
export const safeBack = (router, fallbackPath = "/") => {
  try {
    // SSR check
    if (typeof window === "undefined") {
      if (fallbackPath) router.push(fallbackPath);
      return;
    }

    // No fallback → check browser history
    if (window.history.length > 2) {
      router.back();
    } else {
      router.push(fallbackPath || "/");
    }

  } catch (error) {
    console.error("Navigation error:", error);
    router.push(fallbackPath || "/");
  }
};
