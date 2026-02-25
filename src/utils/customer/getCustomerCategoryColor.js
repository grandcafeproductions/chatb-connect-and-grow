const getCustomerCategoryColor = (categoryName) => {
  switch (categoryName) {
    case "Leads":
      return "text-blue-600";
    case "Customers":
      return "text-green-600";
    case "Spam/Fake":
      return "text-red-600";
    case "Requests & Inquiries":
      return "text-yellow-600";
    default:
      return "text-gray-600";
  }
};

export default getCustomerCategoryColor;
