import { CheckCircle, XCircle, AlertCircle, TrendingDown, TrendingUp } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts'
import { visibilityTrend, queryClusters } from '../data/mockData'
import { useState } from 'react'

const competitorData = [
  { name: 'GrowthCo', share: 38, fill: '#2563EB' },
  { name: 'Competitor A', share: 61, fill: '#EF4444' },
  { name: 'Competitor B', share: 44, fill: '#F59E0B' },
  { name: 'Competitor C', share: 29, fill: '#8B5CF6' },
]

export default function AIVisibility() {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">AI Search Visibility</h1>
        <p className="text-slate-500 text-sm mt-0.5">Monitoring 47 queries across 5 clusters — last scan: today 7:04 AM</p>
      </div>

      {/* Score cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="stat-card">
          <p className="text-xs text-slate-500 mb-1">AI Visibility Score</p>
          <p className="text-3xl font-bold text-slate-900">38</p>
          <div className="flex items-center gap-1 mt-1">
            <TrendingDown size={13} className="text-red-500" />
            <span className="text-xs text-red-500 font-medium">-8 this week</span>
          </div>
        </div>
        <div className="stat-card">
          <p className="text-xs text-slate-500 mb-1">Citation Share</p>
          <p className="text-3xl font-bold text-slate-900">38%</p>
          <p className="text-xs text-slate-400 mt-1">vs. 46% 4 weeks ago</p>
        </div>
        <div className="stat-card">
          <p className="text-xs text-slate-500 mb-1">Queries Cited</p>
          <p className="text-3xl font-bold text-slate-900">18 / 47</p>
          <p className="text-xs text-slate-400 mt-1">2 clusters healthy</p>
        </div>
        <div className="stat-card">
          <p className="text-xs text-slate-500 mb-1">GEO Gaps</p>
          <p className="text-3xl font-bold text-red-600">3</p>
          <p className="text-xs text-slate-400 mt-1">High-priority clusters</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5 mb-6">
        {/* Trend chart */}
        <div className="col-span-8 stat-card">
          <h2 className="text-sm font-semibold text-slate-900 mb-1">AI Citation Share Trend (12 Weeks)</h2>
          <p className="text-xs text-slate-400 mb-4">Brand vs. top competitor</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={visibilityTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#94A3B8' }} tickLine={false} />
              <YAxis domain={[20, 75]} tick={{ fontSize: 10, fill: '#94A3B8' }} tickLine={false} tickFormatter={v => `${v}%`} />
              <Tooltip contentStyle={{ fontSize: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }} formatter={(v) => [`${v}%`]} />
              <Line type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={2.5} dot={false} name="GrowthCo" />
              <Line type="monotone" dataKey="competitor" stroke="#EF4444" strokeWidth={2.5} dot={false} name="Competitor A" strokeDasharray="5 3" />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-6 mt-1">
            <div className="flex items-center gap-2"><div className="w-4 h-0.5 bg-blue-600" /><span className="text-xs text-slate-500">GrowthCo</span></div>
            <div className="flex items-center gap-2"><div className="w-4 h-0.5 bg-red-500" /><span className="text-xs text-slate-500">Competitor A</span></div>
          </div>
        </div>

        {/* Competitor comparison */}
        <div className="col-span-4 stat-card">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">Competitor Comparison</h2>
          <div className="space-y-3">
            {competitorData.map(c => (
              <div key={c.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className={`font-medium ${c.name === 'GrowthCo' ? 'text-blue-600' : 'text-slate-600'}`}>{c.name}</span>
                  <span className="text-slate-500">{c.share}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${c.share}%`, background: c.fill }} />
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-4">Based on 47 monitored queries. Competitor A overtook GrowthCo in week 10.</p>
        </div>
      </div>

      {/* Query cluster table */}
      <div className="stat-card">
        <h2 className="text-sm font-semibold text-slate-900 mb-4">Query Cluster Status</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left text-xs font-medium text-slate-500 pb-2 pr-4">Cluster</th>
                <th className="text-left text-xs font-medium text-slate-500 pb-2 pr-4">Brand Cited</th>
                <th className="text-left text-xs font-medium text-slate-500 pb-2 pr-4">Brand Score</th>
                <th className="text-left text-xs font-medium text-slate-500 pb-2 pr-4">Competitor Score</th>
                <th className="text-left text-xs font-medium text-slate-500 pb-2 pr-4">Trend (4w)</th>
                <th className="text-left text-xs font-medium text-slate-500 pb-2">Queries</th>
              </tr>
            </thead>
            <tbody>
              {queryClusters.map(cluster => (
                <>
                  <tr
                    key={cluster.id}
                    className="border-b border-slate-50 hover:bg-slate-50 cursor-pointer"
                    onClick={() => setExpanded(expanded === cluster.id ? null : cluster.id)}
                  >
                    <td className="py-3 pr-4">
                      <span className="font-medium text-slate-900">{cluster.name}</span>
                    </td>
                    <td className="py-3 pr-4">
                      {cluster.brandCited
                        ? <CheckCircle size={16} className="text-green-500" />
                        : <XCircle size={16} className="text-red-500" />}
                    </td>
                    <td className="py-3 pr-4">
                      <span className={`font-semibold ${cluster.brandScore >= 60 ? 'text-green-600' : cluster.brandScore >= 40 ? 'text-amber-600' : 'text-red-600'}`}>
                        {cluster.brandScore}%
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-slate-600">{cluster.competitorScore}%</td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-1">
                        {cluster.trend < 0
                          ? <TrendingDown size={13} className="text-red-500" />
                          : <TrendingUp size={13} className="text-green-500" />}
                        <span className={`text-xs font-medium ${cluster.trend < 0 ? 'text-red-500' : 'text-green-500'}`}>
                          {cluster.trend > 0 ? '+' : ''}{cluster.trend}pp
                        </span>
                      </div>
                    </td>
                    <td className="py-3 text-slate-500">{cluster.queryCount}</td>
                  </tr>
                  {expanded === cluster.id && cluster.gapReason && (
                    <tr key={`${cluster.id}-detail`}>
                      <td colSpan={6} className="pb-3 pt-0">
                        <div className="bg-red-50 border border-red-100 rounded-lg p-3 ml-0">
                          <div className="flex items-start gap-2">
                            <AlertCircle size={14} className="text-red-500 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-xs font-semibold text-red-800 mb-0.5">GEO Gap Analysis</p>
                              <p className="text-xs text-red-700">{cluster.gapReason}</p>
                              <p className="text-xs text-red-600 mt-1.5 font-medium">
                                Top uncited query: "{cluster.topQuery}" — cited by {cluster.citedCompetitor}
                              </p>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-400 mt-3">Click a row to see gap analysis. AI Overviews data is GSC-proxied and may have ±5% error.</p>
      </div>
    </div>
  )
}
