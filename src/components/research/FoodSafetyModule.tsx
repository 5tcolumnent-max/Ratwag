import { useState } from 'react';
import {
  AlertTriangle,
  Phone,
  ExternalLink,
  CheckCircle,
  Printer,
  Beaker,
  Utensils,
  Clock,
  MapPin,
  Building2,
  Activity,
} from 'lucide-react';

const SYMPTOMS = [
  'Nausea or vomiting',
  'Diarrhea',
  'Abdominal pain or cramps',
  'Fever',
  'Dehydration',
  'Headache',
  'Dizziness or weakness',
  'Difficulty breathing',
  'Swelling of lips, face, or throat',
  'Hives or rash',
  'Blurred vision',
  'Muscle weakness or paralysis',
];

const CONTAMINATION_TYPES = [
  'Bacterial (Salmonella, E. coli, Listeria)',
  'Viral (Norovirus, Hepatitis A)',
  'Parasitic',
  'Chemical contamination',
  'Foreign object in food',
  'Allergen (undeclared)',
  'Spoilage or decomposition',
  'Tampering or intentional adulteration',
];

const FOOD_HOTLINES = [
  { name: 'FDA Food Safety', phone: '1-866-485-4770', url: 'https://www.fda.gov/food/whistleblower-protections', desc: 'Report food contamination, adulteration, or poisoning' },
  { name: 'USDA Meat & Poultry Hotline', phone: '1-888-674-6854', url: 'https://www.fsis.usda.gov', desc: 'Meat, poultry, and egg product safety issues' },
  { name: 'CDC Emergency Response', phone: '1-800-232-4636', url: 'https://emergency.cdc.gov', desc: 'Public health emergencies, foodborne outbreaks' },
  { name: 'Poison Control Center', phone: '1-800-222-1222', url: 'https://www.poisonhelp.org', desc: 'Immediate poison exposure guidance — call right away' },
  { name: 'Emergency Services', phone: '911', url: '', desc: 'Severe allergic reaction or life-threatening symptoms' },
];

const RESPONSE_STEPS = [
  'Seek medical attention immediately if symptoms are severe or life-threatening',
  'Call Poison Control at 1-800-222-1222 for immediate guidance',
  'Preserve the suspected food product — do not discard it',
  'Store the food in a sealed container in the refrigerator or freezer',
  'Keep all packaging, labels, receipts, and lot/batch numbers',
  'Document when the food was consumed and when symptoms started',
  'Note everyone who consumed the same food and their symptoms',
  'Take photos of the food product, packaging, and any visible contamination',
  'Report to FDA or USDA based on the food type',
  'Do not clean the area where the food was prepared — preserve evidence',
];

export default function FoodSafetyModule() {
  const [checkedSymptoms, setCheckedSymptoms] = useState<Set<number>>(new Set());
  const [contaminationType, setContaminationType] = useState('');
  const [productName, setProductName] = useState('');
  const [brand, setBrand] = useState('');
  const [lotNumber, setLotNumber] = useState('');
  const [purchaseLocation, setPurchaseLocation] = useState('');
  const [consumedAt, setConsumedAt] = useState('');
  const [symptomStart, setSymptomStart] = useState('');
  const [peopleAffected, setPeopleAffected] = useState('');
  const [notes, setNotes] = useState('');

  const toggleSymptom = (idx: number) => {
    setCheckedSymptoms(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const symptomCount = checkedSymptoms.size;
  const urgency = symptomCount >= 4 ? 'critical' : symptomCount >= 2 ? 'high' : symptomCount >= 1 ? 'medium' : 'low';
  const urgencyColor = urgency === 'critical' ? 'text-red-300 bg-red-900/40 border-red-700/60' :
    urgency === 'high' ? 'text-orange-300 bg-orange-900/30 border-orange-700/50' :
    urgency === 'medium' ? 'text-amber-300 bg-amber-900/30 border-amber-700/50' :
    'text-slate-400 bg-slate-800/30 border-slate-700/40';

  const handlePrint = () => {
    const win = window.open('', '_blank', 'width=800,height=600');
    if (!win) return;
    const checkedList = SYMPTOMS.filter((_, i) => checkedSymptoms.has(i));
    win.document.write(`
      <!DOCTYPE html><html><head><title>Food Safety Incident Report</title>
      <style>
        body{font-family:'Courier New',monospace;background:#fff;color:#000;margin:40px}
        .header{border-bottom:2px solid #000;padding-bottom:16px;margin-bottom:24px}
        h1{font-size:18px;font-weight:bold;margin:0 0 4px}
        p{font-size:11px;margin:2px 0;color:#444}
        .badge{display:inline-block;background:#000;color:#fff;font-size:9px;font-weight:bold;letter-spacing:2px;padding:2px 8px;margin-bottom:16px}
        .field{margin-bottom:16px}.field label{font-size:9px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#666;display:block;margin-bottom:4px}
        .field .value{font-size:12px;border:1px solid #ccc;padding:8px 12px}
        ul{font-size:11px;padding-left:20px}li{margin-bottom:4px}
        .footer{border-top:1px solid #ccc;padding-top:12px;margin-top:32px;font-size:9px;color:#888}
      </style></head><body>
      <div class="header"><h1>FOOD SAFETY INCIDENT REPORT</h1>
      <p>SOVEREIGN v3.0 — Crisis Response Center</p>
      <p>Urgency: ${urgency.toUpperCase()} · Symptoms: ${symptomCount}/${SYMPTOMS.length}</p></div>
      <div class="badge">URGENCY: ${urgency.toUpperCase()}</div>
      <div class="field"><label>Product Name</label><div class="value">${productName || '—'}</div></div>
      <div class="field"><label>Brand / Manufacturer</label><div class="value">${brand || '—'}</div></div>
      <div class="field"><label>Lot / Batch Number</label><div class="value">${lotNumber || '—'}</div></div>
      <div class="field"><label>Purchase Location</label><div class="value">${purchaseLocation || '—'}</div></div>
      <div class="field"><label>Contamination Type</label><div class="value">${contaminationType || '—'}</div></div>
      <div class="field"><label>Consumed At</label><div class="value">${consumedAt || '—'}</div></div>
      <div class="field"><label>Symptom Onset</label><div class="value">${symptomStart || '—'}</div></div>
      <div class="field"><label>People Affected</label><div class="value">${peopleAffected || '—'}</div></div>
      <div class="field"><label>Symptoms (${symptomCount})</label><ul>${checkedList.map(s => `<li>${s}</li>`).join('')}</ul></div>
      <div class="field"><label>Additional Notes</label><div class="value">${notes || '—'}</div></div>
      <div class="field"><label>Report To</label><ul>${FOOD_HOTLINES.map(h => `<li>${h.name}: ${h.phone}</li>`).join('')}</ul></div>
      <div class="footer"><p>Printed: ${new Date().toLocaleString()}</p></div>
      <script>window.onload=function(){window.print()}<\/script>
      </body></html>
    `);
    win.document.close();
  };

  const field = 'w-full bg-slate-900/50 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-600/60 placeholder-slate-600';

  return (
    <div className="space-y-6">
      <div className="bg-amber-900/10 border border-amber-700/40 rounded-xl p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-amber-300">Food Safety Incident Response</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              For severe or life-threatening symptoms, call <span className="text-emerald-400 font-bold">911</span> immediately.
              For poison exposure guidance, call <span className="text-emerald-400 font-bold">Poison Control: 1-800-222-1222</span>.
              Use this tool to document the incident for reporting to food safety authorities.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-semibold text-slate-200">Symptom Checklist</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SYMPTOMS.map((symptom, idx) => (
                <button
                  key={idx}
                  onClick={() => toggleSymptom(idx)}
                  className={`flex items-start gap-2 px-3 py-2 rounded-lg border text-left transition-all ${
                    checkedSymptoms.has(idx)
                      ? 'bg-amber-900/20 border-amber-700/40 text-amber-200'
                      : 'bg-slate-900/30 border-slate-700/30 text-slate-400 hover:border-slate-600/50'
                  }`}
                >
                  <CheckCircle className={`w-3 h-3 shrink-0 mt-0.5 ${checkedSymptoms.has(idx) ? 'text-amber-400' : 'text-slate-700'}`} />
                  <span className="text-xs leading-relaxed">{symptom}</span>
                </button>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between px-3 py-2 rounded-lg border ${urgencyColor}">
              <span className="text-xs font-semibold text-slate-300">Urgency Level</span>
              <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${urgencyColor}`}>
                {urgency} · {symptomCount} symptoms
              </span>
            </div>
          </div>

          <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-semibold text-slate-200">Response Steps</h3>
            </div>
            <ul className="space-y-2">
              {RESPONSE_STEPS.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                  <span className="text-emerald-400 font-mono font-bold shrink-0">{idx + 1}.</span>
                  {step}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Beaker className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-semibold text-slate-200">Product & Incident Details</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Product Name</label>
                <input className={field} placeholder="Food product name" value={productName} onChange={e => setProductName(e.target.value)} />
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Brand / Manufacturer</label>
                <input className={field} placeholder="Brand or manufacturer" value={brand} onChange={e => setBrand(e.target.value)} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Lot / Batch #</label>
                  <input className={field} placeholder="Lot number" value={lotNumber} onChange={e => setLotNumber(e.target.value)} />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">People Affected</label>
                  <input className={field} type="number" min="0" placeholder="Count" value={peopleAffected} onChange={e => setPeopleAffected(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Purchase Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-600" />
                  <input className={`${field} pl-9`} placeholder="Store or source" value={purchaseLocation} onChange={e => setPurchaseLocation(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Contamination Type</label>
                <select className={field} value={contaminationType} onChange={e => setContaminationType(e.target.value)}>
                  <option value="">Select type...</option>
                  {CONTAMINATION_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Consumed At</label>
                  <input className={field} type="datetime-local" value={consumedAt} onChange={e => setConsumedAt(e.target.value)} />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Symptom Onset</label>
                  <input className={field} type="datetime-local" value={symptomStart} onChange={e => setSymptomStart(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">Additional Notes</label>
                <textarea className={`${field} resize-none`} rows={3} placeholder="Describe visible contamination, taste, smell, other observations..." value={notes} onChange={e => setNotes(e.target.value)} />
              </div>
              <button
                onClick={handlePrint}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-amber-900/30 border border-amber-700/50 text-amber-300 text-xs font-medium hover:bg-amber-900/40 transition-all"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Incident Report for Authorities
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/20 border border-slate-700/40 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Utensils className="w-4 h-4 text-amber-400" />
          <h3 className="text-sm font-semibold text-slate-200">Food Safety Hotlines</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {FOOD_HOTLINES.map(h => (
            <div key={h.name} className="flex items-start gap-3 bg-slate-900/40 border border-slate-700/30 rounded-lg p-3">
              <div className="p-1.5 rounded-lg bg-amber-900/30 border border-amber-800/40 shrink-0">
                <Building2 className="w-3 h-3 text-amber-400" />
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
