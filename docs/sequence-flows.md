# Sequence Flows

This document captures the main technical interaction flows for the agentic fund admin platform.

The goal is to make thread behavior, agent routing, task execution, streaming, and compaction easier to reason about before implementation.

## 1. Typed Message With Direct Response

Use this flow when the user sends a message that does not require a specialist agent recommendation.

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Web UI
    participant API as ASP.NET Core API
    participant TS as Thread Service
    participant IR as Intent Router
    participant PS as Prompt Builder
    participant SK as Semantic Kernel
    participant SSE as SSE Stream
    participant DB as Database

    U->>UI: Type free-form message
    UI->>API: POST /api/threads/{threadId}/messages
    API->>TS: Create user turn
    TS->>DB: Persist thread turn
    API->>IR: Route intent
    IR-->>API: Continue in current thread without agent recommendation
    API->>PS: Build working context
    PS->>DB: Load summaries, recent turns, active work context
    PS-->>API: Compacted model input
    API->>SK: Generate assistant response
    SK-->>API: Stream assistant output
    API-->>SSE: message.delta
    API->>TS: Create assistant turn
    TS->>DB: Persist assistant turn
    API-->>SSE: message.completed
```

### Notes

- The full raw history stays in storage.
- Only compacted working context is sent to the model.
- SSE is used only for server-to-client updates.

## 2. Typed Message Leading To Agent Recommendation

Use this flow when user text matches an existing specialist workflow.

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Web UI
    participant API as ASP.NET Core API
    participant TS as Thread Service
    participant IR as Intent Router
    participant AR as Agent Registry
    participant DB as Database
    participant SSE as SSE Stream

    U->>UI: "ApexCloud still has not uploaded KPIs"
    UI->>API: POST /api/threads/{threadId}/messages
    API->>TS: Create user turn
    TS->>DB: Persist user turn
    API->>IR: Route intent
    IR->>AR: Find matching agent
    AR-->>IR: Portfolio Reporting Agent
    IR-->>API: Recommend agent with confidence and reason
    API->>DB: Persist agent recommendation
    API-->>UI: Recommendation response
    API-->>SSE: agent.recommended
```

### Notes

- The user is not automatically moved into the agent flow.
- Recommendation must include:
  - agent id
  - human-readable label
  - reason
  - confidence

## 3. User Confirms Recommended Agent

Use this flow after the user accepts a suggested agent.

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Web UI
    participant API as ASP.NET Core API
    participant WS as Work Context Service
    participant AE as Agent Execution Service
    participant DB as Database
    participant SSE as SSE Stream

    U->>UI: Confirm recommended agent
    UI->>API: POST /api/threads/{threadId}/recommendations/{recommendationId}/confirm
    API->>WS: Create or resume work context
    WS->>DB: Persist work context
    API->>DB: Persist agent activation
    API->>DB: Mark recommendation accepted
    API-->>SSE: context.activated
    API-->>SSE: agent.activated
    API->>AE: Start agent flow
    AE-->>SSE: message.delta
    AE-->>SSE: message.completed
```

### Notes

- A thread can contain multiple work contexts.
- Only one work context should be active at a time.
- Agent activation should always be tied to a work context.

## 4. User Manually Starts An Agent From The UI

Use this flow when the user clicks an available agent card instead of typing first.

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Web UI
    participant API as ASP.NET Core API
    participant WS as Work Context Service
    participant AE as Agent Execution Service
    participant DB as Database
    participant SSE as SSE Stream

    U->>UI: Click agent entry point
    UI->>API: POST /api/threads/{threadId}/agents/{agentId}/start
    API->>WS: Create or resume work context
    WS->>DB: Persist work context
    API->>DB: Persist agent activation
    API-->>SSE: context.activated
    API-->>SSE: agent.activated
    API->>AE: Start agent intro step
    AE-->>SSE: message.completed
```

### Notes

- This bypasses the recommendation step because the user already chose the agent explicitly.
- The system should still persist the activation in the same way.

## 5. Context Switch Inside The Same Thread

Use this flow when the user changes from one ongoing unit of work to another without leaving the thread.

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Web UI
    participant API as ASP.NET Core API
    participant WS as Work Context Service
    participant DB as Database
    participant SSE as SSE Stream

    U->>UI: Select another work context
    UI->>API: POST /api/threads/{threadId}/contexts/{workContextId}/activate
    API->>WS: Set active work context
    WS->>DB: Update thread.active_work_context_id
    API->>DB: Persist system turn for context switch
    API-->>SSE: context.switched
    API-->>UI: Context switch response
```

### Notes

- Context switching changes the active operating state, not the thread boundary.
- Memory remains thread-scoped even after the switch.

## 6. Long-Running Task With SSE Updates

Use this flow for extraction, reconciliation, PDF import, and one-pager generation.

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Web UI
    participant API as ASP.NET Core API
    participant TO as Task Orchestrator
    participant Q as Background Queue
    participant W as Worker
    participant AS as Artifact Service
    participant DB as Database
    participant SSE as SSE Stream

    U->>UI: Start long-running action
    UI->>API: POST /api/tasks/start or workflow action endpoint
    API->>TO: Create task run
    TO->>DB: Persist task_run
    API-->>SSE: task.created
    TO->>Q: Enqueue background job
    Q->>W: Execute task
    W->>DB: Update task progress
    W-->>SSE: task.progress
    W->>AS: Save generated or extracted artifact
    AS->>DB: Persist artifact metadata
    W-->>SSE: artifact.created
    W->>DB: Mark task completed
    W-->>SSE: task.completed
```

### Notes

- HTTP starts the task.
- SSE streams status back to the client.
- Task execution should not depend on the client staying connected.

## 7. Approval-Gated Task Flow

Use this flow for any step where the system can propose but should not finalize without consent.

```mermaid
sequenceDiagram
    participant W as Worker or Agent
    participant API as ASP.NET Core API
    participant DB as Database
    participant SSE as SSE Stream
    participant U as User
    participant UI as Web UI

    W->>API: Produce draft result
    API->>DB: Persist draft artifact or proposed action
    API->>DB: Mark task waiting_for_approval
    API-->>SSE: approval.required
    U->>UI: Approve or reject
    UI->>API: POST /api/tasks/{taskRunId}/approve or reject
    API->>DB: Persist approval action
    API->>DB: Update task status
    API-->>SSE: approval.recorded
    API-->>SSE: task.completed
```

### Notes

- This pattern should be used for reconciliation finalization, draft imports, and similar actions.
- Approval should be explicit and auditable.

## 8. File Upload And Artifact Registration

Use this flow for uploaded statements, templates, and PDFs.

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Web UI
    participant API as ASP.NET Core API
    participant AS as Artifact Service
    participant FS as File Storage
    participant DB as Database
    participant SSE as SSE Stream

    U->>UI: Upload file
    UI->>API: POST /api/threads/{threadId}/artifacts/upload
    API->>AS: Validate and register artifact
    AS->>FS: Save binary file
    AS->>DB: Persist artifact record
    API-->>SSE: artifact.created
    API-->>UI: Upload response with artifact id
```

### Notes

- Uploaded files should become first-class artifacts.
- Later agent steps should refer to artifact ids, not only filenames.

## 9. Compaction And Prompt Assembly

Use this flow whenever history becomes too large for efficient prompting.

```mermaid
sequenceDiagram
    participant API as ASP.NET Core API
    participant CS as Compaction Service
    participant DB as Database
    participant SK as Semantic Kernel

    API->>CS: Build model-facing context
    CS->>DB: Load raw turns, summaries, active context, unresolved state
    alt Compaction needed
        CS->>SK: Summarize older turns
        SK-->>CS: Summary output
        CS->>DB: Persist context summary
    end
    CS-->>API: Prompt package with summary + recent turns + active context
```

### Notes

- Raw history is never deleted from storage.
- Compaction changes only what is sent to the model.
- Unresolved decisions and approvals must survive compaction.

## 10. Thread Resume Flow

Use this flow when a user reopens an existing thread later.

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Web UI
    participant API as ASP.NET Core API
    participant TS as Thread Service
    participant DB as Database

    U->>UI: Open existing thread
    UI->>API: GET /api/threads/{threadId}
    API->>TS: Load thread state
    TS->>DB: Load turns, active context, tasks, artifacts, approvals
    TS-->>API: Rehydrated thread state
    API-->>UI: Thread payload
```

### Notes

- Rehydration should include active work context and in-flight tasks.
- The UI should not need to reconstruct thread state from message text alone.

## Recommended First Implementation Sequence

1. Typed message with direct response
2. Typed message with agent recommendation
3. Recommendation confirmation and work context activation
4. Long-running task with SSE
5. Approval-gated task flow
6. Context switching
7. Compaction and prompt assembly

This sequence gives a usable end-to-end foundation while keeping the orchestration model simple.
