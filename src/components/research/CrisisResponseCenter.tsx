import { useState, useEffect, useCallback } from 'react';
import {
  Siren,
  Plus,
  RefreshCw,
  Phone,
  Globe,
  MapPin,
  Users,
  Building2,
  CheckCircle,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Printer,
  X,
  Search,
  ExternalLink,
  Zap,
  ShieldCheck,
  Activity,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/authContext';
import type { CrisisReport } from '../../lib/database.types';

const CATEGORIES = [
  { key: 'human_trafficking', label: 'Human Trafficking', icon: Users, color: 'text-red-400', bg: 'bg-red-900/30', border: 'border-red-700/50' },
  { key: 'food_safety', label: 'Food Safety', icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-900/30', border: 'border-amber-700/50' },
  { key: 'grid_down', label: 'Grid Down', icon: Zap, color: 'text-orange-400', bg: 'bg-orange-900/30', border: 'border-orange-700/50' },
  { key: 'robot_abuse', label: 'Robot/Humanoid Abuse', icon: Activity, color: 'text-cyan-400', bg: 'bg-cyan-900/30', border: 'border-cyan-700/50' },
  { key: 'environmental', label: 'Environmental', icon: Globe, color: 'text-emerald-400', bg: 'bg-emerald-900/30', border: 'border-emerald-700/50' },
  { key: 'cyber_security', label: 'Cyber Security', icon: ShieldCheck, color: 'text-sky-400', bg: 'bg-sky-900/30', border: 'border-sky-700/50' },
  { key: 'physical_security', label: 'Physical Security', icon: Siren, color: 'text-rose-400', bg: 'bg-rose-900/30', border: 'border-rose-700/50' },
  { key: 'other', label: 'Other', icon: AlertTriangle, color: 'text-slate-400', bg: 'bg-slate-800/40', border: 'border-slate-700/50' },
] as const;

const SEVERITIES = ['critical', 'high', 'medium', 'low'] as const;
const STATUSES = ['open', 'acknowledged', 'investigating', 'escalated', 'resolved', 'closed'] as const;

const AGENCY_DIRECTORY = [
  {
    name: 'Emergency Services (911)',
    phone: '911',
    description: 'Immediate danger, active crime, or medical emergency',
    url: '',
    categories: ['human_trafficking', 'physical_security', 'environmental'],
  },
  {
    name: 'National Human Trafficking Hotline',
    phone: '1-888-373-7888',
    description: 'Report suspected human trafficking, get help for victims',
    url: 'https://humantraffickinghotline.org',
    categories: ['human_trafficking'],
  },
  {
    name: 'FBI Tips',
    phone: '1-800-225-5324',
    description: 'Report federal crimes, terrorism, cyber crime, civil rights violations',
    url: 'https://tips.fbi.gov',
    categories: ['human_trafficking', 'cyber_security', 'physical_security', 'other'],
  },
  {
    name: 'FDA Food Safety',
    phone: '1-866-485-4770',
    description: 'Report food contamination, adulteration, or poisoning',
    url: 'https://www.fda.gov/food/whistleblower-protections',
    categories: ['food_safety'],
  },
  {
    name: 'USDA Meat & Poultry Hotline',
    phone: '1-888-674-6854',
    description: 'Report meat, poultry, or egg product safety issues',
    url: 'https://www.fsis.usda.gov',
    categories: ['food_safety'],
  },
  {
    name: 'CDC Emergency Response',
    phone: '1-800-232-4636',
    description: 'Public health emergencies, disease outbreaks, bioterrorism',
    url: 'https://emergency.cdc.gov',
    categories: ['environmental', 'food_safety', 'other'],
  },
  {
    name: 'DHS Cybersecurity (CISA)',
    phone: '1-844-674-1825',
    description: 'Report cyber incidents, infrastructure vulnerabilities, grid threats',
    url: 'https://www.cisa.gov/report',
    categories: ['grid_down', 'cyber_security'],
  },
  {
    name: 'EPA Emergency Response',
    phone: '1-800-424-8802',
    description: 'Report environmental hazards, chemical spills, contamination',
    url: 'https://www.epa.gov/emergency-response',
    categories: ['environmental'],
  },
  {
    name: 'National Center for Missing & Exploited Children',
    phone: '1-800-843-5678',
    description: 'Report missing children, child exploitation, online enticement',
    url: 'https://report.cybertip.org',
    categories: ['human_trafficking'],
  },
  {
    name: 'SAMHSA Disaster Distress Helpline',
    phone: '1-800-985-5990',
    description: 'Crisis counseling during disasters, including grid-down scenarios',
    url: 'https://www.samhsa.gov',
    categories: ['grid_down', 'environmental'],
  },
];

function severityColor(s: string): string {
  switch (s) {
    case 'critical': return 'text-red-300 bg-red-900/40 border-red-700/60';
    case 'high': return 'text-orange-300 bg-orange-900/30 border-orange-700/50';
    case 'medium': return 'text-amber-300 bg-amber-900/30 border-amber-700/50';
    case 'low': return 'text-sky-300 bg-sky-900/30 border-sky-700/50';
    default: return 'text-slate-400 bg-slate-800/30 border-slate-700/40';
  }
}

function statusColor(s: string): string {
  switch (s) {
    case 'open': return 'text-red-400 bg-red-900/20 border-red-700/40';
    case 'acknowledged': return 'text-amber-400 bg-amber-900/20 border-amber-700/40';
    case 'investigating': return 'text-sky-400 bg-sky-900/20 border-sky-700/40';
    case 'escalated': return 'text-orange-400 bg-orange-900/20 border-orange-700/40';
    case 'resolved': return 'text-emerald-400 bg-emerald-900/20 border-emerald-700/40';
    case 'closed': return 'text-slate-400 bg-slate-800/30 border-slate-700/40';
    default: return 'text-slate-400 bg-slate-800/30 border-slate-700/40';
  }
}

function getCategoryMeta(key: string) {
  return CATEGORIES.find(c => c.key === key) ?? CATEGORIES[CATEGORIES.length - 1];
}

function StatCard({ label, value, sub, accent }: { label: string; value: string | number; sub?: string; accent?: 'green' | 'amber' | 'red' | 'sky' | 'default' }) {
  const accentClass = accent === 'green' ? 'text-emerald-400' : accent === 'amber' ? 'text-amber-400' : accent === 'red' ? 'text-red-400' : accent === 'sky' ? 'text-sky-400' : 'text-white';
  return (
    <div className="bg-slate-800/30 border border-slate-700/40 rounded-xl p-5 hover:border-slate-600/50 transition-all">
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${accentClass}`}>{value}</p>
      {sub && <p className="text-xs text-slate-600 mt-0.5">{sub}</p>}
    </div>
  );
}

function AgencyCard({ agency }: { agency: typeof AGENCY_DIRECTORY[number] }) {
  return (
    <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-4 hover:border-slate-600/50 transition-all">
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-sky-900/30 border border-sky-800/40 shrink-0">
          <Building2 className="w-3.5 h-3.5 text-sky-400" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-slate-200 leading-tight">{agency.name}</h4>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">{agency.description}</p>
          <div className="flex items-center gap-3 mt-2.5">
            <a
              href={`tel:${agency.phone.replace(/[^0-9]/g, '')}`}
              className="flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <Phone className="w-3 h-3" />
              {agency.phone}
            </a>
            {agency.url && (
              <a
                href={agency.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                Website
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CrisisReportCard({ report, onUpdate, onPrint }: { report: CrisisReport; onUpdate: () => void; onPrint: (r: CrisisReport) => void }) {
  const [expanded, setExpanded] = useState(false);
  const [updating, setUpdating] = useState(false);
  const cat = getCategoryMeta(report.category);
  const CatIcon = cat.icon;

  const handleStatusChange = async (newStatus: string) => {
    setUpdating(true);
    await supabase
      .from('crisis_reports')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', report.id);
    setUpdating(false);
    onUpdate();
  };

  const toggleAgencyContact = async () => {
    setUpdating(true);
    await supabase
      .from('crisis_reports')
      .update({ agency_contact_made: !report.agency_contact_made, updated_at: new Date().toISOString() })
      .eq('id', report.id);
    setUpdating(false);
    onUpdate();
  };

  return (
    <div className={`bg-slate-800/20 border rounded-xl overflow-hidden transition-all ${
      report.severity === 'critical' ? 'border-red-700/40 hover:border-red-600/50' :
      report.status === 'resolved' || report.status === 'closed' ? 'border-slate-800/40 opacity-75' :
      'border-slate-700/30 hover:border-slate-600/40'
    }`}>
      <div className="flex items-center gap-3 px-5 py-4 cursor-pointer" onClick={() => setExpanded(e => !e)}>
        <div className={`p-2 rounded-lg border shrink-0 ${cat.bg} ${cat.border}`}>
          <CatIcon className={`w-4 h-4 ${cat.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-200 truncate">{report.title}</span>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-xs text-slate-500 uppercase tracking-wide">{cat.label}</span>
            {report.location && (
              <>
                <span className="text-slate-700">·</span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5" />{report.location}
                </span>
              </>
            )}
            {report.assigned_agency && (
              <>
                <span className="text-slate-700">·</span>
                <span className="text-xs text-slate-400 truncate">{report.assigned_agency}</span>
              </>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${severityColor(report.severity)}`}>
            {report.severity}
          </span>
          <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${statusColor(report.status)}`}>
            {report.status}
          </span>
          {report.agency_contact_made && (
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
          )}
          {expanded ? <ChevronUp className="w-4 h-4 text-slate-600" /> : <ChevronDown className="w-4 h-4 text-slate-600" />}
        </div>
      </div>

      {expanded && (
        <div className="border-t border-slate-700/30 px-5 py-4 space-y-4">
          <div>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Description</p>
            <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">{report.description}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">People Affected</p>
              <p className="text-xs text-slate-300">{report.people_affected ?? '—'}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Occurred</p>
              <p className="text-xs text-slate-300">{report.occurred_at ? new Date(report.occurred_at).toLocaleString() : '—'}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Created</p>
              <p className="text-xs text-slate-300">{new Date(report.created_at).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Assigned Agency</p>
              <p className="text-xs text-slate-300">{report.assigned_agency ?? '—'}</p>
            </div>
          </div>

          {report.evidence_summary && (
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Evidence Summary</p>
              <p className="text-xs text-slate-400 leading-relaxed whitespace-pre-wrap">{report.evidence_summary}</p>
            </div>
          )}

          {report.resolution_notes && (
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Resolution Notes</p>
              <p className="text-xs text-slate-400 leading-relaxed whitespace-pre-wrap">{report.resolution_notes}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-700/20">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider">Status:</span>
              <select
                value={report.status}
                onChange={e => handleStatusChange(e.target.value)}
                disabled={updating}
                className="text-xs bg-slate-800/60 border border-slate-700/50 rounded-lg px-2 py-1 text-slate-200 focus:outline-none focus:border-sky-600/60 disabled:opacity-50"
              >
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <button
              onClick={toggleAgencyContact}
              disabled={updating}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all disabled:opacity-50 ${
                report.agency_contact_made
                  ? 'bg-emerald-900/30 border-emerald-700/50 text-emerald-300'
                  : 'bg-slate-800/50 border-slate-700/50 text-slate-400 hover:text-slate-200 hover:border-slate-600'
              }`}
            >
              <CheckCircle className="w-3 h-3" />
              {report.agency_contact_made ? 'Agency Contacted' : 'Mark Agency Contacted'}
            </button>
            <button
              onClick={() => onPrint(report)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border bg-sky-900/30 border-sky-700/50 text-sky-300 hover:bg-sky-900/40 transition-all"
            >
              <Printer className="w-3 h-3" />
              Print Report
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function CreateReportForm({ onCreated, onCancel }: { onCreated: () => void; onCancel: () => void }) {
  const { session } = useAuth();
  const [form, setForm] = useState({
    title: '',
    category: 'human_trafficking' as string,
    severity: 'high' as string,
    description: '',
    location: '',
    people_affected: '',
    assigned_agency: '',
    evidence_summary: '',
    occurred_at: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session || !form.title.trim() || !form.description.trim()) return;
    setSaving(true);
    setError(null);
    const { error: insertError } = await supabase.from('crisis_reports').insert({
      user_id: session.user.id,
      title: form.title.trim(),
      category: form.category,
      severity: form.severity,
      status: 'open',
      description: form.description.trim(),
      location: form.location.trim() || null,
      people_affected: form.people_affected ? parseInt(form.people_affected) : null,
      assigned_agency: form.assigned_agency.trim() || null,
      evidence_summary: form.evidence_summary.trim() || null,
      occurred_at: form.occurred_at ? new Date(form.occurred_at).toISOString() : null,
    });
    setSaving(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }
    onCreated();
  };

  const field = 'bg-slate-800/50 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-slate-200 w-full focus:outline-none focus:border-sky-600/60 placeholder-slate-600';

  const relevantAgencies = AGENCY_DIRECTORY.filter(a => a.categories.includes(form.category));

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5 space-y-4">
      <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
        <Plus className="w-4 h-4 text-sky-400" />
        Create Crisis Report
      </h3>

      {error && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-900/20 border border-red-700/40 text-red-300 text-xs">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          {error}
        </div>
      )}

      <input className={field} placeholder="Report title *" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <select className={field} value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
          {CATEGORIES.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
        </select>
        <select className={field} value={form.severity} onChange={e => setForm(f => ({ ...f, severity: e.target.value }))}>
          {SEVERITIES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <textarea className={`${field} resize-none`} rows={4} placeholder="Detailed description of the crisis incident *" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} required />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <input className={field} placeholder="Location" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} />
        <input className={field} type="number" min="0" placeholder="People affected" value={form.people_affected} onChange={e => setForm(f => ({ ...f, people_affected: e.target.value }))} />
        <input className={field} type="datetime-local" value={form.occurred_at} onChange={e => setForm(f => ({ ...f, occurred_at: e.target.value }))} />
      </div>

      <input className={field} placeholder="Assigned agency (e.g. FBI, FDA, local PD)" value={form.assigned_agency} onChange={e => setForm(f => ({ ...f, assigned_agency: e.target.value }))} />

      <textarea className={`${field} resize-none`} rows={2} placeholder="Evidence summary (media, witnesses, sources)" value={form.evidence_summary} onChange={e => setForm(f => ({ ...f, evidence_summary: e.target.value }))} />

      {relevantAgencies.length > 0 && (
        <div className="bg-slate-800/30 border border-slate-700/30 rounded-lg p-3">
          <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">Recommended Agencies for {getCategoryMeta(form.category).label}</p>
          <div className="space-y-1.5">
            {relevantAgencies.map(a => (
              <div key={a.name} className="flex items-center justify-between gap-2 text-xs">
                <span className="text-slate-300">{a.name}</span>
                <a href={`tel:${a.phone.replace(/[^0-9]/g, '')}`} className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors shrink-0">
                  <Phone className="w-2.5 h-2.5" />{a.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-2">
        <button type="submit" disabled={saving} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600/80 hover:bg-sky-600 text-white text-xs font-semibold transition-all disabled:opacity-50">
          {saving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
          Create Report
        </button>
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg border border-slate-700/50 text-slate-400 text-xs hover:text-slate-200 hover:border-slate-600 transition-all">
          Cancel
        </button>
      </div>
    </form>
  );
}

function printReport(report: CrisisReport) {
  const cat = getCategoryMeta(report.category);
  const win = window.open('', '_blank', 'width=800,height=600');
  if (!win) return;
  win.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Crisis Report — ${report.title.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</title>
        <style>
          body { font-family: 'Courier New', monospace; background: #fff; color: #000; margin: 40px; }
          .header { border-bottom: 2px solid #000; padding-bottom: 16px; margin-bottom: 24px; }
          .header h1 { font-size: 18px; font-weight: bold; margin: 0 0 4px 0; }
          .header p { font-size: 11px; margin: 2px 0; color: #444; }
          .badge { display: inline-block; background: #000; color: #fff; font-size: 9px; font-weight: bold; letter-spacing: 2px; padding: 2px 8px; margin-bottom: 16px; }
          .field { margin-bottom: 20px; }
          .field label { font-size: 9px; font-weight: bold; letter-spacing: 2px; text-transform: uppercase; color: #666; display: block; margin-bottom: 6px; }
          .field .value { font-size: 13px; color: #000; border: 1px solid #ccc; padding: 10px 14px; white-space: pre-wrap; word-break: break-word; }
          .footer { border-top: 1px solid #ccc; padding-top: 12px; margin-top: 32px; font-size: 9px; color: #888; }
          @media print { body { margin: 20px; } }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>CRISIS RESPONSE REPORT</h1>
          <p>SOVEREIGN v3.0 — Crisis Response Center</p>
          <p>Category: ${cat.label.toUpperCase()} · Severity: ${report.severity.toUpperCase()} · Status: ${report.status.toUpperCase()}</p>
        </div>
        <div class="badge">SEVERITY: ${report.severity.toUpperCase()}</div>
        <div class="field">
          <label>Title</label>
          <div class="value">${report.title.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
        </div>
        <div class="field">
          <label>Description</label>
          <div class="value">${report.description.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
        </div>
        <div class="field">
          <label>Location</label>
          <div class="value">${(report.location ?? '—').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
        </div>
        <div class="field">
          <label>People Affected</label>
          <div class="value">${report.people_affected ?? '—'}</div>
        </div>
        <div class="field">
          <label>Assigned Agency</label>
          <div class="value">${(report.assigned_agency ?? '—').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
        </div>
        <div class="field">
          <label>Agency Contact Made</label>
          <div class="value">${report.agency_contact_made ? 'YES' : 'NO'}</div>
        </div>
        <div class="field">
          <label>Evidence Summary</label>
          <div class="value">${(report.evidence_summary ?? '—').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
        </div>
        <div class="field">
          <label>Occurred At</label>
          <div class="value">${report.occurred_at ? new Date(report.occurred_at).toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'long' }) : '—'}</div>
        </div>
        <div class="field">
          <label>Report Created</label>
          <div class="value">${new Date(report.created_at).toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'long' })}</div>
        </div>
        ${report.resolution_notes ? `
        <div class="field">
          <label>Resolution Notes</label>
          <div class="value">${report.resolution_notes.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
        </div>
        ` : ''}
        <div class="footer">
          <p>This document was generated from SOVEREIGN v3.0 Crisis Response Center.</p>
          <p>Printed: ${new Date().toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'long' })}</p>
        </div>
        <script>window.onload = function() { window.print(); }<\/script>
      </body>
    </html>
  `);
  win.document.close();
}

type SubView = 'overview' | 'reports' | 'agencies' | 'grid_down';

export default function CrisisResponseCenter() {
  const { session } = useAuth();
  const [reports, setReports] = useState<CrisisReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [subView, setSubView] = useState<SubView>('overview');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const loadReports = useCallback(async () => {
    if (!session) return;
    const { data, error } = await supabase
      .from('crisis_reports')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      setLoading(false);
      return;
    }
    setReports((data as CrisisReport[]) ?? []);
    setLoading(false);
  }, [session]);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const filtered = reports.filter(r => {
    if (filterCategory !== 'all' && r.category !== filterCategory) return false;
    if (filterStatus !== 'all' && r.status !== filterStatus) return false;
    if (searchQuery && !r.title.toLowerCase().includes(searchQuery.toLowerCase()) && !r.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const openCount = reports.filter(r => r.status === 'open').length;
  const criticalCount = reports.filter(r => r.severity === 'critical' && r.status !== 'closed' && r.status !== 'resolved').length;
  const escalatedCount = reports.filter(r => r.status === 'escalated').length;
  const resolvedCount = reports.filter(r => r.status === 'resolved' || r.status === 'closed').length;

  const SUB_VIEWS: { id: SubView; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'reports', label: 'Crisis Reports' },
    { id: 'agencies', label: 'Agency Directory' },
    { id: 'grid_down', label: 'Grid-Down Preparedness' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Siren className="w-5 h-5 text-red-400" />
            Crisis Response Center
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Log, track, and escalate critical incidents across crisis categories — coordinate with agencies
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600/80 hover:bg-sky-600 text-white text-xs font-bold transition-all shadow-lg shadow-sky-950/50"
        >
          <Plus className="w-3.5 h-3.5" />
          New Crisis Report
        </button>
      </div>

      <div className="flex gap-1 border-b border-slate-800/60">
        {SUB_VIEWS.map(sv => (
          <button
            key={sv.id}
            onClick={() => setSubView(sv.id)}
            className={`px-4 py-2 text-xs font-medium border-b-2 transition-all ${
              subView === sv.id
                ? 'text-sky-400 border-sky-500'
                : 'text-slate-500 border-transparent hover:text-slate-300'
            }`}
          >
            {sv.label}
          </button>
        ))}
      </div>

      {showForm && (
        <CreateReportForm onCreated={() => { setShowForm(false); loadReports(); }} onCancel={() => setShowForm(false)} />
      )}

      {subView === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard label="Open Reports" value={openCount} sub="Awaiting response" accent={openCount > 0 ? 'red' : 'default'} />
            <StatCard label="Critical Active" value={criticalCount} sub="Highest severity" accent={criticalCount > 0 ? 'red' : 'default'} />
            <StatCard label="Escalated" value={escalatedCount} sub="With agencies" accent={escalatedCount > 0 ? 'amber' : 'default'} />
            <StatCard label="Resolved" value={resolvedCount} sub="Closed or resolved" accent="green" />
          </div>

          {reports.length > 0 ? (
            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-3">Recent Crisis Reports</h3>
              <div className="space-y-2">
                {reports.slice(0, 5).map(r => (
                  <CrisisReportCard key={r.id} report={r} onUpdate={loadReports} onPrint={printReport} />
                ))}
              </div>
            </div>
          ) : !showForm && (
            <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-12 text-center">
              <Siren className="w-10 h-10 text-slate-700 mx-auto mb-3" />
              <p className="text-sm text-slate-500">No crisis reports yet.</p>
              <p className="text-xs text-slate-600 mt-1">Create a report to begin tracking and escalating incidents.</p>
            </div>
          )}

          <div className="bg-slate-800/20 border border-amber-700/30 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-300">For Active Emergencies</p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  If someone is in immediate danger, call <span className="text-emerald-400 font-semibold">911</span> directly.
                  For suspected human trafficking, call the <span className="text-emerald-400 font-semibold">National Human Trafficking Hotline: 1-888-373-7888</span>.
                  For food contamination, call <span className="text-emerald-400 font-semibold">FDA Food Safety: 1-866-485-4770</span>.
                  This platform supplements but does not replace direct contact with emergency services.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {subView === 'reports' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-600" />
              <input
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-600/60 placeholder-slate-600"
                placeholder="Search reports..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <select
              className="bg-slate-800/50 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-600/60"
              value={filterCategory}
              onChange={e => setFilterCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
            </select>
            <select
              className="bg-slate-800/50 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-600/60"
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
            >
              <option value="all">All Statuses</option>
              {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button
              onClick={loadReports}
              className="p-2 rounded-lg border border-slate-700/50 text-slate-400 hover:text-slate-200 hover:border-slate-600 transition-all"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16">
              <RefreshCw className="w-5 h-5 text-sky-400 animate-spin" />
            </div>
          ) : filtered.length > 0 ? (
            <div className="space-y-2">
              {filtered.map(r => (
                <CrisisReportCard key={r.id} report={r} onUpdate={loadReports} onPrint={printReport} />
              ))}
            </div>
          ) : (
            <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-12 text-center">
              <p className="text-sm text-slate-500">No reports match your filters.</p>
            </div>
          )}
        </div>
      )}

      {subView === 'agencies' && (
        <div className="space-y-4">
          <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Building2 className="w-4 h-4 text-sky-400" />
              <h3 className="text-sm font-semibold text-slate-200">Agency Contact Directory</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Direct contacts for reporting crises to the appropriate authorities. Click any phone number to call, or visit their website for online reporting.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {AGENCY_DIRECTORY.map(a => <AgencyCard key={a.name} agency={a} />)}
          </div>
        </div>
      )}

      {subView === 'grid_down' && (
        <div className="space-y-4">
          <div className="bg-slate-800/20 border border-orange-700/30 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-orange-900/30 border border-orange-800/40">
                <Zap className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Grid-Down Preparedness</h3>
                <p className="text-xs text-slate-500 mt-0.5">Continuity planning for total technology failure scenarios</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900/40 border border-slate-700/30 rounded-xl p-4">
                <h4 className="text-xs font-semibold text-slate-200 mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Offline Preparedness Checklist
                </h4>
                <ul className="space-y-2 text-xs text-slate-400">
                  <li className="flex items-start gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />Keep printed copies of agency contacts and crisis reports</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />Maintain offline battery-powered radio for emergency broadcasts</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />Store critical evidence on local encrypted storage, not cloud-only</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />Print this page and keep it with emergency supplies</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />Maintain a hand-crank or solar charger for mobile devices</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />Know your local emergency shelter and meeting points</li>
                </ul>
              </div>

              <div className="bg-slate-900/40 border border-slate-700/30 rounded-xl p-4">
                <h4 className="text-xs font-semibold text-slate-200 mb-3 flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-sky-400" />
                  Critical Offline Contacts
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Emergency Services</span>
                    <span className="text-emerald-400 font-mono">911</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">FBI</span>
                    <span className="text-emerald-400 font-mono">1-800-225-5324</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">CDC</span>
                    <span className="text-emerald-400 font-mono">1-800-232-4636</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">CISA (Cyber/Grid)</span>
                    <span className="text-emerald-400 font-mono">1-844-674-1825</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">EPA (Environmental)</span>
                    <span className="text-emerald-400 font-mono">1-800-424-8802</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Disress Helpline</span>
                    <span className="text-emerald-400 font-mono">1-800-985-5990</span>
                  </div>
                </div>
                <button
                  onClick={() => window.print()}
                  className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-sky-900/30 border border-sky-700/50 text-sky-300 text-xs font-medium hover:bg-sky-900/40 transition-all"
                >
                  <Printer className="w-3 h-3" />
                  Print This Page
                </button>
              </div>
            </div>

            <div className="mt-4 bg-amber-900/10 border border-amber-700/30 rounded-xl p-3">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-400 leading-relaxed">
                  In a grid-down scenario, this platform may be inaccessible. All crisis reports and agency contacts should be printed ahead of time and stored with emergency supplies. Use the Print button on each report and this page to create physical copies.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
