import { useId } from 'react';

interface QuietPagerBoardIllustrationProps {
  className?: string;
}

export function QuietPagerBoardIllustration({
  className = 'w-full h-auto block',
}: QuietPagerBoardIllustrationProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const dotPatternId = `qp-dots-${uid}`;
  const shadowId = `qp-phone-shadow-${uid}`;
  const clipPrefix = `qp-screen-${uid}`;

  return (
    <svg
      viewBox="0 0 820 264"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Quiet Pager interactive mobile board showing staggered screens: 02 Inbox collapsing 47 alerts into INC-1042, 03 Incident detail breakdown, 04 Why grouped root cause and 3 evidence signals, 05 Actions bottom sheet, 07 Resolve 47 to 1 feedback, and 08 Settings guardrails"
      className={className}
    >
      <defs>
        <pattern id={dotPatternId} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.85" fill="#CCC6BA" />
        </pattern>

        <filter id={shadowId} x="-8%" y="-8%" width="118%" height="120%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#0B0B0C" floodOpacity="0.14" />
        </filter>

        <clipPath id={`${clipPrefix}-1`}>
          <rect x="0" y="0" width="146" height="232" rx="14" />
        </clipPath>
        <clipPath id={`${clipPrefix}-2`}>
          <rect x="0" y="0" width="146" height="214" rx="14" />
        </clipPath>
        <clipPath id={`${clipPrefix}-3`}>
          <rect x="0" y="0" width="148" height="232" rx="14" />
        </clipPath>
        <clipPath id={`${clipPrefix}-4`}>
          <rect x="0" y="0" width="148" height="232" rx="14" />
        </clipPath>
        <clipPath id={`${clipPrefix}-5`}>
          <rect x="0" y="0" width="148" height="222" rx="14" />
        </clipPath>
        <clipPath id={`${clipPrefix}-6`}>
          <rect x="0" y="0" width="148" height="232" rx="14" />
        </clipPath>
      </defs>

      {/* Dotted Figma-style Warm Studio Canvas */}
      <rect width="820" height="264" fill="#F2EFE8" />
      <rect width="820" height="264" fill={`url(#${dotPatternId})`} />

      {/* Bezier Flow Connectors & Top Arcs (behind phones where appropriate) */}
      <g fill="none" stroke="#27272A" strokeWidth="1.2" strokeLinecap="round">
        {/* Top sweep from Inbox to Actions */}
        <path d="M 92 26 C 145 5, 310 4, 392 14 C 442 20, 476 16, 498 18" />
        {/* Arc from Inbox to Detail */}
        <path d="M 162 42 C 195 26, 224 44, 232 68" />
        {/* Arc from Detail to Why grouped */}
        <path d="M 270 70 C 296 36, 336 22, 366 28" />
        {/* Long top rail toward Settings */}
        <path d="M 380 12 C 495 4, 620 8, 728 19" />
        {/* Bottom-left entry arrow */}
        <path d="M 0 214 L 12 214" />
        <path d="M 656 248 C 686 258, 718 254, 742 240" />
      </g>
      {/* Crisp Arrowheads */}
      <polygon points="15,214 10,211 10,217" fill="#27272A" />
      <polygon points="232,70 227,65 234,63" fill="#27272A" />
      <polygon points="730,19 723,16 724,22" fill="#27272A" />

      {/* ===================================================================== */}
      {/* SCREEN 1: 02 · Inbox (x=16, y=28)                                     */}
      {/* ===================================================================== */}
      <g transform="translate(16, 15)">
        {/* Floating Board Pill Label */}
        <rect
          x="4"
          y="0"
          width="52"
          height="12"
          rx="6"
          fill="#FAF8F4"
          stroke="#0B0B0C"
          strokeOpacity="0.16"
          strokeWidth="0.8"
        />
        <text x="10" y="8.2" fontSize="5.8" fontFamily="monospace" fill="#52525B">
          :: 02 · Inbox
        </text>
      </g>

      <g transform="translate(16, 30)" filter={`url(#${shadowId})`}>
        <rect
          x="-2.5"
          y="-2.5"
          width="151"
          height="237"
          rx="16.5"
          fill="#FFFFFF"
          stroke="#0B0B0C"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <g clipPath={`url(#${clipPrefix}-1)`}>
          <rect width="146" height="232" fill="#F5F1E8" />

          {/* Status Bar & Dynamic Island */}
          <text x="10" y="13" fontSize="5.5" fontWeight="700" fill="#18181B">
            02:14
          </text>
          <rect x="52" y="6.5" width="42" height="8" rx="4" fill="#111111" />
          <text x="115" y="13" fontSize="5" fontWeight="600" fill="#52525B">
            5G · 84%
          </text>

          {/* Header: ON-CALL: MAYA + Bell & Lime M Badge */}
          <text x="10" y="25" fontSize="4.8" fill="#71717A">
            On-call shift
          </text>
          <text x="10" y="33" fontSize="7.4" fontWeight="800" fill="#111111">
            ON-CALL: MAYA ⌄
          </text>
          <circle cx="116" cy="29" r="6" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.15" strokeWidth="0.8" />
          <path d="M116 26.5 v2.5 m-2 1 h4" stroke="#18181B" strokeWidth="0.9" strokeLinecap="round" />
          <circle cx="131" cy="29" r="6" fill="#D9F25C" stroke="#0B0B0C" strokeOpacity="0.15" strokeWidth="0.8" />
          <text x="128.5" y="31.2" fontSize="6" fontWeight="800" fill="#111111">
            M
          </text>

          {/* Black Alert Storm Summary Pill */}
          <rect x="9" y="40" width="128" height="14" rx="7" fill="#141414" />
          <text x="15" y="48.8" fontSize="5.2" fontWeight="700" fill="#FAF9F6">
            47 alerts → 1 incident
          </text>
          <text x="80" y="48.8" fontSize="4.2" fontFamily="monospace" fill="#A1A1AA">
            Illustrative
          </text>
          <rect x="107" y="42.5" width="26" height="9" rx="4.5" fill="#DC5325" />
          <text x="111.5" y="48.7" fontSize="4.5" fontWeight="700" fill="#FFFFFF">
            1 active
          </text>

          {/* Burnt-Orange INC-1042 Hero Card */}
          <rect x="9" y="59" width="128" height="96" rx="10" fill="#DC5325" />
          <rect x="15" y="65" width="32" height="10" rx="5" fill="#141414" />
          <text x="19" y="71.8" fontSize="4.8" fontWeight="700" fill="#FFFFFF">
            INC-1042
          </text>
          <rect x="98" y="65" width="32" height="10" rx="5" fill="#B53C16" />
          <text x="103" y="71.8" fontSize="4.8" fontWeight="600" fill="#FFFFFF">
            47 alerts
          </text>

          <text x="15" y="88" fontSize="9.2" fontWeight="800" fill="#111111">
            Checkout failing
          </text>

          {/* Service Chips */}
          <g fontSize="4.5" fontWeight="700" fill="#18181B">
            <rect x="15" y="94" width="36" height="10" rx="5" fill="#FAF6EE" />
            <text x="19" y="100.5">checkout-api</text>

            <rect x="54" y="94" width="44" height="10" rx="5" fill="#FAF6EE" />
            <text x="58" y="100.5">postgres-primary</text>

            <rect x="101" y="94" width="31" height="10" rx="5" fill="#FAF6EE" />
            <text x="105" y="100.5">redis-cache</text>

            <rect x="15" y="107" width="44" height="10" rx="5" fill="#FAF6EE" />
            <text x="19" y="113.5">payments-worker</text>

            <rect x="62" y="107" width="36" height="10" rx="5" fill="#FAF6EE" />
            <text x="66" y="113.5">api-gateway</text>
          </g>

          <line x1="15" y1="126" x2="131" y2="126" stroke="#111111" strokeOpacity="0.16" strokeWidth="0.7" />
          <text x="15" y="141" fontSize="4.9" fontWeight="700" fill="#111111">
            Likely root: postgres-primary
          </text>
          <rect x="97" y="133" width="34" height="12" rx="6" fill="#141414" />
          <text x="104" y="140.8" fontSize="4.8" fontWeight="700" fill="#FFFFFF">
            Inspect
          </text>

          {/* Lower Unrelated Alert Card */}
          <rect
            x="9"
            y="161"
            width="128"
            height="34"
            rx="8"
            fill="#FFFFFF"
            stroke="#0B0B0C"
            strokeOpacity="0.1"
            strokeWidth="0.8"
          />
          <text x="15" y="172" fontSize="5.4" fontWeight="700" fill="#18181B">
            batch-03 disk 81%
          </text>
          <rect x="82" y="165.5" width="49" height="9" rx="4.5" fill="#EDEAE2" />
          <text x="86" y="171.6" fontSize="4.2" fill="#52525B">
            Not grouped: unrelated
          </text>
          <text x="15" y="182" fontSize="4.2" fontFamily="monospace" fill="#71717A">
            Did not match checkout storm window
          </text>
          <text x="15" y="189" fontSize="4.2" fontFamily="monospace" fill="#71717A">
            or dependency chain.
          </text>

          {/* Bottom Dark Tab Bar */}
          <rect x="9" y="206" width="128" height="20" rx="10" fill="#141414" />
          <rect x="13" y="209.5" width="40" height="13" rx="6.5" fill="#DC5325" />
          <text x="26" y="217.8" fontSize="5" fontWeight="700" fill="#111111">
            Inbox
          </text>
          <text x="65" y="217.8" fontSize="5" fill="#A1A1AA">
            History
          </text>
          <text x="103" y="217.8" fontSize="5" fill="#A1A1AA">
            Settings
          </text>
        </g>
      </g>

      {/* ===================================================================== */}
      {/* SCREEN 2: 03 · Incident detail (x=156, y=72 — staggered down)         */}
      {/* ===================================================================== */}
      <g transform="translate(178, 56)">
        <rect
          x="0"
          y="0"
          width="66"
          height="12"
          rx="6"
          fill="#FAF8F4"
          stroke="#0B0B0C"
          strokeOpacity="0.18"
          strokeWidth="0.8"
        />
        <text x="6" y="8.2" fontSize="5.6" fontFamily="monospace" fill="#52525B">
          :: 03 · Incident detail
        </text>
      </g>

      <g transform="translate(156, 72)" filter={`url(#${shadowId})`}>
        <rect
          x="-2.5"
          y="-2.5"
          width="151"
          height="219"
          rx="16.5"
          fill="#FFFFFF"
          stroke="#0B0B0C"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <g clipPath={`url(#${clipPrefix}-2)`}>
          <rect width="146" height="214" fill="#F5F1E8" />

          {/* Status Bar */}
          <text x="10" y="13" fontSize="5.5" fontWeight="700" fill="#18181B">
            02:14
          </text>
          <rect x="52" y="6.5" width="42" height="8" rx="4" fill="#111111" />
          <text x="115" y="13" fontSize="5" fontWeight="600" fill="#52525B">
            5G · 84%
          </text>

          {/* Nav Bar */}
          <rect x="9" y="21" width="28" height="12" rx="6" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.12" strokeWidth="0.7" />
          <text x="14" y="29" fontSize="4.8" fontWeight="700" fill="#18181B">
            ← Inbox
          </text>
          <text x="58" y="29" fontSize="6.4" fontWeight="800" fill="#111111">
            INC-1042
          </text>
          <rect x="113" y="21" width="24" height="12" rx="6" fill="#DC5325" />
          <text x="119" y="29" fontSize="4.8" fontWeight="700" fill="#111111">
            Open
          </text>

          {/* Black Checkout Failing Card with Lime Donut Ring */}
          <rect x="9" y="40" width="128" height="72" rx="9" fill="#141414" />
          <text x="16" y="52" fontSize="6.4" fontWeight="800" fill="#FFFFFF">
            Checkout failing
          </text>
          <text x="16" y="60" fontSize="4.4" fontFamily="monospace" fill="#A1A1AA">
            Since 02:07 · 07:14
          </text>
          <rect x="95" y="45" width="35" height="9" rx="4.5" fill="#27272A" />
          <text x="100" y="51" fontSize="4.2" fontFamily="monospace" fill="#E4E4E7">
            Illustrative
          </text>

          {/* Acid-Lime Progress Ring (47 alerts / 5 services) */}
          <circle cx="34" cy="87" r="16" fill="none" stroke="#3F3F46" strokeWidth="4.2" />
          <circle
            cx="34"
            cy="87"
            r="16"
            fill="none"
            stroke="#C8EB48"
            strokeWidth="4.2"
            strokeDasharray="82 100"
            strokeLinecap="round"
            transform="rotate(-90 34 87)"
          />
          <text x="27" y="88" fontSize="9" fontWeight="800" fill="#FFFFFF">
            47
          </text>
          <text x="22" y="95" fontSize="4" fill="#A1A1AA">
            5 services
          </text>

          {/* Alert Breakdown List */}
          <g fontSize="4.6">
            <circle cx="63" cy="72" r="3" fill="#27272A" />
            <text x="62" y="73.6" fontSize="4" fontWeight="700" fill="#C8EB48">!</text>
            <text x="70" y="72.5" fontWeight="700" fill="#FFFFFF">19 alerts</text>
            <text x="70" y="78" fontSize="4" fontFamily="monospace" fill="#A1A1AA">pg_pool_exhausted</text>

            <circle cx="63" cy="87" r="3" fill="#27272A" />
            <text x="62" y="88.6" fontSize="4" fontWeight="700" fill="#C8EB48">!</text>
            <text x="70" y="87.5" fontWeight="700" fill="#FFFFFF">16 alerts</text>
            <text x="70" y="93" fontSize="4" fontFamily="monospace" fill="#A1A1AA">http_503_checkout</text>

            <circle cx="63" cy="102" r="3" fill="#27272A" />
            <text x="62" y="103.6" fontSize="4" fontWeight="700" fill="#C8EB48">!</text>
            <text x="70" y="102.5" fontWeight="700" fill="#FFFFFF">7 alerts</text>
            <text x="70" y="108" fontSize="4" fontFamily="monospace" fill="#A1A1AA">redis_timeout</text>
          </g>

          {/* Histogram Card: 47 alerts from 5 services */}
          <rect
            x="9"
            y="119"
            width="128"
            height="68"
            rx="8"
            fill="#FFFFFF"
            stroke="#0B0B0C"
            strokeOpacity="0.1"
            strokeWidth="0.8"
          />
          <text x="15" y="130" fontSize="5.2" fontWeight="800" fill="#18181B">
            47 alerts from 5 services
          </text>
          <text x="115" y="130" fontSize="4.2" fontFamily="monospace" fill="#71717A">
            per min
          </text>

          {/* Histogram Bars */}
          <g>
            <rect x="17" y="167" width="11" height="7" rx="2" fill="#D6D0C4" />
            <text x="21" y="165" fontSize="3.8" fill="#71717A">2</text>

            <rect x="33" y="146" width="12" height="28" rx="2" fill="#DC5325" />
            <text x="36.5" y="144" fontSize="3.8" fontWeight="700" fill="#DC5325">14</text>

            <rect x="49" y="151" width="12" height="23" rx="2" fill="#DC5325" />
            <text x="52.5" y="149" fontSize="3.8" fontWeight="700" fill="#DC5325">11</text>

            <rect x="65" y="156" width="12" height="18" rx="2" fill="#D6D0C4" />
            <text x="69" y="154" fontSize="3.8" fill="#71717A">8</text>

            <rect x="81" y="162" width="12" height="12" rx="2" fill="#D6D0C4" />
            <text x="85" y="160" fontSize="3.8" fill="#71717A">5</text>

            <rect x="97" y="164" width="12" height="10" rx="2" fill="#D6D0C4" />
            <text x="101" y="162" fontSize="3.8" fill="#71717A">4</text>

            <rect x="113" y="166" width="12" height="8" rx="2" fill="#D6D0C4" />
            <text x="117" y="164" fontSize="3.8" fill="#71717A">3</text>
          </g>
        </g>
      </g>

      {/* ===================================================================== */}
      {/* SCREEN 3: 04 · Why grouped (x=298, y=32)                              */}
      {/* ===================================================================== */}
      <g transform="translate(298, 17)">
        <rect
          x="2"
          y="0"
          width="66"
          height="12"
          rx="6"
          fill="#FAF8F4"
          stroke="#0B0B0C"
          strokeOpacity="0.18"
          strokeWidth="0.8"
        />
        <text x="8" y="8.2" fontSize="5.6" fontFamily="monospace" fill="#52525B">
          :: 04 · Why grouped
        </text>
      </g>

      <g transform="translate(298, 32)" filter={`url(#${shadowId})`}>
        <rect
          x="-2.5"
          y="-2.5"
          width="153"
          height="237"
          rx="16.5"
          fill="#FFFFFF"
          stroke="#0B0B0C"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <g clipPath={`url(#${clipPrefix}-3)`}>
          <rect width="148" height="232" fill="#F5F1E8" />

          {/* Status Bar */}
          <text x="10" y="13" fontSize="5.5" fontWeight="700" fill="#18181B">
            02:14
          </text>
          <rect x="53" y="6.5" width="42" height="8" rx="4" fill="#111111" />
          <text x="116" y="13" fontSize="5" fontWeight="600" fill="#52525B">
            5G · 84%
          </text>

          {/* Header */}
          <rect x="9" y="21" width="34" height="12" rx="6" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.12" strokeWidth="0.7" />
          <text x="13" y="29" fontSize="4.6" fontWeight="700" fill="#18181B">
            ← INC-1042
          </text>
          <text x="54" y="29" fontSize="6" fontWeight="800" fill="#111111">
            Why grouped
          </text>
          <rect x="105" y="22" width="34" height="10" rx="5" fill="#E8E3D9" />
          <text x="109" y="28.8" fontSize="4.2" fontFamily="monospace" fill="#52525B">
            Illustrative
          </text>

          {/* Root Cause Card */}
          <rect
            x="9"
            y="39"
            width="130"
            height="54"
            rx="8"
            fill="#FFFFFF"
            stroke="#0B0B0C"
            strokeOpacity="0.1"
            strokeWidth="0.8"
          />
          <text x="15" y="49" fontSize="4.4" fontFamily="monospace" fill="#71717A">
            Likely root cause
          </text>
          <text x="15" y="59" fontSize="6" fontWeight="800" fill="#111111">
            Likely root: postgres-primary
          </text>
          <text x="15" y="67" fontSize="6" fontWeight="800" fill="#111111">
            connection saturation
          </text>
          <rect x="15" y="72" width="76" height="10" rx="5" fill="#DC5325" />
          <text x="19" y="78.8" fontSize="4.5" fontWeight="700" fill="#111111">
            Medium 68% (illustrative)
          </text>
          <rect x="15" y="86" width="116" height="3.2" rx="1.6" fill="#EDEAE2" />
          <rect x="15" y="86" width="79" height="3.2" rx="1.6" fill="#DC5325" />

          {/* Evidence (3 signals) */}
          <text x="10" y="105" fontSize="4.6" fontFamily="monospace" fill="#71717A">
            Evidence (3 signals)
          </text>

          {/* Evidence 01 */}
          <rect x="9" y="110" width="130" height="22" rx="6" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.08" strokeWidth="0.7" />
          <circle cx="19" cy="121" r="5" fill="#FBE8E0" />
          <text x="16.5" y="122.7" fontSize="4.3" fontWeight="700" fill="#DC5325">01</text>
          <text x="28" y="119" fontSize="4.6" fill="#18181B">First alert fired at 02:07:03 on</text>
          <text x="28" y="126" fontSize="4.6" fill="#18181B">postgres-primary.</text>

          {/* Evidence 02 */}
          <rect x="9" y="136" width="130" height="20" rx="6" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.08" strokeWidth="0.7" />
          <circle cx="19" cy="146" r="5" fill="#FBE8E0" />
          <text x="16.5" y="147.7" fontSize="4.3" fontWeight="700" fill="#DC5325">02</text>
          <text x="28" y="148" fontSize="4.6" fill="#18181B">41 of 47 alerts fired within 90s after.</text>

          {/* Evidence 03 */}
          <rect x="9" y="160" width="130" height="22" rx="6" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.08" strokeWidth="0.7" />
          <circle cx="19" cy="171" r="5" fill="#FBE8E0" />
          <text x="16.5" y="172.7" fontSize="4.3" fontWeight="700" fill="#DC5325">03</text>
          <text x="28" y="169" fontSize="4.6" fill="#18181B">Similar to past INC-0987 (resolved</text>
          <text x="28" y="176" fontSize="4.6" fill="#18181B">by pool restart).</text>

          {/* Bottom Confirmation / Split Buttons */}
          <rect x="9" y="191" width="130" height="15" rx="7.5" fill="#141414" />
          <text x="53" y="200.5" fontSize="5" fontWeight="700" fill="#FFFFFF">
            This looks right
          </text>

          <rect x="9" y="210" width="130" height="14" rx="7" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.16" strokeWidth="0.8" />
          <text x="52" y="219" fontSize="5" fontWeight="700" fill="#18181B">
            Not right, split it
          </text>
        </g>
      </g>

      {/* ===================================================================== */}
      {/* SCREEN 4: 05 · Actions (x=440, y=22 — Bottom Sheet)                   */}
      {/* ===================================================================== */}
      <g transform="translate(442, 7)">
        <rect
          x="2"
          y="0"
          width="56"
          height="12"
          rx="6"
          fill="#FAF8F4"
          stroke="#0B0B0C"
          strokeOpacity="0.18"
          strokeWidth="0.8"
        />
        <text x="8" y="8.2" fontSize="5.6" fontFamily="monospace" fill="#52525B">
          :: 05 · Actions
        </text>
      </g>

      <g transform="translate(440, 22)" filter={`url(#${shadowId})`}>
        <rect
          x="-2.5"
          y="-2.5"
          width="153"
          height="237"
          rx="16.5"
          fill="#FFFFFF"
          stroke="#0B0B0C"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <g clipPath={`url(#${clipPrefix}-4)`}>
          {/* Dimmed Background Detail Screen */}
          <rect width="148" height="232" fill="#ACA9A2" />
          <text x="10" y="13" fontSize="5.5" fontWeight="700" fill="#27272A">
            02:14
          </text>
          <rect x="53" y="6.5" width="42" height="8" rx="4" fill="#111111" />
          <text x="116" y="13" fontSize="5" fontWeight="600" fill="#27272A">
            5G · 84%
          </text>

          <rect x="9" y="21" width="28" height="11" rx="5.5" fill="#CFCBC3" />
          <text x="13" y="28.5" fontSize="4.6" fontWeight="700" fill="#3F3F46">← Inbox</text>
          <text x="58" y="28.5" fontSize="6" fontWeight="800" fill="#27272A">INC-1042</text>
          <rect x="114" y="21" width="24" height="11" rx="5.5" fill="#9A492E" />
          <text x="120" y="28.5" fontSize="4.6" fontWeight="700" fill="#27272A">Open</text>

          {/* Dimmed Dark Donut Card */}
          <rect x="9" y="38" width="130" height="58" rx="8" fill="#1C1C1C" />
          <text x="16" y="50" fontSize="6" fontWeight="800" fill="#A1A1AA">Checkout failing</text>
          <circle cx="34" cy="74" r="14" fill="none" stroke="#3F3F46" strokeWidth="3.5" />
          <circle
            cx="34"
            cy="74"
            r="14"
            fill="none"
            stroke="#7B8D34"
            strokeWidth="3.5"
            strokeDasharray="70 90"
            transform="rotate(-90 34 74)"
          />
          <text x="27.5" y="77" fontSize="8" fontWeight="800" fill="#D4D4D8">47</text>
          <text x="64" y="68" fontSize="4.5" fontWeight="700" fill="#A1A1AA">19 alerts · pg_pool</text>
          <text x="64" y="78" fontSize="4.5" fontWeight="700" fill="#A1A1AA">16 alerts · http_503</text>
          <text x="64" y="88" fontSize="4.5" fontWeight="700" fill="#A1A1AA">7 alerts · redis</text>

          {/* White Bottom Sheet: Act on INC-1042 */}
          <rect x="0" y="106" width="148" height="126" rx="14" fill="#FAF8F4" />
          <text x="12" y="125" fontSize="7.4" fontWeight="800" fill="#111111">
            Act on INC-1042
          </text>
          <circle cx="131" cy="122" r="6" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.16" strokeWidth="0.7" />
          <text x="129.2" y="124.2" fontSize="6" fill="#3F3F46">×</text>

          {/* Sheet Buttons */}
          <rect x="12" y="135" width="124" height="14" rx="7" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.14" strokeWidth="0.8" />
          <text x="60" y="144" fontSize="5" fontWeight="700" fill="#18181B">Ack only</text>

          <rect x="12" y="153" width="124" height="14" rx="7" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.14" strokeWidth="0.8" />
          <text x="45" y="162" fontSize="5" fontWeight="700" fill="#18181B">Escalate to backup (Dev)</text>

          <rect x="12" y="171" width="124" height="14" rx="7" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.14" strokeWidth="0.8" />
          <text x="54" y="180" fontSize="5" fontWeight="700" fill="#18181B">Open runbook</text>

          {/* Primary Burnt-Orange Action */}
          <rect x="12" y="191" width="124" height="16" rx="8" fill="#DC5325" />
          <text x="38" y="201" fontSize="5.2" fontWeight="800" fill="#111111">
            Ack + mute repeats 30 min
          </text>
          <text x="41" y="216" fontSize="4.2" fill="#71717A">
            New services will still page you.
          </text>
        </g>
      </g>

      {/* ===================================================================== */}
      {/* SCREEN 5: 07 · Resolve + feedback (x=582, y=42 — 47 -> 1)             */}
      {/* ===================================================================== */}
      <g transform="translate(584, 27)">
        <rect
          x="2"
          y="0"
          width="78"
          height="12"
          rx="6"
          fill="#FAF8F4"
          stroke="#0B0B0C"
          strokeOpacity="0.18"
          strokeWidth="0.8"
        />
        <text x="8" y="8.2" fontSize="5.4" fontFamily="monospace" fill="#52525B">
          :: 07 · Resolve + feedback
        </text>
      </g>

      <g transform="translate(582, 42)" filter={`url(#${shadowId})`}>
        <rect
          x="-2.5"
          y="-2.5"
          width="153"
          height="227"
          rx="16.5"
          fill="#FFFFFF"
          stroke="#0B0B0C"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <g clipPath={`url(#${clipPrefix}-5)`}>
          <rect width="148" height="222" fill="#F5F1E8" />

          {/* Status Bar */}
          <text x="10" y="13" fontSize="5.5" fontWeight="700" fill="#18181B">
            02:14
          </text>
          <rect x="53" y="6.5" width="42" height="8" rx="4" fill="#111111" />
          <text x="116" y="13" fontSize="5" fontWeight="600" fill="#52525B">
            5G · 84%
          </text>

          {/* Header */}
          <text x="10" y="30" fontSize="6.4" fontWeight="800" fill="#111111">
            Resolve INC-1042
          </text>
          <rect x="104" y="22" width="35" height="10" rx="5" fill="#E8E3D9" />
          <text x="108" y="28.8" fontSize="4.2" fontFamily="monospace" fill="#52525B">
            Illustrative
          </text>

          {/* 47 -> 1 Comparison Box */}
          <rect
            x="9"
            y="38"
            width="130"
            height="50"
            rx="8"
            fill="#FFFFFF"
            stroke="#0B0B0C"
            strokeOpacity="0.1"
            strokeWidth="0.8"
          />
          <text x="15" y="48" fontSize="4.2" fontFamily="monospace" fill="#71717A">
            Pages you would have
          </text>
          <text x="15" y="54" fontSize="4.2" fontFamily="monospace" fill="#71717A">
            gotten
          </text>
          <text x="15" y="69" fontSize="13" fontWeight="800" fill="#111111">
            47
          </text>

          <text x="80" y="48" fontSize="4.2" fontFamily="monospace" fill="#71717A">
            Pages you got
          </text>
          <rect x="78" y="55" width="16" height="16" rx="4" fill="#C8EB48" />
          <text x="83" y="67.5" fontSize="12" fontWeight="800" fill="#111111">
            1
          </text>

          <text x="15" y="81" fontSize="4" fontFamily="monospace" fill="#71717A">
            47 → 1 page (illustrative)
          </text>

          {/* Feedback Prompt: Was the grouping right? */}
          <rect
            x="9"
            y="95"
            width="130"
            height="92"
            rx="8"
            fill="#FFFFFF"
            stroke="#0B0B0C"
            strokeOpacity="0.1"
            strokeWidth="0.8"
          />
          <text x="15" y="108" fontSize="5.8" fontWeight="800" fill="#111111">
            Was the grouping right?
          </text>

          <rect x="15" y="114" width="36" height="13" rx="6.5" fill="#ECE9E2" />
          <text x="27" y="122.5" fontSize="4.8" fontWeight="700" fill="#18181B">YES</text>

          <rect x="55" y="114" width="40" height="13" rx="6.5" fill="#ECE9E2" />
          <text x="64" y="122.5" fontSize="4.8" fontWeight="700" fill="#18181B">PARTLY</text>

          <rect x="99" y="114" width="34" height="13" rx="6.5" fill="#ECE9E2" />
          <text x="111" y="122.5" fontSize="4.8" fontWeight="700" fill="#18181B">NO</text>

          <text x="15" y="137" fontSize="4.2" fontFamily="monospace" fill="#71717A">
            Optional note
          </text>
          <rect x="15" y="142" width="118" height="36" rx="6" fill="#FAF8F4" stroke="#0B0B0C" strokeOpacity="0.1" strokeWidth="0.7" />
          <text x="20" y="153" fontSize="4.2" fill="#A1A1AA">
            Optional: note which alert felt out of place...
          </text>

          <rect x="9" y="196" width="130" height="15" rx="7.5" fill="#141414" />
          <text x="66" y="205.5" fontSize="5" fontWeight="700" fill="#FFFFFF">
            Save
          </text>
        </g>
      </g>

      {/* ===================================================================== */}
      {/* SCREEN 6: 08 · Settings (x=714, y=20 — right-edge peek)               */}
      {/* ===================================================================== */}
      <g transform="translate(716, 6)">
        <rect
          x="2"
          y="0"
          width="58"
          height="12"
          rx="6"
          fill="#FAF8F4"
          stroke="#0B0B0C"
          strokeOpacity="0.18"
          strokeWidth="0.8"
        />
        <text x="8" y="8.2" fontSize="5.4" fontFamily="monospace" fill="#52525B">
          :: 08 · Settings
        </text>
      </g>

      <g transform="translate(714, 20)" filter={`url(#${shadowId})`}>
        <rect
          x="-2.5"
          y="-2.5"
          width="153"
          height="237"
          rx="16.5"
          fill="#FFFFFF"
          stroke="#0B0B0C"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <g clipPath={`url(#${clipPrefix}-6)`}>
          <rect width="148" height="232" fill="#F5F1E8" />

          <text x="10" y="13" fontSize="5.5" fontWeight="700" fill="#18181B">
            02:14
          </text>
          <rect x="53" y="6.5" width="42" height="8" rx="4" fill="#111111" />

          <rect x="9" y="21" width="28" height="12" rx="6" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.12" strokeWidth="0.7" />
          <text x="14" y="29" fontSize="4.6" fontWeight="700" fill="#18181B">← Back</text>
          <text x="58" y="29" fontSize="6" fontWeight="800" fill="#111111">Settings</text>

          {/* Grouping Window Card: 30s / 90s / 5m */}
          <rect x="9" y="40" width="130" height="50" rx="8" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.1" strokeWidth="0.8" />
          <text x="15" y="51" fontSize="5.4" fontWeight="800" fill="#111111">Grouping window</text>
          <rect x="15" y="57" width="35" height="13" rx="6.5" fill="#ECE9E2" />
          <text x="27" y="65.5" fontSize="4.8" fontWeight="700" fill="#18181B">30s</text>
          <rect x="54" y="57" width="35" height="13" rx="6.5" fill="#141414" />
          <text x="66" y="65.5" fontSize="4.8" fontWeight="700" fill="#FFFFFF">90s</text>
          <rect x="93" y="57" width="35" height="13" rx="6.5" fill="#ECE9E2" />
          <text x="106" y="65.5" fontSize="4.8" fontWeight="700" fill="#18181B">5m</text>
          <text x="15" y="80" fontSize="4" fontFamily="monospace" fill="#71717A">
            Longer windows collapse more noise
          </text>

          {/* Never Group P1 Card */}
          <rect x="9" y="96" width="130" height="44" rx="8" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.1" strokeWidth="0.8" />
          <text x="15" y="109" fontSize="5" fontWeight="800" fill="#111111">
            Never group P1 from payments-*
          </text>
          <text x="15" y="121" fontSize="4" fontFamily="monospace" fill="#71717A">
            Wakes you for every P1 failure.
          </text>

          {/* Always Page New Service (Active Burnt-Orange Toggle) */}
          <rect x="9" y="146" width="130" height="46" rx="8" fill="#FFFFFF" stroke="#0B0B0C" strokeOpacity="0.1" strokeWidth="0.8" />
          <text x="15" y="160" fontSize="5" fontWeight="800" fill="#111111">
            Always page for new service
          </text>
          <rect x="90" y="153" width="16" height="9" rx="4.5" fill="#DC5325" />
          <circle cx="101.5" cy="157.5" r="3.4" fill="#FFFFFF" />
          <text x="15" y="174" fontSize="4" fontFamily="monospace" fill="#71717A">
            Never hide a second outage.
          </text>
        </g>
      </g>
    </svg>
  );
}
