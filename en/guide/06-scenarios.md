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
   strongly affect your system and are independent of each other.
2. Press **Create the scenario matrix**.

## The matrix

![The scenario matrix of the Agency growth and burnout starter: AI adoption in the market from Slow to Fast on the horizontal axis, Client budgets from Tight to Growing on the vertical axis, and four scenario cards Q1 Artisanal premium, Q2 AI-powered growth, Q3 Slow squeeze and Q4 Automation race. On the right, the settings of both axes, with the help box about scenarios at the foot of the panel.](../../images/scenarios-matrix.png)

The four quadrants **Q1 to Q4** are the four scenarios, each a combination of one pole of each axis. A card shows:

- the poles it combines, for example *Client budgets: Growing · AI adoption in the market: Slow*;
- its **name**: click to type a short, memorable name, such as *Artisanal premium*;
- its **story**: click to write what this future looks like;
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

### Help at the foot of the panel

At the foot of the side panel sits a help box. It explains the axis or the scenario you last clicked or focused,
and the step itself when you have clicked neither.

## Tips for a workshop

- Write the stories before you look at the wind tunnel. A scenario is a coherent story about the outside world,
  not a convenient backdrop for your favourite strategy.
- Choose names that people will remember and use in conversation.
- The two uncertainties should be independent: if one more or less determines the other, the four quadrants
  collapse into two.

---

Previous: [Feedback loops](05-feedback-loops.md) · Next: [Wind tunnel](07-wind-tunnel.md)
