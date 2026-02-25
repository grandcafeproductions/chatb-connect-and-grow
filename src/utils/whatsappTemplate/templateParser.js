
export const parseContainerMeta = (containerMeta) => {
  try {
    return JSON.parse(containerMeta);
  } catch (error) {
    console.error('Error parsing containerMeta:', error);
    return {};
  }
};

export const parseMeta = (meta) => {
  try {
    return JSON.parse(meta);
  } catch (error) {
    console.error('Error parsing meta:', error);
    return {};
  }
};

export const getTemplateHeader = (template) => {
  const containerMeta = parseContainerMeta(template.containerMeta);
  return containerMeta.header || containerMeta.sampleHeader || null;
};

export const getTemplateBody = (template) => {
  const containerMeta = parseContainerMeta(template.containerMeta);
  return containerMeta.data || containerMeta.sampleText || template.data || '';
};

export const getTemplateFooter = (template) => {
  const containerMeta = parseContainerMeta(template.containerMeta);
  return containerMeta.footer || null;
};

export const getTemplateButtons = (template) => {
  const containerMeta = parseContainerMeta(template.containerMeta);
  return containerMeta.buttons || [];
};

export const getTemplateMediaUrl = (template) => {
  const containerMeta = parseContainerMeta(template.containerMeta);
  return containerMeta.mediaUrl || null;
};

export const processBodyText = (text) => {
  return text.replace(/\{\{(\d+)\}\}/g, (match, number) => {
    return `<span class="bg-blue-100 text-blue-800 px-1 py-0.5 rounded text-xs font-medium">{${number}}</span>`;
  });
};

export const formatTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};