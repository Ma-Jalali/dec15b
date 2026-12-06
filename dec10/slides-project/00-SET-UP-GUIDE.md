# DEC 10 Slides project: how to set it up (for you, not for Claude)

This folder holds everything for a Claude Project that turns your original lesson PDFs (Weeks 6–10) into PowerPoint decks plus photocopiables.

## 1. Create the project
In Claude: Projects → New project → name it **DEC 10 Slides (Weeks 6–10)**.

## 2. Paste the instructions
Open `01-PROJECT-INSTRUCTIONS.md`, copy everything below the line, and paste it into the project's **Instructions** box.

## 3. Upload these as project knowledge (Files)
| File | What it gives Claude |
|---|---|
| `02-COURSE-CONTEXT.md` | The course, the students, Weeks 6–10 calendar, assessments, what may not change |
| `03-LESSON-FLOW.md` | The order of stages for each kind of section (reading, listening, speaking, writing, AST) |
| `04-SLIDE-BLUEPRINTS.md` | Every slide type, what goes on it, and the speaker-notes format |
| `05-DESIGN-LANGUAGE.md` | The design rules. **Fill this in first, see step 4** |
| `06-ACTIVITY-BANK.md` | Lead-ins, vocabulary checks, post-activities to choose from |
| `07-PHOTOCOPIABLES.md` | How the print sheets are designed and named |
| `08-QUALITY-CHECKLIST.md` | The check Claude runs before it gives you a deck |
| `../design/focus-on-vocabulary-2.md` | Academic word lists, for choosing words to pre-teach |
| `../design/essay-activator.md` | Phrase bank for speaking and writing language boxes |
| `../downloads/*.pdf` (the rubrics) | So post-activities point at how students are marked |
| **Your model PowerPoint** (`MODEL.pptx`) | The design Claude must copy. Name it exactly `MODEL.pptx` |

`09-PROMPTS.md` stays with you: it has the messages to send each time.

## 4. Bring the Inspire design across (one time)
I cannot see your *Inspire Upper Intermediate* project from here, so `05-DESIGN-LANGUAGE.md` has the structure ready but the exact colours, fonts and layouts are blank.
1. Open the Inspire project and send it **Prompt A** from `09-PROMPTS.md`. It writes out its own design rules.
2. Paste the answer into `05-DESIGN-LANGUAGE.md` under "Part 2", then upload the file.
3. Upload one finished Inspire deck as `MODEL.pptx`. If the two ever disagree, the model deck wins.

## 5. Make a deck
Start a new chat in the project, attach the lesson PDF (and Canvas screenshots or the booklet pages if you have them), and send **Prompt B**. Claude sends a short plan first; you say "go" or change it; then it builds the deck and the photocopiables.

## Tips
- One chat per lesson day. Long chats lose detail.
- Canvas pages are not in the PDF? Paste the text or attach screenshots. Claude is told never to guess Canvas wording.
- When a deck comes out exactly right, upload it to the project as a second model.
