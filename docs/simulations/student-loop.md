# Student Contribution Simulation

This file records the launch loop as if two students contributed through pull requests.

## Base Repo

The repo starts with:

- A GitHub-rendered homepage
- Erie High School as the pilot
- Algebra 2 as the first live course
- Gemini prompts
- Templates
- Contribution rules
- A static site in `site/`

## Simulated PR 1

Student: Maya

Topic: Algebra 2 Unit 3, quadratic functions

Action: Maya uses the study-guide prompt with rough class notes about vertex form, factoring, graphing, and the discriminant. She submits a study guide.

Merge result: Merged in commit history as branch `student-maya-quadratics`. Adds `unit-3-quadratics-study-guide.md` and updates the course index and site manifest.

## Simulated PR 2

Student: Jordan

Topic: Algebra 2 Unit 3, quadratic functions

Action: Jordan studies Maya's guide, notices the folder needs faster review material, then contributes flashcards and a short practice quiz using the same topic.

Merge result: Merged in commit history as branch `student-jordan-quadratics-review`. Adds `unit-3-quadratics-flashcards.md` and `unit-3-quadratics-practice-quiz.md`, then updates the course index and site manifest.
