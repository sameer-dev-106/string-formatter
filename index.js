const cleanText = (text) => {
  if (typeof text !== "string") return "";

  return text.trim();
};

const capitalize = (text) => {
  const cleaned = cleanText(text).toLowerCase();

  if (cleaned.length === 0) return "";

  return cleaned[0].toUpperCase() + cleaned.slice(1);
};

const formatDisplayName = (firstName, lastName) => {
  const cleanFirstName = capitalize(firstName);
  const cleanLastName = capitalize(lastName);

  return [cleanFirstName, cleanLastName].filter(Boolean).join(" ");
};

console.log(formatDisplayName("  ava", "STONE  "));
console.log(formatDisplayName("nOAh", "  kim"));
console.log(formatDisplayName("  mINA  ", "pATEL"));
