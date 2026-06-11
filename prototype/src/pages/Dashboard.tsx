import { TrendingDown, TrendingUp, Minus, ArrowRight, AlertTriangle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { orgGrowthScore, visibilityTrend, opportunities, contentPipeline } from '../data/mockData'
import { useNavigate } from 'react-router-dom'

function TrendIcon({ value }: { value: number }) {
  if (value > 0) return <TrendingUp size={14} className="text-green-500" />
  if (value < 0) return <TrendingDown size={14} className="text-red-500" />
  return <Minus size={14} className="text-slate-400" />
}

function ScoreRing({ score }: { score: number }) {
  const color = score >= 70 ? '#22C55E' : score >= 50 ? '#F59E0B' : '#EF4444'
  const r = 52
  const circ = 2 * Math.PI * r
  const dash = (score / 100) * circ
  return (
    <svg width="128" height="128" className="-rotate-90">
      <circle cx="64" cy="64" r={r} fill="none" stroke="#E2E8F0" strokeWidth="10" />
      <circle
        cx="64" cy="64" r={r} fill="none"
        stroke={color} strokeWidth="10"
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        style={{ transition: 'stroke-dasharray 0.6s ease' }}
      />
    </svg>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const blocked = contentPipeline.filter(p => p.riskLevel === 'blocked')
  const atRisk = contentPipeline.filter(p => p.riskLevel === 'at-risk')

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Command Center</h1>
        <p className="text-slate-500 text-sm mt-0.5">Wednesday, June 11 — Week 24</p>
      </div>

      {/* Alert banner */}
      {blocked.length > 0 && (
        <div className="mb-5 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle size={18} className="text-red-500 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-red-800">
              {blocked.length} piece{blocked.length > 1 ? 's' : ''} blocked in governance review
            </p>
            <p className="text-sm text-red-700 mt-0.5">
              "{blocked[0].title}" has a high-severity violation. Review required before sprint deadline.
            </p>
          </div>
          <button onClick={() => navigate('/governance')} className="text-xs font-medium text-red-700 hover:text-red-900 flex items-center gap-1">
            Review <ArrowRight size={12} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-12 gap-5">
        {/* OGS Score */}
        <div className="col-span-4 stat-card flex flex-col items-center py-6">
          <p className="text-sm font-medium text-slate-500 mb-3">Organic Growth Score</p>
          <div className="relative">
            <ScoreRing score={orgGrowthScore.composite} />
            <div className="absolute inset-0 flex flex-col items-center justify-center rotate-0">
              <span className="text-3xl font-bold text-slate-900">{orgGrowthScore.composite}</span>
              <span className="text-xs text-slate-400">/100</span>
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3">
            <TrendIcon value={orgGrowthScore.trend} />
            <span className={`text-sm font-medium ${orgGrowthScore.trend < 0 ? 'text-red-500' : 'text-green-500'}`}>
              {orgGrowthScore.trend > 0 ? '+' : ''}{orgGrowthScore.trend} vs last week
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Target: 70 by Q3</p>
        </div>

        {/* Component scores */}
        <div className="col-span-8 grid grid-cols-2 gap-4">
          {Object.values(orgGrowthScore.components).map(comp => (
            <div key={comp.label} className="stat-card">
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs font-medium text-slate-500">{comp.label}</span>
                <div className="flex items-center gap-1">
                  <TrendIcon value={comp.trend} />
                  <span className={`text-xs font-medium ${comp.trend < 0 ? 'text-red-500' : comp.trend > 0 ? 'text-green-500' : 'text-slate-400'}`}>
                    {comp.trend > 0 ? '+' : ''}{comp.trend}
                  </span>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <span className="text-2xl font-bold text-slate-900">{comp.score}</span>
                <span className="text-xs text-slate-400">{Math.round(comp.weight * 100)}% weight</span>
              </div>
              <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${comp.score >= 70 ? 'bg-green-500' : comp.score >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                  style={{ width: `${comp.score}%` }}
                />
              </div>
              {comp.label === 'AI Visibility' && (
                <p className="text-xs text-red-600 mt-1.5 font-medium">
                  ↓ Dropped 18% over 60 days — action required
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Visibility trend chart */}
        <div className="col-span-8 stat-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">AI Visibility Trend</h2>
              <p className="text-xs text-slate-500">Brand vs. top competitor — 12-week view</p>
            </div>
            <button onClick={() => navigate('/visibility')} className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1">
              Full analysis <ArrowRight size={12} />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={visibilityTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} />
              <YAxis domain={[30, 70]} tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '12px' }}
              />
              <Line type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={2} dot={false} name="GrowthCo" />
              <Line type="monotone" dataKey="competitor" stroke="#EF4444" strokeWidth={2} dot={false} name="Competitor A" strokeDasharray="5 3" />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-6 mt-2">
            <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-blue-600" /><span className="text-xs text-slate-500">GrowthCo</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-0.5 bg-red-500" /><span className="text-xs text-slate-500">Competitor A</span></div>
          </div>
        </div>

        {/* Sprint status */}
        <div className="col-span-4 stat-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-900">June Sprint 1</h2>
            <button onClick={() => navigate('/sprint')} className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1">
              View <ArrowRight size={12} />
            </button>
          </div>
          <div className="mb-3">
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Progress</span>
              <span>1 / 6 published</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full" style={{ width: '16.7%' }} />
            </div>
          </div>
          <div className="space-y-2">
            {contentPipeline.slice(0, 4).map(p => (
              <div key={p.id} className="flex items-center justify-between text-xs">
                <span className="text-slate-600 truncate flex-1 mr-2">{p.title.substring(0, 32)}…</span>
                <span className={`tag ${
                  p.riskLevel === 'blocked' ? 'bg-red-100 text-red-700' :
                  p.riskLevel === 'at-risk' ? 'bg-amber-100 text-amber-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {p.riskLevel === 'on-track' ? 'On track' : p.riskLevel === 'at-risk' ? 'At risk' : 'Blocked'}
                </span>
              </div>
            ))}
          </div>
          {(blocked.length + atRisk.length) > 0 && (
            <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
              {blocked.length > 0 && <span className="text-red-600 font-medium">{blocked.length} blocked</span>}
              {blocked.length > 0 && atRisk.length > 0 && <span className="text-slate-400"> · </span>}
              {atRisk.length > 0 && <span className="text-amber-600 font-medium">{atRisk.length} at risk</span>}
            </div>
          )}
        </div>

        {/* Top opportunities */}
        <div className="col-span-12 stat-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-900">Top Opportunities</h2>
            <button onClick={() => navigate('/opportunities')} className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1">
              View all <ArrowRight size={12} />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {opportunities.slice(0, 3).map(opp => (
              <div key={opp.id} className="border border-slate-200 rounded-lg p-4 hover:border-blue-300 hover:bg-blue-50/30 transition-colors cursor-pointer" onClick={() => navigate('/opportunities')}>
                <div className="flex items-start justify-between mb-2">
                  <span className={`tag ${opp.score >= 80 ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}`}>
                    Score: {opp.score}
                  </span>
                  <span className="tag bg-slate-100 text-slate-600">{opp.contentType}</span>
                </div>
                <h3 className="text-sm font-medium text-slate-900 mb-2 leading-snug">{opp.title}</h3>
                <p className="text-xs text-red-600 font-medium">{opp.urgency.substring(0, 55)}…</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
