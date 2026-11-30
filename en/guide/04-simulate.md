# 4. Simulate

A causal loop diagram describes structure. Simulating it shows the **behaviour over time** that structure
produces: growth, decline, equilibrium, overshoot, oscillation. You simulate on the Models step, under the canvas.

The simulation shows what your assumptions imply over the time horizon; it does not forecast. It follows one
rule, in two forms:

- **Plain variables are levels** from 0 to 100. Each cause pushes a level away from the middle (50), as far as
  the cause sits from its own middle, times the link's strength, and the level moves there with a lag of about
  2 time units. So a setting of 80 pushes its effects from the first month, a reinforcing loop fills up in an
  S-curve and then levels off near 100, a balancing loop settles (and swings for longer when it holds a delay),
  and a model with everything at 50 stays at rest until a pulse or a setting moves it.
- **Variables with a unit or formula** follow the exact stock-and-flow rule of system dynamics, as an auxiliary
  or a stock.

An index stops at 100 unless it may grow above 100 behind ƒx. Beyond that the engine adds no limits of its own: a
stock with a unit, or an index allowed above 100, keeps growing in a reinforcing loop until something in your
model stops it. See [Kind: level, stock or auxiliary](03-models.md#kind-level-stock-or-auxiliary).

## Run the simulation

Press **Simulate** under the canvas. The simulation panel opens and the run starts straight away.

![The simulation running at month 27 of 36: every card is filled from the bottom to its value, dots travel along the active links, and the behaviour-over-time chart under it shows Active clients rising, overshooting and settling, and Service quality dipping and recovering, with Team workload alongside. The loop dominance strip runs under the chart.](../../images/simulate-running.png)

While it runs:

- **Dots travel along the links** that carry a change at that moment, in the colour of the variable they leave.
- **Every card fills from the bottom** to its value, as a share of its scale, so you can read the state of the
  whole system on the canvas at a glance. The cards update their values as they fill and drain.
- The **behaviour-over-time chart** draws a line for every variable ticked *Show in the behaviour-over-time
  graph*, with its current value at the end of the line.
- The clock at the top right counts the time steps, for example *Month 29 of 36*.

The controls in the panel:

| Control | What it does |
|---|---|
| **Run / Pause** | Plays or pauses the run. The space bar does the same while the panel is open. |
| **1× / 2×** | The speed. |
| ↺ **Start over** | Back to the start of the time horizon. |
| **Automatic / Zoomed / Full** | The range of the vertical axis; see [Chart ranges](#chart-ranges). |
| ⌄ **Close the simulation** | Folds the panel away. |

You can keep editing while the panel is open: change a link or a starting value and the run follows your
model as it is now.

## Apply a pulse

A **pulse** is a sudden, temporary push to one variable during the run, to see how the system responds. Click a
variable on the canvas while the panel is open; its name appears in the panel with **− Decrease** and
**+ Increase**. Each click gives a pulse at the current moment of the run. Pulses are not possible once the run has
reached the end of the time horizon: press **Start over** first.

![The simulation paused at month 5 with Marketing push selected: the panel shows Marketing push with Decrease and Increase buttons.](../../images/simulate-pulse.png)

A pulse pushes a variable by 15 % of its scale. What happens next depends on its kind: a stock keeps the pulse,
a level carries on from there towards where its causes push it, and an auxiliary stays shifted for good. A pulse
is also the only way a policy variable or a constant exogenous variable changes during a run.

## Predict first

Predicting before you simulate is one of the best ways to learn: the gap between what you expected and what the
model does shows where your mental model differs from the structure you drew.

**Predict first** appears in the panel before a run starts, at time 0. If the run is already going, press
**Pause** and then **Start over**.

![The Predict first card: Which variable do you follow? set to Active clients, and five behaviour shapes to choose from: Growth, Decline, Equilibrium, Overshoot and collapse, Decline and recovery.](../../images/simulate-predict.png)

1. Choose **which variable you follow**. The list holds the endogenous variables.
2. Choose the behaviour you expect over the time horizon: **Growth**, **Decline**, **Equilibrium**, **Overshoot
   and collapse** or **Decline and recovery**.
3. Press **Simulate**. Or **Skip** to run without a prediction.

When the run ends, a card compares your prediction with the simulation: **Correctly predicted** or **Not what you
predicted**, with both shapes named. It then asks the question that leads to the next step: *which feedback loop
dominates, and when does dominance shift?* **Show the dominant loop** takes you there; **Start over** runs again.

![After the run: Correctly predicted. You predicted Overshoot and collapse. The simulation shows Overshoot and collapse. With buttons Start over and Show the dominant loop.](../../images/simulate-compare.png)

## Chart ranges

The three buttons above the chart set its vertical axis. The same choice is in **Settings > Charts** and is
remembered.

| Range | What it shows |
|---|---|
| **Automatic** | Every line gets its own range, so variables in very different units are all readable. The real values are shown at the lines. This is the default. |
| **Zoomed** | One shared axis, zoomed in on the range the variables actually use. Shapes are clearer and small changes look bigger. |
| **Full** | One shared axis from zero to high, and beyond when a line grows past it. Good for comparing levels honestly. |

![The finished run with the Full range: one shared vertical axis, with the lines for Team workload, Active clients and Service quality.](../../images/simulate-chart-full.png)

## The loop dominance strip

The coloured strip under the chart shows **which feedback loop dominates when**: at any moment one loop usually
drives the behaviour most strongly, and when dominance shifts, the behaviour changes too. Growth turning into
slowing down is often a reinforcing loop handing over to a balancing one. Hover over a segment to read the loop
and the period, such as *R1 Word of mouth: Month 1 to 9*.

The studio estimates dominance from the strength of the signals along each loop, following the Loops That Matter
method. See [Feedback loops](05-feedback-loops.md) for how to read the loops themselves.

---

Previous: [Models](03-models.md) · Next: [Feedback loops](05-feedback-loops.md)
