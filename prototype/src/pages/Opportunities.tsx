import { useState } from 'react'
import { Lightbulb, ChevronRight, Zap, TrendingUp, Search } from 'lucide-react'
import { opportunities } from '../data/mockData'

function ScoreBar({ value, max = 30, color }: { value: number; max?: number; color: string }) {
  return (
    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden w-full">
      <div className="h-full rounded-full" style={{ width: `${(value / max) * 100}%`, background: color }} />
    </div>
  )
}

export default function Opportunities() {
  const [selected, setSelected] = useState<string | null>('opp-1')
  const selectedOpp = opportunities.find(o => o.id === selected)

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Growth Opportunities</h1>
          <p className="text-slate-500 text-sm mt-0.5">Prioritized by composite score — refreshed daily by Market Research Agent</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500 bg-white border border-slate-200 rounded-lg px-3 py-2">
          <Zap size={13} className="text-blue-500" />
          Agent last run: today 6:00 AM
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5">
        {/* Opportunity list */}
        <div className="col-span-5 space-y-2">
          {opportunities.map(opp => (
            <div
              key={opp.id}
              onClick={() => setSelected(opp.id)}
              className={`stat-card cursor-pointer hover:border-blue-300 transition-all ${selected === opp.id ? 'border-blue-500 bg-blue-50/40' : ''}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`score-badge px-2.5 py-0.5 text-sm ${opp.score >= 80 ? 'score-high' : opp.score >= 65 ? 'score-medium' : 'score-low'}`}>
                    {opp.score}
                  </span>
                  <span className="tag bg-slate-100 text-slate-600">{opp.contentType}</span>
                </div>
                <ChevronRight size={16} className={`text-slate-400 transition-transform ${selected === opp.id ? 'rotate-90' : ''}`} />
              </div>
              <h3 className="text-sm font-semibold text-slate-900 leading-snug mb-1.5">{opp.title}</h3>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <TrendingUp size={11} />
                  {opp.searchVolume}
                </span>
                <span className="text-slate-300">·</span>
                <span className="text-slate-500">{opp.cluster}</span>
              </div>
              {opp.geoGap >= 70 && (
                <div className="mt-2 flex items-center gap-1">
                  <span className="tag bg-red-100 text-red-700">GEO Gap {opp.geoGap}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Opportunity detail */}
        {selectedOpp && (
          <div className="col-span-7 space-y-4">
            <div className="stat-card">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`score-badge px-3 py-1 text-base ${selectedOpp.score >= 80 ? 'score-high' : selectedOpp.score >= 65 ? 'score-medium' : 'score-low'}`}>
                      Score: {selectedOpp.score}
                    </span>
                    <span className="tag bg-blue-100 text-blue-700">{selectedOpp.contentType}</span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 leading-snug">{selectedOpp.title}</h2>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 mb-4">
                <p className="text-xs font-semibold text-amber-800 mb-0.5">Why this is urgent now</p>
                <p className="text-xs text-amber-700">{selectedOpp.urgency}</p>
              </div>

              {/* Score breakdown */}
              <h3 className="text-xs font-semibold text-slate-700 mb-3 uppercase tracking-wide">Score Breakdown</h3>
              <div className="space-y-2.5">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">SEO Demand</span>
                    <span className="font-medium text-slate-900">{selectedOpp.scoreBreakdown.seoDemand}/25</span>
                  </div>
                  <ScoreBar value={selectedOpp.scoreBreakdown.seoDemand} max={25} color="#2563EB" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">GEO Gap</span>
                    <span className="font-medium text-red-600">{selectedOpp.scoreBreakdown.geoGap}/30</span>
                  </div>
                  <ScoreBar value={selectedOpp.scoreBreakdown.geoGap} max={30} color="#EF4444" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Brand Alignment</span>
                    <span className="font-medium text-slate-900">{selectedOpp.scoreBreakdown.brandAlignment}/20</span>
                  </div>
                  <ScoreBar value={selectedOpp.scoreBreakdown.brandAlignment} max={20} color="#22C55E" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Content Velocity</span>
                    <span className="font-medium text-slate-900">{selectedOpp.scoreBreakdown.contentVelocity}/15</span>
                  </div>
                  <ScoreBar value={selectedOpp.scoreBreakdown.contentVelocity} max={15} color="#8B5CF6" />
                </div>
              </div>
            </div>

            {/* Competitive context */}
            <div className="stat-card">
              <h3 className="text-xs font-semibold text-slate-700 mb-3 uppercase tracking-wide">Competitive Context</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Competitor Coverage</p>
                  <p className="text-sm text-slate-900">{selectedOpp.competitorCoverage}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Brand Coverage</p>
                  <p className="text-sm font-medium text-red-700">{selectedOpp.brandCoverage}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Search Volume</p>
                  <p className="text-sm text-slate-900">{selectedOpp.searchVolume}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Keyword Difficulty</p>
                  <p className="text-sm text-slate-900">{selectedOpp.difficulty}/100</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <button className="btn-primary w-full justify-center py-3 text-base">
              <Lightbulb size={16} />
              Create Content Brief
            </button>
            <p className="text-xs text-slate-400 text-center">
              Content Brief Agent will generate a full brief in ~2 minutes
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
