# Reading a simulation

A behaviour-over-time chart tells a story, once you know the common shapes. This chapter shows the shapes the
studio draws for the five basic modes of behaviour and the ten system archetypes, and explains the four things you
need to read them: why a fresh diagram stays flat, how to disturb it, what a delay does, and what the limit marker
on a line means. It also explains what to do when a loop hits the top of the chart early.

Every picture in this chapter is a screenshot of the studio itself. Each comes from a small reference diagram, the
same diagrams the studio is tested against in its
[conformance matrix](https://github.com/CoachSteff/future-thinking-studio/blob/main/docs/conformance.md): every
variable starts at 50, the arrows have the strength and delay shown in the description, and one
[disturbance test](#the-disturbance-test) at month 1 sets it going. The chart is on the **Full** range, so the
middle line is 50 and the top and bottom are 100 and 0. The numbers quoted come from the studio's own engine. Your
own models will differ in timing and height, but a diagram with the same structure should give the same shape.

## How to read the chart

- The **horizontal axis** is time, in the model's time unit; the **vertical axis** is each variable's value. On
  the **Full** range, a variable without a unit sits on its index from 0 (*Low*) to 100 (*High*), with 50 on the
  middle line.
- The variable you selected on the canvas is drawn **bold**, with its name in black at the end of its line. The
  other lines are lighter.
- A small **triangle** on the time axis, with a dotted line up, marks a disturbance. Hover over it to read what it
  was.
- A **limit marker**, a circle with an arrow, marks a line that is held at the top or bottom of its scale. See
  [The limit marker](#the-limit-marker).
- A **dotted grey line** is the [expected curve](#the-expected-curve): the shape the archetype the studio
  recognises in your diagram makes in the textbook.
- The coloured strip under the chart shows which loop dominates when. See
  [The loop dominance strip](04-simulate.md#the-loop-dominance-strip).

## Equilibrium: why a new diagram stays flat

A new variable starts at **50**, *as today*: the current situation. An arrow pushes its effect by how far its cause
sits from 50, so a cause at 50 pushes nothing. A diagram in which every variable sits at 50 is therefore in
**equilibrium**: nothing pushes anything, and every line stays flat, however many loops it has. That is not a fault
of the model. A real system at rest also stays at rest until something disturbs it.

![A fresh diagram, Population and Births in one reinforcing loop R1, both at As today. The simulation runs, but the line stays flat at 50. Push is lit up in the run controls, set to Population, and one line under them reads Nothing moves. Push a variable up or down to set a loop going.](../../images/reading-at-rest.png)

When no variable moves more than half a point during a run, the studio lights up **Push** in the run controls and
says so in one line under them: *Nothing moves. Push a variable up or down to set a loop going.* All fifteen
reference diagrams in this chapter stay exactly at 50 when nothing disturbs them. There are four ways to set a
diagram going:

- **Change a starting value.** A variable that starts above or below 50 pushes its effects from the first moment.
- **Set a lever.** A policy variable at 80 sits 30 above 50 and pushes every effect from the start. A plain
  variable fed by it through one arrow of normal strength sits at 89 straight away: 50 plus 130 % of 30.
- **Push** a variable **Up** or **Down** in the run controls: it moves 10 points at once and the run plays on from
  there. See [Give it a push](04-simulate.md#give-it-a-push).
- **Test a disturbance**, below. This changes the run only, never the model, which makes it the cleanest way to
  see what the structure does.

## The disturbance test

**Test a disturbance** gives one variable a sudden step at a moment you choose, then plays the run from the start.
It sits in the run controls of the simulation panel.

![Population selected, its side panel showing Kind: Level, which follows where its causes push it at once. The disturbance test is open under the chart: Give one variable a sudden step and watch how the loops respond. Your model itself does not change. The fields read Variable: Population, Step: 10, At month: 1, with a Run the test button.](../../images/reading-disturbance.png)

1. Press **Test a disturbance**.
2. Choose the **Variable** to disturb. It starts with the variable you selected.
3. Set the **Step**: how far it jumps. The default is 10 points of the variable's scale, so 10 on an index.
4. Set **At month** (or week, quarter, year): when it jumps. The default is 1, so you see the rest first.
5. Press **Run the test**.

The model itself does not change: no starting value moves, and **Undo** has nothing to undo. Press **Start over**
to return to the plain run.

The step lasts. A stock and the variable that accumulates in a loop keep the extra 10 and carry on from there; any
other plain variable stays shifted by 10 for the rest of the run. A [pulse](04-simulate.md#apply-a-pulse) does the
same, by 15 % of the scale, at the moment you click during a run.

Which variable to disturb depends on the question:

| You want to see | Disturb | Example below |
|---|---|---|
| How a growth loop takes off | a variable in the loop, by a small step | [Exponential growth](#exponential-growth) |
| How the system follows a new goal | the goal, by a larger step | [Goal seeking](#goal-seeking), step 30 |
| How the system copes with a problem | the problem symptom | [Shifting the burden](#shifting-the-burden), step 20 |
| How a lasting pressure plays out | an exogenous variable outside the loops | [Eroding goals](#eroding-goals) |

## Where time comes from

Only two things in a causal loop diagram take time: a **stock** and a **delay** (//). A plain variable, a level,
follows its causes at once. In a loop without a stock, one level accumulates instead, so the loop still takes
time: that level fills and drains like a stock, by a quarter of its push per time unit. That is why a loop of plain
variables grows step by step and does not jump to the top at once. See
[Kind: level, stock or auxiliary](03-models.md#kind-level-stock-or-auxiliary).

## Delays and oscillation

A delay on an arrow is shown as two marks across it (**Short**, 3 time units) or three (**Long**, 6 time units).
A delayed arrow passes its cause on gradually: after the delay about two thirds of a change has come through, and
the rest follows. A lever at 80 behind a short delay into a plain variable moves it from 50 to about 75 by month 3,
on its way to 89. A delayed arrow also starts empty: at the start nothing is under way through it.

In a **balancing loop** the delay is what makes the difference between settling and swinging:

- **Without a delay** the loop closes the gap to its goal smoothly and stops there:
  [goal seeking](#goal-seeking).
- **With one delay** the correction keeps coming after the goal is reached, so the system overshoots, swings back
  below the goal and settles after a few smaller swings: [balancing loop with delay](#balancing-loop-with-delay).
- **With a delay in perceiving and a delay in acting** the swings no longer die out: [oscillation](#oscillation).

The longer the delay, and the stronger the arrows, the further the overshoot. In a reinforcing loop a delay only
slows the growth down.

## The limit marker

A variable without a unit stops at 100 and at 0, the ends of its index. When a line runs into such a limit, it goes
flat. That flat stretch is not the system finding a balance: it is the edge of the scale. The chart marks it with a
**limit marker**: a circle with an arrow up or down where the line reaches the limit, and a dotted line along it.
Hover over the marker, or tap it, to read what it means.

![Exponential growth on the enlarged chart: Population jumps from 50 to 60 at month 1, then grows faster and faster until it reaches High just before month 5. A limit marker sits there, and its note reads Population: held at its limit of 100 from month 4.9. The line flattens here because of that limit, not because of a balancing loop. The dominance strip shows R1 until the line is held.](../../images/reading-limit-marker.png)

The marker appears when a variable sits at its minimum or maximum, or closes in on it to within 1 % of its range
until the run ends. It applies to every variable with causes, also to a variable with a unit and a maximum or
minimum you set behind ƒx.

When you see one, ask whether the limit is real:

- If something real stops the growth, such as a market that runs out of customers, **draw it**: a balancing loop,
  or a link that limits (see [S-shaped growth](#s-shaped-growth)). Then the line levels off for a reason everyone
  can see on the canvas, and the marker disappears.
- If the variable can grow past "very high", tick **Can exceed 100%** under its start slider.
- To see where the whole model would go if nothing stopped it, switch on [No limits](04-simulate.md#no-limits).
- If the line hits the limit so early that the chart is mostly a flat line, see
  [When a loop hits the top early](#when-a-loop-hits-the-top-early).

## When a loop hits the top early

A reinforcing loop of plain variables grows fast. Every arrow passes on a little more than it got, so each round
adds more than the last, and on an index there are only 50 points between 50, as today, and the top. A small push
fills that room in a few months. The studio's clock does not know how long your chart is: a loop that takes five
months to reach 100 takes five months on a chart of 24 months and on one of 120. On a long chart the climb is then
a short wall at the start, followed by a flat line held at the limit, and the curve the loop is about never shows.

When the first variable reaches the top or bottom of its scale within the first 40 % of the run, the studio says
so under the chart, at the moment it happens: *Births reaches the top of its scale in month 4. This loop grows
faster than the chart can show.*

![The exponential growth diagram after its disturbance test, on a chart of 36 months. Population jumps to 60 at month 1, climbs steeply and is held at High from about month 5, with a limit marker; the rest of the line is flat. Under the chart the notice reads: Births reaches the top of its scale in month 4. This loop grows faster than the chart can show. Two buttons follow: Slow down time and Show without limits.](../../images/reading-pace-notice.png)

The notice offers two ways to see the curve:

- **Slow down time** lets time run slower in this model, so the loop reaches the edge only around 60 % of the run.
  Every simple time choice stretches by the same factor: the short and long delays, the way a level accumulates in a
  loop, and what flows into a stock per time unit. The arrows, their strength and their direction stay as they are,
  so the loop keeps its shape; it only has room to show it. A delay or a rate you typed behind **ƒx** on a link is
  exact and does not stretch.
- **Show without limits** switches on [No limits](04-simulate.md#no-limits): the model keeps its own pace and the
  lines run past 100 or below 0, so you see where the loop would go if the scale did not stop it.

After **Slow down time** the run starts over with the same disturbance, and the line now curves upwards across
most of the chart. The exponential growth diagram runs 6.5 times slower: Births reaches 100 around month 22 instead
of month 4, and Population around month 26.

![The same diagram after Slow down time, on the enlarged chart. Population jumps from 50 to 60 at month 1 and then curves upwards, slowly at first and ever more steeply, until it reaches High around month 26, where a limit marker sits. R1 dominates until then.](../../images/reading-pace-slowed.png)

Under the chart a line then says how much slower time runs, *Time runs 6.5× slower in this model, so the loop has
room to show its curve.*, with **Normal speed** beside it to go back. The pace is part of the model: it is saved,
shared and shown in the model's side panel, under **Pace**, where you can also set it yourself (see
[Frame the model](03-models.md#frame-the-model)). A new model, the starters and the reference diagrams in this
chapter all run at normal speed.

Slowing time down changes how the run looks, not what the loop does: it still runs into the limit, only later. If
something real should stop the growth, draw it, as above.

## The five basic modes of behaviour

System dynamics knows five basic shapes (Sterman, *Business Dynamics*, chapter 4). Most longer stories are a
sequence of them.

### Exponential growth

*Population* and *Births* in one reinforcing loop, both arrows same. Disturbance: Population +10 at month 1.

![Exponential growth: Population jumps from 50 to 60 at month 1, then curves upwards ever more steeply and reaches High just before month 5, where a limit marker sits. R1 dominates until then.](../../images/reading-exponential-growth.png)

Each round of the loop adds more than the last, so the line bends **upwards**: in the last part of the climb it
rises almost three times as fast as in the first. It reaches 100 at month 4.9, where the limit marker shows that
only the top of the scale stops it. A reinforcing loop on its own never levels off; it runs until something stops
it. On this chart of 36 months the studio also notes that the loop grows faster than the chart can show;
see [When a loop hits the top early](#when-a-loop-hits-the-top-early) for the same loop at a slower pace.

### Goal seeking

A balancing loop: *Goal* and *State* feed the *Gap* (Goal same, State opposite), the Gap drives a *Corrective
action*, which raises the State. No delay. Disturbance: Goal +30 at month 1, from 50 to 80.

![Goal seeking: the Goal steps from 50 to 80 at month 1. The State, in bold, rises quickly at first and then ever more slowly, and settles on the Goal. The Gap jumps up and dies away. B1 dominates throughout.](../../images/reading-goal-seeking.png)

The State closes the gap **ever more slowly**: two thirds of the way by month 3, on the goal of 80 by month 13,
and never past it. A balancing loop without a delay never overshoots.

### S-shaped growth

*Population* and *Births* in a reinforcing loop, as above, plus *Population relative to carrying capacity*, which
rises with the population and falls with the *Carrying capacity*. Its arrow into Births **limits** instead of
pushes. Disturbance: Population +2 at month 1.

![S-shaped growth: Population rises slowly from 52, speeds up, bends around month 15 and levels off near 88.](../../images/reading-s-shaped-growth.png)

Growth first speeds up, then slows down and **levels off below the top**: an S-curve. The bend, where growth is
fastest, comes around month 15; from month 36 on the population stays at about 88. Here the line levels off
because of the limit you drew, not because of the scale, so no limit marker appears on it.

A **limit link** does not push its effect up or down. It leaves the effect less room to grow the closer its cause
comes to its maximum: at 0 growth is free, at 50 it runs at half speed, at 100 it stops. Choose **⊣ Limits** instead
of **Pushes** under **Effect** in the side panel of a link; the direction and strength then play no part. With an
ordinary opposite arrow in its place, growth settles at once, without the bend: the S needs a limit that bites
harder as it nears.

### Overshoot and collapse

*Population* (a stock) grows through *Net births*. Its *Consumption* fills a second stock, *Resource used up*,
which lowers the *Resource* left and limits the Population. Three arrows have a long delay: Population to
Consumption, Resource used up to Resource, and Resource to Net births. Disturbance: Population +10 at month 1.

![Overshoot and collapse: Population rises from 60 to a peak of about 76 around month 27, then falls steeply and reaches Low near month 47, where a limit marker sits. The Resource, lighter, falls from 50 to Low by month 29. A dotted grey S-curve, the expected curve of limits to growth, rises slowly across the whole run.](../../images/reading-overshoot-and-collapse.png)

The population grows while the resource quietly runs out. Because it notices the shrinking resource late, it
**overshoots**: it peaks at about 76 around month 27, when the resource is already almost gone, and then
**collapses** to 0 by month 47. The resource only declines: a stock that a limit link leaves is used up and does
not refill by itself.

The dotted grey line is an [expected curve](#the-expected-curve): the studio recognises limits to growth in this
diagram and expects an S-curve. The run does something else, and the note under the chart says so: *The
simulation shows overshoot and collapse.* A resource that runs out is what turns the S into a collapse.

### Oscillation

The goal-seeking loop again, with a short delay from Gap to Corrective action (noticing) and a long delay from
Corrective action to State (acting). Disturbance: Goal +30 at month 1.

![Oscillation: the State, in bold, rises past the Goal of 80 to High, where a limit marker sits, falls back to about 58, and repeats this three times over 90 months. The Gap swings in the opposite rhythm. The dotted grey expected curve of a balancing loop with delay swings with it.](../../images/reading-oscillation.png)

The correction keeps arriving after the goal is reached, so the State **swings around the goal** and keeps
swinging: up to 100, down to about 58, and up again, about every 26 months. The tops are flattened because the
State reaches the top of its scale; the limit markers say so. With a smaller step, or **Can exceed 100%** ticked,
the swings would be round.

## The ten system archetypes

The archetypes are recurring stories (Senge, *The Fifth Discipline*; Kim, *Systems Archetypes*). The studio
recognises them in your diagram, see [System archetypes](05-feedback-loops.md#system-archetypes). Here is what
each one does over time. Each picture also shows the dotted [expected curve](#the-expected-curve) of the
archetype, and in all ten the studio finds that the run follows it.

### Limits to growth

A reinforcing loop between *Growing action* and *Performance*. Performance raises a *Slowing action* after a short
delay, and the Slowing action **limits** Performance; a *Limiting condition* lowers the Slowing action.
Disturbance: Growing action +10 at month 1.

![Limits to growth: Performance, in bold, rises in an S-curve from 50 and levels off near 92 around month 17. The Growing action, lighter, reaches High around month 10 with a limit marker. A dotted grey S-curve, the expected curve, rises more slowly across the run.](../../images/reading-limits-to-growth.png)

Performance grows, faster at first, then **slows as the limit bites and levels off**, at about 92 from month 17.
Pushing harder on the growing action does not help: it is at 100 from month 10, and performance still stops.
The leverage is in the slowing action.

### Shifting the burden

A *Problem symptom* calls up a quick *Symptomatic solution* and a slow *Fundamental solution* (long delay), both of
which lower it. The quick fix has a *Side effect* that undermines the fundamental solution. Disturbance: Problem
symptom +20 at month 1.

![Shifting the burden: the Problem symptom, in bold, flares to 70 at month 1, drops back to about 53 by month 6, then creeps back up to 70. The Side effect, lighter, rises to High by month 16; the Fundamental solution falls to Low by month 14. The dotted grey expected curve dips and comes back.](../../images/reading-shifting-the-burden.png)

The quick fix works at first: the symptom drops from 70 to about 53 by month 6. Then it **comes back**, and by
month 60 it is at 70 again. Meanwhile the side effect has climbed to 100 (by month 16) and the fundamental
solution has **withered** to 0 (by month 14). The system now leans on the quick fix for good.

### Eroding goals

The goal-seeking loop with *Actual performance* as a stock and a long delay on the corrective action, plus a second
balancing loop: the *Gap* raises the *Pressure to lower the goal*, which lowers the *Goal*. A *Pressure on
performance* from outside drags performance down. Disturbance: Pressure on performance +10 at month 1.

![Eroding goals: the Goal, in bold, and Actual performance, lighter, both slide down from 50 in a straight line, to about 5 and 3.5 by month 60. The dotted grey expected curve slopes down with them.](../../images/reading-eroding-goals.png)

Instead of performance being lifted back to the goal, the **goal drifts down** to meet it. Both slide steadily:
by month 60 the goal is at about 5 and performance at about 3.5, far below the 50 everyone started from. Nothing in
the chart looks dramatic at any moment, which is exactly how eroding goals goes unnoticed.

### Escalation

Two parties, each with its *activity* as a stock. Each party's *Threat* rises with the other's *Results* and its
own *wish to be ahead*, and falls with its own activity. Disturbance: A's wish to be ahead +10 at month 1.

![Escalation: A's activity, in bold, and B's activity, lighter, both climb from 50, ever more steeply, to about 99 and 92 by month 36. A's wish to be ahead steps from 50 to 60 at month 1. The dotted grey expected curve climbs ever more steeply.](../../images/reading-escalation.png)

A wants to be a little ahead, B answers, A answers B, and **both climb faster and faster**: A's activity ends at
about 99 and B's at about 92 by month 36. Neither party ever gets the lead it wanted. Escalation only climbs when
each party wants to be ahead, not level; see the
[model rules](https://github.com/CoachSteff/future-thinking-studio/blob/main/docs/model-rules.md#feedback-loops) on
how to draw it.

### Success to the successful

One *Allocation to A instead of B* feeds *Resources to A* (same) and *Resources to B* (opposite). Each party's
*Success* comes from its resources, and success wins the allocation. Disturbance: Success of A +10 at month 1.

![Success to the successful: Success of A, in bold, jumps to 60 and races to High by month 3, where a limit marker sits. Success of B falls to Low just after month 3. The dotted grey expected curve rises steadily.](../../images/reading-success-to-the-successful.png)

A small early lead **decides everything**: Success of A reaches 100 by month 3 and Success of B falls to 0 a moment
later. Both are held at their limits for the rest of the run. In the real world the winner was not better; it was
first.

### Tragedy of the commons

Two parties each grow their *activity* in a reinforcing loop through their *Net gains*. Their *Total activity*
fills a stock, *Resource used up*, which **limits** both activities and, after a long delay, lowers the *Gain per
individual activity*. Disturbance: Gain per individual activity +5 at month 1, a good season for both.

![Tragedy of the commons: Total activity, in bold, rises to High around month 11, holds there, and crashes to Low by month 20. Net gains, Gain per activity and A's activity, lighter, rise and then fall to Low around months 18 to 23, each with a limit marker. The dotted grey expected curve rises and falls across the run.](../../images/reading-tragedy-of-the-commons.png)

Each party does what makes sense for itself, and together they **use the resource up**. Total activity rises to
100 by month 11 and collapses to 0 by month 20; each party's activity peaks at about 72 around month 15 and is gone
by month 22. The resource is fully used up from month 16 and does not come back.

### Fixes that fail

A *Problem symptom* (a stock) calls up a *Fix* that lowers it, but the Fix also feeds an *Unintended consequence*
(a stock, long delay) that raises the symptom again. Disturbance: Problem symptom +20 at month 1.

![Fixes that fail: the Problem symptom flares to 70 at month 1, eases to about 58 by month 12, then climbs steadily to about 88 by month 60. The dotted grey expected curve dips and comes back higher.](../../images/reading-fixes-that-fail.png)

The fix works once: the symptom eases from 70 to about 58 by month 12. Then the consequence catches up and the
symptom **comes back worse than before**, at about 88 by month 60. The strip shows the hand-over: B1 (the fix)
first, then R1 (the consequence) for most of the run.

### Growth and underinvestment

A reinforcing loop between *Growing action* and *Demand*. Demand lowers *Performance*, which feeds demand back.
Low performance raises the *Perceived need to invest*, which drives *Investment in capacity*; *Capacity* follows
after a long delay and raises performance. Disturbance: Growing action +10 at month 1.

![Growth and underinvestment: the Growing action, Demand (bold) and later Capacity all run up to High, each with a limit marker, Capacity last around month 14. Performance falls to Low by month 10. A dotted grey S-curve, the expected curve, rises across the run.](../../images/reading-growth-and-underinvestment.png)

Demand grows to 100 by month 8, but performance has already **collapsed** to 0 by month 10. Capacity only reaches
its top around month 14: the investment came, but too late. Note the limit markers: in this small diagram demand
stops at the top of its scale. Tick **Can exceed 100%** on Demand and it stalls at about 103 from month 10: then
it is the collapsed performance that holds it back, and the limit marker on it is gone.

### Accidental adversaries

Two partners help each other: *A's activity for B* raises *B's success* and the other way round (strong arrows,
successes as stocks). Each partner's success also feeds its *ambition* (a stock without a ceiling) and its *own
fix*, which helps itself a little (weak) but hurts the other a lot (strong, short delay). Disturbance: A's
activity for B +10 at month 1.

![Accidental adversaries: A's success, in bold, and B's success rise to High around months 10 to 11, hold there with limit markers, then fall ever more steeply to Low around month 27. The dotted grey expected curve rises and falls across the run.](../../images/reading-accidental-adversaries.png)

The partnership works: both successes reach 100 around month 11. But each partner's ambition keeps growing, its
own fix with it, and the harm to the other adds up. From about month 20 the successes start to **fall**, ever
faster, and both reach 0 by month 28. Neither partner meant to harm the other.

### Balancing loop with delay

The goal-seeking loop with a long delay from Corrective action to State. Disturbance: Goal +30 at month 1.

![Balancing loop with delay: the Goal steps from 50 to 80 at month 1. The State, in bold, rises past it to about 92 around month 12, swings back to about 75 around month 22, up to about 82 around month 33, and settles on 80. The Gap swings in the opposite rhythm. The dotted grey expected curve swings around the goal.](../../images/reading-balancing-loop-with-delay.png)

The correction arrives late, so the State **overshoots**: to about 92 at month 12, 40 % past the step of 30.
It swings back to about 75, then to about 82, and settles on the goal of 80. Compare it with
[goal seeking](#goal-seeking), the same loop without the delay, and with [oscillation](#oscillation), which has a
second delay.

## The expected curve

When the studio recognises a system archetype in your diagram, the chart shows the curve that archetype makes in
the textbook, as a **dotted grey line** on the variable that carries it: the performance in limits to growth, the
problem symptom in fixes that fail, the goal in eroding goals. Under the chart a note says what the shape means.
When the run is over, it says whether the simulation follows the curve, and if not, why.

![The agency starter after a full run of 36 months. Expected curve is ticked beside No limits. Active clients rises and then falls back, while a dotted grey S-curve rises steadily under it. The note under the chart reads: Expected for Limits to growth, on Active clients: growth speeds up, slows once the limit bites, and levels off: an S-curve. The simulation shows overshoot and collapse. The limit B2 (Reputation brake) takes over from month 13, but its delay (//) makes it act too late, so the curve runs past and swings back.](../../images/reading-expected.png)

- **Switch it** with **Expected curve**, beside **No limits** above the chart. It is on by default and only appears
  when the studio recognises an archetype. The choice is remembered.
- **Which archetype.** With several archetypes in the diagram, the chart follows the first one the studio found.
  Click a loop of another archetype on the canvas to see that one's curve instead.
- **Shape, not numbers.** The expected curve shows the shape, starting where the variable starts and, after a
  disturbance test, from the disturbance on. Its height and timing are only a sketch. Compare the shapes: does
  your line turn where the textbook turns?
- **When it differs**, the note names the loop that should have changed the course and what happened to it,
  read from the [loop dominance strip](04-simulate.md#the-loop-dominance-strip). It never dominates; it takes
  over too late, or so early that the first part of the curve never shows; its delay (//) makes it act late, so
  the curve runs past and swings back; or it does take over, and the strength of its arrows and its delay decide
  how far the curve gets.
- **At rest** the note says: *Nothing moves: test a disturbance to see the archetype at work.*

In the agency starter above, the studio recognises limits to growth and expects an S-curve on *Active clients*.
The run overshoots and comes back down instead, and the note explains why: the reputation brake takes over at
month 13, but its delay makes it act too late. That is no fault in the model; it is a finding. A limit felt late
gives overshoot, and that is worth talking about.

---

Previous: [Simulate](04-simulate.md) · Next: [Feedback loops](05-feedback-loops.md)
