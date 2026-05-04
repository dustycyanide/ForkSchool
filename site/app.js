const content = window.STUDYREPO_CONTENT || [];
const cards = document.querySelector("#cards");
const searchInput = document.querySelector("#search");
const typeFilter = document.querySelector("#type-filter");
const pageCount = document.querySelector("#page-count");

pageCount.textContent = String(content.length);

const types = [...new Set(content.map((item) => item.type))].sort();
for (const type of types) {
  const option = document.createElement("option");
  option.value = type;
  option.textContent = type;
  typeFilter.append(option);
}

function matches(item) {
  const query = searchInput.value.trim().toLowerCase();
  const type = typeFilter.value;
  const haystack = [
    item.school,
    item.subject,
    item.course,
    item.title,
    item.type,
    item.unit,
    item.summary,
  ].join(" ").toLowerCase();

  return (!query || haystack.includes(query)) && (!type || item.type === type);
}

function render() {
  const visible = content.filter(matches);
  cards.innerHTML = "";

  if (visible.length === 0) {
    const empty = document.createElement("p");
    empty.className = "meta";
    empty.textContent = "No study pages match that search yet.";
    cards.append(empty);
    return;
  }

  for (const item of visible) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <span class="pill">${item.type}</span>
      <h3><a href="${item.path}">${item.title}</a></h3>
      <p class="meta">${item.school} / ${item.subject} / ${item.course}</p>
      <p>${item.summary}</p>
      <p class="meta">${item.unit}</p>
    `;
    cards.append(card);
  }
}

searchInput.addEventListener("input", render);
typeFilter.addEventListener("change", render);
render();

