const TECH_ITEMS = [
  'Flutter',
  'Dart',
  'Riverpod',
  'GoRouter',
  'Next.js 16',
  'React 19',
  'Supabase PostgreSQL',
  'Deno Edge Functions',
  'Google ML Kit OCR',
  'Isar NoSQL',
  'Cloud Firestore',
  'Razorpay & Cashfree',
  'Firebase FCM',
  'Tailwind CSS',
];

export default function TechMarquee() {
  const repeated = [...TECH_ITEMS, ...TECH_ITEMS];

  return (
    <div className="marquee-wrap relative mx-auto max-w-6xl overflow-hidden border-y border-zinc-200/80 bg-white/60 py-3.5">
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track items-center gap-6">
          {repeated.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-6">
              <span className="font-mono-label text-xs font-semibold tracking-wide text-zinc-700">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600/70" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
