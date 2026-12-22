# Anatomy of an AI agent

**Speaker script · 12 minutes · 8 slides**

Open index.html on the presentation screen. Keep this script on a separate device or print it. The italic lines are stage directions. The times are rehearsal targets.

Begin on slide 1. Click, press Space or use the right arrow to advance. Slide 7 opens on the ticket. Advance five more times to reach the handoff, then once for the closing slide. Keep Notes closed while presenting because the audience can see them.

## 1. Anatomy of an AI agent · 0:00–1:00

*Begin on the brain. Read the customer’s words aloud.*

“I can sign in when I type my email address. When I paste the very same address, the app says it’s wrong.”

Your support team gets that message on Monday. How far would you trust an AI agent to go? Investigate the problem? Change the code? Release the fix to customers?

*Pause for three seconds.*

An AI agent can choose a step, use a tool and change course based on the result. In software development, that could mean revising a fix after a failed test.

We’ll ask the agent to prepare a tested fix for review. We’ll buy a coding tool, rent computing capacity and decide what to build ourselves. One subscription may cover several of those choices.

## 2. The brain · 1:00–2:30

*Point to the animals as you compare the three jobs. Keep the examples separate from the cost comparison.*

The brain is a large language model, or LLM. Give it that customer’s message and it might suggest looking for an extra space in the pasted address. That’s a promising guess. We still need a way to check it.

How much thinking do we want to pay for? Imagine a hundred messages like this in the support queue. The rat represents a small, fast model that could sort them by topic. The cat might write a test for this particular bug. The monkey represents a more expensive option we might try when the cause is hard to trace.

The dollar signs are illustrative. The animals don’t correspond to the three suppliers below.

When our coding tool supports several models, we can swap the brain without replacing the rest of the worker. I’d give two candidates the same set of past tickets and see how many fixes an engineer accepts. A cheaper model can cost more per fix if an engineer spends half an hour correcting each result.

## 3. The body · 2:30–4:00

*Trace the path from the brain to “Run tests” and back.*

Imagine hiring someone who can tell you exactly which test to run, but has no way to run it. That’s where we are with the model on its own.

Now we give our worker eyes and hands. One tool reads a file. Another edits it. A third runs a test. The nervous system that coordinates them is called the harness.

Here’s one round trip. The model asks to run the login test. The harness checks that the action is allowed, calls the tool and returns the result to the model. If the test fails, the model can use that evidence to choose a different next step.

We can buy a coding agent such as GitHub Copilot that already includes a harness. I’d build a custom harness only if the products we tried were missing an essential step or control, and the benefit justified maintaining it ourselves.

Where can we let it work?

## 4. We rent the office · 4:00–5:30

*Let the room appear. Point to the monitor when you introduce the tools.*

If one new colleague joined your team, would you commission a new office building? For this pilot, we rent the office.

The office is the execution environment. Here it’s a GitHub Copilot cloud sandbox, a separate workspace where the agent can edit a copy of the code and run tests. The provider looks after the computers. Our team decides what goes in the room.

For this login problem, we’ll give it the application code, a test account and a way to run the login checks. It can do the job without access to real customer records.

Watch the monitor as we go. It lets us see which tool is in use and what comes back. The software can receive those results directly.

If we already operate a suitable internal platform, we could run the workspace there. The business question is who will keep it running, and what that will cost.

There’s still something missing from the desk. Where does the work come from?

## 5. Connected tools · 5:30–6:30

*Follow the connection from Jira through the blue MCP box to the monitor.*

Our support team keeps bug reports in Jira. How can the agent read the ticket without someone copying it over?

The blue box stands for the Model Context Protocol, or MCP. It’s a common way for the agent to ask a connected system for information or an action. Here an MCP server offers a tool to look up a Jira ticket. There’s the report on our monitor.

The other names on the wall show possible connections. Each one needs its own access rules. We can reuse an existing connector for GitHub. If a vital system exists only inside our company, that might be the one connector worth building.

Who decides which doors this worker can open?

## 6. Handbook and badge · 6:30–8:00

*Point to the handbook, then the ID badge. Say “agents dot M D” for AGENTS.md.*

On day one, we give our worker two things. The handbook says how we do the job. The badge controls what the worker is allowed to do.

In our project, the handbook includes a file called AGENTS.md. It says both login tests must pass before review. A skill adds a reusable procedure. It might tell the agent how to set up a test account, run the checks and capture the results.

What happens if the agent skips a step?

*Pause. Point back to the badge.*

The badge lets the agent propose a change. We configure GitHub to block that change from reaching the main codebase until the required checks pass and an engineer approves it. That safeguard still works even if the agent misses a line in the handbook.

That’s work our team owns even when we buy the software. Let’s see how those choices play out with our customer’s login problem.

## 7. Fix the login bug · 8:00–10:30

### 1. Read the ticket · 8:00–8:25

*Entering slide 7 shows this first view. Let the monitor come into focus.*

This is a simulation. The agent has retrieved the Jira report. Remember the clue? Typing works. Pasting fails. Could the customer have picked up an extra space when copying the address? The agent now has a theory to test.

### 2. Read the handbook · 8:25–8:50

*Advance to the open book. Point to the highlighted rule.*

The agent reads the handbook. Both login tests must pass before review. One checks for an extra space after the address. The other checks for a space before it. The team’s testing skill shows the agent how to run both checks.

### 3. Try a fix · 8:50–9:10

*Advance to the code editor. Point to the green line.*

The agent edits the copy in the sandbox. That green line removes spaces from the end of the email address. It’s a reasonable first attempt. The agent runs both tests.

### 4. Check the result · 9:10–9:35

*Advance to the results. Hold on the red cross for three seconds.*

Would you send this for review? The test for a space at the end passes. The red cross tells us an address with a space at the beginning still fails. The harness returns that result to the model. Now it has a reason to change its approach.

### 5. Revise and retest · 9:35–10:00

*Advance to two green checks.*

The agent removes spaces from both ends of the email address and reruns the same tests. Both pass.

That’s the agent loop. The result changed the next action. For this pilot, I’d allow two attempts. A second failure would send the evidence to an engineer.

### 6. Hand off for review · 10:00–10:30

*Advance to the badge and the pull request. Let “Needs review” remain visible.*

The badge lets the agent open a pull request in GitHub. That’s a proposed change. Both tests passed, and the screen still says “Needs review.”

Here’s a question those tests didn’t cover. Did the fix change only the email field, or did it accidentally change how we handle passwords too?

## 8. Build, buy, or rent? · 10:30–12:00

*Advance to the whole office. Point to the four choices, then look back at the audience.*

So how far did we go? We delegated the investigation, the edit and the tests. An engineer still decides whether the change goes ahead.

Look at the office we put together. We rent model access and a workspace. We buy a coding agent. We reuse the connections to our company systems. We build our own procedures and set the rules for approval.

Here’s how I’d decide whether to expand the pilot. Compare similar bugs with and without the agent. For each group, add the cost of software, computing and people’s time, including failed attempts and review. Divide by the number of fixes our engineers accept.

I’d expand only if the cost per accepted fix falls, customers get fixes at least as quickly and we see no increase in defects after release.

I’d start with one recurring task and one named reviewer. Which task on your team has a clear test of success and a person ready to take responsibility for the result?
