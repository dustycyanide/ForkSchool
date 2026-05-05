# Open Source Inspiration

Research date: 2026-05-04

## Useful Patterns To Borrow

### Hextra

Source: https://hofens.github.io/

Hextra is a Markdown-first Hugo theme for docs and static websites. The useful pattern for StudyRepo is not the full Hugo setup; it is the product shape: prominent search, compact navigation, Markdown as the authoring surface, and GitHub Pages-friendly publishing.

Borrowed direction:

- Keep StudyRepo readable as plain GitHub Markdown.
- Make search and browse the main website action.
- Avoid requiring Node, accounts, databases, or a hosted backend.

### eLeMentS

Source: https://elementslms.github.io/

eLeMentS is a Jekyll-based learning-management template that targets static hosts like GitHub Pages. It validates the idea that course material can live in a repo and still feel like a learning environment.

Borrowed direction:

- Treat folders as lightweight courses.
- Keep contribution friction low with Markdown templates.
- Leave room for richer static-site features later without making them required for the MVP.

### ClassQuiz

Source: https://github.com/mawoka-myblock/ClassQuiz

ClassQuiz is an open-source quiz platform with a more playful student-facing loop than a traditional LMS. It is too heavy for the current StudyRepo constraint, but the quiz-first energy is useful.

Borrowed direction:

- Give practice quizzes equal visual weight with study guides.
- Use student-friendly labels and a faster, less institutional tone.
- Keep the product loop visible: create, study, contribute.

### ClassroomIO

Source: https://github.com/classroomio/classroomio

ClassroomIO is a full open-source education platform and a polished reference point for educational SaaS structure. For StudyRepo, the important lesson is what not to copy yet: dashboards, auth, and LMS complexity would work against GitHub-native distribution.

Borrowed direction:

- Use polish and clear hierarchy from education platforms.
- Do not adopt the platform architecture for the MVP.
- Keep GitHub itself as the collaboration layer.

## Current Design Direction

The static site now uses a more student-focused landing experience:

- A visual hero instead of a plain status panel.
- Immediate Algebra 2, prompt, quiz, and flashcard paths.
- A compact signal strip for repo status and star ask.
- A search-first content browser.
- A visible four-step contribution loop.

The next useful iteration is to make each course page feel alive by adding course-level landing pages with recent additions, common tests/finals sections, and contribution prompts specific to that course.
