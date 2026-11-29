'use client';

export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Sky blob top-left — clamped so it never bleeds into visible viewport edge */}
      <div
        className="aurora-blob-1 absolute -top-32 -left-48 h-[420px] w-[420px] rounded-full opacity-25 blur-[110px] sm:h-[520px] sm:w-[520px] 2xl:h-[680px] 2xl:w-[680px]"
        style={{ background: 'var(--sky)' }}
      />
      {/* Mint blob top-right — pushed far off-canvas so the right edge stays white */}
      <div
        className="aurora-blob-2 absolute top-40 -right-64 h-[360px] w-[360px] rounded-full opacity-20 blur-[110px] sm:h-[480px] sm:w-[480px] 2xl:h-[660px] 2xl:w-[660px]"
        style={{ background: 'var(--mint)' }}
      />
      {/* Lavender blob mid-page (hidden on small screens) */}
      <div
        className="aurora-blob-3 hidden md:block absolute top-[48%] left-[12%] h-[400px] w-[400px] rounded-full opacity-18 blur-[110px] 2xl:h-[580px] 2xl:w-[580px]"
        style={{ background: 'var(--lavender)' }}
      />
      {/* 4th very faint bottom-center blob at 2xl+ */}
      <div
        className="aurora-blob-1 hidden 2xl:block absolute bottom-[-8%] left-[40%] h-[600px] w-[600px] rounded-full opacity-15 blur-[130px]"
        style={{ background: 'var(--sky)' }}
      />
      {/* Subtle 3% dot grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(var(--ink) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
    </div>
  );
}
