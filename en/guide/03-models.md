# 3. Models

The **Models** step is where you build the **causal loop diagram**: variables connected by causal links. As soon
as a chain of links closes into a circle, the studio shows the **feedback loop** it forms. You can simulate the
model on the same screen; see [Simulate](04-simulate.md).

- [Frame the model](#frame-the-model)
- [Variables](#variables)
- [Causal links](#causal-links)
- [Exact values and formulas](#exact-values-and-formulas)
- [Comment boxes](#comment-boxes)
- [Working on the canvas](#working-on-the-canvas)
- [On a tablet](#on-a-tablet)
- [Keyboard and trackpad](#keyboard-and-trackpad)

## Frame the model

With nothing selected, the side panel shows **Your model**: the framing. Good framing keeps the diagram small and
relevant.

![The side panel showing Your model, with the research question being filled in: Why does our service quality drop every time we grow faster? The help below explains what a research question is.](../../images/models-framing.png)

| Field | What to write |
|---|---|
| Title | A short name. It appears in the top bar, in the Recent list, in share links and in the file name when you save. |
| Research question | The question the model helps to answer, for example *why does our quality drop every time we grow faster?* A sharp question decides which variables belong in the model. |
| Time horizon | How far ahead the simulation looks, from 4 to 120, in weeks, months, quarters or years. Pick a horizon long enough for delays to play out: often two to three times the longest delay. |
| Pace | How fast time runs in this model. It reads **Normal** until you [slow time down](reading-a-simulation.md#when-a-loop-hits-the-top-early), and then, for example, **6.5× slower**, with a **Normal speed** button to go back. See below for the exact value behind ƒx. |
| System boundary | What lies inside the system and what you deliberately leave out. What lies outside but still has influence goes in as an exogenous variable. |
| Description | A short summary for whoever opens the model later. It also appears in the top bar. |

Text fields are saved when you click outside them (or press `Enter` in the title).

Under the system boundary, one line counts the model's [driving forces](driving-forces.md), for example *8 driving
forces*, or reads *No driving forces yet*; its **Open** button takes you to the Driving forces step.

Behind the **ƒx** button on the **Pace** row sits the exact value: **Pace set for a run of**, a length in the
model's time unit. At that run length the simple time choices (delays, and how a level or a stock fills) run as
written; at a longer run they run proportionally slower. A model of 36 months with its pace set for a run of 6
months runs 6 times slower. Empty, showing *default* and the time horizon, is normal pace. Because the pace is tied to a
run length, lengthening the time horizon afterwards slows the model further; **Normal speed** clears it. A delay
typed behind ƒx on a link is exact and never stretches.

## Variables

A **variable** is a quantity that can go up or down: *workload*, *customer trust*, *cash cushion*. Test a name by
putting "an increase in" in front of it. *An increase in client budgets* makes sense, so client budgets is a
variable. *An increase in the merger* does not: a merger is an event. Events belong in a scenario's story or in its
[signposts](06-scenarios.md#signposts), not on the canvas; name what the event changes instead. The side panel
shows this test whenever a variable is selected.

**Add a variable** by double-clicking an empty spot on the canvas, or with **Variable** in the toolbar. It
appears as *New variable* and is selected straight away, so you can type its name in the side panel.

**Select a variable** by clicking it. The side panel shows its settings:

![The side panel for the variable Active clients: name, variable type (Endogenous selected), kind with the choices Level and Stock (Stock selected) and colour.](../../images/models-variable.png)

### Name

What the card shows on the canvas.

### Variable type

The type decides where a variable's value comes from.

| Type | Meaning | Mark on the card |
|---|---|---|
| **Endogenous** | Determined inside the system, by the causal links acting on it. Only endogenous variables can be part of a feedback loop and change by themselves during the simulation. A new variable is endogenous. | none |
| **Policy variable** | An exogenous variable you set yourself as the decision maker: a budget, a price, a rule. It stays constant unless you apply a pulse. Strategies in the [wind tunnel](07-wind-tunnel.md) set only policy variables. | sliders icon |
| **Exogenous** | Determined outside the system, like the market or regulation. It influences the system, but the system does not influence it. The axes of the [scenario matrix](06-scenarios.md) are exogenous variables. | cloud icon |

### Kind: level, stock or auxiliary

Only for endogenous variables. The panel offers two choices, and which two depends on whether the variable has
exact values behind ƒx.

- A **level** is a plain variable: no unit and no formula. It is how a causal loop diagram reads, and a new
  variable is a level. It sits between 0 and 100, with 50 as today, and follows where its causes push it at
  once. Only stocks and delays (//) take time, so in a loop without a stock one level accumulates instead: it fills
  and drains like a stock. While a simulation runs its card fills and drains. A reinforcing loop of levels grows
  until it reaches 100, a balancing loop of levels settles.
- A **stock** accumulates: its causes make something flow in or out per time unit, and what is in it stays, even
  when the causes fall back. Clients, cash, knowledge and inventory are stocks. Mark a variable as a stock when
  something really piles up.
- An **auxiliary** follows its causes directly, the exact rule of system dynamics: when a cause changes, it changes
  along, and when the causes fall back, it falls back too. A variable becomes an auxiliary when you give it a unit
  or a formula behind ƒx, such as revenue in EUR or crowding as customers above capacity.

So a plain variable reads **Level / Stock**, and one with a unit or formula reads **Auxiliary / Stock**.

### Colour

Give variables a colour to group them, for example everything about clients or everything about the team. The
colour follows the variable everywhere: its card, its line in the behaviour-over-time chart and the dots that
leave it during a simulation. A colour changes nothing in how the model behaves.

### Initial value

The variable's value when the simulation starts, on a slider from *Very low* to *Very high*. Without a unit it
is an index from 0 to 100: 50 is the current situation (*As today*), 100 is high. Above or below 50 a variable pushes
its effects from the very start: a policy variable at 80 pushes them up from the first month, one at 20 pushes
them down. A model with everything at 50 stays at rest until something moves it. While you drag, the label above the
slider shows the exact number beside the word, for example *72 · Very high*, with the unit if the variable has one.
The card shows the value as a bar and a word; beyond the scale it shows how many times, for example *Very high ×3.2*. With ƒx you give an exact
number and a unit; see [Exact values](#exact-values-and-formulas).

For an index (a variable without a unit), the box **Can exceed 100%** sits under the slider. It is off by default,
so the index stops at 100. Tick it for something that keeps piling up, such as a stock without a unit; the index
then has no upper limit. To look at a whole run without any limits, see [No limits](04-simulate.md#no-limits).

### Performance indicator

Mark whether a higher or a lower value of this variable is desirable: **No**, **Higher is better** or **Lower is
better**. Performance indicators are what the [wind tunnel](07-wind-tunnel.md) uses to judge strategies, and what
the scenario cards summarise. Choose *No* for variables the model needs but that are not good or bad in
themselves.

### Show in the behaviour-over-time graph

Ticked variables appear as a line in the chart under the canvas. Pick a few that tell the story. A new variable
is ticked.

### Data series (hosted edition)

In the hosted edition, when you are signed in, the variable's panel has a **Data series** section. **Load a
table** reads a CSV, XLSX or JSON file of up to 5,000 rows, 20 columns and 2 MB; your browser reads it and the file
never leaves your device. Choose the **Time column** and the **Value column**, then how the variable uses the data:

- **Follow the data**: the variable takes its value from the series at every time unit, on straight lines between
  the rows. Arrows into it no longer count.
- **Compare with the model**: the variable runs as the model says, and the chart shows the data beside it.

Press **Use this data**. **Show the data on the chart** draws the points on the behaviour-over-time chart;
**Another table** and **Remove the data** change or drop it. The series is kept only in My models: share links and
exported files leave it out, and a data variable without its series runs at its starting value.

### Definition

Write down what exactly you mean by this variable and which assumption you make. A shared definition keeps
participants from talking about different things.

### Delete

The bin at the top of the panel, or `Delete` / `Backspace` on the keyboard, removes the variable and every
causal link to and from it. **Undo** brings it back.

## Causal links

A **causal link** is an arrow from a cause to an effect.

**Draw a link:** every variable has small bullets on its edges. Drag from a bullet to another variable. If the
link already exists, the studio selects it instead of drawing a second one. A link drawn back along an existing
one bends the other way, so the two stay readable.

**Select a link** by clicking it. The side panel shows a sentence that reads the link out loud, such as *When AI
adoption in the market increases, Active clients decreases, after a long delay.*

![The side panel for the causal link from AI adoption in the market to Active clients: the sentence that reads the link, polarity set to Opposite, strength Moderate and delay Long. The selected link is highlighted on the canvas.](../../images/models-link.png)

### Polarity: same or opposite

Polarity says which way the effect moves when the cause changes. It says nothing about good or bad.

- **Same**: cause and effect change in the same direction. When the cause rises the effect rises; when it falls
  the effect falls. *More marketing, more clients.*
- **Opposite**: cause and effect change in opposite directions. *More workload, less quality.* On the canvas an
  opposite link is drawn dashed.

The mark on each arrow shows the polarity. By default the studio uses the system dynamics marks **+** (same) and
**−** (opposite). Under **Settings > Diagram** you can switch to Senge's **s** (same) and **o** (opposite):

![The same diagram with the Senge marks: s on same-direction links and o on opposite links.](../../images/models-marks-senge.png)

Polarity decides whether a feedback loop is reinforcing or balancing. See [Feedback loops](05-feedback-loops.md).

### Strength

How strongly the effect responds to a change in the cause: **Weak**, **Moderate** or **Strong**. A strong link
lets a loop dominate sooner. Into a level, every strength passes on a little more than it gets (see the table
under [On a link](#on-a-link)), so a reinforcing loop of levels always grows until it fills up; a stronger link
only makes it fill faster.

### Effect: pushes or limits

Under **Effect** in the link's side panel you choose what the link does.

- **Pushes**, the default: the cause pushes the effect up (same) or down (opposite), as strongly as the strength
  says.
- **⊣ Limits**: the cause does not push the effect at all. It leaves the effect less and less room to grow as the
  cause comes closer to its maximum. Whatever else makes the effect grow is multiplied by the room that is left:
  with the cause at 0 the effect grows at full speed, at 50 at half speed, at 100 it stops growing. A decline
  passes untouched, so a limit on its own never makes the effect fall. Several limits into one effect multiply.

On the canvas a limit link ends in a bar instead of an arrowhead and carries the mark ⊣ instead of + or −. Its
direction and strength play no part, so the panel hides them. In a feedback loop a limit counts as opposite,
because it always brakes: a loop through it is balancing. A reinforcing loop with a limit on it grows faster and
faster at first, then ever more slowly, and levels off below the top: S-shaped growth. See
[Reading a simulation](reading-a-simulation.md#s-shaped-growth).

### Delay

How long it takes before a change in the cause reaches the effect: **None**, **Short** or **Long**. On the canvas
two marks across the link show a short delay, three marks a long one. Delays are a major source of surprising
behaviour: in a balancing loop they cause overshoot and oscillation.

A delayed link **starts empty**: at the start nothing is under way through it, so its effect arrives only after
the delay, like an order that still has to be delivered. Into a stock it adds nothing at first, and into a level
it pushes nothing at first. Into an auxiliary or a formula it starts from the cause's starting value, so the
model's own numbers hold at the start. A strategy or scenario that sets the cause differently also reaches the
effect only after the delay.

### What flows into a stock

An arrow into a stock does not set the stock's value: it makes something flow in, or out for an opposite link,
every time unit, for as long as the cause stays where it is. How much depends on the cause:

| The cause is | It pours in | Example, at moderate strength (10 % per time unit) |
|---|---|---|
| An index (no unit) | its distance from 50, as today | at 70 it adds 2 every time unit, at 30 it drains 2, at 50 nothing |
| An index with **Can exceed 100%** ticked | its distance from its own starting value, since it has no fixed 50 | started at 60 and now at 70, it adds 1 every time unit |
| A quantity with a unit | its full value | 70 clients a month add 7 clients every time unit |

Weak pours 5 % per time unit and strong 20 %, so an index at 70 adds 1 or 4. A stock fed only by causes at rest
stays at rest.

One exception: a stock that a limit link leaves is a resource that gets **used up**, such as *Resource used up*.
An index cause pours into it only while it sits above 50; below 50 it pours nothing, so the
resource never comes back by itself. To let a resource renew, draw the regrowth as a link of its own: an opposite
link from a *Regrowth* variable still drains the stock while regrowth sits above 50. A cause with a unit
keeps the plain rule.

### Shape and docking

The shape of a link only serves readability; it changes nothing in how the model behaves.

- Drag the **middle** of a link to bend its arc.
- Drag one of the **blue ends** of a selected link to another bullet, or to any spot on a variable's edge, to make
  the link leave or arrive elsewhere.
- **Pick bullets automatically** appears on a link whose ends you placed yourself; it lets the studio choose the
  bullets again.

## Exact values and formulas

You can build and run a whole model without a single number. Behind the **ƒx** button the same model takes exact
values. The simple choices are not a rougher model: each stands for a fixed exact value, and ƒx only lets you
replace it. ƒx opens by itself on a variable or link that already has exact values.

### On a variable

Click **ƒx** next to *Initial value*:

![The side panel of a variable with ƒx open: unit, starting value, minimum and maximum (the maximum showing 100), the box May go below zero, then the performance indicator, the chart tick box and the definition.](../../images/models-variable-fx.png)

| Field | Meaning |
|---|---|
| Unit | For example *clients* or *EUR*. With a unit the card shows the number and the unit, and the variable becomes an auxiliary instead of a level. Without one, the value is an index from 0 to 100 with 50 as today, the current situation. |
| Starting value | The exact value at the start. |
| Minimum / Maximum | Limits. By default a variable cannot go below zero. An index (no unit) stops at 100 unless **Can exceed 100%** is ticked under the slider; a variable with a unit has no upper limit. If you want a ceiling, set it here, or better, draw it as a balancing loop in the model. |
| May go below zero | Allows negative values, for something like a cash balance. |
| Formula | Endogenous variables only: see below. A formula makes the variable an auxiliary. |

### On a link

Click **ƒx** next to *Exact values* in the link's panel:

![The side panel of a link with ƒx open: Effect in % set to 1 and Delay in time units empty, showing default 6.](../../images/models-link-fx.png)

| Field | Meaning |
|---|---|
| Effect in % | Into a **level**: how far the effect is pushed from where it is today, as a share of how far the cause sits from where it is today (50 for an index). At 130 %, a cause 10 above 50 pushes the effect 13 above it. Into a **stock**: the share of the cause that flows in per time unit (out, for an opposite link). Into an **auxiliary**: how much the effect moves with every change of the cause; 100 % is one to one. Empty means the strength you chose above. |
| Delay in time units | How long the effect takes to follow, in the model's time unit. After the delay about two thirds of the change has come through. Empty means the delay you chose above. |

The fields show the default they stand for when empty. The simple choices correspond to these exact values:

| Strength | Into a level | Into an auxiliary | Into a stock, per time unit |
|---|---|---|---|
| Weak | 110 % | 50 % | 5 % |
| Moderate | 130 % | 100 % | 10 % |
| Strong | 160 % | 200 % | 20 % |

The percentages into a level are above 100 % on purpose. Around a reinforcing loop each link passes on a little
more than it got, so the loop grows faster and faster until it fills up (or empties). Around a balancing loop the
same links pull back, so the loop closes the whole gap to its goal without overshoot; only a delay in it makes it
overshoot and swing. A level follows its causes at once; in a loop without a stock, the level that accumulates
moves by a quarter of its push per time unit.

| Delay | None | Short | Long |
|---|---|---|---|
| Time units | 0 | 3 | 6 |

### Formulas

An endogenous variable can compute its value with a **formula** instead of the percentages on its arrows. Draw
the arrows into the variable first: a formula computes with its causes, and the panel lists them so you can click
to insert one.

- Use the names as they appear on the canvas, in square brackets when they have several words:
  `[Active clients] * Churn rate`.
- Compute with `+ - * / ^` and brackets; compare with `< > =` (the outcome is 1 or 0).
- Use the functions and constants in the table below. Their names are the same whatever language the studio
  speaks; the table gives their meaning in English, Dutch and French.
- A name in square brackets is always a variable. A bare word such as `time` or `e` means the constant only when
  the model has no variable of that name, so a model with a variable called *time* keeps working as before.
- A flow is a formula plus an arrow of 100 % into a stock.

| Name | Example | English | Nederlands | Français |
|---|---|---|---|---|
| `pi` | `2 * pi * [Radius]` | 3.14159… | 3,14159… | 3,14159… |
| `e` | `e ^ (-0.1 * time)` | 2.71828… | 2,71828… | 2,71828… |
| `time` | `[Price] * (1 + 0.02 * time)` | the current time unit of the run | de huidige tijdseenheid van de simulatie | l'unité de temps en cours de la simulation |
| `dt` | `[Stock] / dt` | the calculation step | de rekenstap | le pas de calcul |
| `horizon` | `time / horizon` | the length of the run | de lengte van de simulatie | la durée de la simulation |
| `min(a, b, …)` | `min([Demand], [Capacity])` | the smallest | de kleinste | le plus petit |
| `max(a, b, …)` | `max(0, [Clients] - 100)` | the largest | de grootste | le plus grand |
| `abs(x)` | `abs([Gap])` | without its sign | zonder minteken | sans son signe |
| `exp(x)` | `exp(-0.5)` = 0.607 | e to the power x | e tot de macht x | e à la puissance x |
| `ln(x)` | `ln([Users])` | natural logarithm | natuurlijke logaritme | logarithme naturel |
| `log(x)` | `log(1000)` = 3 | logarithm base 10 | logaritme met grondtal 10 | logarithme en base 10 |
| `sqrt(x)` | `sqrt(9)` = 3 | square root | vierkantswortel | racine carrée |
| `root(x, n)` | `root(27, 3)` = 3 | nth root | n-de machtswortel | racine n-ième |
| `round(x)` | `round(2.6)` = 3 | rounded | afgerond | arrondi |
| `floor(x)` | `floor(2.7)` = 2 | rounded down | naar beneden afgerond | arrondi vers le bas |
| `ceil(x)` | `ceil(2.1)` = 3 | rounded up | naar boven afgerond | arrondi vers le haut |
| `mod(a, b)` | `mod(time, 12)` | remainder after dividing | rest na deling | reste de la division |
| `clamp(x, lo, hi)` | `clamp([Morale], 0, 100)` | kept between two limits | tussen twee grenzen gehouden | maintenu entre deux bornes |
| `if(c, then, else)` | `if([Quality] < 40, 0.2, 0.05)` | one of two values | een van twee waarden | une valeur parmi deux |
| `and(a, b, …)` | `and([Budget] > 0, [Staff] > 5)` | 1 when all are true | 1 als alles waar is | 1 si tout est vrai |
| `or(a, b, …)` | `or([Crisis], [Audit])` | 1 when at least one is true | 1 als minstens één waar is | 1 si au moins un est vrai |
| `not(x)` | `not([Lockdown])` | 1 when x is 0 | 1 als x 0 is | 1 si x vaut 0 |
| `choose(n, a, b, …)` | `choose(2, 10, 20, 30)` = 20 | the nth value, counting from 1 | de n-de waarde, vanaf 1 | la n-ième valeur, à partir de 1 |
| `step(height, at)` | `step(10, 5)` | 0, then `height` from time `at` | 0, dan `height` vanaf tijd `at` | 0, puis `height` à partir du temps `at` |
| `ramp(slope, from, to)` | `ramp(2, 3, 8)` | climbs by `slope` per time unit from `from` until `to` | stijgt `slope` per tijdseenheid van `from` tot `to` | monte de `slope` par unité de temps de `from` à `to` |
| `pulse(height, at, width)` | `pulse(4, 12, 3)` | `height` from `at` for `width` time units | `height` vanaf `at` gedurende `width` tijdseenheden | `height` à partir de `at` pendant `width` unités de temps |
| `weigh(w1, x1, w2, x2, …)` | `weigh(0.5, 80, 0.3, 60, 0.2, 20)` = 62 | weighted average | gewogen gemiddelde | moyenne pondérée |
| `score(x, worst, best)` | `score([Cost], 1000, 0)` | rescaled to 0–100, from `worst` (0) to `best` (100) | herschaald naar 0–100, van `worst` (0) tot `best` (100) | ramené à 0–100, de `worst` (0) à `best` (100) |
| `threshold(x, limit)` | `threshold([Score], 65)` | 1 from `limit` on, else 0 | 1 vanaf `limit`, anders 0 | 1 à partir de `limit`, sinon 0 |
| `lookup(x; x1,y1; x2,y2; …)` | `lookup([Workload]; 0,90; 50,80; 100,20)` | a curve through points | een curve door punten | une courbe par des points |
| `random(min, max)` | `random(40, 60)` | a random number between two limits, new every time unit | een toevalsgetal tussen twee grenzen, nieuw elke tijdseenheid | un nombre aléatoire entre deux bornes, nouveau à chaque unité de temps |
| `normal(mean, sd)` | `normal(50, 10)` | a random number around a mean, with a spread, new every time unit | een toevalsgetal rond een gemiddelde, met een spreiding, nieuw elke tijdseenheid | un nombre aléatoire autour d’une moyenne, avec un écart, nouveau à chaque unité de temps |

`step`, `ramp` and `pulse` are **test inputs**, the classic way to see how a system answers a change at a moment:
a new policy from month 5, a budget that climbs from month 3 to month 8, a shock that lasts three months. Put one
in an endogenous variable with an arrow into the variable it should push; it needs no arrows of its own. Under
the formula field the panel names every variable, function and constant the formula uses, in plain words.

#### Curves: lookup

`lookup` draws an effect that is not a straight line, such as quality that holds up while workload is moderate
and then drops fast. Its first value is the input, usually a variable; after it come the points of the curve,
each an x and a y.

- Write a comma inside a point and `; ` between points: `lookup([Team workload]; 0,90; 50,80; 75,45; 100,20)`.
  This reads: at a workload of 0 quality is 90, at 50 it is 80, at 75 it is 45 and at 100 it is 20.
- Give at least two points, as plain numbers (no names or sums), with x rising from each point to the next.
- Between two points the value follows the straight line between them. Below the first point and above the last
  it stays flat at that point's y.

The panel names a mistake while you type: points that are not in pairs, fewer than two points, an x that does
not rise, or a point that is not a plain number.

In the large formula window (the button beside **Formula**), every `lookup` gets its own **Curve** under the
field. Drag a point to move it, click beside the line to add one, and remove the chosen point with **Remove
point** or `Delete`; the arrow keys move the chosen point too. A point always stays between its neighbours in x.
Every change is written back into the formula.

![The formula window for Service quality with the formula lookup([Team workload]; 0,90; 50,80; 75,45; 100,20), and under it the Curve of lookup with four points falling from 90 to 20, the hint Drag a point to move it, click beside the line to add a point, and the Remove point button.](../../images/models-formula-lookup.png)

#### Chance: random and normal

`random` and `normal` bring chance into a model, such as demand that varies from month to month. Both take
exactly two values.

- `random(min, max)` gives a number anywhere between `min` and `max`, every value equally likely:
  `random(40, 60)`.
- `normal(mean, sd)` gives a number around `mean`, with `sd` as its spread (the standard deviation): about two
  draws in three fall within one `sd` of the mean. It has no limits of its own, so wrap it when a negative value
  makes no sense: `max(0, normal(50, 10))`.

A draw holds for a whole time unit and changes at the next one, whatever the calculation step. Each variable, and
each `random` or `normal` within one formula, draws its own numbers, so `random(0, 1) - random(0, 1)` is not 0.

The draws are not new each time you simulate: the same model replays the same run, also after a reload, from a
file or from a share link. When a formula uses `random` or `normal`, the run controls under the chart get a
**New draw** button. It picks new random numbers and the model keeps them, so the same link or file shows the same
run again.

#### Decisions: weigh, score and threshold

`weigh`, `score` and `threshold` turn several criteria into one decision, the way a team weighs options on a
scorecard.

- `score(x, worst, best)` puts a criterion on a 0–100 scale: 0 at its worst value, 100 at its best, and never
  outside 0–100. When lower is better, such as a cost, write the worst value first: `score([Cost], 1000, 0)`.
- `weigh(w1, x1, w2, x2, …)` takes pairs of a weight and a value and gives their weighted average. The weights
  need not add up to 1 or 100: `weigh(2, A, 1, B)` counts A twice as heavily as B. A weight of 0 leaves its
  criterion out.
- `threshold(x, limit)` gives 1 when `x` is at or above `limit`, else 0, so a score can drive `if`, `and` and `or`.

The panel names a mistake while you type: `weigh` with an odd number of values, a negative weight, all weights 0,
or a `score` whose worst and best are the same number. When a weight or a bound comes from a variable, the run
handles it instead: a negative weight counts as 0, no weight left gives 0, and a worst equal to the best gives 0.

**Worked example: should the pilot roll out?** A team runs an AI pilot and wants the model to decide when it
earns a rollout budget. Three criteria feed the decision, each a variable on the canvas:

| Criterion | Now | Worst | Best | Score | Weight |
|---|---|---|---|---|---|
| *Cost per user* (euro a month) | 110 | 200 | 50 | `score([Cost per user], 200, 50)` = 60 | 2 |
| *Adoption* (% of the team) | 70 | 0 | 100 | `score(Adoption, 0, 100)` = 70 | 3 |
| *Incidents* (a month) | 2 | 10 | 0 | `score(Incidents, 10, 0)` = 80 | 1 |

1. Add a variable *Readiness score* with an arrow from each criterion, and give it the formula
   `weigh(2, score([Cost per user], 200, 50), 3, score(Adoption, 0, 100), 1, score(Incidents, 10, 0))`.
   It comes to (2 × 60 + 3 × 70 + 1 × 80) / 6 = 410 / 6 ≈ 68.3.
2. Add the policy variable *Rollout budget* with arrows from *Readiness score*, *Budget left* and *Board
   approval*, and the formula
   `if(and(threshold([Readiness score], 65), or([Budget left] > 0, [Board approval])), 20000, 0)`.
   It reads: roll out with 20,000 when the pilot scores 65 or more and there is budget left or the board has
   approved it; otherwise nothing.
3. Draw an arrow from *Rollout budget* to whatever the money drives, for example a stock of trained users.

With these values the rule says yes: 68.3 is above 65 and there is budget left. Should *Adoption* fall to 50,
the score drops to (120 + 150 + 80) / 6 ≈ 58.3, the threshold gives 0 and the budget stops. Because the criteria
are variables in the model, the simulation shows the moment the decision flips as the system moves.

A variable with a formula is an auxiliary. Its starting value is the formula's outcome, and the percentages on the
arrows into that variable no longer count. The panel tells you when it cannot read a formula, names an unknown function or variable, or
points out a variable without an arrow into this one.

How every rule of the simulation works, with a worked example, is in the studio's
[model rules](https://github.com/CoachSteff/future-thinking-studio/blob/main/docs/model-rules.md).

## Comment boxes

Comment boxes hold explanation, a story or questions for the group, right on the canvas. They do not take part
in the simulation.

- **Add** one with **Comment** in the toolbar. It opens ready for typing.
- **Write** in it with markdown: `# Heading`, `**bold**`, `*italic*`, `~~strikethrough~~`, `- bullet`,
  `1. numbered`, `> quote`, `` `code` `` and `[link](https://...)`. While you type you see the characters.

  ![A new comment box being written on the canvas, showing the markdown characters as typed.](../../images/models-comment-editing.png)

- **Finish** by clicking outside the box (or `Esc`, or `Cmd`/`Ctrl` + `Enter`). The box then shows the formatted
  text.
- **Edit** again by double-clicking the box.
- **Move** it by dragging; **change its width** with the handle on its side.
- **Colour:** select the box and pick a colour in the side panel, to make it stand out or to link it to variables
  of the same colour.

![A comment box titled Our story, with bold text and two bullet questions, placed in an empty corner of the canvas. The side panel shows the comment's colours and the markdown cheat sheet.](../../images/models-comment.png)

## Working on the canvas

- **Move a variable** by dragging it. While you drag, the card **snaps** into line when its centre comes close to
  another card's centre line, and a guide line shows the alignment.
- **Select several** by dragging across an empty spot: a selection box selects every variable and comment it
  touches. Drag one of them to move the whole group together, or delete them together.

  ![A selection box has selected Marketing push, Active clients, Word of mouth and Service quality, which are outlined in blue.](../../images/models-selection.png)

- **Copy, cut and paste** a selection with `Cmd`/`Ctrl` + `C`, `X` and `V`, also into another model: copy here,
  open the other model, paste.
- **Undo** and **Redo** are in the toolbar.
- **Zoom** with the buttons at the bottom left (between 30 % and 250 %); the frame button **fits** the whole
  diagram on screen.

## On a tablet

The studio works by touch on a tablet such as an iPad, upright or sideways. Buttons and fields grow to a size a
finger can hit, and the map's hint names the touch gestures.

| Action | How |
|---|---|
| Add a variable | Double-tap an empty spot |
| Select | Tap a variable, link, loop marker or comment |
| Select several | Rest a finger on an empty spot for a moment, then drag |
| Move the canvas | Drag with one finger on an empty spot, or with two fingers anywhere |
| Zoom | Pinch with two fingers, also when a finger starts on a card |
| Edit a comment | Double-tap it |

On a narrow screen, such as an iPad held upright, the **Your model** button opens the framing, which floats over the
canvas, and the panel's close button hides it again. A selected variable, link, loop or comment opens its panel as a
bottom sheet over the lower part of the canvas instead; the canvas moves so the selected card and the cards it links
to stay in view, and a swipe down on the sheet's top edge, a tap on an empty spot or its close button closes it. While the on-screen keyboard is up, the studio keeps
the field you are typing in, and what it says about it, in view. Sideways, the space above the keyboard is small,
so part of the feedback under a formula can sit under the keyboard.

## Keyboard and trackpad

| Action | How |
|---|---|
| Add a variable | Double-click an empty spot |
| Select several | Drag across an empty spot |
| Move the canvas | Hold the space bar and drag; or scroll with two fingers on a trackpad; or drag with the middle mouse button; on a touch screen, see [On a tablet](#on-a-tablet) |
| Zoom | Pinch on a trackpad, or `Ctrl`/`Cmd` + scroll, around the pointer; or the + and − buttons |
| Nudge the selection | Arrow keys move it 1 pixel; with `Shift`, 10 pixels |
| Copy, cut, paste | `Cmd`/`Ctrl` + `C`, `X`, `V` |
| Delete the selection | `Delete` or `Backspace` |
| Undo / redo | `Cmd`/`Ctrl` + `Z` / `Cmd`/`Ctrl` + `Shift` + `Z` |
| Deselect, close the side panel | `Esc` |
| Play or pause the simulation | Space bar, while the simulation panel is open |

Keyboard shortcuts do nothing while you are typing in a text field.

---

Previous: [Driving forces](driving-forces.md) · Next: [Simulate](04-simulate.md)
