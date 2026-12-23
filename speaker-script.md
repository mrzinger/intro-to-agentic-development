# Anatomy of the agent

**Speaker script · 12 minutes · 11 slides**

Open index.html on the presentation screen. Keep this script on a separate device or print it. The italic lines are stage directions. The times are rehearsal targets.

Begin on slide 1. Click, press Space or use the right arrow to advance. Slide 9 opens on the engineer’s request. Advance six more times to reach the handoff, then twice for the architecture and the closing request. Keep Notes closed while presenting because the audience can see them.

The one message to land is this: buy or rent the machinery, and put our effort into context.

## 1. Anatomy of the agent · 0:00–0:45

*Begin with the whole robot. Point to its head and hands.*

What does an AI agent need to do a job? A brain to choose the next step, hands to carry it out and a way to check the result. We can buy or rent most of those parts. Our team supplies the context that tells the agent what a good result looks like.

To show why, we’ll follow one agent as it fixes a customer’s login bug. “I can sign in when I type my email address. When I paste the very same address, the app says it’s wrong.”

## 2. The brain · 0:45–1:30

*Zoom in on the brain. Point to the animals as you compare the three jobs.*

The brain is a large language model, or LLM. It can decide to check for spaces in the email address and generate the code for a test. At that point we have a suggestion and some code. No file has changed and no test has run.

We might use a small model to sort tickets and a larger one to trace a difficult bug. The dollar signs are illustrative.

We can pay for a hosted model or download the trained weights of a model like gpt-oss or Gemma and run it ourselves. Either way, how do we turn its suggestion into action?

## 3. The body · 1:30–2:30

*Point to the three tools, then trace the path from the brain to the hands and back.*

Tools give the agent eyes and hands. They let it read files, edit them and run tests. The harness coordinates them.

The model asks to run the login test. The harness checks that the action is allowed, runs it and returns the result. If the test fails, the model uses that evidence to choose a different step.

This is the part many teams are tempted to build. GitHub Copilot, Codex, Claude Code and others already include it. I’d buy it. We’d build our own only if an essential control were missing, and we were ready to maintain it for years.

## 4. We rent the office · 2:30–3:00

*Point to the robot’s hand, then the terminal. Trace the outline of the room.*

Imagine typing a command to run the login tests. The robot’s hands represent the tool that lets it run that command. The office supplies the terminal and a copy of the project.

We rent that whole workspace as an isolated sandbox. We choose what goes inside. For this bug, we give it the code, a test account and the login tests. Customer records stay outside.

## 5. How do we reach the agent? · 3:00–3:30

*Follow the camera to the telephone. Read the exchange aloud.*

The office door is closed. How do we reach our colleague? We pick up the phone. “Please fix the login bug.” The agent asks, “Which ticket should I check?”

That telephone is what developers call a surface. We can send the request from the GitHub Copilot app, our own terminal or a chat in the code editor. What we say becomes part of the agent’s working context.

## 6. Connected tools · 3:30–4:00

*Trace the straight line from Jira to the browser on the monitor.*

We use the telephone to give the agent a ticket number. The agent uses a tool to read the ticket in Jira.

The Model Context Protocol, or MCP, gives agents a common way to use tools. We can reuse existing connectors and decide what each one can access. We only need to build a connector if a suitable one doesn’t exist.

## 7. Handbook and badge · 4:00–5:00

*Point to the handbook, then the ID badge.*

On day one we give a new colleague two things. The handbook says how we work. The badge controls what they’re allowed to do.

The handbook is the start of our context. In our project it includes a file called AGENTS.md that says both login tests must pass before review.

The badge is enforced by the system. We configure GitHub so a change can’t reach the main codebase until the required checks pass and an engineer approves it. That safeguard holds even if the agent ignores a line in the handbook.

## 8. Context is what we build · 5:00–6:30

*Let the audience read the six cards. Point to the owner at the bottom of each one.*

Context is everything the agent needs to know about us to do the job right. A handbook is only one piece.

There’s the business knowledge: customers sign in with their email address. Architecture decisions: one shared service handles every login. Team instructions and skills: which tests to run and how. Tests and a definition of done. And live facts, such as today’s ticket and error log.

Most of this exists already. It’s in people’s heads, old documents and chat threads. Look at the bottom of each card. Every piece needs an owner, because an agent will follow outdated guidance as confidently as current guidance.

*Pause.*

More is not better. A 2026 study of repository instruction files found that they often added more than twenty per cent to the cost without improving success. Agents followed them, including instructions they didn’t need. So we keep context short, specific, owned and tested, and we give the agent only what the task needs.

## 9. Fix the login bug · 6:30–9:00

### 1. Assign the task · 6:30–6:45

*Trace the setup under the phone from the Copilot app to GitHub, then to the workspace and the agent. Read the engineer’s message. The black circle in the bottom row marks the current step in the seven-step walkthrough.*

Remember the telephone? An engineer starts a cloud session in the GitHub Copilot app. GitHub creates a workspace for the agent. The engineer sends a message. “Fix login bug AUTH-42.”

### 2. Read the ticket · 6:45–7:05

*Advance to the monitor. Point to the same ticket number in Jira.*

The agent uses an MCP tool to read AUTH-42 in Jira. The customer can sign in when they type their email address. Pasting it fails. Could they have copied an extra space along with the address?

### 3. Gather context · 7:05–7:25

*Advance to the open book. Point to the highlighted rule.*

The agent reads our instructions. Both login tests must pass before review. One checks for a space after the address. The other checks for a space before it. Someone on our team knew that mattered and wrote it down.

### 4. Try a fix · 7:25–7:45

*Advance to the code editor. Point to the highlighted line.*

The agent edits the copy in the sandbox. That highlighted line removes spaces from the end of the address. It’s a reasonable first attempt. The agent runs both tests.

### 5. Check the result · 7:45–8:05

*Advance to the results. Hold on the cross for three seconds.*

Would you send this for review? A space at the start still fails. Without our second test, this fix would have looked finished. That test captures a requirement our team has to define and own.

### 6. Revise and retest · 8:05–8:30

*Advance to two check marks.*

The agent removes spaces from both ends and reruns the same tests. Both pass. For this pilot I’d allow two attempts, then send the evidence to an engineer.

### 7. Hand off for review · 8:30–9:00

*Follow the handoff from the robot to the pull request to the engineer. Let “Needs review” remain visible.*

The agent opens a pull request, which is a proposed change. Both tests passed, and it still says “Needs review.” Did the fix change only the email field, or also how we handle passwords? An engineer answers that, and if it’s a rule we care about, we add it to the context.

## 10. Build, buy, or rent? · 9:00–10:30

*Walk the layers from the bottom up. Finish on the context layer.*

Here is the whole architecture on one page. At the bottom we rent the model and the workspace. We buy the coding agent. We reuse connectors. We configure the guardrails.

Bought doesn’t mean free. We still choose, set up, pay for and govern all of it. But suppliers will improve those layers without our engineers building them.

The context layer is different. It gets better only when we work on it. And if we keep it in plain documents, skills and tests, we can take most of it with us when we change supplier.

## 11. Fund the context · 10:30–12:00

*Show the whole office. Point to the four requests, then look at the audience.*

I’m asking for four things. One pilot, on a recurring task with a named reviewer. One person who owns the context. Time for the team to write down what they know, with a capped budget for tools. And an agreement now on how we’ll judge it.

Compare similar tasks with and without the agent. Add the cost of software, computing and people’s time, including preparing context, failed attempts and review. Divide by the number of fixes our engineers accept.

I’d expand only if that cost falls, customers get fixes at least as quickly and observed defects don’t rise over a period we agree before we start.

Which task has a clear test of success, and who will own what the agent needs to know?
