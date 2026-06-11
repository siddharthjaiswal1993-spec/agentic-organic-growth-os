import { CheckCircle, Clock, AlertTriangle, XCircle, ChevronRight } from 'lucide-react'
import { contentPipeline } from '../data/mockData'

const columns = [
  { id: 'brief_generation', label: 'Brief Generation', color: 'bg-blue-500' },
  { id: 'brief_approval', label: 'Pending Approval', color: 'bg-amber-500' },
  { id: 'expert_review', label: 'Expert Review', color: 'bg-purple-500' },
  { id: 'governance_review', label: 'Governance', color: 'bg-orange-500' },
  { id: 'ready_to_publish', label: 'Ready to Publish', color: 'bg-green-500' },
]

function AgentCheck({ status }: { status: string | null }) {
  if (!status) return <span className="w-4 h-4 rounded-full bg-slate-100 border border-slate-200" />
  if (status === 'complete' || status === 'approved') return <CheckCircle size={14} className="text-green-500" />
  if (status === 'pending') return <Clock size={14} className="text-slate-400" />
  if (status === 'flagged') return <AlertTriangle size={14} className="text-red-500" />
  return <span className="w-4 h-4 rounded-full bg-slate-100 border border-slate-200" />
}

export default function Workflows() {
  return (
    <div className="p-6 max-w-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Content Workflows</h1>
        <p className="text-slate-500 text-sm mt-0.5">June Sprint 1 · 6 pieces in pipeline</p>
      </div>

      {/* Kanban */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map(col => {
          const pieces = contentPipeline.filter(p => p.status === col.id)
          return (
            <div key={col.id} className="flex-shrink-0 w-72">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-2 h-2 rounded-full ${col.color}`} />
                <h2 className="text-sm font-semibold text-slate-900">{col.label}</h2>
                <span className="ml-auto bg-slate-100 text-slate-600 text-xs font-medium px-2 py-0.5 rounded-full">
                  {pieces.length}
                </span>
              </div>

              <div className="space-y-3">
                {pieces.map(piece => (
                  <div
                    key={piece.id}
                    className={`bg-white rounded-xl border p-4 ${
                      piece.riskLevel === 'blocked' ? 'border-red-300 bg-red-50/30' :
                      piece.riskLevel === 'at-risk' ? 'border-amber-300 bg-amber-50/30' :
                      'border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className={`tag ${
                        piece.riskLevel === 'blocked' ? 'bg-red-100 text-red-700' :
                        piece.riskLevel === 'at-risk' ? 'bg-amber-100 text-amber-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {piece.riskLevel === 'on-track' ? 'On track' : piece.riskLevel === 'at-risk' ? 'At risk' : 'Blocked'}
                      </span>
                    </div>

                    <h3 className="text-sm font-medium text-slate-900 leading-snug mb-3">{piece.title}</h3>

                    {/* Agent checks */}
                    <div className="flex items-center gap-2 mb-3">
                      <AgentCheck status={piece.agentChecks.brief} />
                      <AgentCheck status={piece.agentChecks.factCheck} />
                      <AgentCheck status={piece.agentChecks.governance} />
                      <AgentCheck status={piece.agentChecks.seoGeo} />
                      <span className="text-xs text-slate-400 ml-1">Agent reviews</span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{piece.strategist}</span>
                      <span className={piece.daysToTarget <= 3 ? 'text-red-600 font-medium' : ''}>
                        {piece.daysToTarget}d to deadline
                      </span>
                    </div>

                    {/* Status-specific notes */}
                    {piece.expertStatus && (
                      <p className="text-xs text-purple-700 mt-2 font-medium">{piece.expertStatus}</p>
                    )}
                    {piece.governanceScore && piece.status === 'governance_review' && (
                      <div className="mt-2 pt-2 border-t border-slate-100">
                        <div className="flex items-center gap-1.5">
                          {(piece.governanceScore ?? 0) < 80
                            ? <XCircle size={12} className="text-red-500" />
                            : <CheckCircle size={12} className="text-green-500" />}
                          <span className={`text-xs font-medium ${(piece.governanceScore ?? 0) < 80 ? 'text-red-700' : 'text-green-700'}`}>
                            Governance: {piece.governanceScore}/100 — {piece.violationCount} flag{piece.violationCount !== 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {pieces.length === 0 && (
                  <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center">
                    <p className="text-xs text-slate-400">No pieces in this stage</p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
