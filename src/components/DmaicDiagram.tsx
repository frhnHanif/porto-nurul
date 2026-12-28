import { useLanguage } from '../context/LanguageContext';

export function DmaicDiagram() {
  const { t } = useLanguage();
  const steps = ['Define', 'Measure', 'Analyze', 'Improve', 'Control'];

  return (
    <div className="rounded-2xl border border-accent-border bg-surface-2 p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          {t.archive.dmaicTitle}
        </span>
        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
          {t.archive.dmaicVariation}: ~60%
        </span>
      </div>

      <svg
        viewBox="0 0 640 180"
        className="h-auto w-full"
        role="img"
        aria-label={t.archive.dmaicTitle}
      >
        {/* Top bar comparison: Reject Rate */}
        <text
          x="16"
          y="28"
          fill="var(--muted)"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
        >
          {t.archive.dmaicBefore} (8.5%)
        </text>
        <rect x="16" y="36" width="380" height="22" rx="6" fill="var(--light-gray)" opacity="0.7" />
        <text
          x="408"
          y="51"
          fill="var(--text)"
          fontFamily="JetBrains Mono, monospace"
          fontSize="12"
          fontWeight="700"
        >
          8.5% Reject
        </text>

        <text
          x="16"
          y="80"
          fill="var(--accent)"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fontWeight="600"
        >
          {t.archive.dmaicAfter} (&lt;0.5%)
        </text>
        <rect x="16" y="88" width="26" height="22" rx="6" fill="var(--accent)" />
        <text
          x="52"
          y="103"
          fill="var(--accent)"
          fontFamily="JetBrains Mono, monospace"
          fontSize="12"
          fontWeight="700"
        >
          &lt;0.5% Reject (Cpk &gt; Target)
        </text>

        {/* Bottom 5-step DMAIC flow */}
        {steps.map((step, i) => {
          const x = 16 + i * 124;
          return (
            <g key={step}>
              <rect
                x={x}
                y="132"
                width="108"
                height="36"
                rx="8"
                fill="var(--surface)"
                stroke="var(--accent-border)"
                strokeWidth="1.5"
              />
              <text
                x={x + 54}
                y="154"
                textAnchor="middle"
                fill="var(--text)"
                fontFamily="Inter, sans-serif"
                fontSize="11"
                fontWeight="700"
              >
                {i + 1}. {step}
              </text>
              {i < steps.length - 1 && (
                <path
                  d={`M ${x + 110} 150 L ${x + 122} 150`}
                  stroke="var(--accent)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
