import Link from "next/link";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function SleepyLaptop() {
  return (
    <svg className="tile-art" viewBox="0 0 300 240" aria-hidden="true">
      <rect x="40" y="70" width="180" height="112" rx="6" {...stroke} />
      <path d="M18 188 H242 L230 204 H30 Z" {...stroke} />
      <text x="130" y="134" textAnchor="middle" className="art-screen-text">
        در حال لود شدن…
      </text>
      <path d="M90 150 H170" {...stroke} strokeDasharray="4 8" />
      <text x="232" y="74" className="art-z">
        z
      </text>
      <text x="252" y="50" className="art-z">
        z
      </text>
      <text x="266" y="30" className="art-z">
        z
      </text>
    </svg>
  );
}

function SleepyEye() {
  return (
    <svg className="tile-art" viewBox="0 0 300 240" aria-hidden="true">
      <g className="eye-open">
        <path d="M30 130 Q150 30 270 130 Q150 230 30 130 Z" {...stroke} />
        <circle cx="150" cy="130" r="34" fill="currentColor" />
        <circle cx="162" cy="118" r="8" fill="var(--paper)" />
      </g>
      <g className="eye-closed" {...stroke}>
        <path d="M30 130 Q150 200 270 130" />
        <path d="M80 158 L70 182 M120 170 L116 196 M180 170 L184 196 M220 158 L230 182" />
      </g>
      <text x="236" y="72" className="eye-zzz">
        zZz
      </text>
    </svg>
  );
}

function DustyBooks() {
  return (
    <svg className="tile-art" viewBox="0 0 300 240" aria-hidden="true">
      <rect x="60" y="196" width="190" height="30" {...stroke} />
      <path d="M84 196 V226" {...stroke} />
      <rect x="78" y="166" width="164" height="30" {...stroke} />
      <path d="M100 166 V196" {...stroke} />
      <g className="book-top">
        <rect x="52" y="136" width="176" height="30" fill="currentColor" />
        <text
          x="140"
          y="156"
          textAnchor="middle"
          className="art-screen-text"
          fill="var(--paper)"
          style={{ fill: "var(--paper)" }}
        >
          رزومه (دست‌نخورده)
        </text>
      </g>
      <circle className="dust" cx="70" cy="132" r="6" fill="currentColor" />
      <circle className="dust" cx="210" cy="128" r="5" fill="currentColor" />
      <circle className="dust" cx="140" cy="118" r="4" fill="currentColor" />
    </svg>
  );
}

function ExcuseToolbox() {
  const item = {
    fill: "#fff",
    stroke: "#222",
    strokeWidth: 2,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg className="tile-art" viewBox="0 0 300 240" aria-hidden="true">
      {/* things that come out: pillow, remote, tea */}
      <g className="tb-item tb-pillow">
        <rect x="76" y="132" width="78" height="44" rx="20" {...item} />
        <path d="M96 154 Q115 146 134 154" {...item} fill="none" />
      </g>
      <g className="tb-item tb-remote">
        <rect x="164" y="112" width="24" height="70" rx="7" {...item} />
        <circle cx="176" cy="126" r="4" fill="#e5484d" />
        <circle cx="171" cy="142" r="2.5" fill="#222" />
        <circle cx="181" cy="142" r="2.5" fill="#222" />
        <circle cx="171" cy="152" r="2.5" fill="#222" />
        <circle cx="181" cy="152" r="2.5" fill="#222" />
      </g>
      <g className="tb-item tb-mug">
        <rect x="200" y="134" width="34" height="40" rx="4" {...item} />
        <path d="M234 144 q14 2 0 20" {...item} fill="none" />
      </g>
      {/* box */}
      <rect className="tb-shell" x="58" y="150" width="190" height="78" rx="6" />
      <rect className="tb-shell tb-lid" x="52" y="134" width="202" height="20" rx="5" />
      <path className="tb-detail" d="M70 176 H236" strokeWidth="2" fill="none" />
      <rect x="140" y="168" width="26" height="16" rx="3" fill="var(--accent)" />
    </svg>
  );
}

export default function Tiles() {
  return (
    <section className="tiles" id="tiles" aria-label="بخش‌های سایت">
      <Link href="/projects" className="tile">
        <span className="tile-label">پروژه‌ها</span>
        <span className="tile-sub">۱۴ پروژه شروع شده. صفرتاش تموم شده. ولی همه‌شون خوشگلن.</span>
        <span className="tile-arrow" aria-hidden="true">
          ↖
        </span>
        <SleepyLaptop />
      </Link>
      <a href="#story" className="tile">
        <span className="tile-label">داستان من</span>
        <span className="tile-sub">از روزی که دو هفته دیر به دنیا اومدم تا همین چرت فعلی.</span>
        <span className="tile-arrow" aria-hidden="true">
          ↖
        </span>
        <SleepyEye />
      </a>
      <a href="#resume" className="tile">
        <span className="tile-label">رزومه</span>
        <span className="tile-sub">تجربه، مهارت و چند تا دروغ کوچیک که همه می‌گن.</span>
        <span className="tile-arrow" aria-hidden="true">
          ↖
        </span>
        <DustyBooks />
      </a>
      <a href="#contact" className="tile">
        <span className="tile-label">تماس</span>
        <span className="tile-sub">جعبه‌ابزار حرفه‌ای من. ببین چی توشه.</span>
        <span className="tile-arrow" aria-hidden="true">
          ↖
        </span>
        <ExcuseToolbox />
      </a>
    </section>
  );
}
