"use client";

import { useState } from "react";
import { CheckCircle2, FileText, Volume2 } from "lucide-react";
import DemoGate from "@/components/demo/DemoGate";

type Lang = "en" | "ta" | "hi";

const languages: { id: Lang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "ta", label: "தமிழ்" },
  { id: "hi", label: "हिन्दी" },
];

interface SampleDoc {
  id: string;
  title: string;
  kind: string;
  summary: Record<Lang, string>;
  facts: { label: string; value: string }[];
  checklist: string[];
}

const docs: SampleDoc[] = [
  {
    id: "bill",
    title: "Electricity bill",
    kind: "Utility bill · sample",
    summary: {
      en: "This is your electricity bill for May. The amount due is ₹1,240, payable by 28 June to avoid a late fee. Usage rose this month, mostly in the evening hours.",
      ta: "இது மே மாதத்திற்கான உங்கள் மின்சாரக் கட்டணம். செலுத்த வேண்டிய தொகை ₹1,240. தாமதக் கட்டணத்தைத் தவிர்க்க ஜூன் 28-க்குள் செலுத்த வேண்டும். இந்த மாதம் மாலை நேரங்களில் மின் பயன்பாடு அதிகரித்துள்ளது.",
      hi: "यह मई महीने का आपका बिजली बिल है। देय राशि ₹1,240 है, जो विलंब शुल्क से बचने के लिए 28 जून तक भरनी है। इस महीने खपत बढ़ी है, ज़्यादातर शाम के समय।",
    },
    facts: [
      { label: "Amount due", value: "₹1,240" },
      { label: "Pay by", value: "28 June" },
      { label: "Units used", value: "312 kWh" },
    ],
    checklist: ["Pay ₹1,240 by 28 June", "Keep the receipt for your records"],
  },
  {
    id: "land",
    title: "Land record extract",
    kind: "Revenue record · sample",
    summary: {
      en: "This extract records ownership of survey number 142/3, measuring 1.24 acres, in the name shown on the document. The land is classified as dry agricultural land, and no loan is recorded against it in this extract.",
      ta: "இந்த ஆவணம் சர்வே எண் 142/3, 1.24 ஏக்கர் நிலத்தின் உரிமையைப் பதிவு செய்கிறது. இந்த நிலம் வறண்ட விவசாய நிலமாக வகைப்படுத்தப்பட்டுள்ளது. இந்தப் பதிவில் இதன் மீது எந்தக் கடனும் குறிப்பிடப்படவில்லை.",
      hi: "यह दस्तावेज़ सर्वे नंबर 142/3, 1.24 एकड़ भूमि के स्वामित्व को दर्ज करता है। यह भूमि शुष्क कृषि भूमि के रूप में वर्गीकृत है, और इस अभिलेख में इस पर कोई ऋण दर्ज नहीं है।",
    },
    facts: [
      { label: "Survey number", value: "142/3" },
      { label: "Extent", value: "1.24 acres" },
      { label: "Classification", value: "Dry agricultural" },
    ],
    checklist: ["Verify the name spelling against your ID", "Keep a copy with your property papers"],
  },
  {
    id: "notice",
    title: "Factory inspection notice",
    kind: "Compliance notice · sample",
    summary: {
      en: "This notice schedules a factory inspection on 14 July at 10 in the morning. The inspector will check machine guarding, fire exits and the licence display. Keep the factory licence and the last inspection report ready.",
      ta: "இந்த அறிவிப்பு ஜூலை 14 காலை 10 மணிக்கு தொழிற்சாலை ஆய்வைத் திட்டமிடுகிறது. இயந்திரப் பாதுகாப்பு, தீ வெளியேற்ற வழிகள் மற்றும் உரிமக் காட்சி ஆகியவற்றை ஆய்வாளர் சோதிப்பார். தொழிற்சாலை உரிமத்தையும் கடந்த ஆய்வு அறிக்கையையும் தயாராக வைத்திருங்கள்.",
      hi: "यह नोटिस 14 जुलाई को सुबह 10 बजे कारखाने के निरीक्षण का समय तय करता है। निरीक्षक मशीन सुरक्षा, अग्नि निकास और लाइसेंस प्रदर्शन की जाँच करेंगे। कारखाना लाइसेंस और पिछली निरीक्षण रिपोर्ट तैयार रखें।",
    },
    facts: [
      { label: "Inspection", value: "14 July, 10:00 AM" },
      { label: "Checks", value: "Guarding, fire exits, licence" },
      { label: "Keep ready", value: "Licence + last report" },
    ],
    checklist: ["Confirm the date with the inspector's office", "Walk the fire exits before 14 July", "Keep licence and last report at the gate"],
  },
];

function VivekaDemoInner() {
  const [docId, setDocId] = useState(docs[0].id);
  const [lang, setLang] = useState<Lang>("en");
  const doc = docs.find((d) => d.id === docId) ?? docs[0];
  const bars = [10, 18, 26, 34, 22, 40, 30, 46, 28, 38, 20, 32, 44, 24, 36, 16, 28, 42, 26, 34];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 items-start">
      <div className="bg-card border border-border rounded-2xl p-5">
        <h2 className="font-bold text-foreground mb-4">Sample documents</h2>
        <ul className="space-y-2.5">
          {docs.map((d) => (
            <li key={d.id}>
              <button
                type="button"
                onClick={() => setDocId(d.id)}
                aria-pressed={d.id === docId}
                className={`w-full text-left flex items-start gap-3 rounded-xl border px-4 py-3.5 transition-colors ${
                  d.id === docId
                    ? "border-primary bg-primary/[0.06]"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <FileText size={18} className="text-primary shrink-0 mt-0.5" aria-hidden />
                <span>
                  <span className="block font-semibold text-foreground">{d.title}</span>
                  <span className="block text-[13px] text-muted-foreground">{d.kind}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <h3 className="font-bold text-foreground mt-7 mb-3">Explanation language</h3>
        <div className="flex gap-2" role="group" aria-label="Explanation language">
          {languages.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setLang(l.id)}
              aria-pressed={lang === l.id}
              className={`px-4 py-2 rounded-full border text-[15px] font-semibold transition-colors ${
                lang === l.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-foreground hover:border-primary/50"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
        <div className="flex items-center gap-3 mb-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Volume2 size={18} aria-hidden />
          </span>
          <div>
            <p className="font-bold text-foreground leading-tight">{doc.title}, explained</p>
            <p className="text-[13px] text-muted-foreground">Spoken summary, shown as text in the demo</p>
          </div>
        </div>
        <div className="flex items-end gap-1.5 h-12 mb-5" aria-hidden>
          {bars.map((h, i) => (
            <span key={i} className="w-1.5 rounded-full bg-primary/70 animate-pulse" style={{ height: `${h}px` }} />
          ))}
        </div>
        <p className="text-lg text-foreground leading-relaxed mb-7">{doc.summary[lang]}</p>
        <dl className="mb-7">
          {doc.facts.map((fact) => (
            <div key={fact.label} className="flex justify-between gap-4 border-t border-border py-3">
              <dt className="text-muted-foreground">{fact.label}</dt>
              <dd className="font-bold text-foreground text-right">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <h3 className="font-bold text-foreground mb-3">What to do next</h3>
        <ul className="space-y-2.5">
          {doc.checklist.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[15px] text-foreground">
              <CheckCircle2 size={17} className="text-primary shrink-0 mt-0.5" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function VivekaDemo() {
  return (
    <DemoGate productName="Viveka" productHref="/products/viveka">
      <VivekaDemoInner />
    </DemoGate>
  );
}
