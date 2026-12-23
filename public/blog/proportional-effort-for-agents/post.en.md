# An AI Agent Shouldn't Spend the Same Effort on Everything

**Separate permission from effort, scale verification to the cost of being wrong, and count human attention as a real expense**

Working with AI agents, I sometimes feel I have gone from using a tool to managing a software engineering team.

I have to approve plans, coordinate different agents, inspect results, and decide what comes next. Even when AI can run many tasks at once, I do not have enough attention to absorb all the output.

What tires me more is seeing a very simple request turned into a fairly elaborate engineering project.

A good AI agent, I think, should not approach every task the same way.

It should commit real resources to genuinely hard problems, while letting simple things stay simple.

## Permission and Effort Should Be Separate

There are at least two distinct questions in how conservative an agent should be:

One is **what it is allowed to do**; the other is **how much effort it should spend doing it**.

The first is about safety and real-world consequences. The second is about efficiency.

The design I would prefer looks like this:

> An external system defines the blast radius and the minimum verification required; the model decides how much additional effort to spend within those bounds.

These two decisions belong apart because getting them wrong costs different amounts.

If a model tries a few extra implementations inside a controlled workspace, the loss is usually a bit of time and compute. But if it wrongly expands its own permissions, the consequences may be irreversible.

A filesystem can be rolled back. Information already leaked cannot.

Permissions therefore should not depend on the model happening to be careful. The system should constrain possible harm directly — through file scope, credential privileges, data access limits, and network controls.

The model needs to know what environment it is in, what permissions it holds, and which checks it must satisfy; then it can decide how to accomplish the task within those conditions.

Whether the result is actually correct is a separate matter.

## Freedom to Experiment Is Not Freedom to Ship

Even an agent that respects every permission boundary can produce seriously flawed code.

For example, it may be allowed to edit a database sync module, and the revised code might lose data only under some rare condition. That error violates no permission rule, and a casual smoke test may not catch it.

So I think development and delivery should carry different constraints.

Inside a bounded workspace, an agent should be free to experiment. But when a result is about to be merged, deployed, or allowed to touch real data, it must meet checks defined by the project in advance.

Those checks should stand independently of whether the agent *believes* the result is already good enough.

The model may decide whether to invest extra time in verification; it may not cancel required checks on its own.

This division cannot eliminate every error. But it reduces needless caution during development while keeping unverified work from being shipped directly.

## Not All Verification Has the Same Value

I once built a to-do list for my girlfriend: check off a task, and a penguin pops up shouting "SIU".

For that feature, I could hardly describe in advance what would make the penguin funny enough.

The simplest approach was to build it, look at it, and change it if it was not fun.

Even if the first attempt was wrong, the cost was negligible. I did not need a full design document, nor a complex verification regime for that animation.

A feature involving data consistency is entirely different. Software can look perfectly healthy while hiding a problem the user cannot yet observe.

So I tend to choose verification by **the cost of being wrong, how observable the error is, and whether it is reversible**:

| | Easy to observe | Hard to observe |
|---|---|---|
| Low cost of error | Build directly, iterate through use | Test key behaviors |
| High cost of error | Controlled trial, review before delivery | Independent verification, mandatory checks, staged rollout |

There are also two different questions here:

- **Verification**: does the implementation meet the stated requirements?
- **Validation**: are those requirements what the user actually needed?

Whether the penguin is fun is mostly the second question.

When the requirement itself is still fuzzy, real use often beats refining a requirements document. When correctness is well defined and errors are hard to spot, testing and verification carry much more weight.

One caveat: if both the code and the tests an AI writes rest on the same mistaken understanding, then every test passing will not turn that misunderstanding into the right requirement.

Meaningful verification needs a basis for judgment independent of the implementation.

## Human Attention Is a Cost Too

To judge how efficient an agent system is, I would not count only tokens consumed or tasks completed.

What is worth comparing is:

- how much compute it takes to reach an acceptable result;
- how much wall-clock time that takes;
- whether repeated runs are stable enough;
- how much time a person must spend confirming, reviewing, choosing, and redoing;
- whether necessary safety and quality requirements are met.

And above all, **human attention**.

Frequent permission popups look cautious. But if the user starts clicking "Allow" out of habit, the confirmation slowly loses its meaning.

Rather than asking at every step, I would rather grant a clear scope up front and be interrupted only when that scope needs to expand, when an important irreversible action is coming, or when genuine human judgment is required.

Likewise, when AI produces ten options, I do not necessarily want to compare all ten myself. For a clear request, I would rather it hand me one reliable result.

Parallel agents have the same problem: if I still have to review every output one by one, adding parallelism may stop improving my efficiency.

AI's capacity to generate can keep growing. Human attention cannot.

## Finally

I hope future agents allocate compute, time, verification, and human attention more sensibly.

Low-risk work should just act; high-cost work must meet necessary safeguards; extra effort should go where the problem is actually hard.

The measure of efficiency is not how much the AI did, but how much the person ultimately paid to get a result they are happy with.

After all, I built that penguin to-do list only to make my girlfriend smile for a moment after finishing a task.

I did not want to manage a software engineering team to do it.
