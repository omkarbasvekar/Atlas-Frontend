import { ArrowLeft, Paperclip, SendHorizonal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import ChatMessage from "../components/ChatMessage";
import TypingBubble from "../components/TypingBubble";
import { agentMap } from "../data/agents";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

export default function AgentPage() {
  const { agentId } = useParams();
  const agent = agentMap[agentId];
  const [messages, setMessages] = useState(() =>
    agent
      ? [
          {
            role: "assistant",
            content: `Hi! I'm the ${agent.name}. ${agent.description}`,
          },
        ]
      : [],
  );
  const [input, setInput] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  if (!agent) {
    return <Navigate to="/" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) {
      return;
    }

    if (agentId === "pdf" && !selectedFile) {
      setError("Upload a PDF first so the PDF Agent has something to read.");
      return;
    }

    const userMessage = { role: "user", content: trimmed };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await sendAgentMessage(agentId, trimmed, selectedFile);
      setMessages((current) => [...current, { role: "assistant", content: response.reply }]);
    } catch (requestError) {
      setError(requestError.message || "Something went wrong while contacting the assistant.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-100 transition hover:bg-white/[0.15]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
        <div className={`hidden rounded-full bg-gradient-to-r px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-950 sm:block ${agent.accent}`}>
          {agent.name}
        </div>
      </div>

      <section className="flex min-h-[78vh] flex-1 flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.08] shadow-glow">
        <header className="border-b border-white/10 px-5 py-5 sm:px-8">
          <h1 className="text-2xl font-semibold text-white">{agent.name}</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">{agent.description}</p>
        </header>

        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-8">
          {messages.map((message, index) => (
            <ChatMessage key={`${message.role}-${index}`} role={message.role} content={message.content} />
          ))}
          {loading && <TypingBubble />}
        </div>

        <footer className="border-t border-white/10 px-4 py-4 sm:px-6">
          {agentId === "pdf" && (
            <label className="mb-3 flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-white/[0.15] bg-white/[0.05] px-4 py-3 text-sm text-slate-300 transition hover:border-white/[0.30]">
              <Paperclip className="h-4 w-4" />
              <span>{selectedFile ? selectedFile.name : "Choose a PDF to upload"}</span>
              <input
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(event) => setSelectedFile(event.target.files?.[0] || null)}
              />
            </label>
          )}

          {error && <p className="mb-3 rounded-2xl bg-rose-500/[0.15] px-4 py-3 text-sm text-rose-200">{error}</p>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <textarea
              rows={2}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={`Message the ${agent.name}...`}
              className="min-h-[64px] flex-1 resize-none rounded-3xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-3xl bg-gradient-to-r from-sky to-peach px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Thinking..." : "Send"}
              <SendHorizonal className="h-4 w-4" />
            </button>
          </form>
        </footer>
      </section>
    </main>
  );
}

async function sendAgentMessage(agentId, message, file) {
  const endpoint = `${API_BASE_URL}/agent/${agentId}`;

  let response;
  if (agentId === "pdf") {
    const formData = new FormData();
    formData.append("message", message);
    formData.append("file", file);
    response = await fetch(endpoint, {
      method: "POST",
      body: formData,
    });
  } else {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });
  }

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.detail || "The request failed.");
  }
  return payload;
}
