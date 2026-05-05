## Open Educational Content Sources

ForkSchool is intended to be non-commercial, so Creative Commons licenses with NonCommercial terms can be considered. Keep attribution and license metadata with every imported or adapted resource.

Recommended sources to evaluate for site content:

| Source | Content | License / reuse notes | Suggested use |
| --- | --- | --- | --- |
| [OpenStax](https://openstax.org/) | Peer-reviewed textbooks, mostly high school AP, college intro, and college-level subjects | Most books are CC BY 4.0; some series use CC BY-NC-SA 4.0. Confirm per book. | Best first source for reusable textbook-style content. |
| [LibreTexts](https://libretexts.org/) | Large OER library across math, science, humanities, social science, statistics, business, and workforce topics | Uses open licenses including Creative Commons, public domain, GNU GPL, and similar. Confirm per page. | Strong source for modular readings and reference pages. |
| [CK-12](https://www.ck12.org/) | K-12 FlexBooks, practice, simulations, and standards-aligned science/math resources | Creative Commons Attribution-NonCommercial 3.0 / CK-12 curriculum terms. Confirm exact resource terms. | Strong fit for K-12 math and science baseline content. |
| [Khan Academy](https://www.khanacademy.org/) | Videos, exercises, explanations, and course sequences | Most content is CC BY-NC-SA, with partner exceptions. Do not assume all content is reusable. | Useful for linked or selectively adapted explanations and practice references. |
| [MIT OpenCourseWare](https://ocw.mit.edu/) | Course materials, notes, assignments, exams, and videos from MIT courses | Creative Commons license, generally noncommercial/sharealike. Confirm per course. | Useful for advanced STEM and computer science tracks. |
| [OER Commons](https://oercommons.org/) | Searchable index of open educational resources by grade, subject, material type, standards, and reuse conditions | Aggregates many sources with varying licenses. Use filters for remix/reuse conditions. | Discovery tool for K-12 lessons, activities, and standards-aligned resources. |
| [CommonLit 360](https://www.commonlit.org/en/commonlit-360) | ELA curriculum, units, lessons, and related materials | CommonLit-created lesson components are CC BY-NC-SA 4.0; third-party reading passages may have separate restrictions. | Useful for ELA structure and lesson components, with careful license tracking. |
| [Saylor](https://www.saylor.org/open/) | Self-paced course structures, outcomes, and original learning resources | Saylor-created structure and original content are generally CC BY, but courses include mixed third-party materials and final exams are not reusable. | Useful for course outlines and learning outcome scaffolding. |
| [PhET](https://phet.colorado.edu/) | Interactive math and science simulations | OER with resource-specific licensing; source code has separate open-source licenses. Confirm current terms per simulation. | Good for interactive science/math enrichment links or embeds. |

Content import rules:

1. Record source URL, provider, title, author if available, license, license URL, attribution text, and whether the resource was modified.
2. Preserve ShareAlike requirements when adapting CC BY-SA or CC BY-NC-SA content.
3. Avoid importing resources with unclear, missing, or conflicting license terms.
4. Separate third-party passages, images, videos, and assessments from original lesson text when a provider mixes license types.
5. Prefer linking over copying when the license is unclear or when the resource is large, interactive, or frequently updated.

We are building the below.

If you aren't given a specific task, look through the project and determine what can be done next.

Here's the original idea for this project. 

<idea> 

## Captured idea: a GitHub-native student study network powered by Gemini

### Working title

**StudyRepo**
Alternative names: **ClassFork**, **StarStudy**, **SchoolStack**, **RepoNotes**, **Gemini Study Commons**

### One-liner

A GitHub-first, Gemini-assisted study website where high school students turn their class notes into polished study guides, quizzes, flashcards, and course pages, then contribute them back through pull requests so each school builds its own shared learning repo.

---

## Core insight

At some high schools, the school iPads are locked down so heavily that students cannot access much of the normal internet. But **GitHub and Gemini are still available**.

Students are already adapting to that constraint. They are “vibe coding” little apps, putting them in GitHub repos, and sharing GitHub links with friends.

The opportunity is to meet them inside that constraint.

Instead of students each starting from scratch and making random one-off apps, you create a high-quality base repository that is already useful. It is a website, content system, and contribution workflow in one. Students can use Gemini to turn their own notes into useful study content, then submit that content back to the shared repo.

The developer provides the structure, polish, tooling, and rules.
The students provide the local knowledge, course-specific notes, and social distribution.

The return for you is simple: if the repo helps them, they star it.

---

## The basic product

A student opens or clones a GitHub repo on their school iPad. Inside the repo is a static website or GitHub-rendered knowledge base organized by school, subject, course, teacher/class period if appropriate, and unit.

The repo contains:

```text
/studyrepo
  /schools
    /erie-high
      /math
        /algebra-2
          /unit-1-functions.md
          /unit-2-polynomials.md
      /science
      /english
      /history
  /prompts
    make-study-guide.md
    make-quiz.md
    make-flashcards.md
    summarize-notes.md
    turn-notes-into-page.md
  /templates
    study-guide-template.md
    course-page-template.md
    unit-page-template.md
  /site
    index.html
    app.js
    styles.css
  CONTRIBUTING.md
  README.md
```

Students can browse existing content, copy a Gemini prompt, paste in their class notes, generate polished study material, add it to the correct folder, and create a pull request.

After the PR is merged, everyone else at that school benefits.

---

## User loop

The loop is the product.

1. **Student hears about the repo**

   A friend sends a GitHub link: “Yo, this has the Algebra 2 study guide.”

2. **Student opens the repo**

   They find their school, subject, and course.

3. **Student gets immediate value**

   They use an existing study guide, quiz, flashcard set, or class summary.

4. **Student contributes**

   They paste their own rough notes into Gemini using one of the repo’s built-in prompts.

5. **Gemini turns notes into structured content**

   For example:

   * Study guide
   * Practice quiz
   * Flashcards
   * Unit summary
   * Vocabulary list
   * “Explain this like I’m in 9th grade”
   * Practice problems with answers
   * Finals review packet

6. **Student opens a pull request**

   The PR adds or improves content for their school/course.

7. **The repo gets better**

   The next student has more material and starts from a higher baseline.

8. **You ask for the star**

   The social contract is: “If this helped you, star the repo.”

The repo becomes more valuable as students contribute, and the star count becomes the visible signal of traction.

---

## Why this is interesting

This is not just “students using AI to make notes.”

The interesting part is the constraint.

The school blocks almost everything, but GitHub and Gemini remain usable. So the product is not a normal website, app store app, Discord, or SaaS tool. It is a **GitHub-native educational network**.

That means the distribution channel, hosting layer, collaboration layer, and social proof layer are all inside GitHub.

GitHub is the platform.
Gemini is the content engine.
Students are the local operators.
Stars are the currency.

---

## The Facebook-like launch strategy

The rollout is school-by-school.

You do not try to build a generic study website for everyone at once. You seed it at one school, probably Erie High School, with enough useful material that the first few students get real value immediately.

Then the repo grows inside that school.

Once a school has enough content, students from that school have a reason to share it. The product becomes locally relevant because it contains their classes, their subjects, their assignments, their terminology, and their study needs.

Then another school can be added as a folder or fork:

```text
/schools
  /erie-high
  /boulder-high
  /monarch-high
  /legacy-high
```

Each school can feel like its own mini-community while still contributing to the same larger repo.

---

## The student value proposition

For students:

> “Stop starting from scratch. Use the repo your classmates are building. Find study guides, quizzes, notes, and review sheets for your actual classes. Add your notes with Gemini and help make the repo better.”

The immediate benefits:

* They get better study materials than they could make alone.
* They can use tools that are not blocked.
* They can contribute without needing to be good developers.
* They learn GitHub basics in a practical way.
* They get social credit for helping classmates.
* They can reuse classmates’ materials before tests and finals.

---

## Your value proposition as the developer

Your role is not to create all the content. Your role is to create the system that makes student content useful.

You provide:

* The repo structure
* The static website
* The contribution rules
* The Gemini prompts
* The templates
* The PR workflow
* The quality bar
* The moderation rules
* The initial seed content
* The “star the repo” call to action

The students provide:

* Local class notes
* Study guide topics
* Course-specific details
* Corrections
* Distribution
* Social proof

You get:

* GitHub stars
* A visible open-source project
* A real user base
* A distribution wedge
* A portfolio project with traction
* Potential long-term expansion into educational tooling

---

## MVP version

The first version does not need to be complex.

The MVP could be a single public GitHub repo with:

1. A polished `README.md`
2. A simple static website or Markdown-based directory
3. A folder for one pilot school
4. A few starter subjects
5. A few high-quality example study guides
6. Gemini prompt templates
7. Clear contribution instructions
8. A PR checklist
9. A “star this repo if it helped you” message

The MVP should work even if no fancy build system runs.

A very practical version is:

* Markdown files render directly on GitHub.
* The home page is a `README.md`.
* Every school/course page is just Markdown.
* The website enhancement is optional.
* The repo itself is the product.

That matters because the school environment may block anything hosted outside GitHub, and iPads may make local development awkward. The safest version is one where students can get value just by opening the GitHub repo in the browser.

---

## Example contribution flow

A student has rough notes like:

> “Unit 3 was about quadratic functions. Vertex form is y=a(x-h)^2+k. h and k are vertex. Axis of symmetry x=h. We learned factoring, graphing, completing the square, discriminant tells number of solutions.”

They open the repo’s Gemini prompt:

```md
You are helping create a study guide for high school students.

Turn the notes below into a clean Markdown study guide.

Requirements:
- Use simple explanations.
- Include definitions.
- Include examples.
- Include common mistakes.
- Include 5 practice questions.
- Include answers at the end.
- Do not include personal information.
- Do not claim anything is official school material.
- Format the result as Markdown.

School: Erie High School
Subject: Math
Course: Algebra 2
Unit: Quadratic Functions

Notes:
[paste notes here]
```

Gemini outputs a polished page.

The student saves it as:

```text
schools/erie-high/math/algebra-2/unit-3-quadratics.md
```

Then they create a PR:

> “Added Algebra 2 Unit 3 quadratics study guide.”

The repo now has a new page for everyone.

---

## Content types students could create

The repo could support several repeatable content formats:

### Study guides

Good for tests, finals, and unit reviews.

### Flashcards

Markdown or JSON flashcards that can be rendered by the site.

### Practice quizzes

Questions, answers, explanations, and difficulty levels.

### “Explain it simply” pages

Useful when teachers’ notes are too dense.

### Vocabulary lists

Especially useful for biology, history, English, and world language classes.

### Formula sheets

Math, physics, chemistry, statistics.

### Essay prep pages

Thesis examples, outline templates, literary device reviews, rubric explanations.

### Finals review hubs

A course-level page that links to every unit.

### Class survival guides

Less about cheating, more about how to study for a class: “What to review before the first test,” “common confusing topics,” “resources that helped.”

---

## Important boundaries

This should be positioned as a **study and learning tool**, not a way to bypass school rules.

The repo should explicitly prohibit:

* Sharing answers to active homework
* Posting test questions from current or future exams
* Uploading copyrighted worksheets or textbooks
* Posting personal information about students or teachers
* Teacher gossip, harassment, or drama
* Anything that encourages cheating
* Anything private from school systems

The repo should say something like:

> This project is for student-created study materials, summaries, practice questions, and explanations. Do not upload private, copyrighted, or assessment-sensitive material. Do not post real test questions, answer keys, personal information, or anything that violates your school’s academic integrity rules.

That protects the project and makes it easier to defend as genuinely educational.

---

## Moderation and quality control

Because this involves high school students, the repo needs a clear review process.

Possible safeguards:

* PR template requiring students to confirm no personal/private/copyrighted material
* GitHub Actions checks for banned terms or obvious personal info patterns
* Maintainer review before merge
* Simple style guide
* Required folder naming convention
* “Unofficial student-created material” disclaimer
* No teacher names unless absolutely necessary, and probably avoid them entirely
* No student full names in content pages
* Encourage contributors to use GitHub handles only

A PR checklist might include:

```md
Before submitting this PR, confirm:

- [ ] This is my own summary or study material.
- [ ] I did not include real test questions or answer keys.
- [ ] I did not include private information.
- [ ] I did not upload copyrighted worksheets, textbook pages, or teacher materials.
- [ ] I used the correct school/course folder.
- [ ] I checked the page for obvious AI mistakes.
```

---

## The “ask” to students

The ask should be lightweight and aligned with the value they receive.

Not:

> “Pay me.”

Not:

> “Sign up for my platform.”

But:

> “If this helped you study, star the repo so more people can find it.”

That is a clean exchange.

Students get useful study materials.
You get GitHub stars and contribution activity.
The repo gets better.

---

## Possible README pitch

```md
# StudyRepo

A student-built study guide repo for high school classes.

School iPads block a lot of the internet, but GitHub and Gemini still work.
So we built a study system that lives entirely in GitHub.

Find your school. Pick your class. Use the notes, quizzes, flashcards, and study guides your classmates have contributed.

Want to add your own notes?
Use one of the Gemini prompts in `/prompts`, turn your notes into a clean study page, and open a pull request.

If this helps you, star the repo ⭐
```

---

## MVP launch plan for Erie High School

Start with one school and a few high-value classes.

A good first seed might be:

```text
/schools/erie-high
  /math
    /algebra-1
    /geometry
    /algebra-2
    /precalculus
  /science
    /biology
    /chemistry
    /physics
  /english
    /english-9
    /english-10
  /history
    /us-history
    /world-history
```

Seed each with maybe one useful page, even if it is generic:

* “How to use this course folder”
* “Finals review template”
* “How to create a study guide with Gemini”
* “Example unit page”
* “Practice quiz template”

Then recruit the first few students to add real notes.

The first goal is not hundreds of users. The first goal is to get one class folder that feels alive.

---

## Strongest version of the idea

The strongest version is not “I make a better website than students.”

It is:

> “Students are already using GitHub and Gemini because those are the tools left available to them. I can create the open-source structure that turns their scattered AI-generated projects into a shared, compounding study network.”

That framing is powerful because the product turns a limitation into a distribution advantage.

The school’s restrictions accidentally create a focused environment.
GitHub becomes the commons.
Gemini becomes the creation tool.
The repo becomes the school’s unofficial study layer.
Stars become the reward.


</idea>
