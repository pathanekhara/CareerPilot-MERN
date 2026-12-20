const SKILL_TERMS = [
  "javascript","typescript","react","node.js","express","mongodb","sql","python","java",
  "html","css","git","docker","aws","communication","excel","power bi","figma",
  "machine learning","data analysis","rest api","testing","linux","next.js"
];
function extractSkills(text = "") {
  const normalized = text.toLowerCase();
  return SKILL_TERMS.filter(skill => normalized.includes(skill.toLowerCase()));
}
module.exports = { extractSkills, SKILL_TERMS };
