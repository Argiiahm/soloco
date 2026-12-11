import { cn } from "@/lib/utils"
import type { BeGroup } from "@/lib/backend-data"

/* Ilustrasi cover jalur Backend: satu adegan SVG lokal per course,
   digambar sesuai topiknya (browser dan server untuk HTTP, tabel dan
   relasi untuk SQL, karakter gopher gaya sendiri untuk Go, blok modul
   merah untuk NestJS, container untuk Docker, dan seterusnya).
   Warna datar khas topik, label kode kecil, tanpa gradasi atau glow. */

const INK = "#1e293b"
const WHITE = "#ffffff"
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace"

const TITLE: Record<string, string> = {
  "web-http": "Cara Kerja Web dan HTTP",
  "git-terminal": "Git dan Terminal",
  "database-sql": "Database dan SQL dari Nol",
  "desain-rest-api": "Desain REST API",
  "go-dari-nol": "Go dari Nol",
  "go-lanjutan": "Go Lanjutan dan Concurrency",
  "go-gin-api": "HTTP API dengan Gin",
  "go-database": "Database dengan Go",
  "go-auth": "Auth dan Keamanan API Go",
  "go-testing": "Testing Go",
  "go-arsitektur": "Arsitektur Go",
  "go-proyek-akhir": "Proyek Akhir Go",
  "typescript-dari-nol": "TypeScript dari Nol",
  "node-dasar": "Node.js Dasar",
  "nestjs-dari-nol": "NestJS dari Nol",
  "nestjs-database": "NestJS Database dan Prisma",
  "nestjs-auth": "Auth NestJS",
  "nestjs-testing": "Testing NestJS",
  "nestjs-arsitektur": "Arsitektur NestJS",
  "nestjs-proyek-akhir": "Proyek Akhir NestJS",
  "database-lanjutan-redis": "Database Lanjutan dan Redis",
  "docker-dari-nol": "Docker dari Nol",
  "cicd-github-actions": "CI/CD GitHub Actions",
  "deploy-observability": "Deploy dan Observability",
  "microservices-queue": "Microservices dan Message Queue",
  "system-design": "System Design untuk Backend",
}

const BG: Record<string, string> = {
  "web-http": "#e3f0fd",
  "git-terminal": "#fdeee3",
  "database-sql": "#e6f4ea",
  "desain-rest-api": "#e8eafd",
  "go-dari-nol": "#e0f5fb",
  "go-lanjutan": "#e0f5fb",
  "go-gin-api": "#dff3f7",
  "go-database": "#e2f2ee",
  "go-auth": "#e0f0f7",
  "go-testing": "#e6f6ec",
  "go-arsitektur": "#e3eefb",
  "go-proyek-akhir": "#fdf3d8",
  "typescript-dari-nol": "#e3ecfb",
  "node-dasar": "#e9f6e3",
  "nestjs-dari-nol": "#fde8ec",
  "nestjs-database": "#f3eafd",
  "nestjs-auth": "#fde8ec",
  "nestjs-testing": "#e6f6ec",
  "nestjs-arsitektur": "#fdeef0",
  "nestjs-proyek-akhir": "#fdf3d8",
  "database-lanjutan-redis": "#fde9e4",
  "docker-dari-nol": "#e1f0fd",
  "cicd-github-actions": "#e8f1e4",
  "deploy-observability": "#e6eafd",
  "microservices-queue": "#f3eafd",
  "system-design": "#e3eefb",
}

function Chip({
  x,
  y,
  w,
  text,
  fill = INK,
  color = WHITE,
}: {
  x: number
  y: number
  w: number
  text: string
  fill?: string
  color?: string
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={22} rx={11} fill={fill} />
      <text
        x={x + w / 2}
        y={y + 15}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={11.5}
        fontWeight={700}
        fill={color}
      >
        {text}
      </text>
    </g>
  )
}

function CodeLines({
  x,
  y,
  widths,
  color,
  gap = 13,
}: {
  x: number
  y: number
  widths: number[]
  color: string
  gap?: number
}) {
  return (
    <g fill={color}>
      {widths.map((w, i) => (
        <rect
          key={i}
          x={x + (i % 2) * 10}
          y={y + i * gap}
          width={w}
          height={6}
          rx={3}
          opacity={i === 0 ? 1 : 0.45}
        />
      ))}
    </g>
  )
}

function Cylinder({
  x,
  y,
  w = 74,
  h = 92,
  fill,
}: {
  x: number
  y: number
  w?: number
  h?: number
  fill: string
}) {
  const rx = w / 2
  const ry = 13
  return (
    <g stroke={INK} strokeWidth={4}>
      <path
        d={`M${x} ${y + ry} V${y + h - ry} A${rx} ${ry} 0 0 0 ${x + w} ${y + h - ry} V${y + ry}`}
        fill={fill}
      />
      <ellipse cx={x + rx} cy={y + ry} rx={rx} ry={ry} fill={WHITE} />
      <path
        d={`M${x} ${y + h / 2} A${rx} ${ry} 0 0 0 ${x + w} ${y + h / 2}`}
        fill="none"
        opacity={0.45}
      />
    </g>
  )
}

/* Karakter gopher gaya sendiri: badan cyan membulat, telinga kecil,
   gigi depan. Bukan logo resmi Go. */
function Gopher({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={-34} cy={-38} r={13} fill="#00add8" stroke={INK} strokeWidth={4} />
      <circle cx={34} cy={-38} r={13} fill="#00add8" stroke={INK} strokeWidth={4} />
      <circle cx={-34} cy={-38} r={5} fill="#bdeef9" />
      <circle cx={34} cy={-38} r={5} fill="#bdeef9" />
      <ellipse cx={0} cy={0} rx={52} ry={56} fill="#5dc9e2" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={26} rx={30} ry={26} fill="#e8f9fd" />
      <circle cx={-19} cy={-16} r={10} fill={WHITE} stroke={INK} strokeWidth={3.5} />
      <circle cx={19} cy={-16} r={10} fill={WHITE} stroke={INK} strokeWidth={3.5} />
      <circle cx={-17} cy={-14} r={4.5} fill={INK} />
      <circle cx={21} cy={-14} r={4.5} fill={INK} />
      <ellipse cx={0} cy={2} rx={8} ry={6} fill="#f2a7bb" stroke={INK} strokeWidth={3} />
      <rect x={-11} y={10} width={10} height={14} rx={2} fill={WHITE} stroke={INK} strokeWidth={3} />
      <rect x={1} y={10} width={10} height={14} rx={2} fill={WHITE} stroke={INK} strokeWidth={3} />
      <path d="M-52 18 q-18 6 -14 22 M52 18 q18 6 14 22" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    </g>
  )
}

function Checklist({ x, y, accent }: { x: number; y: number; accent: string }) {
  return (
    <g>
      <rect x={x} y={y} width={118} height={112} rx={12} fill={WHITE} stroke={INK} strokeWidth={4} />
      <rect x={x + 38} y={y - 10} width={42} height={20} rx={8} fill={accent} stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx={x + 26} cy={y + 34 + i * 30} r={10} fill="#16a34a" />
          <path
            d={`M${x + 21} ${y + 34 + i * 30} l4 4 l7 -8`}
            fill="none"
            stroke={WHITE}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x={x + 46} y={y + 30 + i * 30} width={i === 1 ? 42 : 56} height={7} rx={3.5} fill={INK} opacity={0.35} />
        </g>
      ))}
    </g>
  )
}

function Layers({ x, y, labels, colors }: { x: number; y: number; labels: string[]; colors: string[] }) {
  return (
    <g fontFamily={MONO} fontSize={12} fontWeight={700}>
      {labels.map((label, i) => (
        <g key={label}>
          <rect
            x={x + i * 14}
            y={y + i * 34}
            width={196}
            height={28}
            rx={9}
            fill={colors[i]}
            stroke={INK}
            strokeWidth={4}
          />
          <text x={x + i * 14 + 98} y={y + i * 34 + 19} textAnchor="middle" fill={WHITE}>
            {label}
          </text>
        </g>
      ))}
    </g>
  )
}

function ModuleBlocks({ x, y }: { x: number; y: number }) {
  const block = (bx: number, by: number, label: string, fill: string) => (
    <g key={label}>
      <rect x={bx} y={by} width={104} height={40} rx={10} fill={fill} stroke={INK} strokeWidth={4} />
      <text x={bx + 52} y={by + 25} textAnchor="middle" fontFamily={MONO} fontSize={12} fontWeight={700} fill={WHITE}>
        {label}
      </text>
    </g>
  )
  return (
    <g>
      <path d={`M${x + 52} ${y + 40} V${y + 58} M${x + 52} ${y + 58} H${x + 156} M${x + 156} ${y + 58} V${y + 40}`} fill="none" stroke={INK} strokeWidth={4} />
      {block(x, y, "controller", "#e0234e")}
      {block(x + 104, y, "service", "#f2547d")}
      {block(x + 52, y + 58, "module", INK)}
    </g>
  )
}

function Scene({ slug }: { slug: string }) {
  switch (slug) {
    case "web-http":
      return (
        <g>
          <rect x={36} y={34} width={150} height={96} rx={12} fill={WHITE} stroke={INK} strokeWidth={4} />
          <path d="M36 60 H186" stroke={INK} strokeWidth={4} />
          <circle cx={52} cy={47} r={4.5} fill="#e0234e" />
          <circle cx={68} cy={47} r={4.5} fill="#f59e0b" />
          <circle cx={84} cy={47} r={4.5} fill="#16a34a" />
          <rect x={100} y={41} width={72} height={12} rx={6} fill="#dbeafe" />
          <CodeLines x={54} y={74} widths={[104, 78, 92]} color="#1a73e8" />
          <path d="M196 62 H252 M242 52 l12 10 l-12 10" fill="none" stroke="#1a73e8" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M254 104 H198 M208 94 l-12 10 l12 10" fill="none" stroke="#16a34a" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <rect x={264} y={34} width={100} height={96} rx={12} fill={INK} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={278} y={50 + i * 28} width={72} height={18} rx={5} fill="#334155" />
              <circle cx={290} cy={59 + i * 28} r={4} fill={i === 1 ? "#f59e0b" : "#4ade80"} />
            </g>
          ))}
          <Chip x={188} y={30} w={74} text="GET /api" fill="#1a73e8" />
          <Chip x={188} y={116} w={74} text="200 OK" fill="#16a34a" />
        </g>
      )
    case "git-terminal":
      return (
        <g>
          <rect x={34} y={30} width={196} height={104} rx={12} fill={INK} />
          <circle cx={52} cy={46} r={4.5} fill="#e0234e" />
          <circle cx={68} cy={46} r={4.5} fill="#f59e0b" />
          <circle cx={84} cy={46} r={4.5} fill="#4ade80" />
          <text x={50} y={82} fontFamily={MONO} fontSize={14} fontWeight={700} fill="#4ade80">$ git commit</text>
          <text x={50} y={106} fontFamily={MONO} fontSize={13} fill="#cbd5e1">$ git push</text>
          <rect x={142} y={98} width={10} height={16} fill={WHITE} />
          <path d="M286 126 V44 M286 92 C286 66 330 74 330 48" fill="none" stroke="#f05033" strokeWidth={5} strokeLinecap="round" />
          <circle cx={286} cy={126} r={10} fill={WHITE} stroke="#f05033" strokeWidth={5} />
          <circle cx={286} cy={92} r={10} fill="#f05033" stroke={INK} strokeWidth={3.5} />
          <circle cx={286} cy={44} r={10} fill={WHITE} stroke="#f05033" strokeWidth={5} />
          <circle cx={330} cy={44} r={10} fill="#f59e0b" stroke={INK} strokeWidth={3.5} />
          <Chip x={292} y={104} w={76} text="main" fill="#f05033" />
        </g>
      )
    case "database-sql":
      return (
        <g>
          <rect x={36} y={34} width={176} height={96} rx={12} fill={WHITE} stroke={INK} strokeWidth={4} />
          <path d="M36 62 H212 M36 88 H212 M36 112 H212 M96 34 V130 M154 34 V130" stroke="#94a3b8" strokeWidth={3} />
          <rect x={36} y={34} width={176} height={28} rx={12} fill="#16a34a" />
          <rect x={36} y={50} width={176} height={12} fill="#16a34a" />
          <text x={52} y={53} fontFamily={MONO} fontSize={12} fontWeight={700} fill={WHITE}>id</text>
          <text x={108} y={53} fontFamily={MONO} fontSize={12} fontWeight={700} fill={WHITE}>nama</text>
          <text x={164} y={53} fontFamily={MONO} fontSize={12} fontWeight={700} fill={WHITE}>harga</text>
          <circle cx={66} cy={75} r={5} fill="#16a34a" />
          <rect x={108} y={71} width={34} height={7} rx={3.5} fill={INK} opacity={0.4} />
          <rect x={166} y={71} width={34} height={7} rx={3.5} fill={INK} opacity={0.4} />
          <circle cx={66} cy={100} r={5} fill="#f59e0b" />
          <rect x={108} y={96} width={28} height={7} rx={3.5} fill={INK} opacity={0.4} />
          <rect x={166} y={96} width={28} height={7} rx={3.5} fill={INK} opacity={0.4} />
          <path d="M212 82 H248" stroke={INK} strokeWidth={4} strokeDasharray="2 7" strokeLinecap="round" />
          <Cylinder x={256} y={34} fill="#bbf7d0" />
          <Chip x={238} y={122} w={112} text="SELECT * JOIN" fill="#15803d" />
        </g>
      )
    case "desain-rest-api": {
      const rows: [string, string, string][] = [
        ["GET", "/produk", "#16a34a"],
        ["POST", "/produk", "#1a73e8"],
        ["PATCH", "/produk/7", "#f59e0b"],
        ["DELETE", "/produk/7", "#e0234e"],
      ]
      return (
        <g fontFamily={MONO} fontWeight={700}>
          {rows.map(([m, p, c], i) => (
            <g key={m}>
              <rect x={40} y={26 + i * 30} width={196} height={24} rx={8} fill={WHITE} stroke={INK} strokeWidth={3.5} />
              <rect x={40} y={26 + i * 30} width={64} height={24} rx={8} fill={c} />
              <text x={72} y={42 + i * 30} textAnchor="middle" fontSize={11.5} fill={WHITE}>{m}</text>
              <text x={116} y={42 + i * 30} fontSize={12.5} fill={INK}>{p}</text>
            </g>
          ))}
          <rect x={256} y={34} width={108} height={92} rx={12} fill={INK} />
          <text x={272} y={60} fontSize={13} fill="#fbbf24">{"{ \"id\": 7,"}</text>
          <text x={286} y={82} fontSize={13} fill="#cbd5e1">"nama": "Kopi"</text>
          <text x={272} y={104} fontSize={13} fill="#fbbf24">{"}"}</text>
        </g>
      )
    }
    case "go-dari-nol":
      return (
        <g>
          <Gopher x={128} y={84} s={0.92} />
          <rect x={216} y={36} width={148} height={88} rx={12} fill={WHITE} stroke={INK} strokeWidth={4} />
          <text x={232} y={62} fontFamily={MONO} fontSize={13} fontWeight={700} fill="#007d9c">func main() {"{"}</text>
          <CodeLines x={246} y={76} widths={[88, 64]} color="#00add8" />
          <text x={232} y={112} fontFamily={MONO} fontSize={13} fontWeight={700} fill="#007d9c">{"}"}</text>
          <Chip x={238} y={122} w={104} text="go run ." fill="#007d9c" />
        </g>
      )
    case "go-lanjutan":
      return (
        <g>
          {[36, 80, 124].map((cy, i) => (
            <g key={cy}>
              <circle cx={84} cy={cy} r={21} fill={["#5dc9e2", "#00add8", "#007d9c"][i]} stroke={INK} strokeWidth={4} />
              <text x={84} y={cy + 5} textAnchor="middle" fontFamily={MONO} fontSize={12} fontWeight={700} fill={WHITE}>go</text>
              <path d={`M108 ${cy} C150 ${cy} 156 80 196 80`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
            </g>
          ))}
          <rect x={198} y={58} width={92} height={44} rx={22} fill={WHITE} stroke={INK} strokeWidth={4} />
          <circle cx={224} cy={80} r={9} fill="#f59e0b" stroke={INK} strokeWidth={3} />
          <circle cx={248} cy={80} r={9} fill="#16a34a" stroke={INK} strokeWidth={3} />
          <circle cx={272} cy={80} r={9} fill="#e0234e" stroke={INK} strokeWidth={3} />
          <path d="M292 80 H330 M320 70 l12 10 l-12 10" fill="none" stroke="#007d9c" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <Chip x={196} y={116} w={128} text="chan Produk" fill="#007d9c" />
        </g>
      )
    case "go-gin-api":
      return (
        <g>
          <rect x={44} y={40} width={128} height={80} rx={14} fill="#007d9c" stroke={INK} strokeWidth={4} />
          <text x={108} y={76} textAnchor="middle" fontFamily={MONO} fontSize={21} fontWeight={700} fill={WHITE}>Gin</text>
          <text x={108} y={98} textAnchor="middle" fontFamily={MONO} fontSize={11.5} fill="#bdeef9">router</text>
          {[
            [48, "GET /produk"],
            [82, "POST /produk"],
            [116, "GET /produk/:id"],
          ].map(([y, label]) => (
            <g key={label as string}>
              <path d={`M174 ${y} H206`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
              <rect x={208} y={(y as number) - 13} width={152} height={26} rx={9} fill={WHITE} stroke={INK} strokeWidth={3.5} />
              <text x={222} y={(y as number) + 4} fontFamily={MONO} fontSize={12} fontWeight={700} fill={INK}>{label}</text>
            </g>
          ))}
          <path d="M60 132 h44 M84 140 h52" stroke="#f59e0b" strokeWidth={5} strokeLinecap="round" />
        </g>
      )
    case "go-database":
      return (
        <g>
          <Gopher x={104} y={86} s={0.78} />
          <path d="M162 70 H226 M162 96 H226" stroke={INK} strokeWidth={4} strokeDasharray="2 7" strokeLinecap="round" />
          <Cylinder x={238} y={30} w={86} h={100} fill="#a7e8d8" />
          <Chip x={196} y={122} w={150} text="WHERE id = $1" fill="#0f766e" />
        </g>
      )
    case "go-auth":
    case "nestjs-auth": {
      const accent = slug === "go-auth" ? "#007d9c" : "#e0234e"
      return (
        <g>
          <path d="M118 24 l52 18 v38 c0 34 -22 54 -52 66 c-30 -12 -52 -32 -52 -66 V42 Z" fill={accent} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <rect x={96} y={76} width={44} height={34} rx={8} fill={WHITE} stroke={INK} strokeWidth={4} />
          <path d="M106 76 v-10 a12 12 0 0 1 24 0 v10" fill="none" stroke={WHITE} strokeWidth={6} />
          <circle cx={118} cy={90} r={6} fill={INK} />
          <path d="M118 94 v8" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <rect x={196} y={42} width={164} height={76} rx={12} fill={WHITE} stroke={INK} strokeWidth={4} />
          <text x={214} y={68} fontFamily={MONO} fontSize={12.5} fontWeight={700} fill={INK}>Authorization:</text>
          <text x={214} y={90} fontFamily={MONO} fontSize={12.5} fill={accent}>Bearer eyJhbG...</text>
          <Chip x={214} y={122} w={104} text="JWT 15m" fill={accent} />
        </g>
      )
    }
    case "go-testing":
    case "nestjs-testing":
      return (
        <g>
          <Checklist x={62} y={30} accent={slug === "go-testing" ? "#007d9c" : "#e0234e"} />
          <rect x={212} y={44} width={148} height={72} rx={12} fill={INK} />
          <text x={230} y={74} fontFamily={MONO} fontSize={14} fontWeight={700} fill="#4ade80">
            {slug === "go-testing" ? "$ go test ./..." : "$ npm test"}
          </text>
          <text x={230} y={98} fontFamily={MONO} fontSize={13} fill="#cbd5e1">PASS  ok</text>
          <Chip x={228} y={122} w={116} text="coverage 86%" fill="#15803d" />
        </g>
      )
    case "go-arsitektur":
      return (
        <g>
          <Layers x={56} y={28} labels={["handler  Gin", "service  bisnis", "repository  SQL"]} colors={["#00add8", "#007d9c", INK]} />
          <path d="M330 40 V116 M320 104 l10 14 l10 -14" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          <Chip x={288} y={124} w={88} text="DI manual" fill="#007d9c" />
        </g>
      )
    case "go-proyek-akhir":
    case "nestjs-proyek-akhir": {
      const accent = slug.startsWith("go") ? "#007d9c" : "#e0234e"
      return (
        <g>
          <rect x={52} y={40} width={150} height={92} rx={12} fill={WHITE} stroke={INK} strokeWidth={4} />
          <path d="M52 64 H202" stroke={INK} strokeWidth={4} />
          <circle cx={68} cy={52} r={4.5} fill={accent} />
          <CodeLines x={70} y={80} widths={[104, 78, 92]} color={accent} />
          <Cylinder x={232} y={58} w={62} h={74} fill="#fde68a" />
          <path d="M322 132 V44" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <path d="M322 44 h44 l-11 13 l11 13 h-44 Z" fill="#f59e0b" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <Chip x={88} y={122} w={132} text="API siap deploy" fill={accent} />
        </g>
      )
    }
    case "typescript-dari-nol":
      return (
        <g>
          <rect x={52} y={28} width={104} height={104} rx={16} fill="#3178c6" stroke={INK} strokeWidth={4} />
          <text x={140} y={118} textAnchor="end" fontFamily={MONO} fontSize={44} fontWeight={700} fill={WHITE}>TS</text>
          <rect x={184} y={36} width={176} height={88} rx={12} fill={WHITE} stroke={INK} strokeWidth={4} />
          <text x={200} y={62} fontFamily={MONO} fontSize={12.5} fontWeight={700} fill="#3178c6">interface Produk {"{"}</text>
          <text x={214} y={84} fontFamily={MONO} fontSize={12.5} fill={INK}>nama: string</text>
          <text x={214} y={104} fontFamily={MONO} fontSize={12.5} fill={INK}>harga: number</text>
        </g>
      )
    case "node-dasar":
      return (
        <g>
          <path d="M200 26 a54 54 0 1 1 -38 16" fill="none" stroke="#3c873a" strokeWidth={6} strokeLinecap="round" />
          <path d="M150 26 l14 18 l-22 2 Z" fill="#3c873a" />
          <path d="M200 48 l38 22 v44 l-38 22 l-38 -22 V70 Z" fill="#68a063" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <text x={200} y={100} textAnchor="middle" fontFamily={MONO} fontSize={15} fontWeight={700} fill={WHITE}>Node</text>
          <Chip x={40} y={44} w={92} text="event loop" fill="#3c873a" />
          <Chip x={268} y={44} w={92} text="fs  http" fill={INK} />
          <Chip x={268} y={108} w={92} text="npm run dev" fill="#3c873a" />
          <Chip x={40} y={108} w={92} text="async await" fill={INK} />
        </g>
      )
    case "nestjs-dari-nol":
      return (
        <g>
          <ModuleBlocks x={96} y={28} />
          <Chip x={152} y={126} w={96} text="@Module()" fill="#e0234e" />
        </g>
      )
    case "nestjs-database":
      return (
        <g>
          <rect x={48} y={48} width={116} height={64} rx={12} fill="#e0234e" stroke={INK} strokeWidth={4} />
          <text x={106} y={76} textAnchor="middle" fontFamily={MONO} fontSize={13} fontWeight={700} fill={WHITE}>NestJS</text>
          <text x={106} y={96} textAnchor="middle" fontFamily={MONO} fontSize={11.5} fill="#fecdd3">service</text>
          <path d="M166 80 H214 M202 70 l14 10 l-14 10" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M262 34 l34 62 h-68 Z" fill="#5a67d8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <Cylinder x={310} y={52} w={58} h={72} fill="#c7d2fe" />
          <Chip x={196} y={122} w={140} text="prisma.produk" fill="#4338ca" />
        </g>
      )
    case "nestjs-arsitektur":
      return (
        <g>
          <ModuleBlocks x={52} y={28} />
          <circle cx={322} cy={72} r={38} fill="none" stroke="#e0234e" strokeWidth={6} strokeDasharray="10 8" strokeLinecap="round" />
          <circle cx={322} cy={72} r={13} fill={INK} />
          <Chip x={272} y={122} w={104} text="interceptor" fill="#e0234e" />
        </g>
      )
    case "database-lanjutan-redis":
      return (
        <g>
          <Cylinder x={58} y={34} w={92} h={100} fill="#fecaca" />
          <path d="M196 34 l-26 46 h20 l-14 42 l44 -56 h-22 l18 -32 Z" fill="#f59e0b" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <rect x={238} y={44} width={118} height={72} rx={12} fill={WHITE} stroke={INK} strokeWidth={4} />
          <text x={254} y={70} fontFamily={MONO} fontSize={12.5} fontWeight={700} fill="#dc2626">cache hit</text>
          <CodeLines x={254} y={84} widths={[82, 58]} color="#dc2626" />
          <Chip x={238} y={122} w={118} text="Redis  TTL 60s" fill="#dc2626" />
        </g>
      )
    case "docker-dari-nol":
      return (
        <g>
          <path d="M200 18 V44 M132 44 H268" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          {[
            [64, 92, "#2496ed", "api"],
            [160, 92, "#0db7ed", "db"],
            [256, 92, "#1d63ed", "redis"],
            [112, 48, "#38bdf8", "web"],
            [208, 48, "#0284c7", "worker"],
          ].map(([x, y, fill, label]) => (
            <g key={label as string}>
              <rect x={x as number} y={y as number} width={84} height={40} rx={7} fill={fill as string} stroke={INK} strokeWidth={4} />
              <path d={`M${(x as number) + 18} ${y} V${(y as number) + 40} M${(x as number) + 42} ${y} V${(y as number) + 40} M${(x as number) + 66} ${y} V${(y as number) + 40}`} stroke={WHITE} strokeWidth={3} opacity={0.55} />
              <text x={(x as number) + 42} y={(y as number) + 25} textAnchor="middle" fontFamily={MONO} fontSize={12} fontWeight={700} fill={WHITE}>{label}</text>
            </g>
          ))}
          <path d="M44 140 q28 -12 56 0 q28 12 56 0 q28 -12 56 0 q28 12 56 0 q28 -12 56 0" fill="none" stroke="#0284c7" strokeWidth={5} strokeLinecap="round" />
        </g>
      )
    case "cicd-github-actions": {
      const steps: [number, string][] = [
        [84, "test"],
        [200, "build"],
        [316, "deploy"],
      ]
      return (
        <g>
          <path d="M84 80 H316" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          {steps.map(([cx, label], i) => (
            <g key={label}>
              <circle cx={cx} cy={80} r={30} fill={i === 2 ? "#16a34a" : WHITE} stroke={INK} strokeWidth={4} />
              <path d={`M${cx - 11} 80 l8 8 l15 -17`} fill="none" stroke={i === 2 ? WHITE : "#16a34a"} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
              <text x={cx} y={132} textAnchor="middle" fontFamily={MONO} fontSize={13} fontWeight={700} fill={INK}>{label}</text>
            </g>
          ))}
          <Chip x={140} y={22} w={120} text="git push" fill={INK} />
        </g>
      )
    }
    case "deploy-observability":
      return (
        <g>
          <rect x={44} y={38} width={104} height={88} rx={12} fill={INK} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={58} y={54 + i * 26} width={76} height={17} rx={5} fill="#334155" />
              <circle cx={69} cy={62 + i * 26} r={4} fill="#4ade80" />
            </g>
          ))}
          <rect x={176} y={30} width={184} height={100} rx={12} fill={WHITE} stroke={INK} strokeWidth={4} />
          <path d="M194 106 L232 78 L262 92 L300 52 L342 64" fill="none" stroke="#6d28d9" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          {[[232, 78], [300, 52]].map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r={6} fill="#f59e0b" stroke={INK} strokeWidth={3} />
          ))}
          <path d="M194 116 H342" stroke="#cbd5e1" strokeWidth={3} />
          <Chip x={216} y={122} w={128} text="log  metrics" fill="#6d28d9" />
        </g>
      )
    case "microservices-queue":
      return (
        <g fontFamily={MONO} fontWeight={700}>
          {[
            [36, 34, "auth", "#e0234e"],
            [36, 96, "produk", "#007d9c"],
            [292, 34, "pesanan", "#6d28d9"],
            [292, 96, "email", "#f59e0b"],
          ].map(([x, y, label, fill]) => (
            <g key={label as string}>
              <rect x={x as number} y={y as number} width={80} height={36} rx={10} fill={fill as string} stroke={INK} strokeWidth={4} />
              <text x={(x as number) + 40} y={(y as number) + 23} textAnchor="middle" fontSize={12} fill={WHITE}>{label}</text>
            </g>
          ))}
          <rect x={148} y={58} width={104} height={46} rx={12} fill={WHITE} stroke={INK} strokeWidth={4} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={162 + i * 28} y={72} width={22} height={16} rx={3} fill="#ede9fe" stroke={INK} strokeWidth={2.5} />
              <path d={`M${162 + i * 28} 74 l11 8 l11 -8`} fill="none" stroke={INK} strokeWidth={2.5} />
            </g>
          ))}
          <path d="M116 52 L148 70 M116 112 L148 92 M252 70 L292 52 M252 92 L292 112" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <Chip x={152} y={118} w={96} text="queue" fill="#6d28d9" />
        </g>
      )
    case "system-design":
      return (
        <g>
          <circle cx={70} cy={80} r={26} fill={INK} />
          <text x={70} y={86} textAnchor="middle" fontFamily={MONO} fontSize={13} fontWeight={700} fill={WHITE}>LB</text>
          {[38, 80, 122].map((cy, i) => (
            <g key={cy}>
              <path d={`M96 80 C140 80 150 ${cy} 190 ${cy}`} fill="none" stroke={INK} strokeWidth={4} />
              <rect x={192} y={cy - 16} width={76} height={32} rx={9} fill={["#1a73e8", "#007d9c", "#6d28d9"][i]} stroke={INK} strokeWidth={4} />
              <text x={230} y={cy + 5} textAnchor="middle" fontFamily={MONO} fontSize={11.5} fontWeight={700} fill={WHITE}>api-{i + 1}</text>
              <path d={`M268 ${cy} C296 ${cy} 300 80 322 80`} fill="none" stroke={INK} strokeWidth={4} />
            </g>
          ))}
          <Cylinder x={324} y={44} w={56} h={72} fill="#bfdbfe" />
          <Chip x={128} y={130} w={144} text="scale out" fill="#1a73e8" />
        </g>
      )
    default:
      return (
        <g>
          <rect x={116} y={30} width={168} height={104} rx={12} fill={WHITE} stroke={INK} strokeWidth={4} />
          <CodeLines x={140} y={58} widths={[110, 84, 96]} color="#64748b" gap={18} />
        </g>
      )
  }
}

export function BackendCover({
  slug,
  group,
  className,
}: {
  slug: string
  group: BeGroup
  className?: string
}) {
  void group
  const title = TITLE[slug] || "Backend Developer"
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ background: BG[slug] || "#e3eefb" }}
      role="img"
      aria-label={`Ilustrasi cover ${title}`}
    >
      <svg
        viewBox="0 0 400 160"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <circle cx={368} cy={-18} r={62} fill={WHITE} opacity={0.45} />
        <circle cx={18} cy={168} r={52} fill={WHITE} opacity={0.4} />
        <Scene slug={slug} />
      </svg>
    </div>
  )
}

/* Ilustrasi kecil pilihan bahasa: gopher untuk Go, blok TS untuk TypeScript. */
export function LangArt({ lang }: { lang: "go" | "ts" }) {
  return (
    <svg viewBox="0 0 120 84" className="h-16 w-24 shrink-0" role="img" aria-label={lang === "go" ? "Ilustrasi karakter gopher Go" : "Ilustrasi blok kode TypeScript"}>
      {lang === "go" ? (
        <g>
          <circle cx={60} cy={42} r={38} fill="#e0f5fb" />
          <Gopher x={60} y={44} s={0.62} />
        </g>
      ) : (
        <g>
          <rect x={18} y={8} width={68} height={68} rx={13} fill="#3178c6" stroke={INK} strokeWidth={4} />
          <text x={76} y={66} textAnchor="end" fontFamily={MONO} fontSize={30} fontWeight={700} fill={WHITE}>TS</text>
          <rect x={78} y={20} width={36} height={44} rx={8} fill={WHITE} stroke={INK} strokeWidth={3.5} />
          <CodeLines x={86} y={32} widths={[20, 14, 18]} color="#3178c6" gap={11} />
        </g>
      )}
    </svg>
  )
}
