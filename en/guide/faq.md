# FAQ and troubleshooting

## Getting started

**How do I switch the studio to Dutch or French?**
Click **NL** or **FR** in the top bar, or choose it under **Settings > Language**. The studio starts in English the
first time you open it in a browser and remembers your choice after that.

**The model I opened is still in English after I switched to Dutch.**
Starter models load in the language of the interface at the moment you open them; after that the words are
yours. Open the starter again from **Projects > Starter models** to get it in the new language. (This gives you a
new copy; your earlier one stays in My models.)

**Do I need an account?**
No. The community edition has no accounts at all. The hosted edition works without an account too, but then your
model lasts only as long as the browser tab. See [Projects](02-projects.md#my-models-in-the-hosted-edition).

## Saving and finding models

**Where is my model? I did not save it.**
In the community edition everything is kept automatically in your browser: look under **Projects > My models** or
in the sidebar's **Recent** list. In the hosted edition, signed-in members find their models under **Projects** and
in **Share > Open from my models**.

**I see several copies of the same starter in My models.**
Every time you open a starter, a share link or a file, the studio makes a new entry, so your earlier work is never
overwritten. Delete the copies you do not need with the bin on each model.

**My models are gone.**
In the community edition models live in this browser on this computer. They are not visible in another browser,
on another computer or in a private window, and clearing the browser's site data removes them. Save models you
care about as a file with **Share > Save as file**. In the hosted edition without an account, the model is gone
once you close the tab: sign in to keep models.

**How do I move a model to another computer?**
Save it as a file (**Share > Save as file**) and open it on the other computer with **Share > Open file**, or copy
a share link. Hosted members simply sign in on the other computer.

**Can I undo a mistake?**
On the Models step, use **Undo** and **Redo** in the toolbar, or `Cmd`/`Ctrl` + `Z` and `Cmd`/`Ctrl` + `Shift` +
`Z`. Undo also covers changes made on other steps, such as deleting the scenario matrix. Deleting a model under
Projects cannot be undone. In the hosted edition, every change the assistant makes is one undo step too (see
[The assistant](11-assistant.md#undo-what-the-assistant-did)).

## Sharing in a workshop

**Participants cannot open my QR code or share link.**
If the studio runs on your own computer (`localhost`), only that computer can open the address; the QR dialog
warns about this. Use the hosted edition or host the studio on a public address (see the
[installation guide](../installation.md#host-it-yourself)).

**The QR code does not scan.**
A QR code of *this model as it is now* holds the whole model and gets dense. Choose the **Starter model** option if
the model came from a starter, make the code larger on the projector, or share the link instead. A very large
model does not fit in a QR code at all; the dialog says so.

**A share link says it could not be opened.**
The link was probably not copied in full. The studio keeps the model that was open. Ask for the link again, or for
the model file.

**If a participant changes the model, does my copy change?**
No. Share links, QR codes and files give everyone their own copy.

## Building the model

**Why does my loop not appear?**
A feedback loop appears only when a chain of causal links returns to its starting point, following the direction
of the arrows. Check that every arrow points the right way. The studio finds loops of up to seven variables and
shows at most 24 loops, shortest first; a longer loop is not marked. Keep in mind that a policy or exogenous
variable is meant to be set from outside the system, so a loop through one usually means its type should be
*Endogenous*.

**Nothing moves when I press Simulate.**
A model with every variable at 50, as today, is at rest: no cause pushes anything. **Push** in the run controls
lights up: press its **Up** or **Down** arrow, set a policy variable above or below 50, or give a variable a pulse
during the run, and the loops start to work. See [Give it a push](04-simulate.md#give-it-a-push).

**My reinforcing loop does not grow.**
A loop of plain variables (levels) grows as soon as something pushes it away from 50, as today; see the question
above. A loop in which every variable has a unit or a formula has no memory: it moves only through a pulse or a
change from outside. If something in the loop accumulates, such as clients, cash or knowledge, make that variable
a stock. The loop panel warns about this.

**My reinforcing loop stops at 100.**
That is the top of the index: a variable without a unit stops at 100, like a glass that is full. If it should keep
growing, for example a stock that keeps piling up, tick **Can exceed 100%** under its start slider, or give it a unit.

**A variable grows without limit.**
That is correct behaviour for a dominant reinforcing loop through a stock with a unit, or an index allowed above
100: the studio adds no limits of its own. Add the balancing loop that would slow it in reality, or set a maximum
under ƒx.

**Is a link with an opposite polarity bad?**
No. Same and opposite describe the direction of change only: *more workload, less quality* is opposite, *more
marketing, more clients* is same. Whether an effect is desirable is a separate question, which you answer with
performance indicators.

**Why can I not pick a kind (level, stock or auxiliary) for this variable?**
Kind is only for endogenous variables. Policy and exogenous variables are set from outside the system.

**Why does the kind say Level for one variable and Auxiliary for another?**
A plain variable, without a unit or formula, is a level: it moves gradually between 0 and 100. Give it a unit or a
formula behind ƒx and it becomes an auxiliary, which follows the exact rule of system dynamics. Either way you can
choose **Stock** instead. See [Models](03-models.md#kind-level-stock-or-auxiliary).

**My formula shows an error.**
Use the names as on the canvas, in square brackets when they contain spaces, and draw an arrow from every variable
the formula uses into this one first. The panel names the problem. See
[Models](03-models.md#formulas).

## Simulating

**Predict first is not there.**
It appears only before a run starts. Press **Pause** and **Start over** (↺) in the simulation panel.

**The pulse buttons are greyed out.**
The run has reached the end of the time horizon. Press **Start over**.

**The lines in the chart are hard to compare.**
With the **Automatic** range every line has its own scale. Switch to **Zoomed** or **Full** for one shared axis.
See [Simulate](04-simulate.md#chart-ranges).

**Can I use the studio on an iPad?**
Yes, in Safari, upright or sideways, by touch alone. See [On a tablet](03-models.md#on-a-tablet).

**A share link from a colleague says it is broken.**
A link made by version 0.9.0 or later does not open in an older studio. Make sure both of you use the same
version, or send the model file instead.

**A model I saved earlier behaves differently since version 0.8.0.**
If it has delayed links, that is expected. A delayed link now starts empty: its effect arrives only after the
delay, as an order still has to be delivered. Before 0.8.0 its effect arrived at once. See
[Delay](03-models.md#delay).

**The dominance strip shows R1+R2.**
Those loops are tied: they drive the behaviour about equally hard, as two mirror-image actors each with their own
growth loop do. See [The loop dominance strip](04-simulate.md#the-loop-dominance-strip).

**Is the simulation a forecast?**
No. It shows what your assumptions imply over time. Change an assumption and the behaviour changes with it.

## Scenarios and wind tunnel

**The Scenarios step says I need exogenous variables.**
A scenario matrix needs two critical uncertainties, each carried by an exogenous variable. Set two variables'
type to *Exogenous* on the Models step.

**The wind tunnel asks for performance indicators.**
Mark at least one variable *Higher is better* or *Lower is better* on the Models step.

**I cannot add a strategy.**
The wind tunnel holds up to four strategies. A strategy also needs at least one policy variable to set.

## Display and export

**The text is too small on the projector.**
Choose **Larger** under **Settings > Appearance > Text size**, or zoom the canvas.

**My exported image has a dark background on my slide.**
Exports have a transparent background and light colours by default. On a dark slide, Leverage and Leap members can
switch to dark colours under **Settings > Exporting images** in the hosted edition.

**Can I remove the copyright line from an exported image?**
In the hosted edition, Leverage and Leap members can switch it off under **Settings > Exporting images**. In all
other cases images carry the line *Future Thinking Studio © CoachSteff.live*.

## Running your own copy

**`npm run dev` stops with an error about the port.**
The studio always uses port 4110 and does not fall back to another one. Close whatever else uses that port, often
an earlier studio still running in another terminal, and start again.

**Which Node.js version do I need?**
Node.js 20 or later. See the [installation guide](../installation.md).

---

Previous: [Glossary](glossary.md) · Back to the [contents](../../README.md#contents)
