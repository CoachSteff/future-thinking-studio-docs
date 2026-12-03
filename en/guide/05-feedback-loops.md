# 5. Feedback loops and system archetypes

A **feedback loop** forms when a chain of causal links returns to where it started: a change in one variable
travels around the circle and comes back to affect that same variable. Feedback loops are what make systems
behave the way they do. You do not draw them separately: the studio finds every loop in your diagram and marks it
on the canvas as soon as the circle closes.

## Reinforcing and balancing

| Loop | Code | How to recognise it | What it does |
|---|---|---|---|
| **Reinforcing loop** | R | An even number of opposite links, or none | Amplifies every change: growth that keeps accelerating, or decline that keeps accelerating. |
| **Balancing loop** | B | An odd number of opposite links | Counteracts every change and steers the system towards a goal or equilibrium. With a delay in it, it often overshoots that goal. |

Loops are numbered per type: R1, R2, B1, B2 and so on. The studio finds loops of up to seven variables, and
shows at most 24 of them, shortest first. The marker sits inside the loop on the canvas, with an
arrow that shows the direction of the circle. Reinforcing loops are orange, balancing loops purple.

## Read a loop

Click a loop marker on the canvas. The links of that loop light up and everything else fades, and the side panel
shows the loop:

![Balancing loop B2 selected: its links are highlighted on the canvas, and the side panel shows the loop name Reputation brake, the chain of variables with their polarities and delay marks, an explanation of balancing loops and delays, and when the loop dominates.](../../images/loops-loop.png)

- The **type**, and **With delay** if a link in it has a delay.
- **Loop name**: give the loop a name that sums up what it does, such as *the burnout brake* or *the
  word-of-mouth engine*. A name makes the conversation about the loop much easier. Clear the field to remove the
  name. The name appears in the loop list, the dominance strip and the presentation.
- The **chain**: every variable in the loop, with the polarity and delay marks of each link, for example
  *Active clients (+) → Word of mouth (+ ||) → Active clients*.
- What a reinforcing or balancing loop does, and what its delay means.
- **Dominant in the baseline simulation**: the periods in which this loop drives the behaviour most strongly,
  such as *Month 13 to 15*. A period it shares with a tied loop counts for both. If it never dominates, the panel
  says so.
- **No stock**: if every variable in the loop is an auxiliary (it has a unit or a formula), the panel warns that
  the loop has no memory. It moves only through a pulse or a change from outside and does not keep growing by
  itself. If something accumulates in the loop, such as clients or knowledge, make that variable a stock. Where
  such a loop closes, the studio uses a delay of one time unit, because a loop without any time in it cannot
  exist. A loop with a level or a stock in it has memory, so a plain causal loop diagram never shows this
  warning.
- **System archetypes** the loop belongs to, if any (see below).

## All loops at a glance

With nothing selected, scroll down the side panel past the framing fields. **Feedback loops** lists every loop
with its code, name and a timer icon for loops with a delay, plus a count such as *4 feedback loops: 1 reinforcing
(R), 3 balancing (B)*. Click a loop to see it on the canvas.

![The side panel with nothing selected, scrolled down: Feedback loops lists R1 Word of mouth, B1 Natural churn, B2 Reputation brake and B3 Burnout brake; System archetypes lists Limits to growth, formed by R1 and B2.](../../images/loops-overview.png)

If the diagram has no loops yet, the panel says so: a feedback loop forms when a chain of causal links returns to
its starting point.

## System archetypes

A **system archetype** is a common pattern of feedback loops with recognisable behaviour. Once you recognise the
archetype, you also know where the leverage points usually are. The studio recognises the ten classic archetypes
(Senge, *The Fifth Discipline*; Kim, *Systems Archetypes I*) from the structure of your loops:

| Archetype | The pattern | The question it raises |
|---|---|---|
| **Balancing process with delay** | A balancing loop corrects towards a goal, but each correction arrives late, so the system overshoots and oscillates. | Can you shorten the delay, or correct more patiently and in smaller steps? |
| **Limits to growth** | A reinforcing loop drives growth; a balancing loop slows it, with a delay, until growth stalls or reverses. | Which limiting factor can you remove or relax, instead of pushing harder on the growth loop? |
| **Fixes that fail** | A balancing loop relieves a symptom quickly; a reinforcing loop through that same fix makes the problem grow again after a delay, as an unintended consequence. | What delayed, unintended consequences does this fix have, and what would a fundamental solution be? |
| **Shifting the burden** | A fast, symptomatic solution and a slower, fundamental one act on the same symptom; the fast one removes the pressure the fundamental one needs, sometimes with a side effect that undermines it. | How do you strengthen the fundamental solution and reduce dependence on the symptomatic one? |
| **Eroding goals** | Two balancing loops close the same gap: one improves the state, but slowly; the other lowers the goal, and that works at once. So the goal quietly sinks with what you achieve. | What do you anchor the goal to, so it does not sink with what you achieve? And how do you shorten the delay of the real correction? |
| **Escalation** | Each party has a balancing loop: when it feels threatened, it does more, until it feels safe again. What one does, the other experiences as a threat, so together they form a reinforcing loop that drives both up. | How can both parties redefine their goals, or can one party lower the pressure on its own and so reverse the loop? |
| **Success to the successful** | Two reinforcing loops share the same resources. Whichever performs a little better gets a larger share and so performs even better; the other gets less and falls behind. | Which overarching goal matters more than the success of either one alone? And how can you allocate resources independently of today's success? |
| **Tragedy of the commons** | Each user grows through a reinforcing loop of its own, and through balancing loops they all draw on the same resource. Once that resource is depleted, the gain falls for everyone at once. | How do you make the state of the shared resource visible to everyone, and which joint agreement or limit protects it? |
| **Growth and underinvestment** | Limits to growth where the limit is capacity: investing in capacity moves the limit, but only after a delay. Sometimes the performance standard sinks meanwhile, so you invest too little. | Do you hold on to the performance standard, and do you invest early enough, based on tomorrow's demand rather than today's performance? |
| **Accidental adversaries** | Two partners help each other through a reinforcing loop. Each also fixes problems alone, and those own fixes harm the other, so a second reinforcing loop of hostility undermines the partnership. | What do the partners know about each other's needs, and how do you make the harm of each party's own fixes visible to the other? |

Each loop explains one archetype at most. When a structure fits two patterns, the studio names the richer one: a
model with a shared resource reads as tragedy of the commons, not as limits to growth twice. A stock that simply
drains through its own outflow, such as natural churn, is how that stock behaves on its own, so the studio usually
leaves it out. The exact rules are in the studio's
[model rules](https://github.com/CoachSteff/future-thinking-studio/blob/main/docs/model-rules.md#system-archetypes).

The archetype appears under **System archetypes** in the side panel, naming the loops that form it, with its
question for discussion:

![The loop panel scrolled down: the System archetypes box explains Limits to growth for R1 Word of mouth and B2 Reputation brake, and asks which limiting factor in B2 can be removed or relaxed.](../../images/loops-loop-archetype.png)

Recognition is a hint to discuss, not proof. It looks only at the structure of the loops, so check whether the
story fits your situation.

In the hosted edition, the **System archetypes** folder under Projects holds ten classic archetypes as small
models you can open and study; see [Projects](02-projects.md#archetypes-hosted-edition).

---

Previous: [Reading a simulation](reading-a-simulation.md) · Next: [Scenarios](06-scenarios.md)
