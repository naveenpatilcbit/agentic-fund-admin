# Technical Glossary

This glossary defines the technical and platform terms used in the agentic fund admin architecture.

It intentionally excludes business-domain terminology and focuses only on platform, agent, memory, and integration concepts.

## Platform Glossary

- `Thread`
  A top-level chat container for a user conversation. A thread can contain multiple work contexts and agent interactions.

- `Turn`
  A single entry in a thread, such as a user message, assistant response, system event, recommendation, or status update.

- `Work Context`
  A unit of work within a thread, such as a reconciliation review, KPI follow-up, fund import flow, or one-pager generation flow.

- `Active Work Context`
  The currently focused work context inside a thread. Only one work context is active at a time.

- `Context Switch`
  The act of changing the active work context within the same thread.

- `Agent`
  A specialist execution unit responsible for a focused workflow or task family.

- `Agent Flow`
  The sequence of guided steps, decisions, tasks, and outputs produced after an agent is activated.

- `Agent Recommendation`
  A system-generated suggestion that a particular agent is the best fit for a user request. The user must confirm before activation.

- `Agent Activation`
  The point at which a recommended or manually selected agent begins operating in a work context.

- `Intent Routing`
  The process of interpreting a user message and deciding whether to answer directly, recommend an agent, continue an existing context, or ask for clarification.

- `Agent Registry`
  The central catalog of available agents, their capabilities, metadata, and routing rules.

- `Task Run`
  A long-running or asynchronous unit of execution started by an agent, such as extraction, reconciliation, import preparation, or document generation.

- `Task Event`
  A recorded status or progress update produced by a running task.

- `Artifact`
  Any uploaded, extracted, transformed, or generated file or structured output associated with a thread or work context.

- `Approval Action`
  An explicit user approval or rejection captured before a sensitive action is finalized.

## AI / Memory Glossary

- `Raw History`
  The complete stored record of turns, tasks, recommendations, and events in a thread.

- `Working Context`
  The subset of thread history and state that is assembled and sent to the model for the current step.

- `Compaction`
  The process of reducing model-facing history length while preserving enough continuity for the conversation to remain coherent.

- `Context Summary`
  A condensed representation of older thread history used instead of replaying the full raw transcript to the model.

- `History Reduction`
  A broader term for techniques such as truncation, summarization, or selective inclusion of prior turns.

- `Prompt Assembly`
  The process of constructing the final model input from system instructions, summaries, active context state, recent turns, unresolved items, and artifact references.

- `Thread-Scoped Memory`
  Memory that is limited to a single thread and is not automatically shared with other threads.

- `Recent Turns`
  The latest raw conversation entries kept verbatim in the model-facing prompt.

- `Unresolved State`
  Any pending question, approval, task, exception, or incomplete decision that must remain visible to the model and the user.

## Realtime / Integration Glossary

- `SSE`
  Server-Sent Events. A one-way server-to-client streaming mechanism used to push chat updates, task progress, and status changes to the UI.

- `Streaming`
  Incremental delivery of assistant output or task updates rather than waiting for a fully completed response.

- `Message Delta`
  A partial chunk of assistant output streamed before the full message is complete.

- `Message Completed`
  An event indicating that a streamed assistant message has finished.

- `Artifact Created`
  An event indicating that a new uploaded or generated artifact has been stored and is available for use.

- `Approval Required`
  A state or event indicating that the system is waiting for explicit user consent before proceeding.

- `Task Progress Event`
  A streamed or stored update showing the current status, percentage, or milestone of a task run.

- `Upload Artifact`
  A file provided by the user, such as a bank statement, PDF, or client template.

- `Generated Artifact`
  A file or output created by the system, such as a PPT draft, import package, extracted table, or reconciliation result.

- `Citation`
  A reference to the specific source, record, document section, or extracted evidence used to support an agent suggestion or output.

- `Evidence`
  The underlying supporting data behind a recommendation, extraction result, or reconciliation proposal.

## Agent Glossary

- `Collections Agent`
  The agent responsible for reminder and follow-up workflows related to collection-oriented operational tasks.

- `Portfolio Reporting Agent`
  The agent responsible for KPI follow-up and portfolio-company reporting workflows.

- `Bank Reconciliation Agent`
  The agent responsible for bank statement intake, extraction, matching, and reconciliation review workflows.

- `Fund Setup & Import Agent`
  The agent responsible for extracting structured setup-ready data from uploaded documents and preparing draft import packages.

- `One-Pager Studio Agent`
  The agent responsible for mapping current system data into a user-provided output template and generating a draft one-pager artifact.

- `Fund Operations Agent`
  A coordinator-style agent entry point that helps route users toward the most relevant specialist workflow.
