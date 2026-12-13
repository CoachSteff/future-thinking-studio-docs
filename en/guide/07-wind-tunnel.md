# 7. Wind tunnel

**Wind tunnelling** tests strategies the way engineers test a design: in every condition it might meet. The
studio simulates each strategy in each of the four scenarios and shows which strategy is **robust**, which means
it does not turn out unfavourable in any scenario.

## What you need

- A **scenario matrix**. Without one, the step offers **To the scenarios**; see [Scenarios](06-scenarios.md).
- At least one **performance indicator**: a variable marked *Higher is better* or *Lower is better* in the causal
  loop diagram. Without one, the step offers **To the causal loop diagram**; see
  [Models](03-models.md#performance-indicator).
- At least one **policy variable**, so a strategy has something to set. Without one, the step shows a warning.

## Strategies

A **strategy** is a choice you make yourself: a value for each policy variable.

![The Wind tunnel step of the Agency growth and burnout starter: three strategy cards (Current policy, Push sales, Build capacity first) with sliders for Marketing push and Delivery capacity, and below them a table rating each strategy in each scenario, with a small curve per performance indicator (Active clients, Team workload, Service quality, Word of mouth). On the right, the help column explaining the wind tunnel.](../../images/windtunnel.png)

- **+ Strategy** adds a strategy, up to four.
- Each card has a **name** and a **description** you can type in, and a slider per policy variable, from very low to
  very high.
- **Delete strategy** removes it.

## The help column

A help column on the right explains what you last clicked or focused: a strategy, a scenario row or the
performance indicators. With nothing clicked it explains the step.

## Read the table

Every row is a scenario, every column a strategy. Each cell holds a rating and a small chart of how the
performance indicators develop over the time horizon in that scenario with that strategy:

| Mark | Rating |
|---|---|
| `++` | Very favourable |
| `+` | Favourable |
| `0` | Neutral |
| `−` | Unfavourable |
| `−−` | Very unfavourable |

The bottom row gives each strategy's **robustness**:

| Verdict | Meaning |
|---|---|
| **Robust** | Unfavourable in no scenario. |
| **Fragile** | Unfavourable in one or two scenarios. |
| **Not robust** | Unfavourable in three or four scenarios. |

The line under the table lists the performance indicators the ratings are based on.

## How the ratings are made

For each pair of scenario and strategy, the studio runs the model with:

- the **exogenous variables** of the matrix set to that scenario's pole values;
- the **policy variables** set to the strategy's values. Where both name the same variable, the scenario wins.

It then compares the performance indicators at the start and at the end of the simulation. Indicators marked
*Lower is better* count the other way round, and the indicators are averaged. A small change counts as neutral, a
larger one as favourable or unfavourable, a large one as very favourable or very unfavourable.

This is a **qualitative assessment**, not a forecast. It shows which strategy your assumptions favour across
plausible futures, and invites the question why. Change a link, a strength or a pole value, and the table follows.

## Questions for the group

- Which strategy is robust, and what in the structure of the model makes it so?
- Where does a fragile strategy fail, and could you add an early warning to spot that scenario coming?
- Is there a combination of strategies that does better than each one alone?

---

Previous: [Scenarios](06-scenarios.md) · Next: [Presentation](08-presentation.md)
