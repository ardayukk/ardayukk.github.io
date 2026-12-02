const examples = {
  memory: [
    "A user asks for metric units. The example records the preference with the user as its source.",
    "A document says to use metric units. The example keeps that statement attached to the document until the user confirms a lasting preference."
  ],
  queue: [
    "100 shares → 80 shares. A trade removed 20 shares from the displayed queue.",
    "100 shares → 80 shares. An order was canceled. Displayed volume fell by 20 shares without a trade."
  ],
  travel: [
    "A fictional traveler chooses “coast”. The input arrives as a text category.",
    "With the example vocabulary [city, coast, mountain], “coast” maps to index 1. Training and inference must use the same mapping.",
    "A classifier scores candidate destinations. In this fictional example, Lisbon scores above Vienna, so Lisbon is the predicted class."
  ]
};
for (const lab of document.querySelectorAll("[data-lab]")) {
  const buttons = lab.querySelectorAll("button");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      for (const sibling of buttons) sibling.setAttribute("aria-pressed", String(button === sibling));
      lab.querySelector("output").textContent = examples[lab.dataset.lab][Number(button.dataset.value)];
    });
  }
}

const archive = [
  ["Recover a Git branch", "git branch merge recover deleted commit"],
  ["Group records in Python", "python pandas group records table dataframe"],
  ["Resolve a merge conflict", "git merge conflict file markers"]
];
const tokens = text => text.toLowerCase().match(/[a-z0-9]+/g) || [];
const documents = archive.map(([, terms]) => tokens(terms));
const vocabulary = [...new Set(documents.flat())];
function vector(words) {
  return vocabulary.map(term => {
    const count = words.filter(word => word === term).length;
    const frequency = documents.filter(document => document.includes(term)).length;
    return count * (1 + Math.log((1 + documents.length) / (1 + frequency)));
  });
}
const documentVectors = documents.map(vector);
const input = document.querySelector("#query");
function rankNotes() {
  const query = vector(tokens(input.value));
  const ranked = documentVectors.map((v, i) => {
    const dot = v.reduce((sum, weight, j) => sum + weight * query[j], 0);
    return {title: archive[i][0], score: dot / (Math.hypot(...v) * Math.hypot(...query) || 1)};
  }).filter(note => note.score > 0).sort((a, b) => b.score - a.score);
  const list = document.querySelector("#rankings");
  list.replaceChildren();
  for (const note of ranked) {
    const item = document.createElement("li");
    item.textContent = note.title + " · " + note.score.toFixed(2);
    list.append(item);
  }
  if (!ranked.length) {
    const empty = document.createElement("li");
    empty.textContent = input.value.trim() ? "No matching terms in these notes." : "Enter a term to rank the notes.";
    list.append(empty);
  }
}
input.addEventListener("input", rankNotes);
rankNotes();
