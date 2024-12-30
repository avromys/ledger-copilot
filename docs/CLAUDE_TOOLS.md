# Claude tools

Tools are declared in `src/lib/anthropic/tools/`. Each module exports a `Tool`
object with:

- a Zod schema for arguments (re-emitted as JSON Schema for the SDK)
- a Zod schema for results
- a handler that runs in the chat route under the user's RLS context
- optional `requiresRole` and `requiresHumanApproval`

The chat route fans tool calls back to the model and persists every call to
`tool_invocations` so we can audit and replay.

<!-- touch 00670 -->

<!-- touch 02674 -->
