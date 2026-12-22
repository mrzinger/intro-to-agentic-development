# Anatomy of an AI agent

**Speaker script · 12 minutes · 10 slides**

Open index.html on the presentation screen. Keep this script on a separate device or print it. The italic lines are stage directions. The times are rehearsal targets.

Begin on slide 1. Click, press Space or use the right arrow to advance. Slide 8 opens on the ticket. Advance five more times to reach the handoff, then twice for the architecture and the closing request. Keep Notes closed while presenting because the audience can see them.

The one message to land is this: buy or rent the machinery, and put our effort into context.

## 1. Build the context · 0:00–0:45

*Begin on the brain. Lead with the answer.*

Here is the recommendation before the explanation. Most of what an AI agent needs can be bought or rented today. What nobody can sell us is context: what our company knows, how we work and what “done” means here. That’s where I want our effort to go.

To show why, we’ll follow one agent as it fixes a customer’s login bug. “I can sign in when I type my email address. When I paste the very same address, the app says it’s wrong.”

## 2. The brain · 0:45–1:30

*Point to the animals as you compare the three jobs.*

The brain is a large language model, or LLM. It reads the complaint and suggests what to try next. It’s a capable guesser that knows nothing about our company unless we tell it.

Models come in sizes. A small one can sort a support queue. A larger, more expensive one may be worth it for a bug that’s hard to trace. The dollar signs are illustrative.

We don’t train this. We rent it, and when our coding tool supports several models we can switch.

## 3. The body · 1:30–2:30

*Trace the path from the brain to “Run tests” and back.*

A model on its own can tell you which test to run, but it can’t run it. Tools let it read files, edit them and run tests. The harness coordinates them.

The model asks to run the login test. The harness checks that the action is allowed, runs it and returns the result. If the test fails, the model uses that evidence to choose a different step.

This is the part many teams are tempted to build. GitHub Copilot, Codex, Claude Code and others already include it. I’d buy it. We’d build our own only if an essential control were missing, and we were ready to maintain it for years.

## 4. We rent the office · 2:30–3:15

*Let the room appear. Point to the monitor.*

The office is the execution environment: a sandbox, a separate workspace where the agent can edit a copy of the code and run tests. We wouldn’t commission a building for one new colleague, so we rent it.

Our team still decides what goes in the room. For this bug that’s the application code, a test account and the login checks. No access to customer records, and the ticket is cleaned of personal data before the agent sees it.

## 5. Connected tools · 3:15–4:00

*Follow the connection from Jira through the blue MCP box to the monitor.*

The bug report is in Jira. The Model Context Protocol, or MCP, is a common way for an agent to ask another system for information or an action.

Connectors for Jira, GitHub and SharePoint already exist, so we reuse them and control what each one may access. We’d build one only where no suitable connector exists, typically for a system only we have.

So far we haven’t built anything. Every competitor can buy the same office.

## 6. Handbook and badge · 4:00–5:00

*Point to the handbook, then the ID badge.*

On day one we give a new colleague two things. The handbook says how we work. The badge controls what they’re allowed to do.

The handbook is the start of our context. In our project it includes a file called AGENTS.md that says both login tests must pass before review.

The badge is enforced by the system. We configure GitHub so a change can’t reach the main codebase until the required checks pass and an engineer approves it. That safeguard holds even if the agent ignores a line in the handbook.

## 7. Context is what we build · 5:00–6:30

*Let the audience read the six cards. Point to the owner at the bottom of each one.*

Context is everything the agent needs to know about us to do the job right. A handbook is only one piece.

There’s the business knowledge: customers sign in with their email address. Architecture decisions: one shared service handles every login. Team instructions and skills: which tests to run and how. Tests and a definition of done. And live facts, such as today’s ticket and error log.

Most of this exists already. It’s in people’s heads, old documents and chat threads. Look at the bottom of each card. Every piece needs an owner, because an agent will follow outdated guidance as confidently as current guidance.

*Pause.*

More is not better. A 2026 study of repository instruction files found that they often added more than twenty per cent to the cost without improving success. Agents followed them, including instructions they didn’t need. So we keep context short, specific, owned and tested, and we give the agent only what the task needs.

## 8. Fix the login bug · 6:30–9:00

### 1. Read the ticket · 6:30–6:55

*Entering slide 8 shows this first view. Let the monitor come into focus.*

This is a simulation. The agent has retrieved the Jira report. Typing works. Pasting fails. Could the customer have picked up an extra space when copying the address? The agent now has a theory to test.

### 2. Gather context · 6:55–7:20

*Advance to the open book. Point to the highlighted rule.*

The agent reads our instructions. Both login tests must pass before review. One checks for a space after the address. The other checks for a space before it. Someone on our team knew that mattered and wrote it down.

### 3. Try a fix · 7:20–7:40

*Advance to the code editor. Point to the green line.*

The agent edits the copy in the sandbox. That green line removes spaces from the end of the address. It’s a reasonable first attempt. The agent runs both tests.

### 4. Check the result · 7:40–8:05

*Advance to the results. Hold on the red cross for three seconds.*

Would you send this for review? A space at the start still fails. Without our second test, this fix would have looked finished. That test captures a requirement our team has to define and own.

### 5. Revise and retest · 8:05–8:30

*Advance to two green checks.*

The agent removes spaces from both ends and reruns the same tests. Both pass. For this pilot I’d allow two attempts, then send the evidence to an engineer.

### 6. Hand off for review · 8:30–9:00

*Advance to the badge and the pull request. Let “Needs review” remain visible.*

The agent opens a pull request, which is a proposed change. Both tests passed, and it still says “Needs review.” Did the fix change only the email field, or also how we handle passwords? An engineer answers that, and if it’s a rule we care about, we add it to the context.

## 9. Build, buy, or rent? · 9:00–10:30

*Walk the layers from the bottom up. Finish on the blue layer.*

Here is the whole architecture on one page. At the bottom we rent the model and the workspace. We buy the coding agent. We reuse connectors. We configure the guardrails.

Bought doesn’t mean free. We still choose, set up, pay for and govern all of it. But suppliers will improve those layers without our engineers building them.

The blue layer is different. It gets better only when we work on it. And if we keep it in plain documents, skills and tests, we can take most of it with us when we change supplier.

## 10. Fund the context · 10:30–12:00

*Show the whole office. Point to the four requests, then look at the audience.*

I’m asking for four things. One pilot, on a recurring task with a named reviewer. One person who owns the context. Time for the team to write down what they know, with a capped budget for tools. And an agreement now on how we’ll judge it.

Compare similar tasks with and without the agent. Add the cost of software, computing and people’s time, including preparing context, failed attempts and review. Divide by the number of fixes our engineers accept.

I’d expand only if that cost falls, customers get fixes at least as quickly and observed defects don’t rise over a period we agree before we start.

Which task has a clear test of success, and who will own what the agent needs to know?
