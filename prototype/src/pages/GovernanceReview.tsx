import { useState } from 'react'
import { ShieldCheck, AlertTriangle, CheckCircle, XCircle, ChevronDown, ChevronUp } from 'lucide-react'
import { governanceQueue } from '../data/mockData'

const severityConfig = {
  HIGH: { color: 'bg-red-100 text-red-700 border-red-200', icon: <XCircle size={13} className="text-red-500" /> },
  MEDIUM: { color: 'bg-amber-100 text-amber-700 border-amber-200', icon: <AlertTriangle size={13} className="text-amber-500" /> },
  LOW: { color: 'bg-slate-100 text-slate-600 border-slate-200', icon: <ShieldCheck size={13} className="text-slate-400" /> },
}

export default function GovernanceReview() {
  const [expanded, setExpanded] = useState<string | null>('gov-1')

  const pending = governanceQueue.filter(g => g.decision === 'PENDING_REVIEW' || g.decision === 'BLOCKED')
  const approved = governanceQueue.filter(g => g.decision === 'APPROVED')

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Governance Review</h1>
        <p className="text-slate-500 text-sm mt-0.5">3 pieces in queue — 1 blocked, 1 pending review, 1 approved</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="stat-card text-center border-red-200">
          <p className="text-2xl font-bold text-red-600">1</p>
          <p className="text-xs text-slate-500 mt-0.5">Blocked</p>
        </div>
        <div className="stat-card text-center border-amber-200">
          <p className="text-2xl font-bold text-amber-600">1</p>
          <p className="text-xs text-slate-500 mt-0.5">Pending Review</p>
        </div>
        <div className="stat-card text-center border-green-200">
          <p className="text-2xl font-bold text-green-600">1</p>
          <p className="text-xs text-slate-500 mt-0.5">Approved</p>
        </div>
      </div>

      {/* Needs action */}
      <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">Needs Action</h2>
      <div className="space-y-4 mb-6">
        {pending.map(item => (
          <div key={item.id} className={`bg-white rounded-xl border p-5 ${item.decision === 'BLOCKED' ? 'border-red-300' : 'border-amber-300'}`}>
            {/* Header */}
            <div
              className="flex items-start justify-between cursor-pointer"
              onClick={() => setExpanded(expanded === item.id ? null : item.id)}
            >
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${item.decision === 'BLOCKED' ? 'bg-red-100' : 'bg-amber-100'}`}>
                  {item.decision === 'BLOCKED'
                    ? <XCircle size={18} className="text-red-600" />
                    : <AlertTriangle size={18} className="text-amber-600" />}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`tag text-xs font-semibold ${item.decision === 'BLOCKED' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                      {item.decision === 'BLOCKED' ? 'BLOCKED' : 'PENDING REVIEW'}
                    </span>
                    <span className={`text-sm font-bold ${item.governanceScore < 80 ? 'text-red-700' : 'text-amber-700'}`}>
                      Score: {item.governanceScore}/100
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {item.violations.length} violation{item.violations.length !== 1 ? 's' : ''} · Submitted {new Date(item.submittedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              {expanded === item.id ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
            </div>

            {/* Violations detail */}
            {expanded === item.id && (
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                {item.violations.map((v, i) => {
                  const sev = severityConfig[v.severity as keyof typeof severityConfig] || severityConfig.LOW
                  return (
                    <div key={i} className={`border rounded-lg p-3 ${sev.color.split(' ').slice(-1)[0]}`}>
                      <div className="flex items-center gap-2 mb-1.5">
                        {sev.icon}
                        <span className={`tag text-xs font-semibold ${sev.color}`}>{v.severity}</span>
                        <span className="text-xs text-slate-500">{v.location}</span>
                      </div>
                      <p className="text-xs text-slate-700 mb-1">
                        Flagged text: <span className="font-mono bg-slate-100 px-1 rounded">{v.text}</span>
                      </p>
                      <p className="text-xs text-slate-500 mb-1">Rule: {v.guideline}</p>
                      <p className="text-xs font-medium text-slate-900">Fix: {v.recommendation}</p>
                    </div>
                  )
                })}

                {/* Action buttons */}
                <div className="flex gap-2 pt-2">
                  <button className="btn-secondary text-xs flex-1 justify-center">Send for revision</button>
                  <button className="btn-secondary text-xs px-4 text-slate-500">Override (requires justification)</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Approved */}
      <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-3">Recently Approved</h2>
      <div className="space-y-3">
        {approved.map(item => (
          <div key={item.id} className="bg-white rounded-xl border border-green-200 p-4 flex items-center gap-4">
            <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
              <p className="text-xs text-slate-500">Score: {item.governanceScore}/100 · Approved by {item.reviewedBy}</p>
            </div>
            <span className="tag bg-green-100 text-green-700">APPROVED</span>
          </div>
        ))}
      </div>
    </div>
  )
}
