import DefaultHomePage from "./homePage";
import FoodBoxDelightHomePage from "../templates/foodBoxDelight/pages/homePage";

const TEMPLATE_COMPONENTS = {
  "food-box-delight": FoodBoxDelightHomePage,
};

const HomePageLayout = (props) => {
  const slug = props?.pageDetails?.templateSlug;
  const TemplateComponent = TEMPLATE_COMPONENTS[slug] || DefaultHomePage;

  return <TemplateComponent {...props} />;
};

export default HomePageLayout;
