import { TrendingUp, Award, DollarSign, BarChart2, CheckCircle, XCircle } from 'lucide-react'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { performanceData } from '../data/mockData'

function formatK(value: number) {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`
  return `$${value}`
}

export default function Performance() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Performance Intelligence</h1>
        <p className="text-slate-500 text-sm mt-0.5">Data synced daily via Google Search Console + GA4</p>
      </div>

      {/* Top metrics */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign size={16} className="text-green-600" />
            <span className="text-xs text-slate-500">Content-Influenced Pipeline YTD</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">{formatK(performanceData.attributedPipeline)}</p>
          <p className="text-xs text-green-600 mt-1 font-medium">+{formatK(performanceData.attributedRevenue)} closed revenue</p>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={16} className="text-blue-600" />
            <span className="text-xs text-slate-500">Platform vs Baseline Lift</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">+{performanceData.platformVsBaseline.lift}%</p>
          <p className="text-xs text-slate-400 mt-1">{performanceData.platformVsBaseline.platformAvg.toLocaleString()} vs {performanceData.platformVsBaseline.baselineAvg.toLocaleString()} sessions/piece</p>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 size={16} className="text-purple-600" />
            <span className="text-xs text-slate-500">Monthly Organic Sessions</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">30.2K</p>
          <p className="text-xs text-green-600 mt-1 font-medium">+64% vs 12 months ago</p>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-2 mb-2">
            <Award size={16} className="text-amber-600" />
            <span className="text-xs text-slate-500">AI-Cited Published Pieces</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">3 / 5</p>
          <p className="text-xs text-slate-400 mt-1">Top 5 by sessions</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5 mb-6">
        {/* Monthly sessions chart */}
        <div className="col-span-8 stat-card">
          <h2 className="text-sm font-semibold text-slate-900 mb-1">Monthly Organic Sessions</h2>
          <p className="text-xs text-slate-400 mb-4">Total sessions vs. platform-assisted content sessions</p>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={performanceData.monthlyTraffic}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94A3B8' }} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ fontSize: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }}
                formatter={(v: number) => [v.toLocaleString()]}
              />
              <Bar dataKey="sessions" fill="#E0E7FF" name="Total sessions" radius={[3, 3, 0, 0]} />
              <Bar dataKey="platformAssisted" fill="#2563EB" name="Platform-assisted sessions" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-6 mt-1">
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-indigo-100" /><span className="text-xs text-slate-500">Total sessions</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-blue-600" /><span className="text-xs text-slate-500">Platform-assisted</span></div>
          </div>
        </div>

        {/* Pipeline by quarter */}
        <div className="col-span-4 stat-card">
          <h2 className="text-sm font-semibold text-slate-900 mb-1">Content-Influenced Pipeline</h2>
          <p className="text-xs text-slate-400 mb-4">By quarter</p>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={performanceData.pipelineByQuarter}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="quarter" tick={{ fontSize: 9, fill: '#94A3B8' }} tickLine={false} />
              <YAxis tick={{ fontSize: 9, fill: '#94A3B8' }} tickLine={false} tickFormatter={v => `$${v / 1000}K`} />
              <Tooltip
                contentStyle={{ fontSize: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }}
                formatter={(v: number) => [`$${(v / 1000).toFixed(0)}K`]}
              />
              <Bar dataKey="pipeline" fill="#22C55E" radius={[3, 3, 0, 0]} name="Pipeline" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top content table */}
      <div className="stat-card">
        <h2 className="text-sm font-semibold text-slate-900 mb-4">Top Content by Sessions (30 Days)</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left text-xs font-medium text-slate-500 pb-2 pr-4">Title</th>
                <th className="text-left text-xs font-medium text-slate-500 pb-2 pr-4">Sessions (30d)</th>
                <th className="text-left text-xs font-medium text-slate-500 pb-2 pr-4">Avg Position</th>
                <th className="text-left text-xs font-medium text-slate-500 pb-2 pr-4">AI Cited</th>
                <th className="text-left text-xs font-medium text-slate-500 pb-2 pr-4">Platform</th>
                <th className="text-left text-xs font-medium text-slate-500 pb-2">Published</th>
              </tr>
            </thead>
            <tbody>
              {performanceData.topContent.map(piece => (
                <tr key={piece.id} className="border-b border-slate-50 hover:bg-slate-50">
                  <td className="py-3 pr-4">
                    <span className="font-medium text-slate-900">{piece.title}</span>
                  </td>
                  <td className="py-3 pr-4 font-medium text-slate-900">{piece.sessions30d.toLocaleString()}</td>
                  <td className="py-3 pr-4 text-slate-600">{piece.avgPosition}</td>
                  <td className="py-3 pr-4">
                    {piece.aiCited
                      ? <CheckCircle size={15} className="text-green-500" />
                      : <XCircle size={15} className="text-slate-300" />}
                  </td>
                  <td className="py-3 pr-4">
                    {piece.platformAssisted
                      ? <span className="tag bg-blue-100 text-blue-700">Platform</span>
                      : <span className="tag bg-slate-100 text-slate-500">Team</span>}
                  </td>
                  <td className="py-3 text-slate-500">{new Date(piece.publishDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
