"use client";

export default function HeroLeftAnimation() {
  return (
    <div className="absolute inset-y-0 left-0 w-full lg:w-[60%] overflow-hidden pointer-events-none select-none z-0">
      {/* 1. Ambient Glowing Neon Mesh Orbs */}
      <div className="absolute -top-20 -left-16 w-96 h-96 rounded-full bg-[#10EBD5]/20 blur-3xl animate-pulse-glow" />
      <div
        className="absolute top-1/3 left-1/3 w-80 h-80 rounded-full bg-[#0252a5]/14 blur-3xl"
        style={{ animation: "pulseGlow 6s ease-in-out infinite alternate" }}
      />
      <div
        className="absolute -bottom-16 left-10 w-96 h-96 rounded-full bg-[#0FD4C0]/18 blur-3xl"
        style={{ animation: "pulseGlow 5s ease-in-out infinite alternate" }}
      />

      {/* 2. Cyber Futuristic Perspective Tech Grid */}
      <div
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(2, 82, 165, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(2, 82, 165, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 32% 45%, black 45%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 32% 45%, black 45%, transparent 85%)",
        }}
      />

      {/* 3. Concentric Rotating Cyber Tech Gyroscope Rings */}
      <div className="absolute top-1/2 left-[30%] -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] pointer-events-none opacity-80">
        {/* Outer Dashed Cyber Ring */}
        <div className="absolute inset-0 rounded-full border border-dashed border-[#10EBD5]/35 animate-spin-slow" />

        {/* Middle Ring with 4 Accent Glowing Tech Nodes */}
        <div className="absolute inset-10 rounded-full border border-[#0252a5]/25 animate-spin-reverse-slow">
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#10EBD5] shadow-[0_0_10px_#10EBD5]" />
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#0252a5] shadow-[0_0_8px_#0252a5]" />
          <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2 h-2 rounded-full bg-[#0FD4C0]" />
          <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#10EBD5] shadow-[0_0_6px_#10EBD5]" />
        </div>

        {/* Inner Dotted Ring */}
        <div className="absolute inset-24 rounded-full border border-dotted border-[#10EBD5]/40 animate-spin-slow" />
      </div>

      {/* 4. Scanning Cyber Laser Sweep (smooth vertical travel) */}
      <div className="absolute inset-x-0 h-28 bg-gradient-to-b from-transparent via-[#10EBD5]/16 to-transparent animate-scan-beam" />

      {/* 5. Subtle Floating Neural Data Nodes in Background */}
      <div className="absolute top-[20%] left-[8%] flex items-center gap-2 opacity-65 animate-float-ai">
        <span className="w-2 h-2 rounded-full bg-[#10EBD5] shadow-[0_0_6px_#10EBD5] animate-ping" />
        <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-slate-500/80">
          AI_NEURAL_PIPELINE // ACTIVE
        </span>
      </div>

      <div
        className="absolute bottom-[22%] left-[34%] flex items-center gap-1.5 opacity-55"
        style={{ animation: "floatAi 6s ease-in-out infinite reverse" }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#0252a5] shadow-[0_0_5px_#0252a5]" />
        <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-slate-500/80">
          GST_TELEMETRY // SYNCED
        </span>
      </div>
    </div>
  );
}
