import { Module } from './types';

export const MODULES: Module[] = [
  {
    id: 'agentic_arch',
    title: 'Agentic Architecture & Orchestration',
    description: 'Mastering agentic loops, multi-agent systems, and orchestration patterns.',
    content: `
# Agentic Architecture & Orchestration

This domain covers the design and implementation of autonomous systems that can reason, plan, and execute complex tasks.

## Core Concepts
- **Agentic Loops**: Moving from linear "one-shot" prompts to iterative reasoning cycles (e.g., ReAct, Chain of Thought).
- **Multi-Agent Systems (MAS)**: Architectures where multiple specialized agents collaborate to solve a problem.
- **Orchestration Patterns**:
    - **Hub-and-Spoke**: A central coordinator manages communication between specialized workers.
    - **Coordinator-Subagent**: A hierarchical structure for task delegation.
- **Context Passing**: Strategies for maintaining state and relevant information across agent transitions.
- **Workflow Enforcement**: 
    - **Programmatic**: Hard-coded logic for agent transitions.
    - **Prompt-based**: Using the model's reasoning to determine the next step in a workflow.

## Task Decomposition
Breaking down high-level objectives into granular, executable steps that an agent or tool can handle.

## Session State Management
Maintaining a coherent history of interactions and tool outputs to ensure long-running tasks remain on track.
    `,
    questions: [
      {
        id: 'aa1',
        text: 'Which orchestration pattern involves a central agent managing specialized worker agents?',
        options: [
          'Linear Chain',
          'Hub-and-Spoke',
          'Peer-to-Peer',
          'Recursive Delegation'
        ],
        correctAnswer: 1,
        explanation: 'The Hub-and-Spoke pattern uses a central coordinator (the hub) to manage and delegate tasks to specialized agents (the spokes).'
      },
      {
        id: 'aa2',
        text: 'What is the primary advantage of programmatic workflow enforcement over prompt-based enforcement?',
        options: [
          'Greater flexibility',
          'Lower latency',
          'Higher reliability and predictability',
          'Reduced token usage'
        ],
        correctAnswer: 2,
        explanation: 'Programmatic enforcement provides strict, predictable boundaries for agent behavior, which is often preferred in production systems for reliability.'
      }
    ]
  },
  {
    id: 'tool_mcp',
    title: 'Tool Design & MCP Integration',
    description: 'Designing effective tools and integrating with the Model Context Protocol.',
    content: `
# Tool Design & MCP Integration

Tools allow Claude to interact with the external world. The Model Context Protocol (MCP) provides a standardized way to connect these tools.

## Designing Effective Tools
- **Descriptions**: Writing clear, concise, and unambiguous descriptions for tools and their parameters.
- **Structured Error Responses**: Handling transient, validation, business, and permission errors gracefully.
- **Tool Choice**: Configuring when the model should use a tool (\`auto\`, \`any\`, or a specific tool).

## Model Context Protocol (MCP)
- **Architecture**: Host, Client, and Server relationship.
- **Integration**: Managing environment variables and configuration at project and user levels.
- **Built-in Tools**: Leveraging standard tools like \`grep\`, \`glob\`, and \`read_file\` for efficient codebase interaction.

## Tool Distribution
Strategies for deploying and managing tools across different environments and agent instances.
    `,
    questions: [
      {
        id: 'tm1',
        text: 'When designing a tool, what is the most critical element for ensuring the model uses it correctly?',
        options: [
          'The complexity of the code',
          'The tool and parameter descriptions',
          'The speed of the execution',
          'The number of parameters'
        ],
        correctAnswer: 1,
        explanation: 'Clear and precise descriptions are essential for the model to understand the tool\'s purpose and how to provide the correct arguments.'
      },
      {
        id: 'tm2',
        text: 'Which MCP component is responsible for providing the actual resources and tools?',
        options: [
          'MCP Host',
          'MCP Client',
          'MCP Server',
          'MCP Transport'
        ],
        correctAnswer: 2,
        explanation: 'The MCP Server is the service that exposes specific resources, prompts, and tools to the host application.'
      }
    ]
  },
  {
    id: 'claude_code',
    title: 'Claude Code Configuration & Workflows',
    description: 'Optimizing development workflows with Claude Code and CLAUDE.md.',
    content: `
# Claude Code Configuration & Workflows

Claude Code is a CLI tool that brings agentic capabilities directly to your terminal and codebase.

## CLAUDE.md Hierarchy
- **User Level**: Global preferences.
- **Project Level**: Project-specific rules and context.
- **Directory Level**: Overrides for specific subdirectories.

## Customization
- **Slash Commands**: Creating custom shortcuts for common tasks.
- **Skills**: Extending Claude's capabilities with specialized scripts.
- **Glob Patterns**: Applying rules to specific file types or paths.

## Operational Modes
- **Plan Mode**: Claude outlines a solution before executing.
- **Direct Execution**: Claude performs tasks immediately.

## CI/CD Integration
Using the \`-p\` flag and structured JSON output to integrate Claude Code into automated pipelines.
    `,
    questions: [
      {
        id: 'cc1',
        text: 'Where should project-specific coding standards and context be defined for Claude Code?',
        options: [
          'package.json',
          'CLAUDE.md at the project root',
          '.env file',
          'README.md'
        ],
        correctAnswer: 1,
        explanation: 'The project-level CLAUDE.md file is the primary location for defining rules, standards, and context for a specific codebase.'
      },
      {
        id: 'cc2',
        text: 'What is the purpose of "Plan Mode" in Claude Code?',
        options: [
          'To reduce token usage',
          'To allow the user to review and approve a strategy before changes are made',
          'To speed up execution',
          'To bypass security checks'
        ],
        correctAnswer: 1,
        explanation: 'Plan Mode ensures that Claude thinks through a complex task and presents a strategy for human verification before proceeding with implementation.'
      }
    ]
  },
  {
    id: 'prompt_eng',
    title: 'Prompt Engineering & Structured Output',
    description: 'Advanced techniques for precision control and structured data extraction.',
    content: `
# Prompt Engineering & Structured Output

Mastering the nuances of communication with Claude to achieve consistent, high-quality results.

## Advanced Prompting
- **Explicit Criteria**: Defining clear rubrics for evaluation and generation.
- **Few-Shot Prompting**: Using diverse examples to guide the model's style and logic.
- **XML Tags**: Leveraging Claude's affinity for XML to structure complex prompts.

## Structured Output
- **Tool Use for JSON**: Using tool definitions to force Claude to return valid JSON matching a schema.
- **Validation-Retry Loops**: Programmatically checking output and asking for corrections if it fails validation.

## Scaling with Claude
- **Message Batches API**: Processing thousands of requests asynchronously at a lower cost.
- **Multi-Instance Review**: Using separate model instances to review outputs and avoid self-review bias.
    `,
    questions: [
      {
        id: 'pe1',
        text: 'What is the most reliable way to ensure Claude returns data in a specific JSON format?',
        options: [
          'Asking nicely in the prompt',
          'Using XML tags',
          'Defining a tool with a JSON schema and using tool_use',
          'Using few-shot examples only'
        ],
        correctAnswer: 2,
        explanation: 'Defining a tool with a strict JSON schema is the most robust way to guarantee structured output from Claude.'
      },
      {
        id: 'pe2',
        text: 'How can you mitigate "self-review bias" when using Claude for quality assurance?',
        options: [
          'Using a longer prompt',
          'Using a different model instance or a different prompt for the review task',
          'Asking Claude to be "very critical"',
          'Increasing the temperature'
        ],
        correctAnswer: 1,
        explanation: 'Using a fresh instance or a specialized "critic" prompt helps ensure the review is objective and doesn\'t just agree with the initial generation.'
      }
    ]
  },
  {
    id: 'context_rel',
    title: 'Context Management & Reliability',
    description: 'Ensuring system stability and managing large context windows effectively.',
    content: `
# Context Management & Reliability

Building production systems requires careful management of information flow and error handling.

## Context Preservation
- **Avoiding Progressive Summarization Traps**: Ensuring critical details aren't lost as context is condensed.
- **"Lost in the Middle" Effect**: Strategies for placing critical information where the model is most likely to attend to it.

## Reliability & Escalation
- **Escalation Triggers**: Defining when an agent should stop and ask for human intervention.
- **Error Propagation**: Passing structured context through error chains to allow for better debugging and recovery.

## Codebase Exploration
Strategies for navigating and understanding large, unfamiliar codebases efficiently.

## Human-in-the-Loop
Calibrating model confidence and implementing effective review workflows.
    `,
    questions: [
      {
        id: 'cr1',
        text: 'What is a common risk when using progressive summarization to manage long conversations?',
        options: [
          'Increased latency',
          'Loss of critical nuance and specific details over time',
          'Higher token costs',
          'Model hallucination'
        ],
        correctAnswer: 1,
        explanation: 'Progressive summarization can lead to "information decay" where important details are omitted in successive summaries.'
      },
      {
        id: 'cr2',
        text: 'When should an agentic system ideally trigger an escalation to a human?',
        options: [
          'After every tool call',
          'When confidence is low or a high-risk/ambiguous action is required',
          'Only when the API returns a 500 error',
          'Never, agents should be fully autonomous'
        ],
        correctAnswer: 1,
        explanation: 'Escalation is a safety and reliability mechanism used when the model encounters ambiguity or tasks with significant real-world impact.'
      }
    ]
  },
  {
    id: 'meta_6',
    title: 'Temporal Dynamics',
    description: 'Understanding time-based event processing and state evolution.',
    content: `
# Temporal Dynamics

Managing state over time is crucial for long-running agentic processes.

## Concepts
- **Event Sourcing**: Storing the history of state changes.
- **Time-to-Live (TTL)**: Managing context expiration.
- **Temporal Consistency**: Ensuring events are processed in order.
    `,
    questions: []
  },
  {
    id: 'meta_7',
    title: 'Latent Space Navigation',
    description: 'Exploring the underlying representations of models.',
    content: `
# Latent Space Navigation

Understanding how models map inputs to high-dimensional vector spaces.

## Concepts
- **Embeddings**: Vector representations of data.
- **Clustering**: Grouping similar concepts in latent space.
- **Interpolation**: Moving between concepts in the latent space.
    `,
    questions: []
  },
  {
    id: 'meta_8',
    title: 'Flattener Logic',
    description: 'Reducing complex structures into linear, actionable sequences.',
    content: `
# Flattener Logic

The process of converting hierarchical or complex data into a flat, sequential format for model consumption.

## Concepts
- **Serialization**: Converting objects to strings.
- **Linearization**: Flattening trees or graphs.
- **Token Optimization**: Minimizing token usage during flattening.
    `,
    questions: []
  },
  {
    id: 'meta_9',
    title: 'Seed Generation',
    description: 'Initializing agentic states and random entropy.',
    content: `
# Seed Generation

The foundation of deterministic behavior in stochastic systems.

## Concepts
- **Entropy Sources**: Where randomness comes from.
- **Determinism**: Reproducing agent behavior with fixed seeds.
- **State Initialization**: Setting up the starting point for a loop.
    `,
    questions: []
  },
  {
    id: 'meta_10',
    title: 'The Void',
    description: 'Handling unmapped states and undefined behaviors.',
    content: `
# The Void

The edge cases where models encounter undefined or unmapped states.

## Concepts
- **Error Handling**: Graceful degradation.
- **Fallback Mechanisms**: What to do when no tool or path is suitable.
- **Anomaly Detection**: Identifying when an agent is in an undefined state.
    `,
    questions: []
  }
];
