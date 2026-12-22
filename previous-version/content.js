// The eight scenes total 12 minutes. Sources and facilitation cues are in Notes.
const references = {
  models: ["OpenAI · Model selection", "https://developers.openai.com/api/docs/guides/model-selection"],
  loop: ["OpenAI · Unrolling the Codex agent loop", "https://openai.com/index/unrolling-the-codex-agent-loop/"],
  harness: ["OpenAI · Agents SDK", "https://openai.github.io/openai-agents-python/"],
  office: ["GitHub · Cloud development environments", "https://docs.github.com/en/codespaces/about-codespaces/what-are-codespaces"],
  mcp: ["Model Context Protocol · Architecture", "https://modelcontextprotocol.io/docs/learn/architecture"],
  jira: ["Atlassian · MCP server", "https://support.atlassian.com/atlassian-ai-gateway/docs/get-started-with-the-atlassian-remote-mcp-server/"],
  github: ["GitHub · MCP server", "https://github.com/github/github-mcp-server"],
  handbook: ["AGENTS.md · Project instructions", "https://agents.md/"],
  skills: ["Agent Skills · Overview", "https://agentskills.io/what-are-skills"],
  review: ["GitHub · Protected branches and required reviews", "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"]
};

const slides = [
  {
    name: "Anatomy of an AI Agent", time: "1 min",
    notes: [
      "Imagine customers can’t log in after copying their email address into our app. We want someone to reproduce the bug, fix it and hand the change to an engineer for review. What would a new employee need on day one?",
      "An AI agent is software that can choose steps, use tools and adjust its approach in pursuit of a goal. In agentic development, we delegate part of the software work and define how we’ll check it.",
      "We’ll make a separate sourcing decision for each part of the job. Here, buying means adopting a finished product, even on subscription. Renting means paying for access to capacity. Building means taking on design and maintenance ourselves."
    ],
    cue: "Ask which part the room would build first. Return to that answer at the end.",
    refs: ["loop"]
  },
  {
    name: "The brain", time: "1½ min", label: "The brain", key: "model",
    title: "Which model fits the job?",
    intro: "An agent uses a <strong>large language model (LLM)</strong> to decide how to reach a goal. We can rent access to different models and swap them as the work changes.",
    options: [
      ["Rat", "Sort incoming bug reports and flag login issues for the team.", "Small", "$"],
      ["Cat", "Write a test for a login bug when the steps are already clear.", "Medium", "$$"],
      ["Monkey", "Trace a login failure across the app and several services.", "Large", "$$$"]
    ],
    notes: [
      "Think about the difference between sorting a hundred tickets and investigating one difficult incident. The first job may need a small, fast model. The second may justify a more capable one. When the harness supports it, we can change models without replacing the rest of the system.",
      "The animals stand for hypothetical choices. Their costs are illustrative. Size alone doesn’t predict quality, speed or cost. A cheap call can become expensive if it takes multiple retries and a long human review.",
      "For this pilot we rent access from a provider. We could also run an existing model ourselves. Training a new model would be a separate investment. Compare options on the same set of real tasks and measure cost per accepted result."
    ],
    cue: "Select two animals. Ask whether the same model should handle both jobs.",
    refs: ["models","loop"]
  },
  {
    name: "The nervous system", time: "1½ min", label: "The body", key: "harness", art: "body",
    title: "How the agent takes action",
    intro: "The <strong>harness</strong> works like a nervous system. It takes the model’s request, runs a permitted tool and sends the result back.",
    detail: "<strong>Tools</strong> are the eyes and hands. They read files, edit code and run tests.",
    options: [
      ["Buy a coding agent", "A ready-made product supplies the harness and common tools. We choose which actions it can take."],
      ["Build a harness", "We design how tools run and when to ask for help. Our engineers also have to maintain that logic."]
    ],
    notes: [
      "Suppose the model asks to run the login test. The harness checks whether that’s allowed, calls the test tool and passes the result back. Now the model has evidence for its next decision. A reporting tool could also let it speak to us.",
      "A commercial coding agent packages much of this machinery. We can also start with an open-source framework. Building a custom harness makes sense when the way we coordinate work or enforce a required check is unusual enough to justify maintaining it.",
      "Buying a product still leaves us with decisions about approved tools, spending limits and who handles a failed run."
    ],
    cue: "Compare the choices. What would we need that a standard product cannot do?",
    refs: ["loop","harness"]
  },
  {
    name: "The office", time: "1½ min", label: "The execution environment", key: "office", art: "office",
    title: "We rent the office",
    alternate: "We run our own office",
    intro: "The <strong>execution environment</strong> is the agent’s workspace. It needs a copy of the code, the right software and a place to run tests.",
    detail: "Either way, we decide which files and systems the agent can reach.",
    options: [
      ["Rent a workspace", "A provider runs the computers. We rent the capacity we need and set up our project."],
      ["Run it ourselves", "We maintain the workspace ourselves. This can make sense if the code must stay on our network."]
    ],
    notes: [
      "When we hire a developer, we don’t start by constructing an office building. We rent a room and decide what belongs on the desk. In our example we rent an isolated cloud workspace, put a copy of the code there and install the test tools.",
      "The provider runs the underlying machines. Our engineers still choose what the agent can see and where it can make changes. We can give it test accounts without giving it access to live customer records.",
      "An existing internal platform may be a better fit if the project must stay on our network. We should include staffing, updates and support in that comparison. Running our own workspace can still involve rented hardware."
    ],
    cue: "Switch to running the office ourselves, then choose the setup you want to carry into the summary.",
    refs: ["office","harness"]
  },
  {
    name: "Connections to other systems", time: "1 min", label: "Company systems", key: "connector", art: "server",
    title: "A standard plug for software",
    intro: "The <strong>Model Context Protocol (MCP)</strong> defines how agents connect to other software. An MCP server offers specific tools and data.",
    detail: "With permission, our agent can read a Jira ticket and propose a fix in GitHub.",
    options: [
      ["Use existing connectors", "We can adopt the Jira and GitHub connectors and limit them to the projects this task needs."],
      ["Build a connector", "For a private issue tracker, we can build a small MCP server that only lets the agent read assigned tickets."]
    ],
    notes: [
      "Imagine the employee has a standard plug for company systems. MCP defines how it fits. Each server makes particular tools or data available. The ticket gives the agent useful context, such as a customer’s steps to reproduce the issue.",
      "We can use a vendor’s connector for common applications. If our issue tracker is unique, we might build that one connection and keep the standard GitHub connector. We would own testing and maintenance as the internal system changes.",
      "MCP is one way to integrate systems. Access still depends on the permissions we grant."
    ],
    cue: "Choose the private tracker to see how a single custom integration changes the plan.",
    refs: ["mcp","jira","github"]
  },
  {
    name: "The handbook and the badge", time: "1½ min", label: "Onboarding", key: "access", art: "manual",
    title: "The handbook and the badge",
    lines: [
      ["Project instructions", "in AGENTS.md explain how this team works."],
      ["Skills", "are reusable playbooks for tasks like testing a fix."],
      ["Permissions", "act like an access badge. They limit what the agent can do."]
    ],
    options: [
      ["Allow review requests", "The agent can submit a fix. An engineer must approve it before the team can merge it."],
      ["Allow local edits only", "The agent can edit and test its copy. An engineer must submit the change for review."]
    ],
    notes: [
      "We can buy the tools to write a handbook, but the team has to supply its own working practices. For example, the project instructions might say which tests to run. A skill can package a bug investigation procedure with scripts, examples and a checklist.",
      "Context is what’s on the desk right now, including the ticket, files and test results. The agent can use that information to decide which steps from the playbook apply.",
      "A written rule can guide behavior. A real permission check can block an action. In both of our examples, the agent can work on a copy and a human retains the approval decision."
    ],
    cue: "Let the audience choose how much access to grant. Watch where the agent stops in the next scene.",
    refs: ["handbook","skills","review"]
  },
  {
    name: "A login bug in practice", time: "2½ min", label: "The agent loop  /  Simulation",
    title: "Can the agent fix the login bug?",
    notes: [
      "Here’s our assignment. A customer pastes an email address into the login form and a stray space prevents sign-in. We want a tested fix for review. This is a scripted example with no connection to real company systems.",
      "The agent reads the ticket, reproduces the problem and makes a first change. Its next test reveals that a space at the beginning still causes the failure. Ask the room what should happen next.",
      "The harness sends that result back to the model. The agent adjusts its approach, runs the checks again and prepares the change. This is the agent loop. The outcome of one action changes the next action.",
      "The agent stops at our permission boundary. A human assesses the proposed change and the evidence. In real work we would also cap time and retries, and ask for help if the tests keep failing."
    ],
    cue: "Run the simulation or step through it. Pause at the failed test. For a second ending, change the badge on slide 6 and replay.",
    refs: ["loop","review"]
  },
  {
    name: "Build, buy, or rent?", time: "1½ min",
    notes: [
      "This is the plan we just assembled for one login bug. We can rent model capacity and a workspace, buy a coding product, reuse standard connections, and build the procedures that reflect our business. These are choices for this pilot. They can change independently.",
      "A unique internal system might justify a custom connector without changing the model or the office. If we take something in-house, name the team that will maintain it. If a supplier provides it, name the team that will check it.",
      "For a pilot, compare similar tickets with and without the agent. Include model usage, licenses, infrastructure, engineering time, retries and review. Divide by the number of fixes the team accepts. Check escaped defects and turnaround time too.",
      "The manager still owns the outcome. Choose one repeatable job, a reviewer and a clear test of success before scaling up."
    ],
    cue: "Ask which component deserves our own engineering time, and what evidence would justify the investment."
  }
];
