import { createFileRoute } from "@tanstack/react-router";
import { ChatBox } from "@/components/ChatBox";

export const Route = createFileRoute("/chat")({
  component: Page,
  head: () => ({
    meta: [
      { title: "AI Chat Assistant — VarsityMatch AI" },
      { name: "description", content: "Chat with VarsityMatch AI about university courses, APS requirements and career paths." },
    ],
  }),
});

function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight">AI Assistant</h1>
        <p className="text-muted-foreground text-sm mt-1">Ask anything about courses, universities, APS scores, or careers.</p>
      </div>
      <ChatBox />
    </div>
  );
}
