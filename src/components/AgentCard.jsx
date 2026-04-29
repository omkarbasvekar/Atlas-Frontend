import { Link } from "react-router-dom";

export default function AgentCard({ agent }) {
  const Icon = agent.icon;

  return (
    <Link
      to={`/agent/${agent.id}`}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-glow transition duration-300 hover:-translate-y-1 hover:border-white/[0.25]"
    >
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${agent.accent}`} />
      <div className="mb-5 inline-flex rounded-2xl border border-white/10 bg-white/10 p-3">
        <Icon className="h-7 w-7 text-white" />
      </div>
      <h2 className="text-xl font-semibold">{agent.name}</h2>
      <p className="mt-3 text-sm leading-6 text-slate-300">{agent.description}</p>
      <span className="mt-6 inline-flex text-sm font-medium text-mist transition group-hover:translate-x-1">
        Open assistant
      </span>
    </Link>
  );
}
