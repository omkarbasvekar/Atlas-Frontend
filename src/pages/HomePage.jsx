import AgentCard from "../components/AgentCard";
import { agents } from "../data/agents";

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.08] px-6 py-10 shadow-glow sm:px-10">
        <div className="absolute -left-10 top-8 h-32 w-32 rounded-full bg-sky/20 blur-3xl" />
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-peach/20 blur-3xl" />
        <p className="relative text-sm font-semibold uppercase tracking-[0.35em] text-mint">
          Multi-Agent AI Dashboard
        </p>
        <h1 className="relative mt-4 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
          Pick the assistant that matches the task and start chatting right away.
        </h1>
        <p className="relative mt-5 max-w-2xl text-base leading-7 text-slate-300">
          Agent Atlas keeps things simple for beginners: choose an agent, type your prompt,
          and get focused help for writing, coding, research, recipes, tutoring, or PDFs.
        </p>
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </section>
    </main>
  );
}
