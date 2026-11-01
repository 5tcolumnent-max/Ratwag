import { useState } from 'react';
import {
  Activity,
  Phone,
  ExternalLink,
  CheckCircle,
  AlertTriangle,
  Printer,
  Cpu,
  Shield,
  FileText,
  Building2,
  Zap,
} from 'lucide-react';

const ABUSE_INDICATORS = [
  'Robot used for destructive entertainment or "fight club" style events',
  'Deliberate physical damage to humanoid exterior or internal components',
  'Forced operation beyond designed safety parameters or duty cycles',
  'Intentional disabling of safety sensors or emergency stop mechanisms',
  'Use of robot to cause harm to humans, animals, or property',
  'Unauthorized modification of robot firmware or behavioral constraints',
  'Recording and distributing content of robot destruction for entertainment',
  'Forcing robot to perform degrading or humiliating acts for audience',
  'Withholding maintenance, charging, or basic operational needs',
  'Using robot as target practice for weapons or projectiles',
  'Exploiting robot capabilities for illegal activities',
  'Hacking or overriding human authorization interlocks',
];

const WELFARE_CHECKS = [
  'All safety sensors functional and unmodified',
  'Emergency stop mechanism accessible and operational',
  'Operating within manufacturer-specified parameters',
  'Firmware current and unmodified from authorized version',
  'Human authorization interlocks intact and enforced',
  'Maintenance schedule followed and logged',
  'No unauthorized physical modifications detected',
  'Operational logs intact and tamper-free',
  'Power and charging systems functioning normally',
  'No evidence of weaponization or harmful modifications',
];

const REPORTING_CONTACTS = [
  { name: 'Local Law Enforcement', phone: '911', desc: 'If a robot is being used to harm people or property, or if illegal activity is occurring' },
  { name: 'FBI Cyber Division', phone: '1-800-225-5324', desc: 'Report hacking, firmware tampering, or cyber-related robot abuse' },
  { name: 'CPSC (Consumer Product Safety)', phone: '1-800-638-2772', desc: 'Report safety issues with consumer robots and humanoids' },
  { name: 'Manufacturer Safety Hotline', phone: '—', desc: 'Contact the robot manufacturer to report abuse and safety concerns' },
];

const PROTOCOLS = [
  'Do not attempt to physically intervene if the situation is dangerous',
  'If the robot is being used to harm someone, call 911 immediately',
  'Document the incident with photos and video if safe to do so',
  'Note the location, time, and description of the robot and abusers',
  'Record any identifying information: serial numbers, model, manufacturer',
  'Preserve any digital evidence: videos, livestreams, social media posts',
  'Do not confront individuals engaged in robot abuse directly',
  'Report to law enforcement if the abuse involves illegal activity',
  'Contact the manufacturer to alert them of safety concerns',
  'If you are the operator, log the incident in your operational records',
];

export default function RobotAbuseModule() {
  const [checkedIndicators, setCheckedIndicators] = useState<Set<number>>(new Set());
  const [checkedWelfare, setCheckedWelfare] = useState<Set<number>>(new Set());
  const [robotModel, setRobotModel] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [location, setLocation] = useState('');
  const [incidentDescription, setIncidentDescription] = useState('');
  const [reportedTo, setReportedTo] = useState('');

  const toggleIndicator = (idx: number) => {
    setCheckedIndicators(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const toggleWelfare = (idx: number) => {
    setCheckedWelfare(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const indicatorCount = checkedIndicators.size;
  const severity = indicatorCount >= 4 ? 'critical' : indicatorCount >= 2 ? 'high' : indicatorCount >= 1 ? 'medium' : 'low';
  const severityColor = severity === 'critical' ? 'text-red-300 bg-red-900/40 border-red-700/60' :
    severity === 'high' ? 'text-orange-300 bg-orange-900/30 border-orange-700/50' :
    severity === 'medium' ? 'text-amber-300 bg-amber-900/30 border-amber-700/50' :
    'text-slate-400 bg-slate-800/30 border-slate-700/40';

  const welfareScore = Math.round((checkedWelfare.size / WELFARE_CHECKS.length) * 100);

  const handlePrint = () => {
    const win = window.open('', '_blank', 'width=800,height=600');
    if (!win) return;
    const checkedAbuseList = ABUSE_INDICATORS.filter((_, i) => checkedIndicators.has(i));
    const checkedWelfareList = WELFARE_CHECKS.filter((_, i) => checkedWelfare.has(i));
    win.document.write(`
      <!DOCTYPE html><html><head><title>Robot/Humanoid Abuse Incident Report</title>
      <style>
        body{font-family:'Courier New',monospace;background:#fff;color:#000;margin:40px}
        .header{border-bottom:2px solid #000;padding-bottom:16px;margin-bottom:24px}
        h1{font-size:18px;font-weight:bold;margin:0 0 4px}
        p{font-size:11px;margin:2px 0;color:#444}
        .badge{display:inline-block;background:#000;color:#fff;font-size:9px;font-weight:bold;letter-spacing:2px;padding:2px 8px;margin-bottom:16px}
        .field{margin-bottom:16px}.field label{font-size:9px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#666;display:block;margin-bottom:4px}
        .field .value{font-size:12px;border:1px solid #ccc;padding:8px 12px;white-space:pre-wrap}
        ul{font-size:11px;padding-left:20px}li{margin-bottom:4px}
        .footer{border-top:1px solid #ccc;padding-top:12px;margin-top:32px;font-size:9px;color:#888}
      </style></head><body>
      <div class="header"><h1>ROBOT/HUMANOID ABUSE INCIDENT REPORT</h1>
      <p>SOVEREIGN v3.0 — Crisis Response Center</p>
      <p>Severity: ${severity.toUpperCase()} · Welfare Score: ${welfareScore}% · Abuse Indicators: ${indicatorCount}</p></div>
      <div class="badge">SEVERITY: ${severity.toUpperCase()}</div>
      <div class="field"><label>Robot Model / Type</label><div class="value">${robotModel || '—'}</div></div>
      <div class="field"><label>Serial Number</label><div class="value">${serialNumber || '—'}</div></div>
      <div class="field"><label>Location</label><div class="value">${location || '—'}</div></div>
      <div class="field"><label>Incident Description</label><div class="value">${incidentDescription || '—'}</div></div>
      <div class="field"><label>Reported To</label><div class="value">${reportedTo || '—'}</div></div>
      <div class="field"><label>Abuse Indicators Observed (${indicatorCount})</label><ul>${checkedAbuseList.map(i => `<li>${i}</li>`).join('')}</ul></div>
      <div class="field"><label>Welfare Checks Passed (${checkedWelfare.size}/${WELFARE_CHECKS.length})</label><ul>${checkedWelfareList.map(i => `<li>${i}</li>`).join('')}</ul></div>
      <div class="field"><label>Reporting Contacts</label><ul>${REPORTING_CONTACTS.map(c => `<li>${c.name}: ${c.phone} — ${c.desc}</li>`).join('')}</ul></div>
      <div class="footer"><p>Printed: ${new Date().toLocaleString()}</p></div>
      <script>window.onload=function(){window.print()}<\/script>
      </body></html>
    `);
    win.document.close();
  };

  const field = 'w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-600/60 placeholder-slate-600';

  return (
    <div className="space-y-6">
      <div className="bg-cyan-900/10 border border-cyan-700/40 rounded-xl p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-cyan-300">Robot & Humanoid Abuse Response</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              If a robot is being used to harm people, animals, or property, call <span className="text-emerald-400 font-bold">911</span> immediately.
              This module helps document abuse of robots and humanoids for entertainment, including destruction, forced harmful operation, and safety interlock bypass.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              <h3 className="text-sm font-semibold text-slate-200">Abuse Indicators</h3>
            </div>
            <div className="space-y-2">
              {ABUSE_INDICATORS.map((indicator, idx) => (
                <button
                  key={idx}
                  onClick={() => toggleIndicator(idx)}
                  className={`w-full flex items-start gap-2.5 px-3 py-2 rounded-lg border text-left transition-all ${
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
            <div className="mt-3 flex items-center justify-between px-3 py-2 rounded-lg border ${severityColor}">
              <span className="text-xs font-semibold text-slate-300">Incident Severity</span>
              <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${severityColor}`}>
                {severity} · {indicatorCount} indicators
              </span>
            </div>
          </div>

          <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-semibold text-slate-200">Welfare Assessment</h3>
              <span className={`text-[10px] font-bold ml-auto ${welfareScore >= 80 ? 'text-emerald-400' : welfareScore >= 50 ? 'text-amber-400' : 'text-red-400'}`}>
                {welfareScore}%
              </span>
            </div>
            <div className="space-y-2">
              {WELFARE_CHECKS.map((check, idx) => (
                <button
                  key={idx}
                  onClick={() => toggleWelfare(idx)}
                  className={`w-full flex items-start gap-2.5 px-3 py-2 rounded-lg border text-left transition-all ${
                    checkedWelfare.has(idx)
                      ? 'bg-emerald-900/20 border-emerald-700/40 text-emerald-200'
                      : 'bg-slate-900/30 border-slate-700/30 text-slate-400 hover:border-slate-600/50'
                  }`}
                >
                  <CheckCircle className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${checkedWelfare.has(idx) ? 'text-emerald-400' : 'text-slate-700'}`} />
                  <span className="text-xs leading-relaxed">{check}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-semibold text-slate-200">Incident Details</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Robot Model / Type</label>
                <input className={field} placeholder="e.g. Unitree Go2, Boston Dynamics Spot, custom build" value={robotModel} onChange={e => setRobotModel(e.target.value)} />
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Serial Number</label>
                <input className={field} placeholder="Serial number if known" value={serialNumber} onChange={e => setSerialNumber(e.target.value)} />
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Location</label>
                <input className={field} placeholder="Where the incident occurred" value={location} onChange={e => setLocation(e.target.value)} />
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Incident Description</label>
                <textarea className={`${field} resize-none`} rows={4} placeholder="Describe what happened in detail..." value={incidentDescription} onChange={e => setIncidentDescription(e.target.value)} />
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Reported To</label>
                <input className={field} placeholder="Agency or authority contacted" value={reportedTo} onChange={e => setReportedTo(e.target.value)} />
              </div>
              <button
                onClick={handlePrint}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-cyan-900/30 border border-cyan-700/50 text-cyan-300 text-xs font-medium hover:bg-cyan-900/40 transition-all"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Incident Report
              </button>
            </div>
          </div>

          <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-semibold text-slate-200">Response Protocols</h3>
            </div>
            <ul className="space-y-2">
              {PROTOCOLS.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                  <span className="text-cyan-400 font-mono font-bold shrink-0">{idx + 1}.</span>
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-slate-200">Reporting Contacts</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {REPORTING_CONTACTS.map(c => (
            <div key={c.name} className="flex items-start gap-3 bg-slate-900/40 border border-slate-700/30 rounded-lg p-3">
              <div className="p-1.5 rounded-lg bg-cyan-900/30 border border-cyan-800/40 shrink-0">
                <Building2 className="w-3 h-3 text-cyan-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-semibold text-slate-200">{c.name}</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">{c.desc}</p>
                {c.phone !== '—' && (
                  <a href={`tel:${c.phone.replace(/[^0-9]/g, '')}`} className="flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 transition-colors mt-1">
                    <Phone className="w-2.5 h-2.5" />{c.phone}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
