import { Users, Star, Clock, CheckCircle, AlertTriangle } from 'lucide-react'
import { experts } from '../data/mockData'

export default function ExpertNetwork() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Expert Network</h1>
          <p className="text-slate-500 text-sm mt-0.5">5 experts · 2 available · 2 assignments in progress</p>
        </div>
        <button className="btn-primary">
          <Users size={14} />
          Add Expert
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="stat-card text-center">
          <p className="text-2xl font-bold text-slate-900">5</p>
          <p className="text-xs text-slate-500 mt-0.5">Total Experts</p>
        </div>
        <div className="stat-card text-center">
          <p className="text-2xl font-bold text-green-600">2</p>
          <p className="text-xs text-slate-500 mt-0.5">Available Now</p>
        </div>
        <div className="stat-card text-center">
          <p className="text-2xl font-bold text-blue-600">4.2d</p>
          <p className="text-xs text-slate-500 mt-0.5">Avg Turnaround</p>
        </div>
        <div className="stat-card text-center">
          <p className="text-2xl font-bold text-slate-900">88%</p>
          <p className="text-xs text-slate-500 mt-0.5">Avg Quality Score</p>
        </div>
      </div>

      {/* Expert cards */}
      <div className="grid grid-cols-2 gap-4">
        {experts.map(expert => (
          <div key={expert.id} className={`stat-card ${expert.status === 'assigned' ? 'border-blue-200' : ''}`}>
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-sm flex-shrink-0">
                {expert.name.split(' ').map(n => n[0]).join('')}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{expert.name}</h3>
                    <p className="text-xs text-slate-500">{expert.credentials}</p>
                  </div>
                  <span className={`tag flex-shrink-0 ml-2 ${
                    expert.status === 'available' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {expert.status === 'available' ? 'Available' : 'Assigned'}
                  </span>
                </div>

                {/* Domain tags */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {expert.domains.slice(0, 3).map(d => (
                    <span key={d} className="tag bg-slate-100 text-slate-600">{d}</span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 text-xs">
                  <div className="flex items-center gap-1 text-slate-600">
                    <Clock size={11} />
                    <span>{expert.avgTurnaround}d avg</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-600">
                    <Star size={11} className="text-amber-400" />
                    <span>{expert.qualityScore}/100</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-600">
                    <CheckCircle size={11} />
                    <span>{Math.round(expert.acceptanceRate * 100)}% acceptance</span>
                  </div>
                  <span className="text-slate-400">{expert.contributions} contributions</span>
                </div>

                {/* Current assignment */}
                {expert.status === 'assigned' && (
                  <div className="mt-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <AlertTriangle size={12} className="text-amber-500" />
                      <span className="text-xs text-amber-700 font-medium">
                        {expert.id === 'exp-2'
                          ? 'Review due June 14 — 3 days remaining'
                          : 'Review due June 16 — 5 days remaining'}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-2 mt-4 pt-3 border-t border-slate-100">
              <button className="btn-secondary text-xs flex-1 justify-center">View profile</button>
              {expert.status === 'available' && (
                <button className="btn-primary text-xs flex-1 justify-center">Assign brief</button>
              )}
              {expert.status === 'assigned' && (
                <button className="btn-secondary text-xs flex-1 justify-center text-amber-700 border-amber-200">Send reminder</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
