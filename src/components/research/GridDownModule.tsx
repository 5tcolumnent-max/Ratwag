import { useState } from 'react';
import {
  Zap,
  Phone,
  CheckCircle,
  Printer,
  ShieldCheck,
  Radio,
  Battery,
  Wifi,
  Droplet,
  Utensils,
  Heart,
  AlertTriangle,
  Building2,
  ExternalLink,
} from 'lucide-react';

const PREPAREDNESS_CHECKLIST = [
  { category: 'Power', items: [
    'Solar charger or hand-crank charger for mobile devices',
    'Battery-powered or hand-crank radio (NOAA weather radio)',
    'Extra batteries for all devices (AA, AAA, 9V, etc.)',
    'Power bank fully charged and tested',
    'Car charger/inverter for charging from vehicle',
    'Generator with fuel stored safely (if applicable)',
  ]},
  { category: 'Water', items: [
    '1 gallon of water per person per day (minimum 3-day supply)',
    'Water purification tablets or filter',
    'Bathtub or container for emergency water storage',
    'Know how to shut off main water valve',
  ]},
  { category: 'Food', items: [
    'Non-perishable food supply (minimum 3-day supply)',
    'Manual can opener',
    'Camp stove or grill with fuel (outdoor use only)',
    'Printed copy of emergency recipes and food safety guidelines',
  ]},
  { category: 'Communication', items: [
    'Printed list of all emergency contacts and agency phone numbers',
    'Printed map of local area (GPS may be unavailable)',
    'Whistle for signaling',
    'Family communication plan (meeting points, out-of-area contact)',
    'Ham radio or GMRS radio if licensed',
  ]},
  { category: 'Medical', items: [
    'First aid kit (bandages, antiseptic, medications)',
    'Prescription medications (7+ day supply)',
    'Printed copies of medical prescriptions and records',
    'N95 masks and gloves',
  ]},
  { category: 'Shelter & Safety', items: [
    'Know location of nearest emergency shelter',
    'Flashlights (avoid candles — fire risk)',
    'Warm blankets and weather-appropriate clothing',
    'Multipurpose tool or Swiss army knife',
    'Duct tape and plastic sheeting for emergency repairs',
  ]},
];

const GRID_DOWN_CONTACTS = [
  { name: 'Emergency Services', phone: '911', desc: 'Immediate danger to life or property' },
  { name: 'CISA (Cyber/Grid Infrastructure)', phone: '1-844-674-1825', desc: 'Report infrastructure threats or cyber incidents' },
  { name: 'CDC Emergency Response', phone: '1-800-232-4636', desc: 'Public health emergency guidance' },
  { name: 'EPA Emergency Response', phone: '1-800-424-8802', desc: 'Environmental hazard, chemical spill, contamination' },
  { name: 'SAMHSA Disaster Distress Helpline', phone: '1-800-985-5990', desc: 'Crisis counseling during and after disasters' },
  { name: 'FEMA Disaster Assistance', phone: '1-800-621-3362', desc: 'Federal disaster relief and assistance programs' },
  { name: 'American Red Cross', phone: '1-800-733-2767', desc: 'Emergency shelter, supplies, and disaster response' },
  { name: 'Local Utility Company', phone: '—', desc: 'Write your local utility outage line here' },
];

const ICON_MAP: Record<string, typeof Zap> = {
  Power: Battery,
  Water: Droplet,
  Food: Utensils,
  Communication: Radio,
  Medical: Heart,
  'Shelter & Safety': ShieldCheck,
};

export default function GridDownModule() {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const toggleItem = (key: string) => {
    setCheckedItems(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const totalItems = PREPAREDNESS_CHECKLIST.reduce((s, c) => s + c.items.length, 0);
  const checkedCount = checkedItems.size;
  const completionPct = Math.round((checkedCount / totalItems) * 100);

  const handlePrint = () => {
    const win = window.open('', '_blank', 'width=800,height=600');
    if (!win) return;
    win.document.write(`
      <!DOCTYPE html><html><head><title>Grid-Down Preparedness Plan</title>
      <style>
        body{font-family:'Courier New',monospace;background:#fff;color:#000;margin:40px}
        .header{border-bottom:2px solid #000;padding-bottom:16px;margin-bottom:24px}
        h1{font-size:18px;font-weight:bold;margin:0 0 4px}
        p{font-size:11px;margin:2px 0;color:#444}
        h2{font-size:13px;font-weight:bold;margin:20px 0 8px;border-bottom:1px solid #ccc;padding-bottom:4px}
        .progress{background:#eee;height:16px;border-radius:8px;margin:12px 0;overflow:hidden}
        .bar{background:#000;height:16px}
        ul{font-size:11px;padding-left:20px}li{margin-bottom:4px}
        .done{text-decoration:line-through;color:#999}
        .footer{border-top:1px solid #ccc;padding-top:12px;margin-top:32px;font-size:9px;color:#888}
      </style></head><body>
      <div class="header"><h1>GRID-DOWN PREPAREDNESS PLAN</h1>
      <p>SOVEREIGN v3.0 — Crisis Response Center</p>
      <p>Completion: ${completionPct}% (${checkedCount}/${totalItems} items)</p></div>
      <div class="progress"><div class="bar" style="width:${completionPct}%"></div></div>
      ${PREPAREDNESS_CHECKLIST.map(cat => `
        <h2>${cat.category}</h2>
        <ul>${cat.items.map((item, i) => {
          const key = `${cat.category}-${i}`;
          return `<li class="${checkedItems.has(key) ? 'done' : ''}">${checkedItems.has(key) ? '[X]' : '[ ]'} ${item}</li>`;
        }).join('')}</ul>
      `).join('')}
      <h2>Emergency Contacts</h2>
      <ul>${GRID_DOWN_CONTACTS.map(c => `<li>${c.name}: ${c.phone} — ${c.desc}</li>`).join('')}</ul>
      <div class="footer"><p>Printed: ${new Date().toLocaleString()}</p>
      <p>Store this document with your emergency supplies. Update regularly.</p></div>
      <script>window.onload=function(){window.print()}<\/script>
      </body></html>
    `);
    win.document.close();
  };

  return (
    <div className="space-y-6">
      <div className="bg-orange-900/10 border border-orange-700/40 rounded-xl p-5">
        <div className="flex items-start gap-3">
          <Zap className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-orange-300">Grid-Down Preparedness</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              A total grid failure can wipe out all digital technology — power, internet, communications, and access to this platform.
              This plan helps you prepare ahead of time with physical supplies, printed contacts, and offline procedures.
              Print this plan and keep it with your emergency supplies.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/30 border border-slate-700/40 rounded-xl p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-slate-200">Preparedness Completion</h3>
          </div>
          <span className={`text-sm font-bold ${completionPct >= 80 ? 'text-emerald-400' : completionPct >= 50 ? 'text-amber-400' : 'text-red-400'}`}>
            {completionPct}%
          </span>
        </div>
        <div className="h-2.5 bg-slate-700/50 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${completionPct >= 80 ? 'bg-emerald-500' : completionPct >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
            style={{ width: `${completionPct}%` }}
          />
        </div>
        <p className="text-[10px] text-slate-500 mt-2">{checkedCount} of {totalItems} items checked</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PREPAREDNESS_CHECKLIST.map(cat => {
          const Icon = ICON_MAP[cat.category] ?? ShieldCheck;
          const catChecked = cat.items.filter((_, i) => checkedItems.has(`${cat.category}-${i}`)).length;
          return (
            <div key={cat.category} className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 rounded-lg bg-orange-900/20 border border-orange-800/30 shrink-0">
                  <Icon className="w-3.5 h-3.5 text-orange-400" />
                </div>
                <h4 className="text-xs font-semibold text-slate-200">{cat.category}</h4>
                <span className="text-[10px] text-slate-600 ml-auto">{catChecked}/{cat.items.length}</span>
              </div>
              <ul className="space-y-1.5">
                {cat.items.map((item, idx) => {
                  const key = `${cat.category}-${idx}`;
                  const checked = checkedItems.has(key);
                  return (
                    <li key={key}>
                      <button
                        onClick={() => toggleItem(key)}
                        className={`w-full flex items-start gap-2 px-2.5 py-1.5 rounded-lg text-left transition-all ${
                          checked ? 'bg-emerald-900/20 text-emerald-200' : 'text-slate-400 hover:bg-slate-900/30'
                        }`}
                      >
                        <CheckCircle className={`w-3 h-3 shrink-0 mt-0.5 ${checked ? 'text-emerald-400' : 'text-slate-700'}`} />
                        <span className="text-xs leading-relaxed">{item}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Phone className="w-4 h-4 text-orange-400" />
          <h3 className="text-sm font-semibold text-slate-200">Critical Offline Contacts</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {GRID_DOWN_CONTACTS.map(c => (
            <div key={c.name} className="flex items-start gap-3 bg-slate-900/40 border border-slate-700/30 rounded-lg p-3">
              <div className="p-1.5 rounded-lg bg-orange-900/20 border border-orange-800/30 shrink-0">
                <Building2 className="w-3 h-3 text-orange-400" />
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

      <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Wifi className="w-4 h-4 text-sky-400" />
          <h3 className="text-sm font-semibold text-slate-200">Communication Plan</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-400">
          <div className="bg-slate-900/40 border border-slate-700/30 rounded-lg p-3">
            <p className="font-semibold text-slate-200 mb-1">Designated Meeting Point</p>
            <p className="text-[10px] text-slate-500">Agree on a physical location where family/team will meet if communication is down. Choose one near home and one outside the neighborhood.</p>
          </div>
          <div className="bg-slate-900/40 border border-slate-700/30 rounded-lg p-3">
            <p className="font-semibold text-slate-200 mb-1">Out-of-Area Contact</p>
            <p className="text-[10px] text-slate-500">Designate someone outside your area as a central contact point. Long-distance calls often work when local lines are down.</p>
          </div>
          <div className="bg-slate-900/40 border border-slate-700/30 rounded-lg p-3">
            <p className="font-semibold text-slate-200 mb-1">Information Sources</p>
            <p className="text-[10px] text-slate-500">NOAA Weather Radio (battery/hand-crank) provides emergency broadcasts when internet and TV are unavailable. Frequency: 162.400–162.550 MHz.</p>
          </div>
        </div>
      </div>

      <div className="bg-amber-900/10 border border-amber-700/30 rounded-xl p-4">
        <div className="flex items-start gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-400 leading-relaxed">
            In a grid-down scenario, this platform will be inaccessible. Print this preparedness plan and all crisis reports before an emergency. Store printed copies in a waterproof bag with your emergency supplies.
          </p>
        </div>
      </div>

      <button
        onClick={handlePrint}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-orange-900/30 border border-orange-700/50 text-orange-300 text-sm font-bold hover:bg-orange-900/40 transition-all"
      >
        <Printer className="w-4 h-4" />
        Print Complete Preparedness Plan
      </button>
    </div>
  );
}
