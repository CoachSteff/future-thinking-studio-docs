# Glossary

The systems thinking and scenario thinking terms the studio uses, with their Dutch (NL) and French (FR)
equivalents as they appear in the interface. The studio deliberately uses this standard vocabulary, because
learning it is part of the point.

The definitions come from the studio's multilingual terminology lexicon,
[`docs/lexicon.json`](https://github.com/CoachSteff/future-thinking-studio/blob/main/docs/lexicon.json)
(CC BY-SA 4.0), which also covers German, Spanish, Italian, Portuguese, Polish, Romanian, Ukrainian and Russian,
and lists sources for every term.

A note on polarity: the studio calls the two kinds of causal link **same** and **opposite**, marked + and −, or s
and o. They describe the direction of change, never whether an effect is good or bad.

## Systems thinking

| English | Dutch (NL) | French (FR) |
|---|---|---|
| Leverage point | Hefboompunt | Point de levier |
| System | Systeem | Système |
| System behaviour | Systeemgedrag | Comportement du système |
| System boundary | Systeemgrens | Frontière du système |
| System structure | Systeemstructuur | Structure du système |
| Systems thinking | Systeemdenken | Pensée systémique |
| Unintended consequence | Onbedoeld gevolg | Conséquence involontaire |

**Leverage point**: A place within a complex system where a small, well-focused shift can produce large, lasting changes in overall system behaviour.

**System**: An interconnected set of elements that is coherently organised in a way that achieves something, exhibiting behaviour as a whole that none of its parts produces alone.

**System behaviour**: The observable pattern of change produced by a system over time as a result of its underlying structure.

**System boundary**: The conceptual line that distinguishes what is modelled inside the system (endogenous) from what lies outside it (exogenous or excluded).

**System structure**: The network of elements, interconnections, stocks, flows, feedback loops, delays and rules that generates a system's behaviour over time.

**Systems thinking**: A discipline and cognitive approach for understanding reality as interconnected wholes, focusing on relationships, feedback loops, delays and structural patterns rather than isolated events.

**Unintended consequence**: An unforeseen or indirect outcome of an action or policy that arises through feedback loops, delays or side effects across the wider system.

## System dynamics

| English | Dutch (NL) | French (FR) |
|---|---|---|
| As today | Zoals vandaag | Comme aujourd’hui |
| Auxiliary variable | Hulpvariabele | Variable auxiliaire |
| Balancing loop (B) | Balancerende lus | Boucle d’équilibrage |
| Behaviour over time (BOTG) | Gedrag over tijd | Comportement dans le temps |
| Causal link | Causale relatie | Lien causal |
| Causal loop diagram (CLD) | Causaal lusdiagram | Diagramme causal |
| Delay (\|\|) | Vertraging | Retard |
| Level | Niveau | Niveau |
| Endogenous variable | Endogene variabele | Variable endogène |
| Equilibrium | Evenwicht | Équilibre |
| Exogenous variable | Exogene variabele | Variable exogène |
| Exponential growth | Exponentiële groei | Croissance exponentielle |
| Feedback loop | Feedbacklus | Boucle de rétroaction |
| Flow | Stroom | Flux |
| Inertia | Traagheid | Inertie |
| Initial value | Beginwaarde | Valeur initiale |
| Loop dominance | Lusdominantie | Dominance des boucles |
| Opposite direction (−) | Tegengestelde relatie | Sens opposé |
| Oscillation | Oscillatie | Oscillation |
| Overshoot and collapse | Overshoot en ineenstorting | Dépassement et effondrement |
| Polarity | Polariteit | Polarité |
| Policy variable | Beleidsvariabele | Variable de décision |
| Pulse | Impuls | Impulsion |
| Qualitative simulation | Kwalitatieve simulatie | Simulation qualitative |
| Reinforcing loop (R) | Versterkende lus | Boucle de renforcement |
| Same direction (+) | Gelijke relatie | Même sens |
| Stock | Voorraad | Stock |
| System dynamics (SD) | Systeemdynamica | Dynamique des systèmes |
| Time horizon | Tijdshorizon | Horizon temporel |
| Variable | Variabele | Variable |

**As today**: In the studio, the value 50 on the index of a variable without a unit: the current situation. A model with every variable as today is in equilibrium and nothing changes until something changes, through a starting value, a lever or a push.

**Auxiliary variable**: An intermediate algebraic variable computed instantaneously from stocks, constants or other auxiliaries to clarify flow equations without introducing accumulation. In the studio a variable becomes an auxiliary when it has a unit or a formula behind ƒx.

**Balancing loop** (B): A feedback loop containing an odd number of opposite links that counteracts change and steers the system towards a goal, constraint or equilibrium.

**Behaviour over time** (BOTG): A time-series plot showing how key system variables evolve across the time horizon, used both to define a dynamic problem (reference mode) and to inspect simulation output.

**Causal link**: A directed arrow from a cause variable to an effect variable representing a hypothesised causal relationship, carrying polarity, strength and optional delay.

**Causal loop diagram** (CLD): A visual diagram representing variables connected by directed causal links with polarities (same or opposite, marked + and − or s and o) and delays, revealing the reinforcing and balancing feedback loops that drive system behaviour.

**Delay** (||): The elapsed time between a change in a cause or action and the observable change in its effect; delays in balancing loops are a primary source of overshoot and oscillation.

**Endogenous variable**: A variable whose value is determined inside the system boundary by the causal links and feedback loops acting upon it.

**Equilibrium**: A state in which inflows equal outflows (dynamic equilibrium) or net forces balance out so that system variables remain constant over time.

**Exogenous variable**: A variable determined outside the system boundary that influences the system without being fed back upon by the system.

**Exponential growth**: A fundamental mode of system behaviour generated by a dominant reinforcing feedback loop, in which the rate of growth is proportional to the current size.

**Feedback loop**: A closed circular chain of causal links in which a change in a variable propagates through other variables and returns to affect the original variable.

**Flow**: A rate variable representing the amount added to (inflow) or removed from (outflow) a stock per unit of time.

**Inertia**: A system's resistance to rapid change, arising from accumulated stocks, adjustment times, institutional habits or physical lags.

**Initial value**: The starting value assigned to a variable or stock at the beginning of a simulation (t = 0).

**Level**: In the studio, a plain variable without a unit or formula: an index from 0 to 100 that follows at once where its causes push it, away from 50, as today. Only stocks and delays take time, so in a loop without a stock one level accumulates, filling and draining like a stock. A reinforcing loop of levels grows faster and faster until it reaches 100; a balancing loop of levels closes the gap to its goal, and overshoots only when it holds a delay. In classical system dynamics "level" is an older word for a stock; the studio uses it for this plain kind instead.

**Loop dominance**: The condition in which one feedback loop exerts the strongest influence over a system's behaviour during a given period; shifts in dominance explain major turning points such as growth giving way to saturation or collapse.

**Opposite direction** (−): Link polarity indicating that cause and effect change in opposite directions: if the cause rises above what it would otherwise have been, the effect falls (and vice versa). Marked − in system dynamics and o in Senge (1990).

**Oscillation**: Repeated cyclical fluctuation above and below an equilibrium target, typically caused by a balancing feedback loop operating with significant time delays.

**Overshoot and collapse**: A dynamic mode in which a growing system exceeds its carrying capacity due to delays in feedback, eroding the resource base and triggering a steep subsequent decline.

**Polarity**: The direction of change along a causal link: whether a change in the cause moves the effect in the same direction (marked + in system dynamics, s in Senge's notation) or in the opposite direction (− or o), all else equal. Polarity describes direction only, never whether an effect is good or bad.

**Policy variable**: An exogenous variable directly controlled by the decision maker (such as a budget, price, capacity target or rule) used to formulate and test strategies.

**Pulse**: A temporary, sudden perturbation or shock applied to a variable during a simulation to test how feedback loops absorb, amplify or propagate disturbance.

**Qualitative simulation**: A normalised tendency simulation that illustrates how causal links, feedback loops and delays shape directional behaviour over time without claiming precise numerical forecasts.

**Reinforcing loop** (R): A feedback loop containing an even number of opposite links (including zero) that amplifies change, generating either accelerating growth (virtuous cycle) or accelerating decline (vicious cycle).

**Same direction** (+): Link polarity indicating that cause and effect change in the same direction: if the cause rises above what it would otherwise have been, the effect rises too (and if it falls, the effect falls). Marked + in system dynamics and s in Senge (1990).

**Stock**: An accumulation or state variable that characterises the state of a system at a point in time, creating memory, inertia and delays, and changing only through its inflows and outflows.

**System dynamics** (SD): A computer-aided methodology founded by Jay W. Forrester for mapping, modelling and simulating the nonlinear behaviour of complex systems over time using feedback loops, stocks, flows and delays.

**Time horizon**: The total span of time over which a system is studied or simulated, typically chosen long enough for key delays and feedback loops to unfold.

**Variable**: A named quantity, condition or attribute in a model whose level can increase or decrease over time.

## System archetypes

| English | Dutch (NL) | French (FR) |
|---|---|---|
| Accidental adversaries | Onbedoelde tegenstanders | Adversaires accidentels |
| Balancing process with delay | Balancerend proces met vertraging | Processus d’équilibrage avec retard |
| Eroding goals | Eroderende doelen | Érosion des objectifs |
| Escalation | Escalatie | Escalade |
| Fixes that fail | Oplossingen die averechts werken | Solutions qui échouent |
| Growth and underinvestment | Groei en onderinvestering | Croissance et sous-investissement |
| Limits to growth | Grenzen aan de groei | Limites à la croissance |
| Shifting the burden | Verschuiving van de last | Transfert de charge |
| Success to the successful | Succes voor de succesvollen | Le succès va au succès |
| System archetype | Systeemarchetype | Archétype systémique |
| Tragedy of the commons | Tragedie van de meent | Tragédie des biens communs |

**Accidental adversaries**: A system archetype in which partners who intend to collaborate take unilateral protective fixes that inadvertently obstruct each other, eroding trust and turning allies into opponents.

**Balancing process with delay**: A system archetype in which an actor adjusts towards a goal through a balancing loop whose feedback arrives late, causing repeated overcorrection, overshoot and oscillation.

**Eroding goals**: A system archetype in which a gap between a goal and actual performance is closed by gradually lowering the standard or goal rather than taking corrective action to improve performance.

**Escalation**: A system archetype in which two or more actors each view the other's defensive balancing action as a threat, creating a figure-eight reinforcing spiral of intensifying competition or conflict.

**Fixes that fail**: A system archetype where a quick balancing fix alleviates a symptom in the short run but activates a delayed reinforcing side effect that makes the original problem worse over time.

**Growth and underinvestment**: A system archetype extending limits to growth in which growth approaches a capacity limit that could be lifted by investing in capacity, but delayed recognition leads to lowered performance standards and chronic underinvestment.

**Limits to growth**: A system archetype where a reinforcing loop drives rapid growth until it encounters a balancing loop representing a constraint or resource limit, causing growth to slow, stall or reverse.

**Shifting the burden**: A system archetype where a fast symptomatic fix relieves pressure immediately, diverting attention and capacity away from a slower fundamental solution and often creating an addictive side effect that weakens fundamental capability.

**Success to the successful**: A system archetype in which two activities or actors compete for limited support or resources, and whichever achieves an early advantage receives progressively more resources while the other starves.

**System archetype**: A recurring generic structure of interacting reinforcing and balancing feedback loops that produces a recognisable behavioural pattern across completely different domains.

**Tragedy of the commons**: A system archetype in which multiple actors independently draw on a shared finite resource for individual benefit until collective overuse depletes or destroys the commons for everyone.

## Scenario thinking

| English | Dutch (NL) | French (FR) |
|---|---|---|
| Contextual environment | Contextuele omgeving | Environnement contextuel |
| Critical uncertainty | Kritieke onzekerheid | Incertitude critique |
| Driving force | Drijvende kracht | Force motrice |
| Focal question | Onderzoeksvraag | Question de recherche |
| Forecasting | Prognostiek | Prévision |
| Performance indicator | Prestatie-indicator | Indicateur de performance |
| Plausible future | Plausibele toekomst | Futur plausible |
| Predetermined element | Vaststaand gegeven | Élément prédéterminé |
| Robust strategy | Robuuste strategie | Stratégie robuste |
| Scenario | Scenario | Scénario |
| Scenario matrix | Scenariomatrix | Matrice de scénarios |
| Scenario thinking | Scenariodenken | Méthode des scénarios |
| Signpost | Vroeg signaal | Signal précurseur |
| Strategic foresight | Strategische toekomstverkenning | Prospective stratégique |
| Transactional environment | Transactionele omgeving | Environnement transactionnel |
| Wind tunnelling | Windtunnelen | Test en soufflerie |

**Contextual environment**: The wider world around an organisation and the parties it deals with, such as demography, technology or regulation, which it cannot influence; the ground scenarios are built on. Kees van der Heijden sets it against the transactional environment. The studio does not use the term in its interface, so the Dutch and French names here are the guide's own.

**Critical uncertainty**: An external driving force that combines high potential impact on the system with high uncertainty about its future direction, making it suitable as an axis of a scenario matrix.

**Driving force**: An underlying social, technological, economic, ecological, political or value-based force in the wider environment that shapes how a system and its scenarios unfold. In the studio, driving forces are collected on the Driving forces step, each with a STEEP sector, a kind and an impact.

**Focal question**: The specific strategic or systemic question that anchors a modelling or scenario exercise, determining the system boundary, time horizon and relevant uncertainties.

**Forecasting**: Estimating a single most likely future value or trajectory by extrapolating historical data and trends; reliable over short horizons when system structure remains stable, brittle under structural change.

**Performance indicator**: A key system variable marked with a normative direction (higher is better or lower is better) used to evaluate outcomes across scenarios and strategies.

**Plausible future**: A future state that could credibly happen given current understanding of physical, social and systemic mechanisms, without assigning it a single probability.

**Predetermined element**: A trend, demographic pipeline or structural constraint already set in motion whose unfolding over the time horizon is highly predictable across all plausible scenarios. It appears in every scenario, so it never makes a good axis of a scenario matrix.

**Robust strategy**: A strategy that performs acceptably well across all plausible scenarios rather than being narrowly optimised for a single predicted future.

**Scenario**: An internally consistent, plausible narrative of how the external environment might evolve over a chosen time horizon, constructed to test decisions rather than to predict a single outcome.

**Scenario matrix**: A 2×2 framework formed by crossing two independent critical uncertainties along orthogonal axes, generating four contrasting and structurally distinct plausible futures.

**Scenario thinking**: A structured strategic practice of exploring multiple plausible futures to challenge assumptions, illuminate risks and opportunities, and design robust decisions under deep uncertainty.

**Signpost**: An observable event or threshold, monitored over time, that shows early which scenario is starting to unfold, in time to adapt the strategy. The studio's interface calls them *Signposts* in English, *Vroege signalen* in Dutch and *Signaux précurseurs* in French.

**Strategic foresight**: An organisational discipline of systematically scanning, interpreting and anticipating medium- to long-term change to inform present strategy, innovation and policy.

**Transactional environment**: The part of an organisation's environment it deals with directly and can influence through its own actions: customers, suppliers, competitors and partners. Set against the contextual environment (van der Heijden); the Dutch and French names are the guide's own.

**Wind tunnelling**: The process of stress-testing candidate strategies across every scenario in a scenario matrix to see where each strategy succeeds, fails or requires adaptation.

---

Previous: [Scenario thinking](scenario-thinking.md) · Next: [FAQ and troubleshooting](faq.md)
