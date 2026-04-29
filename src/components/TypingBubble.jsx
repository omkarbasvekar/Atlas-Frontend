export default function TypingBubble() {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-2 rounded-3xl rounded-bl-lg border border-white/10 bg-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-sky [animation-delay:-0.2s]" />
        <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-mint [animation-delay:-0.1s]" />
        <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-peach" />
      </div>
    </div>
  );
}
