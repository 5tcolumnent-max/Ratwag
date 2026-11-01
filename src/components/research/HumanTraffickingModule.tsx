import { useState } from 'react';
import {
  Users,
  Phone,
  ExternalLink,
  CheckCircle,
  AlertTriangle,
  MapPin,
  Clock,
  Shield,
  Eye,
  Heart,
  Printer,
  FileText,
  Building2,
} from 'lucide-react';

const TRAFFICKING_INDICATORS = [
  'Person appears controlled by someone else (not free to speak or move)',
  'Signs of physical abuse, malnourishment, or poor hygiene',
  'Person has no identification or documents held by another person',
  'Inability or fear of speaking freely, answers seem rehearsed',
  'Living and working in the same location',
  'Underage person in an adult venue or working environment',
  'Person transported to and from work by an employer',
  'Debt bondage — told they must "work off" a debt to employer',
  'Multiple people living in cramped, overcrowded space',
  'Person recruited with false promises of work, education, or marriage',
  'Signs of psychological trauma, anxiety, depression, or submission',
  'Child traveling with an adult who is not their parent or guardian',
];

const HOTLINES = [
  { name: 'National Human Trafficking Hotline', phone: '1-888-373-7888', url: 'https://humantraffickinghotline.org', desc: '24/7 support, report tips, get help for victims' },
  { name: 'National Center for Missing & Exploited Children', phone: '1-800-843-5678', url: 'https://report.cybertip.org', desc: 'Report missing or exploited children' },
  { name: 'Emergency Services', phone: '911', url: '', desc: 'Immediate danger or active crime in progress' },
  { name: 'FBI Tips', phone: '1-800-225-5324', url: 'https://tips.fbi.gov', desc: 'Federal trafficking investigations and civil rights violations' },
  { name: 'Childhelp National Child Abuse Hotline', phone: '1-800-422-4453', url: 'https://www.childhelphotline.org', desc: 'Child abuse and neglect reporting' },
];

const SAFETY_STEPS = [
  'Do NOT confront a suspected trafficker directly — this can endanger the victim',
  'If immediate danger, call 911',
  'Note the location, time, and description of what you observed',
  'If safe, note license plates, vehicle descriptions, or physical descriptions',
  'Do NOT attempt to rescue the victim yourself — contact professionals',
  'Call the National Human Trafficking Hotline to report your observations',
  'Preserve any photos, videos, or evidence — do not delete',
  'Do not share suspected trafficking on social media — it can alert traffickers',
];

export default function HumanTraffickingModule() {
  const [checkedIndicators, setCheckedIndicators] = useState<Set<number>>(new Set());
  const [reportDraft, setReportDraft] = useState('');
  const [location, setLocation] = useState('');
  const [suspectedCount, setSuspectedCount] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const indicatorCount = checkedIndicators.size;
  const riskLevel = indicatorCount >= 5 ? 'critical' : indicatorCount >= 3 ? 'high' : indicatorCount >= 1 ? 'medium' : 'low';
  const riskColor = riskLevel === 'critical' ? 'text-red-400 bg-red-900/40 border-red-700/60' :
    riskLevel === 'high' ? 'text-orange-400 bg-orange-900/30 border-orange-700/50' :
    riskLevel === 'medium' ? 'text-amber-400 bg-amber-900/30 border-amber-700/50' :
    'text-slate-400 bg-slate-800/30 border-slate-700/40';

  const toggleIndicator = (idx: number) => {
    setCheckedIndicators(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const handlePrint = () => {
    const win = window.open('', '_blank', 'width=800,height=600');
    if (!win) return;
    const checkedList = TRAFFICKING_INDICATORS.filter((_, i) => checkedIndicators.has(i));
    win.document.write(`
      <!DOCTYPE html><html><head><title>Human Trafficking Assessment</title>
      <style>
        body{font-family:'Courier New',monospace;background:#fff;color:#000;margin:40px}
        .header{border-bottom:2px solid #000;padding-bottom:16px;margin-bottom:24px}
        h1{font-size:18px;font-weight:bold;margin:0 0 4px}
        p{font-size:11px;margin:2px 0;color:#444}
        .badge{display:inline-block;background:#000;color:#fff;font-size:9px;font-weight:bold;letter-spacing:2px;padding:2px 8px;margin-bottom:16px}
        .field{margin-bottom:20px}.field label{font-size:9px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#666;display:block;margin-bottom:6px}
        .field .value{font-size:13px;border:1px solid #ccc;padding:10px 14px;white-space:pre-wrap}
        ul{font-size:12px;padding-left:20px}li{margin-bottom:6px}
        .footer{border-top:1px solid #ccc;padding-top:12px;margin-top:32px;font-size:9px;color:#888}
      </style></head><body>
      <div class="header"><h1>HUMAN TRAFFICKING ASSESSMENT</h1>
      <p>SOVEREIGN v3.0 — Crisis Response Center</p>
      <p>Risk Level: ${riskLevel.toUpperCase()} · Indicators: ${indicatorCount}/${TRAFFICKING_INDICATORS.length}</p></div>
      <div class="badge">RISK: ${riskLevel.toUpperCase()}</div>
      <div class="field"><label>Location Observed</label><div class="value">${location || '—'}</div></div>
      <div class="field"><label>Suspected Victims Count</label><div class="value">${suspectedCount || '—'}</div></div>
      <div class="field"><label>Observation Notes</label><div class="value">${reportDraft || '—'}</div></div>
      <div class="field"><label>Indicators Observed (${indicatorCount})</label><ul>${checkedList.map(i => `<li>${i.replace(/</g,'&lt;')}</li>`).join('')}</ul></div>
      <div class="field"><label>Hotline Contacts</label><ul>${HOTLINES.map(h => `<li>${h.name}: ${h.phone}</li>`).join('')}</ul></div>
      <div class="footer"><p>Printed: ${new Date().toLocaleString()}</p></div>
      <script>window.onload=function(){window.print()}<\/script>
      </body></html>
    `);
    win.document.close();
  };

  return (
    <div className="space-y-6">
      <div className="bg-red-900/10 border border-red-700/40 rounded-xl p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-red-300">Human Trafficking Response</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              If someone is in immediate danger, call <span className="text-emerald-400 font-bold">911</span> now.
              Do not confront suspected traffickers — this can endanger victims. Use this tool to document observations for reporting to the proper authorities.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-4 h-4 text-red-400" />
            <h3 className="text-sm font-semibold text-slate-200">Trafficking Indicators Checklist</h3>
          </div>
          <div className="space-y-2">
            {TRAFFICKING_INDICATORS.map((indicator, idx) => (
              <button
                key={idx}
                onClick={() => toggleIndicator(idx)}
                className={`w-full flex items-start gap-2.5 px-3 py-2.5 rounded-lg border text-left transition-all ${
                  checkedIndicators.has(idx)
                    ? 'bg-red-900/20 border-red-700/40 text-red-200'
                    : 'bg-slate-900/30 border-slate-700/30 text-slate-400 hover:border-slate-600/50'
                }`}
              >
                <CheckCircle className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${checkedIndicators.has(idx) ? 'text-red-400' : 'text-slate-700'}`} />
                <span className="text-xs leading-relaxed">{indicator}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between px-3 py-2.5 rounded-lg border ${riskColor}">
            <span className="text-xs font-semibold text-slate-300">Risk Assessment</span>
            <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${riskColor}`}>
              {riskLevel} · {indicatorCount} indicators
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-4 h-4 text-sky-400" />
              <h3 className="text-sm font-semibold text-slate-200">Observation Report</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Location Observed</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-600" />
                  <input
                    className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-600/60 placeholder-slate-600"
                    placeholder="Address, city, or description"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Suspected Victims (count)</label>
                <input
                  type="number"
                  min="0"
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-600/60 placeholder-slate-600"
                  placeholder="Estimated number"
                  value={suspectedCount}
                  onChange={e => setSuspectedCount(e.target.value)}
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Detailed Observations</label>
                <textarea
                  className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-sky-600/60 placeholder-slate-600 resize-none"
                  rows={4}
                  placeholder="Describe what you saw: descriptions, vehicles, times, patterns..."
                  value={reportDraft}
                  onChange={e => setReportDraft(e.target.value)}
                />
              </div>
              <button
                onClick={handlePrint}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-sky-900/30 border border-sky-700/50 text-sky-300 text-xs font-medium hover:bg-sky-900/40 transition-all"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Assessment for Authorities
              </button>
            </div>
          </div>

          <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-semibold text-slate-200">Safety Protocols</h3>
            </div>
            <ul className="space-y-2">
              {SAFETY_STEPS.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                  <span className="text-emerald-400 font-mono font-bold shrink-0">{idx + 1}.</span>
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Heart className="w-4 h-4 text-red-400" />
          <h3 className="text-sm font-semibold text-slate-200">Emergency Hotlines</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {HOTLINES.map(h => (
            <div key={h.name} className="flex items-start gap-3 bg-slate-900/40 border border-slate-700/30 rounded-lg p-3">
              <div className="p-1.5 rounded-lg bg-red-900/30 border border-red-800/40 shrink-0">
                <Building2 className="w-3 h-3 text-red-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-semibold text-slate-200">{h.name}</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">{h.desc}</p>
                <div className="flex items-center gap-3 mt-2">
                  <a href={`tel:${h.phone.replace(/[^0-9]/g, '')}`} className="flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 transition-colors">
                    <Phone className="w-2.5 h-2.5" />{h.phone}
                  </a>
                  {h.url && (
                    <a href={h.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 transition-colors">
                      <ExternalLink className="w-2.5 h-2.5" />Report online
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
