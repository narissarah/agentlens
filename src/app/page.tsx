import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: '#0F172A' }}>
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-white mb-4">
            Agent<span className="text-blue-500">Lens</span>
          </h1>
          <p className="text-xl text-gray-400 mb-2">See Your AI Agents Think</p>
          <p className="text-gray-500 max-w-2xl mx-auto mb-8">
            Visualize AI agent execution in real-time. Watch planning, tool calls, and decisions
            unfold as interactive DAGs, timelines, and architecture maps.
          </p>
          <Link
            href="/demo"
            className="inline-block px-8 py-3 rounded-xl font-semibold text-white transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)' }}
          >
            Try Interactive Demo →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: '🔀', title: 'DAG Execution View', desc: 'Watch agents think step-by-step with animated node-to-node data flow. Nodes light up as they execute, edges pulse with data.' },
            { icon: '📊', title: 'Timeline View', desc: 'Gantt-style visualization showing parallel execution, token usage, and cost per step. Spot bottlenecks instantly.' },
            { icon: '💡', title: 'Explain Mode', desc: 'Click any node for plain-English explanation of what happened — inputs, outputs, timing, cost. No JSON parsing needed.' },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-xl p-6 transition-all hover:scale-105"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}
            >
              <span className="text-3xl mb-3 block">{f.icon}</span>
              <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Why Agent Visualization Matters</h2>
          <div className="max-w-3xl mx-auto space-y-4 text-gray-400 text-sm leading-relaxed">
            <p>
              AI agents fail silently — they loop endlessly, skip steps, call wrong tools, and return
              confident-sounding wrong answers. Traditional monitoring only shows the request completed.
              It doesn&apos;t show <em>how</em> the agent got there.
            </p>
            <p>
              AgentPrism reduces debugging time by 80%. LangGraph Studio lets you set breakpoints on agent
              decisions. But no platform unifies design, live execution, debugging, and architecture
              understanding in one place.
            </p>
            <p className="text-white font-medium">
              AgentLens is that unified experience. See the big picture. Understand every step.
              Debug in seconds, not hours.
            </p>
          </div>
        </div>

        <footer className="mt-20 text-center text-xs text-gray-600">
          Built by <a href="https://narissarah.onalyst.org" className="text-blue-500 hover:underline">Narissara Namkhan</a>
        </footer>
      </div>
    </div>
  );
}
