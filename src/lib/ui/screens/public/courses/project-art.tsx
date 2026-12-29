import type { ReactNode } from "react"

/**
 * Small drawings of the projects students build. They are code, not uploaded pictures, so every
 * course looks like the same school. Colours are fixed because they show screens, not our theme.
 */
const INK = "#0d1b2a"
const LINE = "#d3dde8"
const SOFT = "#eef3f8"
const MUTED = "#8495a7"
const BLUE = "#4b48f2"
const AMBER = "#ffb01f"
const GREEN = "#12956a"
const RED = "#d9482b"

/* All drawings share one 320 × 220 canvas. */
const T = ({ x, y, s = 9, w = 500, c = INK, a, children }: { x: number; y: number; s?: number; w?: number; c?: string; a?: "middle" | "end"; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a}>
    {children}
  </text>
)
const Box = ({ x, y, w, h, r = 4, f = SOFT, s }: { x: number; y: number; w: number; h: number; r?: number; f?: string; s?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={s} />
)
/** Lines standing in for text. */
const Text = ({ x, y, w, n = 2, gap = 9, f = LINE }: { x: number; y: number; w: number; n?: number; gap?: number; f?: string }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <Box key={i} x={x} y={y + i * gap} w={i === n - 1 && n > 1 ? w * 0.65 : w} h={4} r={2} f={f} />
    ))}
  </>
)
const Win = ({ url, children }: { url: string; children: ReactNode }) => (
  <>
    <Box x={34} y={28} w={252} h={192} r={10} f="#fff" />
    <path d="M34 38a10 10 0 0 1 10-10h232a10 10 0 0 1 10 10v12H34z" fill={SOFT} />
    {[46, 56, 66].map((x) => (
      <circle key={x} cx={x} cy={39} r={2.6} fill="#b9c6d4" />
    ))}
    <T x={160} y={42} s={7.5} c="#52657a" a="middle">
      {url}
    </T>
    {children}
  </>
)
const Phone = ({ x = 104, children }: { x?: number; children: ReactNode }) => (
  <>
    <Box x={x - 5} y={17} w={122} h={220} r={19} f={INK} />
    <Box x={x} y={22} w={112} h={210} r={14} f="#fff" />
    {children}
  </>
)

const SKY = "#e4e4fd"
const SAND = "#fff0cf"
const MINT = "#d9f1e7"
const CLAY = "#fbe3da"

const ART: Record<string, { bg: string; label: string; draw: ReactNode }> = {
  depth: {
    bg: SKY,
    label: "Deep skill",
    draw: (
      <>
        <path d="M0 74h320" stroke={INK} strokeWidth={2.5} />
        {[26, 66, 106, 186, 226, 266].map((x, i) => <Box key={x} x={x} y={80} w={28} h={18 + (i % 3) * 5} r={4} f="#fff" />)}
        <Box x={142} y={80} w={36} h={128} r={6} f={BLUE} />
        {[100, 122, 144, 166, 188].map((y) => <Box key={y} x={150} y={y} w={20} h={4} r={2} f="#fff" />)}
        <circle cx={160} cy={42} r={10} fill={AMBER} />
        <path d="M144 74c0-12 7-19 16-19s16 7 16 19z" fill={INK} />
        <T x={92} y={152} s={9.5} c="#3a5068" a="middle">A little of everything</T>
        <T x={232} y={152} s={9.5} w={600} c={BLUE} a="middle">One thing, well</T>
      </>
    ),
  },
  website: {
    bg: SKY,
    label: "Website",
    draw: (
      <Win url="yourname.com">
        <T x={50} y={84} s={17} w={700}>Hi, I build</T>
        <T x={50} y={103} s={17} w={700}>useful things.</T>
        <Text x={50} y={114} w={96} />
        <Box x={50} y={140} w={56} h={18} f={BLUE} />
        <T x={78} y={152} s={8} c="#fff" a="middle">My work</T>
        <circle cx={226} cy={106} r={36} fill={AMBER} />
        <circle cx={226} cy={97} r={12} fill={INK} />
        <path d="M204 134a22 22 0 0 1 44 0z" fill={INK} />
        {[50, 124, 198].map((x) => <Box key={x} x={x} y={176} w={66} h={44} f={SOFT} />)}
      </Win>
    ),
  },  store: {
    bg: SAND,
    label: "Online store",
    draw: (
      <Win url="yourstore.pk">
        <Box x={50} y={64} w={100} h={100} r={6} f={CLAY} />
        <path d="M72 128c14-3 20-10 26-22l14 8c5 6 14 8 22 10v12H72z" fill={RED} />
        <Box x={72} y={136} w={62} h={6} r={3} f={INK} />
        <T x={164} y={78} s={13} w={700}>Everyday runner</T>
        <T x={164} y={95} s={12} w={600} c={BLUE}>Rs 4,200</T>
        <Text x={164} y={106} w={100} />
        {["40", "41", "42"].map((n, i) => (
          <g key={n}>
            <Box x={164 + i * 26} y={128} w={21} h={16} f={i === 1 ? INK : "#fff"} s={i === 1 ? INK : LINE} />
            <T x={174.5 + i * 26} y={139} s={8} c={i === 1 ? "#fff" : INK} a="middle">{n}</T>
          </g>
        ))}
        <Box x={164} y={152} w={106} h={22} f={BLUE} />
        <T x={217} y={166} s={9.5} w={600} c="#fff" a="middle">Add to cart</T>
        {[50, 84, 118].map((x, i) => <Box key={x} x={x} y={172} w={30} h={30} f={i ? SOFT : CLAY} s={i ? undefined : INK} />)}
      </Win>
    ),
  },  support: {
    bg: SKY,
    label: "Support agent",
    draw: (
      <Win url="support.app">
        <T x={50} y={70} s={9} w={600}>Customer</T>
        <Box x={50} y={77} w={124} h={24} r={9} f={SOFT} />
        <T x={59} y={92} s={8.5}>Can I return a sale item?</T>
        <Box x={98} y={109} w={172} h={50} r={9} f={BLUE} />
        <T x={108} y={125} s={8.5} c="#fff">Yes, within 7 days if unused.</T>
        <Box x={108} y={134} w={92} h={17} f="#fff" />
        <T x={114} y={145.5} s={7.5} w={600}>Returns policy, p. 2</T>
        <Box x={50} y={170} w={220} h={34} r={7} f={SAND} />
        <circle cx={66} cy={187} r={8} fill={AMBER} />
        <T x={80} y={184} s={8.5} w={600}>Not sure? Handed to Sana</T>
        <T x={80} y={196} s={8} c="#52657a">with the full conversation</T>
      </Win>
    ),
  },
  voice: {
    bg: MINT,
    label: "Voice assistant",
    draw: (
      <Phone>
        <T x={160} y={48} s={9} c={MUTED} a="middle">City Dental Clinic</T>
        <T x={160} y={64} s={12} w={700} a="middle">Listening</T>
        {[14, 30, 46, 24, 54, 34, 48, 20, 12].map((h, i) => <Box key={i} x={121 + i * 9} y={102 - h / 2} w={5} h={h} r={2.5} f={i % 3 === 1 ? AMBER : BLUE} />)}
        <T x={160} y={146} s={8.5} a="middle">&quot;Friday at 4, please&quot;</T>
        <Box x={114} y={160} w={92} h={44} r={8} f={GREEN} />
        <T x={160} y={178} s={8.5} c="#fff" a="middle">Booked</T>
        <T x={160} y={194} s={11} w={600} c="#fff" a="middle">Fri, 4:00 pm</T>
      </Phone>
    ),
  },
  review: {
    bg: SAND,
    label: "Document processing",
    draw: (
      <>
        <Box x={30} y={34} w={104} h={152} r={6} f="#fff" />
        <T x={42} y={54} s={10} w={700}>INVOICE</T>
        <Text x={42} y={64} w={70} />
        <rect x={38} y={88} width={88} height={18} rx={3} fill="none" stroke={BLUE} strokeWidth={2} />
        <T x={44} y={100} s={8.5}>12 Dec 2026</T>
        <rect x={38} y={114} width={88} height={18} rx={3} fill="none" stroke={AMBER} strokeWidth={2} />
        <T x={44} y={126} s={8.5}>Rs 48,?50</T>
        <Text x={42} y={144} w={76} n={3} />
        <path d="M142 108h22m-6-6 6 6-6 6" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Box x={174} y={48} w={120} h={122} r={8} f="#fff" />
        {[["Date", "12 Dec", GREEN, "99% sure"], ["Supplier", "Noor Traders", GREEN, "97% sure"], ["Total", "Rs 48,350?", "#9a4b00", "Ask a person"]].map(([k, v, c, n], i) => (
          <g key={k}>
            <T x={186} y={67 + i * 36} s={7.5} c={MUTED}>{k}</T>
            <T x={186} y={79 + i * 36} s={9.5} w={600}>{v}</T>
            <T x={284} y={67 + i * 36} s={7.5} w={600} c={c} a="end">{n}</T>
          </g>
        ))}
      </>
    ),
  },
  forecast: {
    bg: MINT,
    label: "Forecast",
    draw: (
      <Win url="forecast.app">
        <T x={50} y={72} s={12} w={700}>Next 30 days</T>
        <T x={270} y={72} s={9} w={600} c={GREEN} a="end">+18% demand</T>
        <path d="M166 86v112" stroke={LINE} strokeDasharray="3 4" />
        <path d="M166 142l28-10 26-20 26-6 26-20v44l-26 10-26 2-26 12-28-12z" fill="#dcdcfc" />
        <path d="M50 176l22-14 20 8 24-22 22 10 28-16" stroke={INK} strokeWidth={2.6} fill="none" strokeLinejoin="round" />
        <path d="M166 142l28 0 26-10 26-6 26-14" stroke={BLUE} strokeWidth={2.6} fill="none" strokeDasharray="5 4" />
        <circle cx={166} cy={142} r={4.5} fill={AMBER} stroke={INK} strokeWidth={1.5} />
        <T x={50} y={210} s={8} c={MUTED}>Sales so far</T>
        <T x={270} y={210} s={8} c={MUTED} a="end">What to stock</T>
      </Win>
    ),
  },
  monitor: {
    bg: CLAY,
    label: "Quality monitor",
    draw: (
      <Win url="monitor.app">
        {[["Good answers", "94%"], ["Cost each", "Rs 1.2"], ["Speed", "1.8 s"]].map(([k, v], i) => (
          <g key={k}>
            <Box x={50 + i * 75} y={62} w={70} h={42} r={6} f={SOFT} />
            <T x={58 + i * 75} y={77} s={7.5} c="#52657a">{k}</T>
            <T x={58 + i * 75} y={94} s={13} w={700}>{v}</T>
          </g>
        ))}
        <path d="M50 140l24-6 24 4 24-8 24 3 24 26 24 4 24-20 28-6" stroke={BLUE} strokeWidth={2.6} fill="none" strokeLinejoin="round" />
        <circle cx={194} cy={163} r={5} fill={RED} />
        <Box x={50} y={180} w={220} h={24} r={6} f="#fbe3da" />
        <T x={60} y={195} s={8.5} w={600} c="#9b2c14">Answers dropped after Tuesday&apos;s update</T>
      </Win>
    ),
  },
  booking: {
    bg: SKY,
    label: "Booking platform",
    draw: (
      <Win url="glow-salon.book.app">
        <T x={50} y={72} s={12} w={700}>Pick a time</T>
        {["Mon", "Tue", "Wed", "Thu"].map((d, i) => (
          <g key={d}>
            <T x={63 + i * 36} y={90} s={8} c={MUTED} a="middle">{d}</T>
            {[0, 1, 2, 3].map((r) => {
              const taken = (i * 3 + r * 2) % 5 === 0
              const on = i === 2 && r === 1
              return <Box key={r} x={48 + i * 36} y={97 + r * 26} w={30} h={20} r={4} f={on ? BLUE : taken ? SOFT : "#fff"} s={on ? BLUE : taken ? undefined : LINE} />
            })}
          </g>
        ))}
        <T x={135} y={137} s={7.5} w={600} c="#fff" a="middle">11:30</T>
        <Box x={198} y={62} w={76} h={136} r={7} f={SOFT} />
        <T x={207} y={80} s={9} w={600}>Haircut</T>
        <T x={207} y={93} s={8} c="#52657a">Wed, 11:30</T>
        <T x={207} y={122} s={8} c="#52657a">Deposit</T>
        <T x={207} y={136} s={12} w={700}>Rs 500</T>
        <Box x={207} y={166} w={58} h={20} f={BLUE} />
        <T x={236} y={179} s={8.5} w={600} c="#fff" a="middle">Book</T>
      </Win>
    ),
  },
  lms: {
    bg: SAND,
    label: "Learning platform",
    draw: (
      <Win url="classhub.app">
        <Box x={50} y={62} w={140} h={80} r={6} f={INK} />
        <circle cx={120} cy={99} r={15} fill="#fff" />
        <path d="M116 91l12 8-12 8z" fill={INK} />
        <Box x={58} y={131} w={124} h={4} r={2} f="#46586c" />
        <Box x={58} y={131} w={78} h={4} r={2} f={AMBER} />
        <T x={50} y={160} s={11} w={700}>Lesson 6: Roles</T>
        <Text x={50} y={168} w={130} />
        <T x={204} y={74} s={8.5} w={600}>Your course</T>
        {[1, 1, 1, 0, 0].map((d, i) => (
          <g key={i}>
            <circle cx={210} cy={90 + i * 20} r={5.5} fill={d ? GREEN : "#fff"} stroke={d ? GREEN : MUTED} strokeWidth={1.4} />
            <Box x={222} y={88 + i * 20} w={46 - (i % 2) * 10} h={4} r={2} f={LINE} />
          </g>
        ))}
        <Box x={204} y={186} w={66} h={18} f={MINT} />
        <T x={237} y={198} s={8} w={600} c="#0b6b4c" a="middle">Marked 91</T>
      </Win>
    ),
  },
  workspace: {
    bg: MINT,
    label: "Live workspace",
    draw: (
      <Win url="team.app">
        {["Plan", "Doing", "Done"].map((c, i) => (
          <g key={c}>
            <Box x={46 + i * 77} y={60} w={72} h={160} r={6} f={SOFT} />
            <T x={54 + i * 77} y={75} s={8.5} w={600}>{c}</T>
            {Array.from({ length: [3, 2, 2][i]! }, (_, r) => (
              <g key={r}>
                <Box x={52 + i * 77} y={83 + r * 42} w={60} h={36} r={5} f="#fff" />
                <Text x={59 + i * 77} y={91 + r * 42} w={44} />
                <circle cx={104 + i * 77} cy={112 + r * 42} r={4} fill={[AMBER, BLUE, GREEN, RED][(i + r) % 4]} />
              </g>
            ))}
          </g>
        ))}
        <path d="M168 116l3 14 4-5 7 0z" fill={RED} />
        <Box x={176} y={130} w={32} h={14} f={RED} />
        <T x={192} y={140} s={7.5} w={600} c="#fff" a="middle">Bilal</T>
        <path d="M92 164l3 14 4-5 7 0z" fill={BLUE} />
        <Box x={100} y={178} w={30} h={14} f={BLUE} />
        <T x={115} y={188} s={7.5} w={600} c="#fff" a="middle">Sana</T>
      </Win>
    ),
  },
  market: {
    bg: CLAY,
    label: "Marketplace",
    draw: (
      <Win url="bazaar.app">
        <Box x={50} y={60} w={220} h={24} r={12} f="#fff" s={BLUE} />
        <path d="M63 66l1.6 4.4L69 72l-4.4 1.6L63 78l-1.6-4.4L57 72l4.4-1.6z" fill={BLUE} />
        <T x={76} y={75.5} s={8.5}>a quiet gift for a new mother, under 3,000</T>
        {[[SAND, AMBER, "Cotton throw", "2,400"], [MINT, GREEN, "Herbal tea set", "1,850"], [SKY, BLUE, "Night lamp", "2,900"]].map(([b, c, n, p], i) => (
          <g key={n}>
            <Box x={50 + i * 75} y={96} w={70} h={60} r={6} f={b} />
            {i === 0 && <path d="M66 116h38v24q-19 8-38 0z" fill={c} />}
            {i === 1 && <path d="M144 118h28v14a10 10 0 0 1-10 10h-8a10 10 0 0 1-10-10zM172 121h5a5 5 0 0 1 0 10h-5" fill={c} />}
            {i === 2 && <path d="M222 136l8-24h14l8 24zM236 136v10M228 147h16" fill={c} stroke={c} strokeWidth={2.5} />}
            <T x={50 + i * 75} y={169} s={8.5} w={600}>{n}</T>
            <T x={50 + i * 75} y={181} s={8.5} c="#52657a">{`Rs ${p}`}</T>
          </g>
        ))}
        <Box x={50} y={190} w={220} h={18} f={SOFT} />
        <T x={58} y={202} s={8}>Order 1042: with the rider, arriving today</T>
      </Win>
    ),
  },
  analytics: {
    bg: SKY,
    label: "Live dashboard",
    draw: (
      <>
        <Box x={34} y={28} w={252} h={192} r={10} f={INK} />
        <T x={50} y={52} s={12} w={700} c="#fff">Overview</T>
        <circle cx={246} cy={48} r={3.5} fill="#3ddc97" />
        <T x={254} y={51} s={8} c="#cfe0f1">Live</T>
        {[["New customers", "128"], ["Cost each", "Rs 210"], ["Sales", "Rs 4.1 lakh"]].map(([k, v], i) => (
          <g key={k}>
            <Box x={50 + i * 75} y={64} w={70} h={40} r={6} f="#1c2f44" />
            <T x={58 + i * 75} y={78} s={7} c="#a9bed4">{k}</T>
            <T x={58 + i * 75} y={95} s={11} w={700} c="#fff">{v}</T>
          </g>
        ))}
        <path d="M50 190l30-18 28 8 30-30 28 12 32-34 36 10 36-24v76H50z" fill="#4b48f2" opacity={0.35} />
        <path d="M50 190l30-18 28 8 30-30 28 12 32-34 36 10 36-24" stroke="#8f8dff" strokeWidth={2.8} fill="none" strokeLinejoin="round" />
        <circle cx={198} cy={128} r={5} fill={AMBER} />
      </>
    ),
  },
  stream: {
    bg: MINT,
    label: "AI chat",
    draw: (
      <Win url="assistant.app">
        <Box x={132} y={62} w={138} h={24} r={9} f={BLUE} />
        <T x={142} y={77} s={8.5} c="#fff">Which one suits dry skin?</T>
        <path d="M58 98l2.2 6 6 2.2-6 2.2-2.2 6-2.2-6-6-2.2 6-2.2z" fill={BLUE} />
        <T x={74} y={108} s={9.5}>The almond cream. It has no</T>
        <T x={74} y={122} s={9.5}>perfume, and most buyers with</T>
        <T x={74} y={136} s={9.5}>dry skin</T>
        <Box x={114} y={128} w={6} h={10} r={1} f={INK} />
        {["Product page", "48 reviews"].map((t, i) => (
          <g key={t}>
            <Box x={74 + i * 74} y={148} w={68} h={18} f={SAND} />
            <T x={108 + i * 74} y={160} s={8} w={600} a="middle">{t}</T>
          </g>
        ))}
        <Box x={50} y={184} w={220} h={24} r={12} f="#fff" s={LINE} />
        <T x={64} y={199} s={8.5} c={MUTED}>Ask a follow-up</T>
        <circle cx={257} cy={196} r={8.5} fill={INK} />
        <Box x={254} y={193} w={6} h={6} r={1} f="#fff" />
      </Win>
    ),
  },
  system: {
    bg: SAND,
    label: "Component library",
    draw: (
      <Win url="components.app">
        <Box x={34} y={50} w={64} h={170} r={0} f={SOFT} />
        {["Button", "Input", "Dialog", "Table"].map((n, i) => <T key={n} x={46} y={72 + i * 18} s={8.5} w={i ? 500 : 700} c={i ? "#52657a" : BLUE}>{n}</T>)}
        <T x={112} y={74} s={12} w={700}>Button</T>
        <Box x={112} y={84} w={76} h={54} r={6} f="#fff" s={LINE} />
        <Box x={122} y={101} w={56} h={20} f={BLUE} />
        <T x={150} y={114} s={8.5} w={600} c="#fff" a="middle">Save</T>
        <Box x={196} y={84} w={76} h={54} r={6} f={INK} />
        <Box x={206} y={101} w={56} h={20} f="#8f8dff" />
        <T x={234} y={114} s={8.5} w={600} a="middle">Save</T>
        {["Keyboard works", "Contrast passes", "Tested"].map((t, i) => (
          <g key={t}>
            <circle cx={118} cy={157 + i * 18} r={5.5} fill={GREEN} />
            <path d={`M115.5 ${157 + i * 18}l2 2 3.5-4`} stroke="#fff" strokeWidth={1.5} fill="none" />
            <T x={130} y={160 + i * 18} s={8.5}>{t}</T>
          </g>
        ))}
      </Win>
    ),
  },
  members: {
    bg: SKY,
    label: "Membership site",
    draw: (
      <Win url="members.site">
        <T x={50} y={74} s={13} w={700}>Welcome back, Hina</T>
        <T x={270} y={74} s={8.5} w={600} c={GREEN} a="end">Member</T>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Box x={50 + i * 75} y={86} w={70} h={56} r={6} f={[BLUE, AMBER, SOFT][i]} />
            {i < 2 ? (
              <path d={`M${80 + i * 75} 105l14 9-14 9z`} fill={i ? INK : "#fff"} />
            ) : (
              <>
                <Box x={225} y={112} w={20} h={15} r={3} f={MUTED} />
                <path d="M229 112v-4a6 6 0 0 1 12 0v4" stroke={MUTED} strokeWidth={2.5} fill="none" />
              </>
            )}
            <T x={50 + i * 75} y={156} s={8.5} w={600}>{["Lesson 1", "Lesson 2", "Next week"][i]}</T>
          </g>
        ))}
        <Box x={50} y={168} w={220} h={36} r={6} f={SOFT} />
        <T x={60} y={183} s={8.5} w={600}>Workbook.pdf</T>
        <T x={60} y={195} s={8} c="#52657a">Members only</T>
        <Box x={206} y={177} w={56} h={18} f={INK} />
        <T x={234} y={189} s={8} w={600} c="#fff" a="middle">Download</T>
      </Win>
    ),
  },
  plugin: {
    bg: CLAY,
    label: "Plugin",
    draw: (
      <>
        <Box x={30} y={36} w={150} h={150} r={9} f={INK} />
        <T x={44} y={56} s={8} c="#9fb3c8">closed-days.php</T>
        {[["w-1", 44, 60, "#8f8dff"], ["w-2", 54, 84, AMBER], ["w-3", 54, 66, "#9fb3c8"], ["w-4", 64, 74, "#3ddc97"], ["w-5", 64, 48, "#9fb3c8"], ["w-6", 54, 70, AMBER], ["w-7", 44, 30, "#8f8dff"]].map(([k, x, w, c], i) => <Box key={k} x={x as number} y={70 + i * 15} w={w as number} h={6} r={3} f={c as string} />)}
        <Box x={150} y={84} w={142} h={104} r={9} f="#fff" />
        <T x={164} y={104} s={10} w={700}>Closed days</T>
        <T x={164} y={118} s={8} c="#52657a">Stop bookings on holidays</T>
        <Box x={164} y={130} w={72} h={20} f="#fff" s={LINE} />
        <T x={172} y={143} s={8.5}>25 December</T>
        <Box x={246} y={132} w={32} h={16} r={8} f={GREEN} />
        <circle cx={270} cy={140} r={6} fill="#fff" />
        <T x={164} y={172} s={8.5} w={600} c={GREEN}>Working on your site</T>
      </>
    ),
  },
  funnel: {
    bg: SAND,
    label: "Sales funnel",
    draw: (
      <>
        {[["Saw the ad", "12,400", 252, BLUE], ["Opened the page", "1,860", 204, "#6a68f5"], ["Messaged us", "310", 156, INK], ["Bought", "74", 108, GREEN]].map(([k, v, w, c], i) => (
          <g key={k}>
            <Box x={160 - (w as number) / 2} y={28 + i * 42} w={w as number} h={36} r={7} f={c as string} />
            <T x={160} y={42 + i * 42} s={8} c="#fff" a="middle">{k}</T>
            <T x={160} y={57 + i * 42} s={12} w={700} c="#fff" a="middle">{v}</T>
          </g>
        ))}
        <T x={160} y={209} s={9.5} w={600} a="middle">One new customer costs Rs 210</T>
      </>
    ),
  },
  aisearch: {
    bg: MINT,
    label: "Search and AI answers",
    draw: (
      <>
        <Box x={28} y={36} w={128} h={150} r={9} f="#fff" />
        <Box x={38} y={46} w={108} h={18} r={9} f={SOFT} />
        <T x={48} y={58} s={8}>best dentist gulberg</T>
        <Box x={36} y={74} w={112} h={40} r={5} f={SAND} />
        <T x={42} y={88} s={9} w={600} c={BLUE}>City Dental Clinic</T>
        <T x={42} y={101} s={8} c="#52657a">First result</T>
        <Text x={42} y={126} w={92} />
        <Text x={42} y={152} w={98} />
        <Box x={166} y={36} w={126} h={150} r={9} f="#fff" />
        <Box x={194} y={48} w={88} h={20} r={8} f={BLUE} />
        <T x={202} y={61} s={7.5} c="#fff">Who should I see?</T>
        <T x={176} y={88} s={8.5}>People often name</T>
        <Box x={174} y={95} w={92} h={16} r={3} f={SAND} />
        <T x={178} y={106} s={9} w={700}>City Dental Clinic</T>
        <T x={176} y={124} s={8.5}>for gentle care and</T>
        <T x={176} y={137} s={8.5}>clear prices.</T>
        <Box x={176} y={152} w={76} h={16} f={SOFT} />
        <T x={214} y={163} s={7.5} w={600} a="middle">Source: their site</T>
      </>
    ),
  },
  content: {
    bg: CLAY,
    label: "Content engine",
    draw: (
      <>
        <Box x={24} y={66} w={108} h={74} r={8} f={INK} />
        <circle cx={78} cy={103} r={15} fill={AMBER} />
        <path d="M74 95l12 8-12 8z" fill={INK} />
        <T x={78} y={158} s={9} w={600} a="middle">One 20-minute video</T>
        <path d="M138 103h20m-6-6 6 6-6 6" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {Array.from({ length: 12 }, (_, i) => <Box key={i} x={172 + (i % 4) * 31} y={36 + Math.floor(i / 4) * 47} w={26} h={40} r={5} f={[BLUE, "#fff", AMBER, GREEN, "#fff", RED, "#fff", BLUE, AMBER, "#fff", GREEN, "#fff"][i]} />)}
        {[1, 4, 6, 9, 11].map((i) => <Text key={i} x={176 + (i % 4) * 31} y={46 + Math.floor(i / 4) * 47} w={18} n={3} gap={8} />)}
        <T x={232} y={194} s={9} w={600} a="middle">A month of posts</T>
      </>
    ),
  },
  flow: {
    bg: SKY,
    label: "Automation flow",
    draw: (
      <>
        <path d="M160 58v18M160 108v14M160 122H86v14M160 122h74v14" stroke={INK} strokeWidth={2} fill="none" />
        <Box x={106} y={28} w={108} h={30} r={8} f={INK} />
        <T x={160} y={47} s={9.5} w={600} c="#fff" a="middle">New lead arrives</T>
        <Box x={92} y={76} w={136} h={32} r={8} f="#fff" />
        <T x={160} y={96} s={9.5} a="middle">Did they reply in a day?</T>
        <T x={96} y={118} s={8.5} w={600} c={GREEN}>Yes</T>
        <T x={214} y={118} s={8.5} w={600} c="#9a4b00">No</T>
        <Box x={34} y={136} w={104} h={50} r={8} f={GREEN} />
        <T x={86} y={157} s={9.5} w={600} c="#fff" a="middle">Call them</T>
        <T x={86} y={172} s={8.5} c="#fff" a="middle">Sana, today</T>
        <Box x={182} y={136} w={104} h={50} r={8} f={AMBER} />
        <T x={234} y={157} s={9.5} w={600} a="middle">Send a follow-up</T>
        <T x={234} y={172} s={8.5} a="middle">Wait 2 days</T>
      </>
    ),
  },
  delivery: {
    bg: MINT,
    label: "Live delivery",
    draw: (
      <Phone>
        <Box x={104} y={22} w={112} h={130} r={14} f="#dfeadf" />
        <path d="M104 74h112M150 22v130M104 118l112-34" stroke="#fff" strokeWidth={8} />
        <path d="M122 128l28-9V74h44V48" stroke={BLUE} strokeWidth={4} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={122} cy={128} r={6} fill={INK} />
        <path d="M194 52c-6-7-9-10-9-15a9 9 0 0 1 18 0c0 5-3 8-9 15z" fill={RED} />
        <circle cx={150} cy={88} r={9} fill={AMBER} stroke="#fff" strokeWidth={3} />
        <path d="M104 140h112v80H104z" fill="#fff" />
        <T x={114} y={160} s={13} w={700}>6 min away</T>
        <T x={114} y={174} s={8.5} c="#52657a">Usman is on the way</T>
        <Box x={114} y={183} w={92} h={5} r={2.5} f={SOFT} />
        <Box x={114} y={183} w={62} h={5} r={2.5} f={GREEN} />
        <Box x={114} y={196} w={44} h={18} f={INK} />
        <T x={136} y={208} s={8.5} w={600} c="#fff" a="middle">Call</T>
      </Phone>
    ),
  },
  appointment: {
    bg: SAND,
    label: "Appointments app",
    draw: (
      <Phone>
        <T x={114} y={48} s={12} w={700}>Dr Amna Malik</T>
        <T x={114} y={61} s={8.5} c="#52657a">Skin specialist</T>
        {["12", "13", "14", "15"].map((d, i) => (
          <g key={d}>
            <Box x={114 + i * 24} y={72} w={20} h={28} r={6} f={i === 1 ? BLUE : SOFT} />
            <T x={124 + i * 24} y={90} s={9.5} w={600} c={i === 1 ? "#fff" : INK} a="middle">{d}</T>
          </g>
        ))}
        {["4:00", "4:30", "5:00", "5:30"].map((t, i) => (
          <g key={t}>
            <Box x={114 + (i % 2) * 48} y={110 + Math.floor(i / 2) * 25} w={44} h={20} f={i === 2 ? INK : "#fff"} s={i === 2 ? INK : LINE} />
            <T x={136 + (i % 2) * 48} y={123.5 + Math.floor(i / 2) * 25} s={8.5} c={i === 2 ? "#fff" : INK} a="middle">{t}</T>
          </g>
        ))}
        <Box x={114} y={168} w={92} h={22} r={7} f={GREEN} />
        <T x={160} y={182} s={8.5} w={600} c="#fff" a="middle">Reminder is set</T>
      </Phone>
    ),
  },
  listing: {
    bg: CLAY,
    label: "Marketplace app",
    draw: (
      <Phone>
        <Box x={104} y={22} w={112} h={82} r={14} f={AMBER} />
        <circle cx={138} cy={80} r={15} fill="none" stroke={INK} strokeWidth={3.5} />
        <circle cx={184} cy={80} r={15} fill="none" stroke={INK} strokeWidth={3.5} />
        <path d="M138 80l14-24h22l10 24M152 56l10 24h-24M162 80l12-24M148 52h9M172 50h9" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M104 100h112v24H104z" fill="#fff" />
        <T x={114} y={119} s={12} w={700}>Rs 18,000</T>
        <T x={208} y={119} s={8} c="#52657a" a="end">2 km</T>
        <Box x={112} y={132} w={74} h={20} r={8} f={SOFT} />
        <T x={119} y={145} s={8}>Is it still for sale?</T>
        <Box x={132} y={158} w={76} h={20} r={8} f={BLUE} />
        <T x={139} y={171} s={8} c="#fff">Yes. Meet at 5?</T>
        <Box x={112} y={184} w={96} h={22} r={7} f={MINT} />
        <T x={160} y={198} s={8} w={600} c="#0b6b4c" a="middle">Public meeting point set</T>
      </Phone>
    ),
  },
  receipt: {
    bg: SKY,
    label: "Receipt scanner",
    draw: (
      <Phone>
        <Box x={104} y={22} w={112} h={112} r={14} f={INK} />
        <path d="M134 40h52v80l-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5-6.5 5z" fill="#fff" />
        <T x={160} y={54} s={6.5} w={700} a="middle">METRO MART</T>
        <Text x={142} y={62} w={36} n={4} gap={8} />
        <T x={160} y={106} s={9} w={700} a="middle">Rs 3,460</T>
        <path d="M122 46v-10h10M198 46v-10h-10M122 112v10h10M198 112v10h-10" stroke={AMBER} strokeWidth={3} fill="none" strokeLinecap="round" />
        <path d="M104 130h112v90H104z" fill="#fff" />
        <T x={114} y={150} s={11} w={700}>Groceries</T>
        <T x={206} y={150} s={11} w={700} a="end">3,460</T>
        <T x={114} y={163} s={8} c="#52657a">Read from your photo</T>
        <Box x={114} y={174} w={92} h={6} r={3} f={SOFT} />
        <Box x={114} y={174} w={66} h={6} r={3} f={BLUE} />
        <T x={114} y={194} s={8} c="#52657a">72% of this month</T>
      </Phone>
    ),
  },
  bank: {
    bg: MINT,
    label: "Banking app",
    draw: (
      <Phone>
        <T x={114} y={48} s={8.5} c="#52657a">You are sending</T>
        <T x={114} y={68} s={19} w={700}>Rs 5,000</T>
        <Box x={114} y={80} w={92} h={34} r={7} f={SOFT} />
        <circle cx={128} cy={97} r={8} fill={AMBER} />
        <T x={142} y={95} s={9} w={600}>Abbu</T>
        <T x={142} y={106} s={7.5} c="#52657a">Ends in 4471</T>
        <Box x={114} y={122} w={92} h={36} r={7} f={SAND} />
        <T x={122} y={136} s={8} w={600}>Check the name.</T>
        <T x={122} y={149} s={8}>Sent 3 times before</T>
        <Box x={114} y={168} w={92} h={24} r={12} f={GREEN} />
        <circle cx={127} cy={180} r={9} fill="#fff" />
        <T x={168} y={183} s={8.5} w={600} c="#fff" a="middle">Slide to send</T>
        <T x={160} y={208} s={8} c="#52657a" a="middle">Undo for 10 seconds</T>
      </Phone>
    ),
  },
  saas: {
    bg: SKY,
    label: "Subscription platform",
    draw: (
      <Win url="yourproduct.app/settings">
        <T x={50} y={72} s={12} w={700}>Team and billing</T>
        {[["Ayesha", "Owner", BLUE], ["Bilal", "Editor", GREEN], ["Sana", "Viewer", AMBER]].map(([n, r, c], i) => (
          <g key={n}>
            <circle cx={58} cy={91 + i * 24} r={7.5} fill={c} />
            <T x={72} y={94 + i * 24} s={9}>{n}</T>
            <T x={146} y={94 + i * 24} s={8.5} c="#52657a" a="end">{r}</T>
          </g>
        ))}
        <Box x={50} y={160} w={96} h={20} f="#fff" s={LINE} />
        <T x={98} y={173} s={8.5} w={600} a="middle">Invite someone</T>
        <Box x={160} y={62} w={112} h={128} r={8} f={INK} />
        <T x={172} y={82} s={9} c="#cfe0f1">Growth plan</T>
        <T x={172} y={104} s={16} w={700} c="#fff">Rs 6,500</T>
        <T x={172} y={117} s={8} c="#cfe0f1">per month</T>
        <Box x={172} y={128} w={88} h={5} r={2.5} f="#33465a" />
        <Box x={172} y={128} w={54} h={5} r={2.5} f={AMBER} />
        <T x={172} y={146} s={8} c="#cfe0f1">6 of 10 seats used</T>
        <Box x={172} y={158} w={88} h={20} f="#fff" />
        <T x={216} y={171} s={8.5} w={600} a="middle">Change plan</T>
      </Win>
    ),
  },
  pipeline: {
    bg: SAND,
    label: "Release pipeline",
    draw: (
      <>
        <Box x={26} y={42} w={268} h={136} r={10} f="#fff" />
        <T x={42} y={64} s={11} w={700}>Release 128</T>
        <T x={278} y={64} s={8.5} w={600} c={GREEN} a="end">Live 2 minutes ago</T>
        <path d="M64 98h192" stroke={GREEN} strokeWidth={3} />
        {["Review", "Tests", "Deploy", "Watch"].map((n, i) => (
          <g key={n}>
            <circle cx={64 + i * 64} cy={98} r={13} fill={i === 3 ? AMBER : GREEN} />
            {i < 3 ? <path d={`M${58.5 + i * 64} 98l4 4 7-8`} stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" /> : <circle cx={256} cy={98} r={4} fill={INK} />}
            <T x={64 + i * 64} y={124} s={9} a="middle">{n}</T>
          </g>
        ))}
        <Box x={42} y={138} w={236} h={26} r={6} f={SOFT} />
        <T x={52} y={154} s={8.5}>412 tests passed</T>
        <T x={268} y={154} s={8.5} w={600} c={BLUE} a="end">Go back to 127</T>
      </>
    ),
  },
  crm: {
    bg: CLAY,
    label: "Client pipeline",
    draw: (
      <Win url="pipeline.app">
        <T x={50} y={72} s={12} w={700}>Write to these this week</T>
        {[["Dental clinic, Gulberg", "New branch opens in March", "92"], ["Furniture brand, DHA", "Hiring for online sales", "86"], ["Travel agency, Johar Town", "Site has no booking form", "79"]].map(([n, r, v], i) => (
          <g key={n}>
            <Box x={50} y={82 + i * 42} w={220} h={36} r={6} f="#fff" s={LINE} />
            <T x={60} y={97 + i * 42} s={9} w={600}>{n}</T>
            <T x={60} y={109 + i * 42} s={8} c="#52657a">{r}</T>
            <circle cx={250} cy={100 + i * 42} r={12} fill={[GREEN, GREEN, AMBER][i]} />
            <T x={250} y={103.5 + i * 42} s={9} w={700} c={i === 2 ? INK : "#fff"} a="middle">{v}</T>
          </g>
        ))}
      </Win>
    ),
  },
  brand: {
    bg: MINT,
    label: "Brand kit",
    draw: (
      <>
        <Box x={34} y={30} w={122} h={104} r={9} f={INK} />
        <path d="M95 52c22 12 24 40 0 60-24-20-22-48 0-60z" fill={GREEN} />
        <path d="M95 62v48" stroke="#fff" strokeWidth={2} />
        <Box x={166} y={30} w={120} h={104} r={9} f="#fff" />
        <T x={180} y={78} s={38} w={700}>Aa</T>
        <T x={180} y={102} s={9}>Headings are bold</T>
        <T x={180} y={116} s={9} c={MUTED}>Text is calm</T>
        {[INK, GREEN, AMBER, CLAY].map((c, i) => <Box key={c} x={34 + i * 64.5} y={144} w={58.5} h={50} r={8} f={c} />)}
      </>
    ),
  },  proposal: {
    bg: SAND,
    label: "Proposal",
    draw: (
      <>
        <g transform="rotate(5 190 120)">
          <Box x={128} y={30} w={134} h={190} r={5} f="#f6e3b8" />
        </g>
        <Box x={76} y={24} w={150} h={196} r={5} f="#fff" />
        <T x={92} y={50} s={14} w={700}>Proposal</T>
        {["The problem", "Our plan", "Price"].map((h, i) => (
          <g key={h}>
            <T x={92} y={74 + i * 36} s={9} w={600} c={BLUE}>{h}</T>
            <Text x={92} y={80 + i * 36} w={116} />
          </g>
        ))}
        <path d="M92 196c10-16 14 8 22-4s10 6 22-4" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
        <path d="M92 204h60" stroke={MUTED} />
      </>
    ),
  },}

/** Drawings an admin can choose from, with their names. */
export const PROJECT_ART_OPTIONS = Object.entries(ART).map(([value, a]) => ({ value, label: a.label }))

/** A drawing of a project. It is decoration: the title and description next to it say the same. */
export function ProjectArt({ art, className }: { art: string; className?: string }) {
  const a = ART[art] ?? ART.website!
  return (
    <svg viewBox="0 0 320 220" className={className} style={{ backgroundColor: a.bg }} aria-hidden focusable="false" preserveAspectRatio="xMidYMid slice">
      {a.draw}
    </svg>
  )
}
