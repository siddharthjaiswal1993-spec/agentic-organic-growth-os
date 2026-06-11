import { useState } from 'react'
import { Bot, ChevronRight, Settings, CheckCircle, Clock } from 'lucide-react'
import { agentConfigs } from '../data/mockData'

const levelColors: Record<number, string> = {
  1: 'bg-slate-100 text-slate-600',
  2: 'bg-blue-100 text-blue-700',
  3: 'bg-green-100 text-green-700',
  4: 'bg-amber-100 text-amber-700',
  5: 'bg-purple-100 text-purple-700',
}

const levelLabels: Record<number, string> = {
  1: 'L1 — Inform',
  2: 'L2 — Suggest',
  3: 'L3 — Execute',
  4: 'L4 — Audit',
  5: 'L5 — Autonomous',
}

export default function AgentStudio() {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Agent Studio</h1>
        <p className="text-slate-500 text-sm mt-0.5">Configure autonomy levels, triggers, and governance rules for each agent</p>
      </div>

      {/* Summary banner */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="stat-card text-center">
          <p className="text-2xl font-bold text-slate-900">10</p>
          <p className="text-xs text-slate-500 mt-0.5">Active Agents</p>
        </div>
        <div className="stat-card text-center">
          <p className="text-2xl font-bold text-blue-600">8</p>
          <p className="text-xs text-slate-500 mt-0.5">At Level 2 (Suggest)</p>
        </div>
        <div className="stat-card text-center">
          <p className="text-2xl font-bold text-green-600">3</p>
          <p className="text-xs text-slate-500 mt-0.5">At Level 3 (Execute)</p>
        </div>
        <div className="stat-card text-center">
          <p className="text-2xl font-bold text-slate-900">88%</p>
          <p className="text-xs text-slate-500 mt-0.5">Avg Acceptance Rate</p>
        </div>
      </div>

      {/* Agent grid */}
      <div className="grid grid-cols-2 gap-4">
        {agentConfigs.map(agent => (
          <div key={agent.id} className="stat-card">
            <div
              className="flex items-start justify-between cursor-pointer"
              onClick={() => setExpanded(expanded === agent.id ? null : agent.id)}
            >
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${agent.status === 'active' ? 'bg-blue-100' : 'bg-slate-100'}`}>
                  <Bot size={16} className={agent.status === 'active' ? 'text-blue-600' : 'text-slate-400'} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-semibold text-slate-900">{agent.name}</h3>
                    {agent.status === 'active'
                      ? <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      : <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />}
                  </div>
                  <p className="text-xs text-slate-500 leading-snug">{agent.description}</p>
                </div>
              </div>
              <ChevronRight size={16} className={`text-slate-400 mt-0.5 flex-shrink-0 transition-transform ${expanded === agent.id ? 'rotate-90' : ''}`} />
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-100">
              <span className={`tag ${levelColors[agent.autonomyLevel]}`}>
                {levelLabels[agent.autonomyLevel]}
              </span>
              <span className="text-xs text-slate-500">{agent.stats.actionsLast30d} actions/30d</span>
              <span className="text-xs text-slate-500">{agent.stats.accuracyRate}% acceptance</span>
            </div>

            {/* Expanded config panel */}
            {expanded === agent.id && (
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-4">
                {/* Autonomy level selector */}
                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-2">Autonomy Level</p>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map(level => (
                      <button
                        key={level}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                          level === agent.autonomyLevel
                            ? 'bg-blue-600 text-white border-blue-600'
                            : level <= 3
                            ? 'border-slate-200 text-slate-600 hover:border-blue-300'
                            : 'border-slate-100 text-slate-300 cursor-not-allowed'
                        }`}
                        disabled={level > 3}
                      >
                        L{level}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5">Level 4–5 requires 90-day accuracy baseline + admin approval</p>
                </div>

                {/* Stats detail */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-slate-50 rounded-lg p-2.5 text-center">
                    <p className="text-base font-bold text-slate-900">{agent.stats.actionsLast30d}</p>
                    <p className="text-xs text-slate-500">Actions (30d)</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-2.5 text-center">
                    <p className="text-base font-bold text-green-600">{agent.stats.accuracyRate}%</p>
                    <p className="text-xs text-slate-500">Acceptance</p>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-2.5 text-center">
                    <p className="text-base font-bold text-slate-900">{agent.stats.outputsAccepted}</p>
                    <p className="text-xs text-slate-500">Accepted</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Clock size={12} className="text-slate-400" />
                  <span className="text-xs text-slate-400">Last run: {new Date(agent.lastRun).toLocaleString()}</span>
                </div>

                <div className="flex gap-2">
                  <button className="btn-secondary text-xs flex-1 justify-center">
                    <Settings size={12} />
                    Configure triggers
                  </button>
                  <button className="btn-secondary text-xs flex-1 justify-center">
                    View activity log
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
