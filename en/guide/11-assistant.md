# 11. The assistant (hosted edition, members)

In the hosted edition at [futurethinkingstudio.coachsteff.live](https://futurethinkingstudio.coachsteff.live),
members on a **Leverage** or **Leap** plan get an assistant that thinks along with you at every step: your causal
loop diagram, your scenarios, the wind tunnel and your presentation. It answers questions about your model, and
when you ask it to, it also makes changes in your model for you. Learn members and visitors who are not signed in
have no assistant, and neither does the community edition.

## Open and close it

When you are signed in with a plan that includes the assistant, a narrow **Assistant** strip appears at the right
edge of every step. Click it to open the panel; the button at the top right of the panel folds it away again. The
studio remembers whether it was open while the tab stays open. While you present full screen the assistant stays
out of the way.

![The assistant panel open beside the Models step: an introduction that says to ask a question about the model or ask the assistant to do something, such as add a variable, draw a causal link, simulate or set up scenarios, all of which can be undone. In the box at the bottom a request is typed: Add a variable called Burnout risk and link it to Team workload.](../../images/hosted-assistant.png)

## Ask a question

Type your question in the box at the bottom and send it. The assistant **reads your current model**, including what
is on your screen: the step you are on and what is selected or shown there. Good questions are about your own
model:

- Which feedback loops do you see, and which one dominates?
- Which variable is missing to explain this behaviour?
- Does this causal link hold, and is its polarity right?
- Why does this strategy come out fragile in the wind tunnel?
- How could I tell this loop's story in the presentation?

The assistant also knows how the studio works: every step and screen, where each button is, how the studio calculates, and which actions it can take itself. So it can tell you where to find something, explain why a simulation behaves as it does, and say plainly when something is out of its reach, such as uploading a file or looking something up on the web.

## Ask it to do something

The assistant can do in your model what you can do yourself. It **coaches by default**: when you ask a question,
it answers and leaves your model alone. It acts only when you plainly ask for a change, for example:

- *Add a variable called Burnout risk.*
- *Draw a causal link from Team workload to Burnout risk, same direction, with a delay.*
- *Name loop R1 "Growth engine".*
- *Run a simulation with a pulse of 20 on Marketing push in month 6.*
- *Set up the scenario matrix with AI adoption and client budgets as the two uncertainties.*

What it can do:

- **Variables and causal links**: add, rename or delete variables and causal links, and set a link's polarity,
  strength and delay.
- **Comments and framing**: add comments, and set the framing of the model (title, description, research
  question, system boundary, time horizon and time unit).
- **Feedback loops**: name loops.
- **Simulate**: run a simulation, also with pulses.
- **Scenarios and the wind tunnel**: set up the scenario matrix and strategies, and run the wind tunnel.
- **Models**: open a starter model or one of your saved models.
- **Export and settings**: export the model and change settings.

While it works, the chat shows a line such as *Working in your model (2 changes so far)…*. When it is done, a line
says how many changes it made, such as *Changes to your model: 3. Undo with ⌘Z or the undo arrow.*

## Undo what the assistant did

**Each change the assistant makes is one undo step.** Press `Cmd`/`Ctrl` + `Z`, or click the undo arrow in the
toolbar of the Models step, once for every change you want to take back. A request that made three changes takes
three undo steps to reverse completely. Redo works as usual.

Changes to your saved models under Projects, such as deleting a saved model, are not part of undo, just as when you
make them yourself. Ask for those only when you mean them.

## The conversation

- The conversation stays while you move between steps.
- **New conversation** (the icon at the top of the panel) starts afresh.
- Every model keeps its own conversation. Open another model and you see its conversation (or an empty one);
  come back and the earlier conversation is there again, also after a reload. The newest 200 messages per model are
  kept, in this browser only; a conversation never goes into the model, a file or a share link.
- Deleting a model also deletes its conversation.
- Signing out forgets every stored conversation.

## When something goes wrong

| Message | What it means |
|---|---|
| *The assistant comes with a Leverage or Leap plan.* | Your plan does not include the assistant. |
| *Many questions in a short time. Please try again in a moment.* | Too many questions at once; wait a moment. |
| *Something went wrong. Please try again.* | Another error, often a lost connection. |

The assistant is a thinking partner, not an authority. Check its suggestions and its changes against the structure
of your model and the knowledge of the people in the room.

<!-- TODO screenshot: the assistant panel after it made changes, showing the line "Changes to your model: N. Undo
with ⌘Z or the undo arrow." Take it on the live hosted site as a Leap member; the dev mock replies in Dutch test
text and cannot show a clean answer. Save it as images/hosted-assistant-changes.png and place it under "Ask it to
do something". -->

---

Previous: [Settings](10-settings.md) · Next: [Scenario thinking](scenario-thinking.md)
