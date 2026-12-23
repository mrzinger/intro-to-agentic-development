const references = {
  "gptOss": ["OpenAI · gpt-oss", "https://openai.com/open-models/"],
  "gemma": ["Google · Gemma documentation", "https://ai.google.dev/gemma/docs"],
  "copilotApp": [
    "GitHub · GitHub Copilot app",
    "https://docs.github.com/en/copilot/concepts/copilot-surfaces/github-copilot-app"
  ],
  "ghCopilot": [
    "GitHub CLI · gh copilot",
    "https://cli.github.com/manual/gh_copilot"
  ],
  "editorChat": [
    "Visual Studio Code · Chat",
    "https://code.visualstudio.com/docs/chat/chat-overview"
  ],
  "models": [
    "OpenAI · Model selection",
    "https://developers.openai.com/api/docs/guides/model-selection"
  ],
  "loop": [
    "OpenAI · Unrolling the Codex agent loop",
    "https://openai.com/index/unrolling-the-codex-agent-loop/"
  ],
  "harness": [
    "OpenAI · Agents SDK",
    "https://openai.github.io/openai-agents-python/"
  ],
  "office": [
    "GitHub · Cloud sandboxes for GitHub Copilot",
    "https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/about-cloud-sandboxes"
  ],
  "mcp": [
    "Model Context Protocol · Architecture",
    "https://modelcontextprotocol.io/docs/learn/architecture"
  ],
  "jira": [
    "Atlassian · MCP server",
    "https://support.atlassian.com/atlassian-ai-gateway/docs/get-started-with-the-atlassian-remote-mcp-server/"
  ],
  "github": [
    "GitHub · MCP server",
    "https://github.com/github/github-mcp-server"
  ],
  "handbook": [
    "AGENTS.md · Project instructions",
    "https://agents.md/"
  ],
  "skills": [
    "Agent Skills · Overview",
    "https://agentskills.io/what-are-skills"
  ],
  "review": [
    "GitHub · Protected branches and required reviews",
    "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"
  ],
  "gpt": [
    "OpenAI · Models",
    "https://developers.openai.com/api/docs/models"
  ],
  "claude": [
    "Anthropic · Models",
    "https://platform.claude.com/docs/en/models/overview"
  ],
  "gemini": [
    "Google · Gemini models",
    "https://ai.google.dev/gemini-api/docs/models"
  ],
  "context": [
    "Anthropic · Effective context engineering for AI agents",
    "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
  ],
  "evidence": [
    "Research · Are repository context files helpful?",
    "https://arxiv.org/abs/2602.11988"
  ],
  "codex": [
    "OpenAI · Codex",
    "https://openai.com/codex/"
  ],
  "code": [
    "Anthropic · Claude Code",
    "https://code.claude.com/docs/en/overview"
  ],
  "cli": [
    "Google · Antigravity CLI",
    "https://developers.googleblog.com/en/an-important-update-transitioning-gemini-cli-to-antigravity-cli/"
  ],
  "agents": [
    "OpenAI · AGENTS.md",
    "https://developers.openai.com/codex/guides/agents-md/"
  ],
  "skillsClaude": [
    "Anthropic · Claude Code skills",
    "https://code.claude.com/docs/en/skills"
  ],
  "skillsGit": [
    "GitHub · Copilot skills",
    "https://docs.github.com/en/copilot/concepts/customizations/agent-skills"
  ],
  "marks": [
    "Company marks · Simple Icons",
    "https://simpleicons.org/"
  ],
  "foundry": [
    "Microsoft · Hosted agents in Foundry Agent Service",
    "https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents"
  ],
  "kubernetes": [
    "Kubernetes · Running agents with Agent Sandbox",
    "https://kubernetes.io/blog/2026/03/20/running-agents-on-kubernetes-with-agent-sandbox/"
  ],
  "project": [
    "GitHub · Support for agent instructions",
    "https://docs.github.com/en/copilot/reference/custom-instructions-support"
  ],
  "copilot": [
    "GitHub · Copilot agents",
    "https://docs.github.com/en/copilot/responsible-use/agents"
  ],
  "m365": [
    "Microsoft · Search SharePoint and Teams with Work IQ MCP",
    "https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/retrieve"
  ],
  "confluence": [
    "Atlassian · Search Jira and Confluence through MCP",
    "https://support.atlassian.com/atlassian-ai-gateway/docs/use-rovo-search-and-fetch-in-the-atlassian-remote-mcp-server/"
  ]
};

// Sources of context: icon, name, login bug example, who keeps it current.
const contextSources = [
  ["Building2", "Business knowledge", "Customers sign in with their email address", "Product owners"],
  ["Network", "Architecture decisions", "One shared service handles every login", "Architects"],
  ["BookOpen", "Team instructions", "Both login tests must pass before review", "Development team"],
  ["ListChecks", "Skills", "How to set up a test account and run checks", "Development team"],
  ["CircleCheck", "Tests and definition of done", "Spaces before or after an address are ignored", "Development and QA"],
  ["FileSearch", "Live facts", "The Jira report, the code and the error logs", "System owners"]
];

// Architecture layers from top to bottom: icon, decision, layer, examples, our job.
const architecture = [
  ["BookOpenCheck", "Build", "Context", "Knowledge, instructions, skills and tests", "Write it, own it, keep it current"],
  ["ShieldCheck", "Configure", "Guardrails", "Permissions, required checks and approvals", "Set our rules"],
  ["Cable", "Reuse", "Connectors", "MCP servers for GitHub, Jira, SharePoint", "Build if no suitable one exists"],
  ["Terminal", "Buy", "Coding agent", "GitHub Copilot, Codex, Claude Code", "Choose and set up"],
  ["Monitor", "Rent", "Workspace", "Cloud sandbox for edits and tests", "Set network and data limits"],
  ["Model", "Rent", "Model", "GPT, Claude, Gemini", "Match to the job and budget"]
];

const phoneCam = [-65, 163, 182, 136];
const slides = [
  {
    "name": "Anatomy of the agent",
    "time": "¾ min",
    "cam": [32, 100, 235, 286],
    "examples": [],
    "refs": [
      "loop"
    ]
  },
  {
    "name": "The brain",
    "time": "¾ min",
    "title": "The brain",
    "label": "Large language model (LLM) · Rent or self-host",
    "line": "The model decides what to try and generates code. It can’t edit files or run tests on its own.",
    "cam": [
      32,
      1,
      84,
      56
    ],
    "examples": [
      {
        "provider": "openai",
        "name": "GPT", "access": "Hosted API",
        "ref": "gpt",
        "detail": "A model family that can reason about code. Here it could infer why one customer’s sign-in failed."
      },
      {
        "provider": "anthropic",
        "name": "Claude", "access": "Hosted API",
        "ref": "claude",
        "detail": "A model family that can work through coding tasks. It could propose a test for the sign-in form."
      },
      {
        "provider": "google",
        "name": "Gemini", "access": "Hosted API",
        "ref": "gemini",
        "detail": "A model family that can reason over a long input, such as a bug report and the relevant code."
      },
      {
        "provider": "openai",
        "name": "gpt-oss", "access": "Open weights",
        "ref": "gptOss",
        "detail": "OpenAI publishes the trained model weights for download. A team can run gpt-oss on its own hardware and ask it to propose a fix for the login bug."
      },
      {
        "provider": "google",
        "name": "Gemma", "access": "Open weights",
        "ref": "gemma",
        "detail": "Google’s Gemma models have downloadable weights. A team can run a model locally to draft a login test. The agent still needs a tool to run that test."
      }
    ],
    "refs": [
      "models",
      "gpt",
      "claude",
      "gemini",
      "gptOss",
      "gemma"
    ],
    "recap": "The model can decide which test to write and generate the code. It needs tools to save the file and run the test.",
    "tiers": [
      [
        "rat",
        "Small",
        "$",
        "Sort tickets"
      ],
      [
        "cat",
        "Medium",
        "$$",
        "Write tests"
      ],
      [
        "monkey",
        "Large",
        "$$$",
        "Trace bugs"
      ]
    ]
  },
  {
    "name": "The nervous system",
    "time": "1 min",
    "title": "The body",
    "label": "Harness and tools · Buy",
    "line": "The harness is the nervous system. Tools are the eyes and hands.",
    "cam": [
      49,
      103,
      350,
      253
    ],
    "examples": [
      {
        "provider": "githubcopilot",
        "name": "GitHub Copilot",
        "ref": "copilot",
        "detail": "GitHub Copilot can work on a task in the cloud, edit code and open a pull request for a teammate to review."
      },
      {
        "provider": "openai",
        "name": "Codex",
        "ref": "codex",
        "detail": "A coding agent that can inspect a project, edit files and run tests. The harness returns test results to the model."
      },
      {
        "provider": "anthropic",
        "name": "Claude Code",
        "ref": "code",
        "detail": "A coding agent that can inspect files and use development tools. A team can configure which actions require approval."
      },
      {
        "provider": "google",
        "name": "Antigravity CLI",
        "ref": "cli",
        "detail": "Google’s coding agent for the terminal. It illustrates how a team can adopt an existing harness and extend it."
      }
    ],
    "refs": [
      "copilot",
      "loop",
      "codex",
      "code",
      "cli"
    ],
    "recap": "The harness runs a tool and sends the result back to the model. Vendors already sell this. A custom harness adds maintenance work we would own."
  },
  {
    "name": "The office",
    "time": "½ min",
    "title": "We rent the office",
    "label": "Agent workspace · Rent",
    "line": "The agent uses its tools to run commands. The workspace provides the terminal, code and tests.",
    "cam": [
      90,
      71,
      466,
      360
    ],
    "examples": [
      {
        "provider": "githubcopilot",
        "name": "GitHub Copilot cloud sandboxes",
        "ref": "office",
        "detail": "GitHub creates an isolated Linux workspace for a Copilot cloud session. The agent can edit a copy of the code and run tests there."
      },
      {
        "provider": "microsoft",
        "name": "Foundry agent sandboxes",
        "ref": "foundry",
        "detail": "Microsoft Foundry provides each hosted agent session with its own sandbox. The team supplies the agent code and chooses the computing resources."
      },
      {
        "provider": "kubernetes",
        "name": "Agent Sandbox",
        "ref": "kubernetes",
        "detail": "Kubernetes (K8s) is the platform. Agent Sandbox is an open-source project that our team can install and manage on a Kubernetes cluster."
      }
    ],
    "refs": [
      "office",
      "foundry",
      "kubernetes"
    ],
    "recap": "The robot’s hands represent its ability to run a command. The office is an isolated workspace with a terminal and a copy of the code and tests. We can rent this sandbox or run our own on Kubernetes."
  },
  {
    "name": "The telephone",
    "time": "½ min",
    "title": "How do we reach the agent?",
    "label": "User interface (surface) · Reuse",
    "line": "An app, our own terminal or a code editor can be our telephone. We use it to give the agent a task and answer its questions.",
    "cam": phoneCam,
    "dialogue": ["You", "Please fix the login bug.", "Agent", "Which ticket should I check?"],
    "examples": [
      {
        "provider": "githubcopilot",
        "name": "GitHub Copilot app",
        "ref": "copilotApp",
        "detail": "In the desktop app, start a session, describe the login bug and follow the agent’s progress. You can review the proposed changes in the same app."
      },
      {
        "provider": "github",
        "name": "GitHub CLI",
        "ref": "ghCopilot",
        "detail": "From a terminal, run <code>gh copilot</code> to launch GitHub Copilot CLI. Describe the login bug and ask which tests the agent plans to run."
      },
      {
        "provider": "microsoft",
        "name": "VS Code chat",
        "ref": "editorChat",
        "detail": "In the editor’s chat, attach the login file to your request. Ask the agent to explain the failure and review the proposed edits alongside the code."
      }
    ],
    "refs": ["copilotApp", "ghCopilot", "editorChat"],
    "recap": "A surface is the interface we use to talk to the agent. We can send a request from our own terminal while the agent runs tests in its workspace. Our conversation becomes part of its working context."
  },
  {
    "name": "Connections to other systems",
    "time": "½ min",
    "title": "Connected tools",
    "label": "Model Context Protocol (MCP) · Reuse",
    "line": "MCP servers connect the agent to company tools. Here the agent reads a Jira bug report.",
    "cam": [
      219,
      71,
      716,
      360
    ],
    "examples": [
      {
        "provider": "github",
        "name": "GitHub MCP",
        "ref": "github",
        "detail": "The GitHub MCP server can give an agent access to repository tools. Permissions determine which changes it can submit."
      },
      {
        "provider": "jira",
        "name": "Jira",
        "ref": "jira",
        "detail": "The Atlassian MCP server can let the agent retrieve the report that describes the login failure."
      },
      {
        "provider": "microsoftsharepoint",
        "name": "SharePoint",
        "ref": "m365",
        "detail": "With the right permissions, the agent can look up the team’s release checklist in SharePoint through Work IQ MCP."
      },
      {
        "provider": "confluence",
        "name": "Confluence",
        "ref": "confluence",
        "detail": "The Atlassian MCP server lets the agent find a troubleshooting guide in Confluence and read the relevant steps."
      },
      {
        "provider": "microsoftteams",
        "name": "Microsoft Teams",
        "ref": "m365",
        "detail": "Through Work IQ MCP, the agent can search Teams messages the user can access for earlier reports of the login problem."
      }
    ],
    "refs": [
      "mcp",
      "github",
      "jira",
      "m365",
      "confluence"
    ],
    "recap": "MCP gives agents a standard way to use company tools. Here the agent can read a Jira ticket. Select a tool on the wall to explore its role."
  },
  {
    "name": "The handbook and the badge",
    "time": "1 min",
    "title": "Handbook and badge",
    "label": "Context and access · Build",
    "line": "The handbook tells the agent how we work. The badge limits what it can do.",
    "cam": [
      219,
      71,
      716,
      360
    ],
    "examples": [
      {
        "provider": "githubcopilot",
        "name": "GitHub Copilot skills",
        "ref": "skillsGit",
        "detail": "A Copilot skill can package instructions and resources for a repeated task, such as checking a fix before review."
      },
      {
        "provider": "openai",
        "name": "Codex · AGENTS.md",
        "ref": "agents",
        "detail": "Codex reads AGENTS.md files for project instructions. Our team might specify which login tests to run."
      },
      {
        "provider": "anthropic",
        "name": "Claude Code skills",
        "ref": "skillsClaude",
        "detail": "A skill can give Claude Code a reusable procedure, such as reproducing a bug before changing code."
      }
    ],
    "refs": [
      "skillsGit",
      "agents",
      "skillsClaude",
      "review"
    ],
    "recap": "The handbook says which tests to run. A skill explains how. The badge lets the agent propose a change. We require an engineer’s approval before it goes into the main codebase."
  },
  {
    "name": "Context",
    "time": "1½ min",
    "title": "Context is what we <em>build</em>",
    "label": "The part nobody can sell us",
    "line": "Everything the agent needs to know about us to do the job right.",
    "cam": [
      219,
      71,
      716,
      360
    ],
    "diagram": "context",
    "examples": [],
    "refs": [
      "context",
      "evidence",
      "project",
      "skills"
    ],
    "recap": "A new hire with no onboarding guesses, and so does an agent. Give it only what the task needs. Research found that repository context files often add cost without improving results, so keep ours short, owned and tested."
  },
  {
    "name": "A login bug in practice",
    "time": "2½ min",
    "title": "Fix the login bug",
    "label": "The agent loop · Simulation",
    "cam": [
      233,
      71,
      680,
      359
    ],
    "examples": [
      {
        "provider": "githubcopilot",
        "name": "GitHub Copilot app",
        "ref": "copilotApp",
        "icon": "Phone", "label": "Copilot app", "shots": ["request"],
        "detail": "An engineer chooses a cloud session in the app and asks the agent to fix the login bug in Jira ticket AUTH-42."
      },
      {
        "provider": "github",
        "name": "GitHub cloud session", "ref": "office",
        "label": "GitHub", "action": "Start session", "shots": ["request"],
        "detail": "The Copilot app sends the request to GitHub. GitHub creates an isolated workspace for this cloud session."
      },
      {
        "provider": "githubcopilot",
        "name": "Copilot cloud sandbox",
        "ref": "office",
        "icon": "Monitor", "label": "Workspace", "action": "Create", "shots": ["request"],
        "detail": "The workspace is a cloud sandbox with a terminal and a copy of the repository. The agent runs here, edits files and tests changes."
      },
      {
        "name": "Coding agent", "ref": "loop",
        "icon": "Agent", "label": "Agent", "action": "Run", "shots": ["request"],
        "detail": "The agent runs in the workspace GitHub provides. It uses the ticket number in the engineer’s message to look up the bug."
      },
      {
        "provider": "jira",
        "name": "Jira",
        "ref": "jira",
        "label": "Jira ticket", "shots": ["issue"],
        "detail": "The agent uses an MCP tool to read AUTH-42. The customer can sign in by typing an email address, but pasting it fails."
      },
      {
        "name": "Project handbook", "ref": "handbook",
        "icon": "BookOpen", "label": "Handbook", "shots": ["handbook"],
        "detail": "The agent reads AGENTS.md and learns that both login tests must pass before review."
      },
      {
        "name": "Code and tests", "ref": "loop",
        "icon": "CodeXml", "label": "Code", "shots": ["edit", "fail", "pass"],
        "detail": "The first edit handles only trailing spaces. A failed test leads the agent to trim both ends and run both tests again."
      },
      {
        "provider": "github",
        "name": "Pull requests",
        "ref": "review",
        "icon": "GitPullRequest", "label": "Pull request", "shots": ["reviewer"],
        "detail": "A pull request lets a teammate inspect the proposed change. Team rules can require approval before merging."
      },
      {
        "name": "Human review", "ref": "review",
        "icon": "Reviewer", "label": "Engineer", "shots": ["reviewer"],
        "detail": "An engineer checks the change and the test results, then approves the pull request or asks the agent for another revision."
      }
    ],
    "refs": [
      "copilotApp",
      "jira",
      "project",
      "office",
      "loop",
      "github",
      "review"
    ],
    "recap": "An engineer sends the agent a Jira ticket number in the GitHub Copilot app. The agent reads the report, tests a fix and opens a pull request for review."
  },
  {
    "name": "Build, buy, or rent?",
    "time": "1½ min",
    "title": "Build, buy, or rent?",
    "label": "The architecture on one page",
    "line": "Get the machinery from the market. Put our effort into the top layer.",
    "cam": [
      219,
      71,
      716,
      360
    ],
    "diagram": "stack",
    "examples": [],
    "refs": [
      "copilot",
      "office",
      "mcp",
      "review"
    ],
    "recap": "Vendors provide models, coding agents, workspaces and many connectors. We still choose, configure and pay for them. Our own work is the context, the rules and any connector the market doesn’t offer."
  },
  {
    "name": "What we ask",
    "time": "1½ min",
    "title": "Fund the <em>context</em>",
    "label": "What we ask of you",
    "line": "One pilot. A named owner. Time to write down what we know.",
    "cam": [
      219,
      71,
      716,
      360
    ],
    "examples": [],
    "recap": "Expand only if cost per accepted fix falls without slower fixes or more defects."
  }
];
