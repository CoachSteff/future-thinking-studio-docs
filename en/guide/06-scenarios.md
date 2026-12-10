# 6. Scenarios

The causal loop diagram shows how your system works. The **Scenarios** step looks at what happens around it: the
forces outside the system boundary that you cannot steer. You choose two **critical uncertainties** and cross them
in a **scenario matrix**, which gives four **plausible futures**.

Scenarios are plausible futures, not forecasts. You do not control them; you do control your strategy, which you
test against them in the [wind tunnel](07-wind-tunnel.md).

## What you need

A critical uncertainty is a force with a large effect on your system and a highly uncertain course. In the studio
each one is carried by an **exogenous variable** in the causal loop diagram. So you need at least **two exogenous
variables**. If the model has fewer, the step says how many it has and offers **To the causal loop diagram**; set
the variable type of the right variables to *Exogenous* there (see [Models](03-models.md#variable-type)).

## Create the scenario matrix

![Choose two critical uncertainties: a horizontal and a vertical axis, each a list of the model's exogenous variables, and the button Create the scenario matrix.](../../images/scenarios-setup.png)

1. Choose the exogenous variable for the **horizontal axis** and the one for the **vertical axis**. Pick two that
   strongly affect your system and are independent of each other. If you placed
   [driving forces](driving-forces.md#place-a-force-on-the-map) on the map, the variables that came from critical
   uncertainties are listed first, under **From critical uncertainties**, with the highest impact on top; the other
   exogenous variables follow under **Other exogenous variables**.
2. Press **Create the scenario matrix**.

## The matrix

![The scenario matrix of the Agency growth and burnout starter: AI adoption in the market from Slow to Fast on the horizontal axis, Client budgets from Tight to Growing on the vertical axis, and four scenario cards Q1 Artisanal premium, Q2 AI-powered growth, Q3 Slow squeeze and Q4 Automation race. On the right, the settings of both axes, with the help box about scenarios at the foot of the panel.](../../images/scenarios-matrix.png)

The four quadrants **Q1 to Q4** are the four scenarios, each a combination of one pole of each axis. A card shows:

- the poles it combines, for example *Client budgets: Growing · AI adoption in the market: Slow*;
- its **name**: click to type a short, memorable name, such as *Artisanal premium*;
- its **story**: click to write what this future looks like;
- its **signposts**: the early signs that this future is arriving; see [Signposts](#signposts);
- at the bottom, once the model has performance indicators and at least one strategy: a small chart and a mark
  for how the performance indicators fare in this scenario under the **first strategy** of the wind tunnel
  (`++` very favourable, `+` favourable, `0` neutral, `−` unfavourable, `−−` very unfavourable). The full comparison
  is in the [wind tunnel](07-wind-tunnel.md).

### The axes

The panel on the right sets up each axis:

| Setting | Meaning |
|---|---|
| Exogenous variable | The variable that carries this uncertainty. You can swap it for another exogenous variable. |
| Low pole / High pole | The words for both ends of the axis, such as *Tight* and *Growing*. They label the matrix and the cards. New axes start with *Low* and *High*. |
| Value at the low pole / at the high pole | The value the variable takes in the scenarios on that side, on a slider from very low to very high. |

When the wind tunnel simulates a scenario, it sets both exogenous variables to the values of that quadrant's
poles.

**Delete the scenario matrix** at the bottom of the panel removes the matrix and its names and stories, and brings
you back to the setup. **Undo** on the Models step brings it back.

### Signposts

How will you know which future is arriving? Each scenario card has a **Signposts** section for the signs to watch
for: observable events that would tell you this scenario is unfolding, such as *Clients postpone campaign decisions
to the next quarter*. A card holds up to five.

![The scenario matrix with signposts. Q1 Artisanal premium has two: Clients pay extra for work labelled as made by people, with No variable, and AI adoption stalls, tied to AI adoption in the market falling below 35. Q2 AI-powered growth has three, one of them, Client budgets keep rising, tied to Client budgets rising above 70. Each card ends with Add a signpost.](../../images/scenarios-signposts.png)

1. Press **Add a signpost** on a card and type the event.
2. Optionally, tie it to a variable of the model: choose it in the list that reads **No variable**. Two more fields
   appear: the **Direction**, **rising above** or **falling below**, and the threshold, a number on the variable's
   index from 0 to 100 or in its unit. The studio fills in three quarters of the scale to start with. A tied signpost
   reads as a sentence, such as *Client budgets rising above 70*; a signpost with only a variable shows that
   sentence as its text.
3. The **×** beside a signpost removes it.

Once a card has five, the button reads *At most 5 signposts per scenario*. Signposts show on the card, in the
enlarged view of the scenario, and on the **Signposts** slide of the [Presentation](08-presentation.md#the-slides) and
its PDF.

### Help at the foot of the panel

At the foot of the side panel sits a help box. It explains the axis or the scenario you last clicked or focused,
and the step itself when you have clicked neither.

## Tips for a workshop

The help box at the foot of the panel sums up the rules of a good scenario set in a few short lines, for the step
and for each scenario card. Why they hold is in [The rules of a good scenario set](scenario-thinking.md#the-rules-of-a-good-scenario-set).

- Put outside forces on the axes, ones the group cannot steer. Your own choices belong in the strategies of the
  [wind tunnel](07-wind-tunnel.md).
- The two uncertainties should be independent: if one more or less determines the other, the four quadrants
  collapse into two.
- Treat all four scenarios as equally plausible. Give no probabilities, and push back when the group crowns one
  the "most likely" future or splits the set into a good and a bad world.
- Let the name carry the scenario's logic, so that *Artisanal premium* alone tells what drives that world. People
  should remember it and use it in conversation.
- Write each story as history, told from the last year of your time horizon: how did the world get here?
- Write the stories before you look at the wind tunnel. A scenario is a coherent story about the outside world,
  not a convenient backdrop for your favourite strategy.
- Give every scenario at least one signpost that someone could actually notice next month. Signposts turn four
  stories into a watch list the group can keep using after the workshop.

---

Previous: [Feedback loops](05-feedback-loops.md) · Next: [Wind tunnel](07-wind-tunnel.md)
