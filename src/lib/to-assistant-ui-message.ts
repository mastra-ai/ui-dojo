import type { MastraDBMessage } from "@mastra/core/agent/message-list";
import type { ThreadMessageLike } from "@assistant-ui/react";

export const toAssistantUIMessage = (
  message: MastraDBMessage,
): ThreadMessageLike => {
  const content: Exclude<ThreadMessageLike["content"], string>[number][] = [];

  for (const part of message.content.parts) {
    if (part.type === "text") {
      content.push({ type: "text", text: part.text });
    } else if (part.type === "reasoning") {
      content.push({ type: "reasoning", text: part.reasoning });
    } else if (part.type === "tool-invocation") {
      content.push({
        type: "tool-call",
        toolCallId: part.toolInvocation.toolCallId,
        toolName: part.toolInvocation.toolName,
        args: part.toolInvocation.args,
        result:
          part.toolInvocation.state === "result"
            ? part.toolInvocation.result
            : undefined,
        isError:
          part.toolInvocation.state === "result"
            ? part.toolInvocation.isError
            : undefined,
      });
    }
  }

  return {
    id: message.id,
    role:
      message.role === "user" || message.role === "system"
        ? message.role
        : "assistant",
    content,
    createdAt: message.createdAt,
  };
};
