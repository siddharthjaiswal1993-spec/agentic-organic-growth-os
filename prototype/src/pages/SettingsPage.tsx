import { useState } from 'react'
import { CheckCircle, AlertCircle, Settings, Users, Link, ShieldCheck, Bell } from 'lucide-react'

const settingsSections = [
  { id: 'integrations', label: 'Integrations', icon: Link },
  { id: 'brand', label: 'Brand Profile', icon: ShieldCheck },
  { id: 'queries', label: 'Query Set', icon: Settings },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'notifications', label: 'Notifications', icon: Bell },
]

const integrations = [
  { id: 'gsc', name: 'Google Search Console', status: 'connected', lastSync: '2025-06-11 7:05 AM', description: 'Organic search rankings and impressions' },
  { id: 'ga4', name: 'Google Analytics 4', status: 'connected', lastSync: '2025-06-11 6:52 AM', description: 'Sessions, conversions, engagement data' },
  { id: 'perplexity', name: 'Perplexity API', status: 'connected', lastSync: '2025-06-11 7:04 AM', description: 'AI visibility scanning — primary source' },
  { id: 'chatgpt', name: 'ChatGPT Search API', status: 'connected', lastSync: '2025-06-11 7:04 AM', description: 'AI visibility scanning — secondary source' },
  { id: 'hubspot', name: 'HubSpot CRM', status: 'disconnected', lastSync: null, description: 'Content-influenced pipeline attribution' },
  { id: 'slack', name: 'Slack', status: 'disconnected', lastSync: null, description: 'Team notifications and weekly digest' },
]

const teamMembers = [
  { name: 'Priya Nair', role: 'Admin', email: 'priya@growthco.com', status: 'active' },
  { name: 'James Kim', role: 'Content Strategist', email: 'james@growthco.com', status: 'active' },
  { name: 'Maya Rodriguez', role: 'Content Strategist', email: 'maya@growthco.com', status: 'active' },
  { name: 'Tom Chen', role: 'SEO/GEO Lead', email: 'tom@growthco.com', status: 'active' },
  { name: 'Sarah Okafor', role: 'Content Ops', email: 'sarah@growthco.com', status: 'active' },
]

export default function SettingsPage() {
  const [section, setSection] = useState('integrations')

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 text-sm mt-0.5">Configure integrations, brand profile, and team access</p>
      </div>

      <div className="flex gap-6">
        {/* Settings nav */}
        <aside className="w-48 flex-shrink-0">
          <nav className="space-y-1">
            {settingsSections.map(s => {
              const Icon = s.icon
              return (
                <button
                  key={s.id}
                  onClick={() => setSection(s.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    section === s.id
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon size={15} />
                  {s.label}
                </button>
              )
            })}
          </nav>
        </aside>

        {/* Settings content */}
        <div className="flex-1">
          {section === 'integrations' && (
            <div className="space-y-3">
              <h2 className="text-base font-semibold text-slate-900 mb-4">Data Integrations</h2>
              {integrations.map(int => (
                <div key={int.id} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full flex-shrink-0 ${int.status === 'connected' ? 'bg-green-500' : 'bg-slate-300'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900">{int.name}</span>
                      <span className={`tag text-xs ${int.status === 'connected' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                        {int.status === 'connected' ? 'Connected' : 'Not Connected'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">{int.description}</p>
                    {int.lastSync && (
                      <p className="text-xs text-slate-400 mt-0.5">Last sync: {int.lastSync}</p>
                    )}
                    {int.status === 'disconnected' && (
                      <p className="text-xs text-amber-600 mt-0.5 font-medium">
                        {int.id === 'hubspot' ? 'Connect to unlock content-influenced pipeline attribution' : 'Connect for team notifications'}
                      </p>
                    )}
                  </div>
                  <button className={`text-xs font-medium px-4 py-1.5 rounded-lg border transition-colors ${
                    int.status === 'connected'
                      ? 'text-slate-600 border-slate-200 hover:bg-slate-50'
                      : 'text-blue-700 border-blue-200 bg-blue-50 hover:bg-blue-100'
                  }`}>
                    {int.status === 'connected' ? 'Configure' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {section === 'brand' && (
            <div>
              <h2 className="text-base font-semibold text-slate-900 mb-4">Brand Profile</h2>
              <div className="space-y-4">
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">Brand Guidelines Document</h3>
                      <p className="text-xs text-slate-500">Used by Brand Governance Agent to check all content</p>
                    </div>
                    <CheckCircle size={16} className="text-green-500" />
                  </div>
                  <div className="bg-green-50 border border-green-100 rounded-lg p-2.5 flex items-center gap-2 text-xs text-green-700">
                    <CheckCircle size={12} />
                    GrowthCo Brand Guidelines v2.3 — uploaded Jan 12, 2025
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button className="btn-secondary text-xs">Update guidelines</button>
                    <button className="btn-secondary text-xs">View extracted rules</button>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <h3 className="text-sm font-semibold text-slate-900 mb-1">Messaging Pillars</h3>
                  <p className="text-xs text-slate-500 mb-3">4 pillars configured</p>
                  <div className="space-y-2">
                    {['Expert-attributed content earns AI citations at 2x the rate', 'Platform reduces brief production time by up to 80%', 'Governance-first approach prevents brand erosion at scale', 'Attribution data that boards can act on'].map(p => (
                      <div key={p} className="flex items-start gap-2 text-xs">
                        <CheckCircle size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">{p}</span>
                      </div>
                    ))}
                  </div>
                  <button className="btn-secondary text-xs mt-3">Edit pillars</button>
                </div>

                <div className="bg-white border border-amber-200 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle size={14} className="text-amber-500" />
                    <h3 className="text-sm font-semibold text-slate-900">Competitor Mention Policy</h3>
                  </div>
                  <p className="text-xs text-slate-500 mb-2">Currently: Flag for review (not auto-blocked)</p>
                  <button className="btn-secondary text-xs">Update policy</button>
                </div>
              </div>
            </div>
          )}

          {section === 'team' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold text-slate-900">Team Members</h2>
                <button className="btn-primary text-xs">Invite member</button>
              </div>
              <div className="space-y-2">
                {teamMembers.map(member => (
                  <div key={member.email} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4">
                    <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs font-semibold flex-shrink-0">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900">{member.name}</p>
                      <p className="text-xs text-slate-500">{member.email}</p>
                    </div>
                    <span className="tag bg-slate-100 text-slate-600 text-xs">{member.role}</span>
                    <button className="text-xs text-slate-400 hover:text-slate-600">Edit</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === 'queries' && (
            <div>
              <h2 className="text-base font-semibold text-slate-900 mb-4">AI Visibility Query Set</h2>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="flex justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium text-slate-900">47 queries configured</p>
                    <p className="text-xs text-slate-500">Across 5 clusters — scanned daily</p>
                  </div>
                  <button className="btn-secondary text-xs">Add queries</button>
                </div>
                <div className="space-y-2">
                  {['B2B Content ROI (12 queries)', 'Sales Enablement Software (9 queries)', 'Content Marketing Strategy (15 queries)', 'SEO for SaaS (8 queries)', 'Content Operations (7 queries)'].map(cluster => (
                    <div key={cluster} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                      <span className="text-sm text-slate-700">{cluster}</span>
                      <button className="text-xs text-blue-600 hover:text-blue-800">Manage</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {section === 'notifications' && (
            <div>
              <h2 className="text-base font-semibold text-slate-900 mb-4">Notification Preferences</h2>
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                {[
                  { label: 'AI visibility drop alert (>10%)', enabled: true },
                  { label: 'Weekly performance digest (Monday)', enabled: true },
                  { label: 'Expert review overdue', enabled: true },
                  { label: 'Governance violation (high severity)', enabled: true },
                  { label: 'Monthly attribution report', enabled: true },
                  { label: 'New opportunity in queue (score >80)', enabled: false },
                ].map(pref => (
                  <div key={pref.label} className="flex items-center justify-between">
                    <span className="text-sm text-slate-700">{pref.label}</span>
                    <div className={`w-9 h-5 rounded-full relative cursor-pointer transition-colors ${pref.enabled ? 'bg-blue-600' : 'bg-slate-200'}`}>
                      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${pref.enabled ? 'translate-x-4' : 'translate-x-0.5'}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
