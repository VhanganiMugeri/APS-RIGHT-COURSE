import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { ChatBox } from "./ChatBox";

export function FloatingChat() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full gradient-hero text-white shadow-glow transition-transform hover:scale-110"
        aria-label={open ? "Close AI chat" : "Open AI chat"}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
      {open && (
        <div className="fixed bottom-24 right-4 z-50 w-[min(95vw,400px)]">
          <ChatBox compact />
        </div>
      )}
    </>
  );
}
