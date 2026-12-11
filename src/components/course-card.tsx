import { HugeiconsIcon } from "@hugeicons/react"
import {
  Shield01Icon,
  NetworkIcon,
  Globe02Icon,
  CodeIcon,
  ServerStack01Icon,
  Target01Icon,
  Key01Icon,
  CloudIcon,
  Layers01Icon,
  File01Icon,
  LockIcon,
  Radar01Icon,
  Briefcase01Icon,
  CheckmarkCircle02Icon,
} from "@hugeicons/core-free-icons"
import { CATS, courseDesc } from "@/lib/data"
import {
  useProgress,
  coursePct,
  courseStatus,
  diffLabel,
  type Course,
} from "@/lib/store"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export const CAT_ICON: Record<string, any> = {
  CORE: Shield01Icon,
  NETWORK: NetworkIcon,
  WEB: Globe02Icon,
  APPSEC: CodeIcon,
  SYSTEMS: ServerStack01Icon,
  ASSESS: Target01Icon,
  IDENTITY: Key01Icon,
  CLOUD: CloudIcon,
  ARCH: Layers01Icon,
  GRC: File01Icon,
  CRYPTO: LockIcon,
  DEFENSE: Radar01Icon,
  CAREER: Briefcase01Icon,
}

export function CatIcon({ cat, className }: { cat: string; className?: string }) {
  return (
    <HugeiconsIcon
      icon={CAT_ICON[cat] || Shield01Icon}
      strokeWidth={2}
      className={className}
      style={{ color: CATS[cat][1] }}
    />
  )
}

export function coverStyle(cat: string) {
  return {
    background: `color-mix(in srgb, ${CATS[cat][1]} 12%, white)`,
  } as React.CSSProperties
}

/* Ilustrasi cover per kategori: SVG lokal digambar per topik kategori
   (jaringan, browser, kunci, terminal, awan, monitor, dan seterusnya),
   warna aksen mengikuti kategori, posisi dekorasi bervariasi per course. */
function CoverScene({ cat, c }: { cat: string; c: string }) {
  const ink = "#334155"
  const soft = "#ffffff"
  const sw = 5
  switch (cat) {
    case "NETWORK":
      return (
        <g stroke={ink} strokeWidth={sw} strokeLinecap="round">
          <path d="M200 82 L112 44 M200 82 L288 40 M200 82 L104 122 M200 82 L296 120 M112 44 L288 40" fill="none" opacity=".45" />
          <circle cx="200" cy="82" r="17" fill={c} stroke="none" />
          <circle cx="112" cy="44" r="12" fill={soft} />
          <circle cx="288" cy="40" r="12" fill={soft} />
          <circle cx="104" cy="122" r="12" fill={soft} />
          <circle cx="296" cy="120" r="12" fill={soft} />
          <circle cx="200" cy="82" r="6" fill={soft} stroke="none" />
        </g>
      )
    case "WEB":
      return (
        <g stroke={ink} strokeWidth={sw} strokeLinecap="round">
          <rect x="118" y="30" width="164" height="104" rx="12" fill={soft} />
          <path d="M118 56 H282" fill="none" />
          <circle cx="134" cy="43" r="4" fill={c} stroke="none" />
          <circle cx="150" cy="43" r="4" fill={ink} stroke="none" opacity=".35" />
          <rect x="172" y="37" width="92" height="12" rx="6" fill="none" opacity=".45" />
          <circle cx="200" cy="95" r="24" fill="none" stroke={c} />
          <path d="M176 95 H224 M200 71 C188 84 188 106 200 119 C212 106 212 84 200 71" fill="none" stroke={c} />
        </g>
      )
    case "APPSEC":
      return (
        <g stroke={ink} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
          <rect x="116" y="30" width="168" height="104" rx="12" fill={soft} />
          <path d="M116 56 H284" fill="none" />
          <circle cx="132" cy="43" r="4" fill={c} stroke="none" />
          <path d="M168 78 L146 94 L168 110 M232 78 L254 94 L232 110" fill="none" stroke={c} strokeWidth="7" />
          <path d="M210 74 L192 114" fill="none" />
        </g>
      )
    case "SYSTEMS":
      return (
        <g stroke={ink} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
          <rect x="112" y="34" width="176" height="96" rx="12" fill={ink} stroke="none" />
          <path d="M134 62 L152 76 L134 90" fill="none" stroke={c} strokeWidth="6" />
          <path d="M162 92 H206" stroke={soft} />
          <path d="M134 108 H176" stroke={soft} opacity=".5" />
          <circle cx="262" cy="52" r="5" fill={c} stroke="none" />
        </g>
      )
    case "ASSESS":
      return (
        <g stroke={ink} strokeWidth={sw} strokeLinecap="round">
          <circle cx="188" cy="82" r="48" fill={soft} />
          <circle cx="188" cy="82" r="32" fill="none" stroke={c} />
          <circle cx="188" cy="82" r="16" fill="none" />
          <circle cx="188" cy="82" r="6" fill={c} stroke="none" />
          <path d="M188 82 L252 34" stroke={c} strokeWidth="7" />
          <path d="M252 34 L236 36 M252 34 L250 50" fill="none" stroke={c} />
        </g>
      )
    case "IDENTITY":
      return (
        <g stroke={ink} strokeWidth={sw} strokeLinecap="round" fill="none">
          <rect x="128" y="34" width="144" height="96" rx="12" fill={soft} />
          <circle cx="168" cy="72" r="15" stroke={c} />
          <path d="M146 112 C152 96 184 96 190 112" stroke={c} />
          <path d="M208 62 H250 M208 82 H250 M208 102 H234" opacity=".5" />
        </g>
      )
    case "CLOUD":
      return (
        <g stroke={ink} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
          <path d="M148 104 a26 26 0 1 1 6-51 a34 34 0 0 1 64 8 a24 24 0 0 1 30 43 Z" fill={soft} />
          <path d="M200 104 V126 M168 126 H232" fill="none" stroke={c} />
          <rect x="150" y="126" width="34" height="14" rx="4" fill={c} stroke="none" />
          <rect x="216" y="126" width="34" height="14" rx="4" fill={ink} stroke="none" opacity=".55" />
        </g>
      )
    case "ARCH":
      return (
        <g stroke={ink} strokeWidth={sw} strokeLinejoin="round">
          <path d="M200 30 L282 62 L200 94 L118 62 Z" fill={c} stroke="none" opacity=".85" />
          <path d="M118 88 L200 120 L282 88 L282 106 L200 138 L118 106 Z" fill={soft} />
          <path d="M118 62 V88 M282 62 V88" fill="none" opacity=".45" />
        </g>
      )
    case "GRC":
      return (
        <g stroke={ink} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
          <path d="M156 26 H226 L252 52 V136 H156 Z" fill={soft} />
          <path d="M226 26 V52 H252" fill="none" />
          <path d="M174 76 H234 M174 96 H234" opacity=".45" fill="none" />
          <circle cx="232" cy="118" r="17" fill={c} stroke="none" />
          <path d="M224 118 L230 124 L241 111" fill="none" stroke={soft} />
        </g>
      )
    case "CRYPTO":
      return (
        <g stroke={ink} strokeWidth={sw} strokeLinecap="round">
          <rect x="152" y="74" width="96" height="62" rx="12" fill={c} stroke="none" />
          <path d="M172 74 V58 a28 28 0 0 1 56 0 V74" fill="none" strokeWidth="8" />
          <circle cx="200" cy="100" r="9" fill={soft} stroke="none" />
          <path d="M200 106 V120" stroke={soft} strokeWidth="7" />
        </g>
      )
    case "DEFENSE":
      return (
        <g stroke={ink} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
          <rect x="112" y="32" width="176" height="96" rx="12" fill={soft} />
          <path d="M128 84 H156 L168 58 L186 108 L198 84 H272" fill="none" stroke={c} strokeWidth="6" />
          <path d="M176 146 H224 M200 128 V146" fill="none" />
        </g>
      )
    case "CAREER":
      return (
        <g stroke={ink} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
          <path d="M116 132 H164 V106 H212 V80 H260 V54" fill="none" strokeWidth="7" />
          <path d="M260 54 V26" stroke={c} strokeWidth="6" />
          <path d="M260 26 L292 34 L260 44 Z" fill={c} stroke="none" />
          <circle cx="140" cy="118" r="6" fill={c} stroke="none" />
          <circle cx="188" cy="92" r="6" fill={c} stroke="none" />
          <circle cx="236" cy="66" r="6" fill={c} stroke="none" />
        </g>
      )
    default:
      return (
        <g stroke={ink} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
          <path d="M200 28 L252 46 V84 C252 114 230 132 200 142 C170 132 148 114 148 84 V46 Z" fill={soft} />
          <path d="M178 84 L194 100 L226 66" fill="none" stroke={c} strokeWidth="8" />
        </g>
      )
  }
}

export function CourseCover({
  course,
  className,
}: {
  course: Course
  className?: string
}) {
  const color = CATS[course.cat][1]
  const shift = (course.id % 5) * 18
  return (
    <svg
      viewBox="0 0 400 160"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={`Ilustrasi kategori ${CATS[course.cat][0]} untuk ${course.title}`}
      className={className}
      style={coverStyle(course.cat)}
    >
      <g fill={color} opacity=".16">
        {[0, 1, 2, 3, 4, 5].map((r) =>
          [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((col) => (
            <circle
              key={`${r}-${col}`}
              cx={24 + col * 40 + (r % 2 ? shift : 0)}
              cy={18 + r * 26}
              r="3"
            />
          ))
        )}
      </g>
      <circle cx={56 + shift} cy="34" r="26" fill={color} opacity=".14" />
      <circle cx={352 - shift} cy="132" r="34" fill={color} opacity=".12" />
      <CoverScene cat={course.cat} c={color} />
    </svg>
  )
}

export function StatusBadge({ course }: { course: Course }) {
  const { state } = useProgress()
  const st = courseStatus(state, course)
  if (st === "selesai")
    return (
      <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
        <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
        Selesai
      </Badge>
    )
  if (st === "berjalan")
    return <Badge variant="secondary">Berjalan {coursePct(state, course)}%</Badge>
  return <Badge variant="outline">Belum mulai</Badge>
}

export function CourseCard({ course }: { course: Course }) {
  const { state } = useProgress()
  const pct = coursePct(state, course)
  const st = courseStatus(state, course)
  return (
    <Card className="overflow-hidden py-0 transition-shadow hover:shadow-md">
      <CourseCover course={course} className="block aspect-[5/2] w-full" />
      <CardContent className="flex flex-1 flex-col px-5 py-4">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">
            <span
              className="size-2 rounded-full"
              style={{ background: CATS[course.cat][1] }}
            />
            {CATS[course.cat][0]}
          </Badge>
          <Badge variant="outline">{diffLabel(course.diff)}</Badge>
        </div>
        <h3 className="mt-3 leading-snug font-semibold">
          <a href={`#/course/${course.id}`} className="hover:underline">
            {course.title}
          </a>
        </h3>
        <p className="mt-1.5 line-clamp-3 text-sm text-muted-foreground">
          {courseDesc(course)}
        </p>
        <Progress value={pct} className="mt-4" aria-label="Progress course" />
        <p className="mt-2 text-xs text-muted-foreground">
          {course.topics.length} lesson . Challenge {course.challenge} . Final
          6 soal . {pct}%
        </p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <StatusBadge course={course} />
          <Button asChild size="sm" variant={st === "selesai" ? "outline" : "default"}>
            <a href={`#/course/${course.id}`}>
              {st === "selesai" ? "Ulangi" : st === "berjalan" ? "Lanjutkan" : "Lihat course"}
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
