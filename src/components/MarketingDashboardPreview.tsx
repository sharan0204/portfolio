export function MarketingDashboardPreview() {
  return (
    <div
      aria-label="Marketing Campaign Performance Analysis schematic preview"
      className="relative flex h-full w-full flex-col justify-between bg-[var(--bg-surface-subtle)] p-5 text-[var(--text-primary)]"
    >
      {/* Top dashboard header bar */}
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
          <span className="font-mono-label text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
            Campaign Analytics · Power BI Layout
          </span>
        </div>
        <div className="flex gap-1.5">
          <span className="h-2 w-8 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-5 rounded-full bg-[var(--border)]" />
        </div>
      </div>

      {/* KPI Wireframe Row */}
      <div className="my-3.5 grid grid-cols-3 gap-2.5">
        {['Engagement', 'Conversion', 'Campaign KPI'].map((label) => (
          <div
            key={label}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-2.5"
          >
            <span className="block font-mono-label text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
              {label}
            </span>
            <div className="mt-2 h-2 w-14 rounded-full bg-[var(--accent-soft)]">
              <div className="h-2 w-9 rounded-full bg-[var(--accent)] opacity-80" />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid flex-1 grid-cols-12 gap-3">
        {/* Bar comparison chart */}
        <div className="col-span-7 flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-3">
          <span className="font-mono-label text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
            Channel Engagement
          </span>
          <svg
            viewBox="0 0 220 90"
            className="mt-2 h-20 w-full"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="82"
              x2="220"
              y2="82"
              stroke="var(--border)"
              strokeWidth="1"
            />
            {[
              { x: 14, h: 42, opacity: 0.45 },
              { x: 48, h: 64, opacity: 0.85 },
              { x: 82, h: 52, opacity: 0.6 },
              { x: 116, h: 72, opacity: 1 },
              { x: 150, h: 48, opacity: 0.55 },
              { x: 184, h: 60, opacity: 0.75 },
            ].map((bar) => (
              <rect
                key={bar.x}
                x={bar.x}
                y={82 - bar.h}
                width="20"
                height={bar.h}
                rx="3"
                fill="var(--accent)"
                opacity={bar.opacity}
              />
            ))}
          </svg>
        </div>

        {/* Conversion trend line */}
        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-3">
          <span className="font-mono-label text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
            Conversion Trend
          </span>
          <svg
            viewBox="0 0 140 90"
            className="mt-2 h-20 w-full"
            aria-hidden="true"
          >
            <path
              d="M6,72 L32,60 L58,64 L84,42 L110,34 L134,18"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="84" cy="42" r="3.5" fill="var(--accent)" />
            <circle cx="134" cy="18" r="3.5" fill="var(--accent)" />
          </svg>
        </div>
      </div>
    </div>
  );
}
