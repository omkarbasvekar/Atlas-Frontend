export default function ChatMessage({ role, content }) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-6 shadow-lg md:max-w-[70%] ${
          isUser
            ? "rounded-br-lg bg-gradient-to-r from-sky to-peach text-slate-950"
            : "rounded-bl-lg border border-white/10 bg-white/10 text-slate-100"
        }`}
      >
        <p className="m-0 whitespace-pre-wrap">{content}</p>
      </div>
    </div>
  );
}
