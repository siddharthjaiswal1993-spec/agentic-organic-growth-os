import { Calendar, CheckCircle, AlertTriangle, XCircle, TrendingUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { contentPipeline, sprintData } from '../data/mockData'

const statusConfig: Record<string, { label: string; color: string }> = {
  brief_generation: { label: 'Brief Gen', color: 'bg-blue-100 text-blue-700' },
  brief_approval: { label: 'Awaiting Approval', color: 'bg-amber-100 text-amber-700' },
  expert_review: { label: 'Expert Review', color: 'bg-purple-100 text-purple-700' },
  governance_review: { label: 'Governance', color: 'bg-orange-100 text-orange-700' },
  ready_to_publish: { label: 'Ready to Publish', color: 'bg-green-100 text-green-700' },
}

export default function SprintPlanner() {
  const published = contentPipeline.filter(p => p.riskLevel === 'on-track' && p.status === 'ready_to_publish').length
  const atRisk = contentPipeline.filter(p => p.riskLevel === 'at-risk').length
  const blocked = contentPipeline.filter(p => p.riskLevel === 'blocked').length

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Growth Sprint Planner</h1>
        <p className="text-slate-500 text-sm mt-0.5">{sprintData.name} · June 2 – June 30, 2025</p>
      </div>

      {/* Sprint header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">{sprintData.name}</h2>
            <p className="text-sm text-slate-500 mt-0.5">{sprintData.goal}</p>
          </div>
          <span className="tag bg-amber-100 text-amber-700 text-sm">In Progress</span>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-slate-900">6</p>
            <p className="text-xs text-slate-500">Total Pieces</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">1</p>
            <p className="text-xs text-slate-500">Published</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-amber-600">{atRisk}</p>
            <p className="text-xs text-slate-500">At Risk</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600">{blocked}</p>
            <p className="text-xs text-slate-500">Blocked</p>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs text-slate-500 mb-1.5">
            <span>Sprint Progress</span>
            <span>1 / 6 published (17%)</span>
          </div>
          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full" style={{ width: '16.7%' }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5">
        {/* Sprint backlog */}
        <div className="col-span-7 space-y-3">
          <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Sprint Backlog</h2>
          {contentPipeline.map((piece, i) => (
            <div
              key={piece.id}
              className={`bg-white rounded-xl border p-4 ${
                piece.riskLevel === 'blocked' ? 'border-red-300' :
                piece.riskLevel === 'at-risk' ? 'border-amber-300' :
                'border-slate-200'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-slate-100 text-xs font-semibold text-slate-600 flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1.5">
                    <h3 className="text-sm font-semibold text-slate-900 leading-snug pr-2">{piece.title}</h3>
                    <span className={`tag flex-shrink-0 ${
                      piece.riskLevel === 'blocked' ? 'bg-red-100 text-red-700' :
                      piece.riskLevel === 'at-risk' ? 'bg-amber-100 text-amber-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {piece.riskLevel === 'on-track' ? 'On track' : piece.riskLevel === 'at-risk' ? 'At risk' : 'Blocked'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className={`tag ${statusConfig[piece.status]?.color}`}>
                      {statusConfig[piece.status]?.label}
                    </span>
                    <span>{piece.strategist}</span>
                    <span className={`${piece.daysToTarget <= 3 ? 'text-red-600 font-medium' : 'text-slate-400'}`}>
                      Target: {new Date(piece.targetPublish).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} ({piece.daysToTarget}d)
                    </span>
                  </div>
                  {piece.riskLevel === 'blocked' && (
                    <p className="text-xs text-red-700 mt-1.5 font-medium flex items-center gap-1">
                      <XCircle size={11} /> Governance violation — review required
                    </p>
                  )}
                  {piece.riskLevel === 'at-risk' && (
                    <p className="text-xs text-amber-700 mt-1.5 font-medium flex items-center gap-1">
                      <AlertTriangle size={11} /> Expert review approaching deadline
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Velocity chart */}
        <div className="col-span-5">
          <div className="stat-card">
            <h2 className="text-sm font-semibold text-slate-900 mb-1">Sprint Velocity</h2>
            <p className="text-xs text-slate-400 mb-4">Planned vs. published — last 7 sprints</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={sprintData.velocityHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="sprint" tick={{ fontSize: 9, fill: '#94A3B8' }} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} tickLine={false} domain={[0, 8]} />
                <Tooltip contentStyle={{ fontSize: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }} />
                <Bar dataKey="planned" fill="#E0E7FF" name="Planned" radius={[3, 3, 0, 0]} />
                <Bar dataKey="published" fill="#2563EB" name="Published" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex gap-6 mt-1">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-indigo-100" /><span className="text-xs text-slate-500">Planned</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-blue-600" /><span className="text-xs text-slate-500">Published</span></div>
            </div>
          </div>

          <div className="stat-card mt-4">
            <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Sprint Health</h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">On-time delivery rate (last 4)</span>
                <span className="font-semibold text-green-600">91%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Avg pieces per sprint</span>
                <span className="font-medium text-slate-900">4.8 / 5.5 planned</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Governance pass on first review</span>
                <span className="font-medium text-slate-900">73%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Expert overdue rate</span>
                <span className="font-medium text-amber-600">18%</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-100">
              <p className="text-xs text-slate-500">Recommendation: add 1 expert slot per sprint to reduce expert overdue rate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
