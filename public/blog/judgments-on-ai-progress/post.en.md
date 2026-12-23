# A Few Judgments on Where AI Technology Stands

**More than making intelligence, I want to understand it**

## Foundation Models Still Deserve Our Expectation

At this stage, more than piling complexity onto agent systems, I still look forward to improvements in the foundation models themselves.

Using AI in practice, I increasingly feel that many elaborate workflows are essentially compensating for what the model cannot yet do: asking it to check its own output repeatedly, setting agents to review one another, constraining behavior with intricate prompts. These methods work, but some of this scaffolding may become unnecessary as models grow stronger.

That said, an agent's external memory, tool use, permission control, and task scheduling are not merely byproducts of weak models. They are infrastructure that complex tasks genuinely need.

What interests me more is this: which capabilities that currently require external engineering might eventually be absorbed into the model itself?

If a stronger model can do the same work with fewer calls, shorter context, and lower cost, the value of maintaining a complicated workflow falls accordingly.

So I remain optimistic about foundation models. I do not think we have reached the end of that road, nor do I believe today's agent architecture is destined to be the permanent shape of things.

## More Than Making Intelligence, I Want to Understand It

I think one of the important questions in AI research is whether we can truly understand why today's models have the abilities they do.

Models can solve increasingly complex problems. But *training* a model that possesses a capability and *understanding* how that capability arises are two different things.

Rather than endlessly debating whether some ability "emerged" at a particular parameter scale, I would rather ask:

- Can small-scale experiments predict the specific abilities a large model will acquire?
- Can we explain what data, training process, and architecture a given capability requires?
- Can we strengthen a capability through targeted intervention, without scaling the model across the board?

If we could answer these, model development might shift, at least in part, from trial-and-error toward more deliberate design.

I am not against scaling compute. Scientific understanding and engineering progress can proceed side by side. But I hope for theories that can guide the next experiment and predict the next training run — not just explain what already happened after the fact.

Nor do I think the Transformer is the final answer to intelligence. Perhaps more worth our effort than guessing the next architecture is understanding why the current one works so well.

This is also one reason I hope small models keep advancing.

Today's most capable AI is still expensive, and some models are not even open to ordinary users. I hope progress shows up not only in a higher ceiling, but also in a lower cost of reaching the same level of ability.

If only a handful of companies can afford the most advanced intelligence, then that progress means less to everyone else.

## What Learning to Program Is For

I have started to wonder whether learning a programming language itself will still deserve as much of our time in the future.

When you write a program, you are really doing two things at once: designing a way to solve a problem, and translating that method into code a machine can execute.

In the past those two were tightly bound. As AI develops, they are coming apart.

An imperfect but illuminating analogy: Lean.

Mathematicians use Lean to formalize propositions and proofs, with a kernel checking correctness. If AI can help with the formalization, a mathematician need not type every line of a proof by hand.

But the mathematician still has to judge whether the formalized proposition is the one they actually meant to prove.

Software development is much the same. AI can implement a feature, but understanding the requirement, breaking down the problem, and judging whether the implementation is sound remain human work.

This does not mean execution mechanics, language semantics, or data structures stop mattering. Quite the opposite: if someone cannot understand what a program is doing at all, they can hardly judge whether an AI's implementation is correct.

What I doubt is whether fluency in a particular programming language should still occupy so central a place in programming education.

Future education might put more weight on:

- turning real-world problems into computational ones;
- understanding how programs behave when they run;
- designing systems and organizing complexity;
- locating faults and testing one's own judgments;
- deciding whether a solution genuinely meets the need.

Writing code by hand can still be an important way to build these abilities — but it should not be the end goal of learning to program.

## When Implementation Gets Cheap, Finding the Requirement Matters More

When I build personal software with AI, I rarely start with a complete specification and then implement it.

More often I have only a rough idea. It is by actually using the thing that I gradually discover which features help, which parts feel awkward, and what I wanted in the first place.

When implementation is expensive, we have to settle the requirements up front, because a wrong design can mean costly rework.

But when implementation becomes cheap enough, building a prototype directly may beat spending hours debating requirements.

This is also why I think *taste* will matter more in software development ahead.

AI can quickly implement a clearly stated feature, but it is less easy for it to spot a small, unglamorous change that nobody has thought of and that would genuinely improve the experience.

That kind of noticing comes from long use, an understanding of the problem, and judgment about detail.

We do not write code for the sake of writing code. We want to solve a problem, or make life a little better.

When implementation is no longer the expensive part, knowing what is worth implementing may become the more important ability.
