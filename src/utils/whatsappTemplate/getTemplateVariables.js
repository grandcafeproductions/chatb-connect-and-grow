// utils/templateVariables.js
export const extractVariables = (text) => {
  if (!text) return [];
  const regex = /\{\{(\d+)\}\}/g;
  const vars = new Set();
  let match;
  while ((match = regex.exec(text)) !== null) {
    vars.add(parseInt(match[1]));
  }
  return Array.from(vars);
};

export const getTemplateVariables = (template, templateData, isCarousel) => {
  const result = {
    content: [],
    header: [],
    carouselCards: [],
    buttons: [],
  };

  if (!templateData) return result;

  // Get variables from database
  const dbVariables = template?.variables || [];

  const getVariableLabel = (index) => {
    const variable = dbVariables.find((v) => v.metaIndex === index);
    return variable ? variable.name : `{{${index}}}`;
  };

  if (templateData?.header) {
    result.header = extractVariables(templateData.header).map((varNum) => ({
      index: varNum,
      label: getVariableLabel(varNum),
    }));
  }

  if (templateData?.data) {
    result.content = extractVariables(templateData.data).map((varNum) => ({
      index: varNum,
      label: getVariableLabel(varNum),
    }));
  }

  // Process buttons for non-carousel templates
  if (templateData?.buttons && !isCarousel) {
    templateData.buttons.forEach((button, buttonIndex) => {
      const buttonVars = [];
      if (button.url) {
        buttonVars.push(
          ...extractVariables(button.url).map((varNum) => ({
            index: varNum,
            label: getVariableLabel(varNum),
          }))
        );
      }
      if (buttonVars.length > 0) {
        result.buttons.push({
          buttonIndex,
          variables: buttonVars,
        });
      }
    });
  }

  // Process carousel cards
  if (isCarousel && Array.isArray(templateData?.cards)) {
    templateData.cards.forEach((card, cardIndex) => {
      const bodyVars = card.body
        ? extractVariables(card.body).map((varNum) => ({
            index: varNum,
            label: getVariableLabel(varNum),
          }))
        : [];
      const cardData = {
        cardIndex,
        variables: bodyVars,
        buttons: [],
      };

      if (Array.isArray(card.buttons)) {
        card.buttons.forEach((button, buttonIndex) => {
          const buttonVars = [];
          if (button.url) {
            buttonVars.push(
              ...extractVariables(button.url).map((varNum) => ({
                index: varNum,
                label: getVariableLabel(varNum),
              }))
            );
          }
          if (buttonVars.length > 0) {
            cardData.buttons.push({
              buttonIndex,
              variables: buttonVars,
            });
          }
        });
      }

      result.carouselCards.push(cardData);
    });
  }

  return result;
};