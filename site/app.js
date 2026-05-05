const content = window.STUDYREPO_CONTENT || [];
const cards = document.querySelector("#cards");
const searchInput = document.querySelector("#search");
const typeFilter = document.querySelector("#type-filter");
const courseFilter = document.querySelector("#course-filter");
const pageCount = document.querySelector("#page-count");
const courseCount = document.querySelector("#course-count");
const typeCount = document.querySelector("#type-count");
const createType = document.querySelector("#create-type");
const createCustomType = document.querySelector("#create-custom-type");
const createTitle = document.querySelector("#create-title-input");
const createSchool = document.querySelector("#create-school");
const createSubject = document.querySelector("#create-subject");
const createCourse = document.querySelector("#create-course");
const createNotes = document.querySelector("#create-notes");
const suggestedPath = document.querySelector("#suggested-path");
const generatedPrompt = document.querySelector("#generated-prompt");

pageCount.textContent = String(content.length);
courseCount.textContent = String(new Set(content.map((item) => `${item.schoolSlug}/${item.courseSlug}`)).size);
typeCount.textContent = String(new Set(content.map((item) => item.type)).size);

const types = [...new Set(content.map((item) => item.type))].sort();
for (const type of types) {
  const option = document.createElement("option");
  option.value = type;
  option.textContent = type;
  typeFilter.append(option);
}

const courses = [...new Set(content.map((item) => item.course))].sort();
for (const course of courses) {
  const option = document.createElement("option");
  option.value = course;
  option.textContent = course;
  courseFilter.append(option);
}

function matches(item) {
  const query = searchInput.value.trim().toLowerCase();
  const type = typeFilter.value;
  const course = courseFilter.value;
  const haystack = [
    item.school,
    item.subject,
    item.course,
    item.title,
    item.type,
    item.unit,
    item.summary,
  ].join(" ").toLowerCase();

  return (
    (!query || haystack.includes(query)) &&
    (!type || item.type === type) &&
    (!course || item.course === course)
  );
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
    const pillClass = item.type.toLowerCase().replaceAll(" ", "-");
    card.innerHTML = `
      <span class="pill ${pillClass}">${item.type}</span>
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
courseFilter.addEventListener("change", render);
render();

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function updateCreator() {
  const type = createCustomType.value.trim() || createType.value;
  const title = createTitle.value.trim() || `New ${type}`;
  const school = createSchool.value.trim() || "Your School";
  const subject = createSubject.value.trim() || "Your Subject";
  const course = createCourse.value.trim() || "Your Course";
  const notes = createNotes.value.trim() || "[paste your notes, topics, examples, or quiz ideas here]";
  const schoolSlug = slugify(school) || "your-school";
  const subjectSlug = slugify(subject) || "your-subject";
  const courseSlug = slugify(course) || "your-course";
  const fileSlug = slugify(title) || `new-${slugify(type)}`;

  suggestedPath.textContent = `schools/${schoolSlug}/${subjectSlug}/${courseSlug}/${fileSlug}.md`;
  generatedPrompt.value = `You are helping create student-made study content for a GitHub study commons.

Create a clean Markdown page from the notes below.

Content type: ${type}
Title: ${title}
School: ${school}
Subject: ${subject}
Course: ${course}

Requirements:
- Make it useful for high school students who are trying to study.
- Use clear headings and short sections.
- Include examples, checks for understanding, or practice questions when they fit this content type.
- Put answers or explanations near the end when you include questions.
- Do not include personal information, teacher gossip, copyrighted worksheets, real test questions, answer keys, or active homework answers.
- Do not claim this is official school material.
- Keep the result in Markdown.

Notes:
${notes}`;
}

for (const field of [createType, createCustomType, createTitle, createSchool, createSubject, createCourse, createNotes]) {
  field.addEventListener("input", updateCreator);
  field.addEventListener("change", updateCreator);
}

updateCreator();
