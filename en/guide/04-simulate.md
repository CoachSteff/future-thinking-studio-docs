# 4. Simulate

A causal loop diagram describes structure. Simulating it shows the **behaviour over time** that structure
produces: growth, decline, equilibrium, overshoot, oscillation. You simulate on the Models step, under the canvas.

The simulation shows what your assumptions imply over the time horizon; it does not forecast. It follows one
rule, in two forms:

- **Plain variables are levels** from 0 to 100. Each cause pushes a level away from 50, as today, as far as
  the cause sits from its own value of today, times the link's strength, and the level follows at once. Only stocks and
  delays (//) take time: in a loop without a stock, one level accumulates instead, by a quarter of its push per
  time unit. So a setting of 80 pushes its effects from the first month, a reinforcing loop grows faster and
  faster until it reaches 100, a balancing loop closes the gap to its goal without overshoot (and overshoots and
  swings when it holds a delay), and a model with everything at 50 stays at rest until a pulse, a disturbance
  test or a setting moves it.
- **Variables with a unit or formula** follow the exact stock-and-flow rule of system dynamics, as an auxiliary
  or a stock.

An index stops at 100 unless you tick **Can exceed 100%** for it, under the start slider in the variable's panel.
Beyond that the engine adds no limits of its own: a stock with a unit, or an index allowed above 100, keeps
growing in a reinforcing loop until something in your model stops it. To see where a model would go without any
limits, use [No limits](#no-limits). See [Kind: level, stock or auxiliary](03-models.md#kind-level-stock-or-auxiliary),
and [Reading a simulation](reading-a-simulation.md) for the shapes a run can take and how to read them.

## Run the simulation

Press **Simulate** under the canvas. The simulation panel opens and the run starts straight away.

![The simulation running at month 27 of 36: Active clients, a stock, shows its level as a ring and the other variables as a bar, dots travel along the active links, and the behaviour-over-time chart under it shows Active clients rising, overshooting and settling, and Service quality dipping and recovering, with Team workload alongside. The loop dominance strip runs under the chart.](../../images/simulate-running.png)

While it runs:

- **Dots travel along the links** that carry a change at that moment, in the colour of the variable they leave.
- **A stock shows its level as a ring** on its card, and **every other variable as a bar**, as a share of its
  scale, so you can read the state of the whole system on the canvas at a glance. The cards update their values as
  the ring and the bars grow and shrink.
- The **behaviour-over-time chart** draws a line for every variable ticked *Show in the behaviour-over-time
  graph*, with its current value at the end of the line.
- The **time reading** in the run controls says where the run is, in the model's own time unit, for example
  *Month 27 of 36*, or *Week 8 of 26* in a model that counts in weeks.

## The run controls

![The simulation panel paused at month 27 of 36. Its top row holds the close button, the title Behaviour over time, the range buttons Automatic, Zoomed and Full, the No limits and Expected curve boxes, and at the top right the Run button with two icons beside it, Enlarge the chart and Start over. The row below holds the pulse hint, Push with a variable list and up and down arrows, Test a disturbance, the time reading Month 27 of 36 and the speed 1×.](../../images/simulate-controls.png)

The top row of the panel holds the title and the switches for the chart; at its **top right** sit **Run**, and the
two icons **Enlarge the chart** and **Start over**. The row below holds what you do to the run.

| Control | What it does |
|---|---|
| ⌄ **Close the simulation** | Folds the panel away. |
| **Automatic / Zoomed / Full** | The range of the vertical axis; see [Chart ranges](#chart-ranges). |
| **No limits** | Lets every variable run past its limits; see [No limits](#no-limits). |
| **Expected curve** | Draws the textbook curve of the recognised archetype as a dotted line; see [Reading a simulation](reading-a-simulation.md). |
| **Run / Pause** | Plays or pauses the run. The space bar does the same while the panel is open. |
| ⤢ **Enlarge the chart** | Opens the chart large; see [The enlarged chart](#the-enlarged-chart). |
| ↺ **Start over** | Back to the start of the time horizon. |
| **Push** | Pushes one variable up or down now; see [Give it a push](#give-it-a-push). |
| **Test a disturbance** | Gives one variable a clean step at a moment you choose; see [the disturbance test](reading-a-simulation.md#the-disturbance-test). |
| **1× / 2×** | The speed. |

On a narrow screen the top row wraps, but Run and the two icons stay together at its right.

You can keep editing while the panel is open: change a link or a starting value and the run follows your
model as it is now.

## The enlarged chart

**Enlarge the chart**, the first icon beside **Run**, opens the same chart over the whole window, with the same
lines, legend and hover values. Its header shows the same time reading as the panel, such as *Month 27 of 36*, and
the time axis is labelled with its unit, such as *Time (months)*. **Back**, or `Esc`, brings you back exactly where
you were.

![The enlarged chart: Behaviour over time with Month 27 of 36 and a Back button in its header, the lines for Team workload, Active clients and Service quality, the dotted expected curve, a time axis from 0 to 36 labelled Time (months), and the loop dominance strip under it.](../../images/simulate-enlarged.png)

## Give it a push

**Push** is always in the run controls: a list with **Which variable** and two arrows, **Up** and **Down**. One click
pushes that variable by 10 points on its index (or a tenth of its scale) at the current moment, and the run plays on
from there, so you see what the loops do with the push. Your model itself stays as it is, and **Start over** clears
the push.

When every variable sits at 50, as today, nothing pushes anything and the lines stay flat. Push then lights up and
one line under the controls says *Nothing moves. Push a variable up or down to set a loop going.* Its **×** hides
that tip for this model.

### A loop at rest

Sometimes the run moves, but one feedback loop does not: its variables stay where they started while the rest of
the model changes. The studio points at it:

- one line under the run controls says, for example, *Loop R2 does not move in this run. Give one of its variables a
  push to see it act.*, with the loop's code in a dashed chip in front;
- the loop's marker on the canvas gets a **dashed ring**;
- **Push** is outlined and already set to one of the loop's variables.

Click the chip (**Show loop R2 on the map**) to select the loop and read about it in the side panel; **×** (**Hide
this tip**) hides the line. Press an arrow on **Push** to set the loop going; the list keeps that variable once
the loop moves.

A loop at rest is not an error. A balancing loop that already sits at its goal has nothing to correct, and a loop
that nothing outside it touches only moves once something pushes it.

![The agency starter with a new loop R2 of Team morale and Peer support, both As today, at the bottom of the canvas. Its marker has a dashed ring. Under the run controls a line reads Loop R2 does not move in this run. Give one of its variables a push to see it act, and Push is outlined, set to Team morale.](../../images/simulate-resting.png)

## Apply a pulse

A **pulse** is a sudden, temporary push to one variable during the run, to see how the system responds. Click a
variable on the canvas while the panel is open; its name appears in the panel with **− Decrease** and
**+ Increase**. Each click gives a pulse at the current moment of the run. Pulses are not possible once the run has
reached the end of the time horizon: press **Start over** first.

![The simulation paused at month 5 with Marketing push selected: the panel shows Marketing push with Decrease and Increase buttons.](../../images/simulate-pulse.png)

A pulse pushes a variable by 15 % of its scale. A stock and the level that accumulates in a loop keep the pulse
and carry on from there; any other level, and an auxiliary, stay shifted by it for good. A pulse is also the only
way a policy variable or a constant exogenous variable changes during a run. To give a diagram one clean step
from the start instead, use the [disturbance test](reading-a-simulation.md#the-disturbance-test).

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

## No limits

Beside the range buttons sits a **No limits** switch. Switched on, every variable can run past its limits during
the run: below 0 and above 100, and past the minimum and maximum you set behind ƒx. Use it to see where the model
would go if nothing stopped it. Choose **Full** as well, so the lines can show it.

The switch only changes the run you are watching. It is not saved in the model and it is off again in a new
session, so the model itself behaves as before.

While No limits is on, the studio says in words where a reading goes past a limit:

- **On the card**, the bar makes way for the real value with an arrow and a short phrase, such as *155* and *over
  100 max*. Hover over it for the full sentence.
- **In the chart**, a line at its top left names each variable beyond its limit, such as *Customers: 155 · above
  100 maximum*, or *below* and *minimum* for a value under its floor.

A value that comes back within its limits loses its cue, and so does every variable when you switch No limits off.

![Your first model pushed up with No limits and Full on, at month 24 of 24: the Customers card reads 155, over 100 max, and Word of mouth 187, over 100 max; at the top of the chart two lines read Word of mouth: 187 · above 100 maximum and Customers: 155 · above 100 maximum.](../../images/simulate-limit-cues.png)

## The loop dominance strip

The coloured strip under the chart shows **which feedback loop dominates when**: at any moment one loop usually
drives the behaviour most strongly, and when dominance shifts, the behaviour changes too. Growth turning into
slowing down is often a reinforcing loop handing over to a balancing one. Hover over a segment to read the loop
and the period, such as *R1 Word of mouth: Month 0 to 13*.

The strip keeps the story readable:

- A period shorter than 1.5 time units joins its neighbour, so a brief flicker does not read as a shift.
- Loops of the same type whose strength is almost equal dominate together, as a tie. Two mirror-image actors,
  each with its own growth loop, then show as one period labelled **R1+R2**, instead of taking turns step by step.
  A tie that lasts less than 1.5 time units, as where one loop overtakes another, counts for the top loop alone.

The studio estimates dominance from the strength of the signals along each loop, following the Loops That Matter
method. See [Feedback loops](05-feedback-loops.md) for how to read the loops themselves.

---

Previous: [Models](03-models.md) · Next: [Reading a simulation](reading-a-simulation.md)
