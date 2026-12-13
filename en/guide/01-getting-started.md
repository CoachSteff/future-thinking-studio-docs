# 1. Getting started and the screen layout

Future Thinking Studio follows the steps of a systems thinking workshop. You frame a question, collect the driving
forces around it, draw a causal loop diagram, simulate it, look for the feedback loops that drive it, and then look ahead: which scenarios could
unfold, and which strategy holds up in all of them.

## Open the studio

- **Hosted edition:** go to [futurethinkingstudio.coachsteff.live](https://futurethinkingstudio.coachsteff.live).
- **Your own copy:** see the [installation guide](../installation.md).
- **In a workshop:** scan the QR code your trainer shows, or open the share link they post. You get your own copy
  of the model on your own device; nothing you change reaches anyone else.

The easiest way to explore is a starter model. Go to **Projects > Starter models** and click
**Agency growth & burnout**. It opens on the canvas straight away.

New to causal loop diagrams? Start with **Your first model** in the same folder: a short walkthrough that builds
one reinforcing loop, sets it going and then brakes it. See [Your first model](#your-first-model) below.

## The screen

![The studio with the Agency growth & burnout starter open on the Models step: the sidebar on the left, the top bar, the canvas with variables and causal links in the middle, and the side panel on the right.](../../images/layout-overview.png)

The screen has four parts.

### The sidebar (left)

From top to bottom:

- The logo, with the **Collapse sidebar** button beside it. It folds the sidebar into a narrow rail of icons,
  which leaves more room for the canvas.
- **New model** opens an empty canvas.
- **Projects** holds your own models and the starter models. See [Projects](02-projects.md).
- The five **steps** that work on the open model:
  - **Driving forces**: the forces from outside the system, on a STEEP radar. See [Driving forces](driving-forces.md).
  - **Models**: the causal loop diagram and the simulation. See [Models](03-models.md) and [Simulate](04-simulate.md).
  - **Scenarios**: a scenario matrix of four futures. See [Scenarios](06-scenarios.md).
  - **Wind tunnel**: test strategies in every scenario. See [Wind tunnel](07-wind-tunnel.md).
  - **Presentation**: tell the model's whole story to a group, from driving forces to a conclusion. See
    [Presentation](08-presentation.md).
- **Recent** lists the models you opened or changed last, up to eight. A dot marks the model that is open now.
  Click one to open it.
- **Documentation** at the bottom opens this guide in a new tab.
- **Settings** under it. See [Settings](10-settings.md).

![The sidebar folded into a narrow rail of icons, leaving more room for the canvas.](../../images/layout-sidebar-collapsed.png)

In the rail, hover over an icon to see the name and purpose of each step. The logo at the top becomes the
**Expand sidebar** button when you hover over it; click it to open the sidebar again. The studio remembers your choice. On a narrow screen the labels fold away by
themselves and the Recent list is hidden.

### The top bar

- On the Models step: the **title** of the open model and its **description**. On the other steps: the name of
  the step and what it is for.
- **Share**: save, open, export and share the model. See [The Share menu](09-share.md).
- **NL / EN / FR**: the language of the interface.
- **System / Light / Dark**: the appearance. *System* follows your computer's setting.
- In the hosted edition: **Sign in**, or your avatar when you are signed in.

### The canvas (middle)

The canvas holds the causal loop diagram. Above it sits a toolbar with **Variable**, **Comment**, **Undo** and
**Redo**; below it, the zoom controls and the **Simulate** button. See [Models](03-models.md).

### The side panel with help (right)

The side panel shows whatever you are working on:

- With nothing selected: **Your model**, the framing of the model (title, research question, time horizon,
  system boundary, description), followed by a list of every feedback loop and system archetype.
- With a variable, causal link, comment or feedback loop selected: its settings. Close it with **×** or press
  `Esc`.

The bottom part of the panel is the **help**. It follows what you select, on every step. On Models it explains the
selected variable (a stock, a flow, or its role as policy or exogenous variable), the selected link (**same** or
**opposite**), the selected feedback loop (reinforcing R or balancing B) or the selected comment. With nothing
selected it explains the step. Click a field in the panel, such as *Stock*, *Polarity* or *Performance indicator*,
and the help explains that field instead.

The other steps have a help box too: at the foot of the side panel on Scenarios, in a column on the right on
Wind tunnel, and on the page of Projects and Presentation. It explains the item you last clicked, or the step.

On a wide screen, the **Collapse panel** button at the top right of the panel folds it into a narrow strip with a
vertical label: *Properties*, or the type of the selected item. Click the strip to open the panel again. The
studio remembers your choice in the browser.

![The side panel folded into a narrow strip on the right, with the vertical label Variable, leaving more room for the canvas.](../../images/layout-panel-folded.png)

On a small screen the side panel only appears when something is selected. On a phone, and on an iPad held upright,
the panel of a selected variable, link, loop or comment opens as a **bottom sheet** over the lower part of the
canvas, and the canvas moves so the selected card and the cards it links to stay in view above the sheet. Close the
sheet with its close button, by swiping down on its top edge, by tapping an empty spot on the canvas, or with `Esc`.

## A first tour in five minutes

1. Open **Projects > Starter models > Agency growth & burnout**.
2. On **Models**, click a variable such as *Active clients* and read the side panel and its help.
3. Click the orange **R1** marker on the canvas to read about that feedback loop.
4. Press **Simulate** under the canvas and watch the behaviour-over-time chart.
5. Open **Scenarios** and **Wind tunnel** to see four futures and three strategies tested in them.

## Your first model

**Projects > Starter models > Your first model** is a guided first model in four steps. Open it, then go to
**Presentation**: the Steps panel tells you what to do at each step, while you do it on **Models**.

![The fourth step of Your first model on the Presentation step: Customers and Word of mouth in a reinforcing loop R1, Market saturation below them, and the step's text, Add a brake.](../../images/first-model-walkthrough.png)

1. **Two variables, one loop.** *Customers* and *Word of mouth*, each with an arrow to the other. More customers
   bring more word of mouth, which brings more customers: a reinforcing loop, **R1**. To draw your own, double-click
   the canvas to add a variable and drag from its bullet to another variable.
2. **Give it a push.** Press **Simulate**. Both variables start at 50, as today, where nothing pushes, so the lines stay flat
   and the studio offers **Give it a push**. Push *Customers* **Up**.
3. **Read the curve.** Each month adds more than the month before: exponential growth, the signature of a
   reinforcing loop. Word of mouth reaches the top of its scale a little after month 12, Customers a little later.
4. **Add a brake.** Draw an arrow from *Market saturation* to *Customers* and set its **Effect** to **Limits** (⊣).
   A balancing loop, **B1**, appears. Push again: growth slows and levels off near 70, the market's edge.

![Your first model after a push: the reinforcing loop R1 on the canvas and, below it, Customers and Word of mouth climbing ever faster until they reach the top of the scale after month 12.](../../images/first-model-push.png)

The model runs four times slower than a new model would (its **Pace** is set for a run of 6 months), so the loop
has room to show its curve on a 24-month chart. The note under the chart says so, with **Normal speed** to undo it.
See [When a loop hits the top early](reading-a-simulation.md#when-a-loop-hits-the-top-early).

---

Next: [Projects](02-projects.md)
