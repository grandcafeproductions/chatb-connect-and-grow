// Sanitize the main title by replacing spaces, slashes, and other non-alphanumeric characters
export const sanitizeTitle = (title) => {
    return title
      .trim()
      .toLowerCase()
      .replace(/[\s/]+/g, "-") // replace spaces and forward slashes with hyphens
      .replace(/[^a-z0-9\-]/g, ""); // remove any other non-alphanumeric or non-hyphen characters
  };
  
//   const sanitizedTitle = sanitizeTitle(formData?.mainTitle || "default-title");
//   const uniqueFileName = `${sanitizedTitle}-${day}-${month}_${Math.floor(
//     Math.random() * 1000
//   )}${Date.now().toString().slice(-3)}`;
  
//   console.log(uniqueFileName);
  