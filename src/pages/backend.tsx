import * as React from "react"
import { toast } from "sonner"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ServerStack01Icon,
  PlayIcon,
  CheckmarkCircle02Icon,
  ArrowRight01Icon,
  LockIcon,
  Award01Icon,
  ExternalLinkIcon,
  CodeIcon,
  Globe02Icon,
  ContainerIcon,
  Certificate01Icon,
  Copy01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons"
import {
  BE_COURSES,
  ROADMAP,
  GROUP_LABEL,
  GROUP_COLOR,
  beCourse,
  type BeCourse,
  type BeGroup,
  type BeLang,
  type RoadmapItem,
} from "@/lib/backend-data"
import {
  useBackend,
  beXP,
  beStreak,
  bePct,
  beStatus,
  beDoneCount,
  beMissions,
  beUnlocked,
  beFinalUnlocked,
  beNext,
  beNextHref,
  beTouchDay,
  beToday,
} from "@/lib/backend-store"
import { rankOf } from "@/lib/store"
import { CodeExercise } from "@/components/code-exercise"
import { BackendDocs } from "@/components/backend-docs"
import { BackendCover, LangArt } from "@/components/backend-cover"
import { BE_CASES } from "@/lib/cases-backend"
import { useCases, casesDoneCount, caseKeyBackend, CASE_XP } from "@/lib/cases"
import { CaseStudyCard } from "@/components/case-study"
import {
  practiceAvailableBackend,
  practiceForBackend,
} from "@/lib/practice-data"
import { practiceKeyBackend, usePractice } from "@/lib/practice"
import {
  PracticeComingSoon,
  PracticeSection,
  Stars,
} from "@/components/practice"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { cn } from "@/lib/utils"

export const GROUP_ICON: Record<BeGroup, any> = {
  fondasi: Globe02Icon,
  go: ServerStack01Icon,
  ts: CodeIcon,
  lanjut: ContainerIcon,
}

function StatusBadgeBe({ course }: { course: BeCourse }) {
  const { be } = useBackend()
  const st = beStatus(be, course)
  if (st === "selesai")
    return (
      <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
        <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
        Selesai
      </Badge>
    )
  if (st === "berjalan")
    return <Badge variant="secondary">Berjalan {bePct(be, course)}%</Badge>
  return <Badge variant="outline">Belum mulai</Badge>
}

export function BackendCard({ course }: { course: BeCourse }) {
  const { be } = useBackend()
  const pct = bePct(be, course)
  const st = beStatus(be, course)
  return (
    <Card className="overflow-hidden py-0 transition-shadow hover:shadow-md">
      <BackendCover
        slug={course.slug}
        group={course.group}
        className="block aspect-[5/2] w-full"
      />
      <CardContent className="flex flex-1 flex-col px-5 py-4">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">
            <span
              className="size-2 rounded-full"
              style={{ background: GROUP_COLOR[course.group] }}
            />
            {GROUP_LABEL[course.group]}
          </Badge>
          <Badge variant="outline">{course.level}</Badge>
          <Badge variant="outline">
            {practiceAvailableBackend(course.slug)
              ? "Praktik 3 langkah"
              : "Praktik menyusul"}
          </Badge>
        </div>
        <h3 className="mt-3 leading-snug font-semibold">
          <a href={`#/course/${course.slug}`} className="hover:underline">
            {course.title}
          </a>
        </h3>
        <p className="mt-1.5 line-clamp-3 text-sm text-muted-foreground">
          {course.desc}
        </p>
        <Progress value={pct} className="mt-4" aria-label="Progress course" />
        <p className="mt-2 text-xs text-muted-foreground">
          {course.lessons.length} lesson .{" "}
          {practiceAvailableBackend(course.slug)
            ? "Praktik bertahap tiap lesson"
            : "Latihan ngoding tiap lesson"}{" "}
          . Ujian praktik . {pct}%
        </p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <StatusBadgeBe course={course} />
          <Button
            asChild
            size="sm"
            variant={st === "selesai" ? "outline" : "default"}
          >
            <a href={`#/course/${course.slug}`}>
              {st === "selesai"
                ? "Ulangi"
                : st === "berjalan"
                  ? "Lanjutkan"
                  : "Lihat course"}
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function SegeraCard({ item }: { item: RoadmapItem }) {
  const Icon = GROUP_ICON[item.group]
  return (
    <Card className="overflow-hidden py-0 opacity-80">
      <BackendCover
        slug={item.slug}
        group={item.group}
        className="block aspect-[5/2] w-full"
      />
      <CardContent className="flex flex-1 flex-col px-5 py-4">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">
            <span
              className="size-2 rounded-full"
              style={{ background: GROUP_COLOR[item.group] }}
            />
            {GROUP_LABEL[item.group]}
          </Badge>
          <Badge variant="outline">{item.level}</Badge>
          <Badge variant="outline">
            <HugeiconsIcon icon={LockIcon} strokeWidth={2} />
            Segera
          </Badge>
        </div>
        <h3 className="mt-3 leading-snug font-semibold">{item.title}</h3>
        <p className="mt-1.5 line-clamp-3 text-sm text-muted-foreground">
          {item.desc}
        </p>
        <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <HugeiconsIcon icon={Icon} strokeWidth={2} className="size-4" />
          Materi sedang dibangun, belum bisa dibuka.
        </p>
      </CardContent>
    </Card>
  )
}

export function LangPicker({ compact = false }: { compact?: boolean }) {
  const { be, updateBe } = useBackend()
  const pick = (lang: BeLang) => {
    updateBe((s) => ({ ...s, lang }))
    toast.success(
      lang === "go" ? "Jalur Go dipilih" : "Jalur TypeScript dipilih",
      {
        description:
          lang === "go"
            ? "Framework lanjutannya Gin, yang umum dipakai di dunia kerja."
            : "Framework lanjutannya NestJS, standar backend TypeScript.",
      }
    )
  }
  const option = (
    lang: BeLang,
    title: string,
    desc: string,
    points: string[]
  ) => {
    const active = be.lang === lang
    return (
      <button
        key={lang}
        type="button"
        onClick={() => pick(lang)}
        aria-pressed={active}
        className={cn(
          "rounded-2xl border bg-card p-5 text-left transition-colors hover:bg-muted/60",
          active && "border-primary ring-1 ring-primary"
        )}
      >
        <span className="flex items-center gap-3">
          <LangArt lang={lang} />
          <span className="text-lg font-semibold">{title}</span>
          {active && (
            <Badge className="ml-auto bg-emerald-600 text-white hover:bg-emerald-600">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
              Terpilih
            </Badge>
          )}
        </span>
        <span className="mt-3 block text-sm leading-relaxed text-muted-foreground">
          {desc}
        </span>
        {!compact && (
          <span className="mt-3 flex flex-col gap-1.5 text-sm">
            {points.map((p) => (
              <span key={p} className="flex gap-2">
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  strokeWidth={2}
                  className="mt-0.5 size-4 shrink-0 text-primary"
                />
                {p}
              </span>
            ))}
          </span>
        )}
      </button>
    )
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {option(
        "go",
        "Go",
        "Bahasa cepat dan sederhana dari Google. Cocok untuk API dan service yang butuh performa, lanjut ke framework Gin.",
        [
          "Go dari Nol sudah bisa dikerjakan",
          "Lanjut: Gin, database, auth, testing",
          "Concurrency bawaan bahasa",
        ]
      )}
      {option(
        "ts",
        "TypeScript",
        "JavaScript bertipe yang dipakai luas di startup dan perusahaan. Lanjut ke Node.js lalu framework NestJS.",
        [
          "TypeScript dari Nol, kode jalan di browser",
          "Lanjut: Node.js, NestJS, Prisma",
          "Satu bahasa untuk frontend dan backend",
        ]
      )}
    </div>
  )
}

function visibleRoadmap(lang: BeLang | null, extraGroup?: string | null) {
  return ROADMAP.filter(
    (r) =>
      r.group === "fondasi" ||
      r.group === "lanjut" ||
      r.group === lang ||
      r.group === extraGroup
  )
}

function Stat({ num, lbl }: { num: string; lbl: string }) {
  return (
    <Card>
      <CardContent className="py-1">
        <div className="text-2xl font-semibold tracking-tight">{num}</div>
        <div className="mt-1 text-sm text-muted-foreground">{lbl}</div>
      </CardContent>
    </Card>
  )
}

export function BackendHomePage() {
  const { be } = useBackend()
  const xp = beXP(be)
  const lessonsDone = Object.keys(be.lessons).length
  const certs = Object.keys(be.certs).length
  const ready = BE_COURSES.filter(
    (c) => c.group === "fondasi" || c.group === be.lang
  )
  const totalLessons = ready.reduce((a, c) => a + c.lessons.length, 0)

  let cont =
    (be.last && beCourse(be.last)) ||
    ready.find((c) => beStatus(be, c) === "berjalan") ||
    ready[0]
  if (cont && !beNext(be, cont)) cont = ready.find((c) => beNext(be, c)) || cont
  const nm = cont ? beNext(be, cont) : null
  const started = lessonsDone > 0

  return (
    <div className="flex flex-col gap-10">
      <section className="grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Badge
            variant="secondary"
            className="mb-4 max-w-full whitespace-normal"
          >
            <HugeiconsIcon icon={ServerStack01Icon} strokeWidth={2} />
            Backend Developer . Go atau TypeScript . Full latihan ngoding
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {started
              ? "Lanjutkan belajar backend"
              : "Belajar backend terdokumentasi, full ngoding"}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Seluruh 26 course dan 208 lesson punya seksi Dokumentasi lengkap
            seperti docs resmi: definisi, sintaks, tabel parameter, contoh dan
            output, error umum, lalu latihan langsung di halaman. Setiap course
            juga punya studi kasus interaktif: masalah nyata, bukti log dan
            data, tahap keputusan, lalu pembahasan lengkap.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#/katalog">
                Lihat roadmap backend
                <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#/course/web-http">Mulai dari fondasi</a>
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Stat
            num={xp.toLocaleString("id-ID")}
            lbl={`Total XP, rank ${rankOf(xp)}`}
          />
          <Stat num={`${lessonsDone} / ${totalLessons}`} lbl="Lesson selesai" />
          <Stat num={`${beStreak(be)} hari`} lbl="Streak belajar" />
          <Stat num={`${certs} sertifikat`} lbl="Course backend selesai" />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold tracking-tight">
          Pilih bahasa pemrogramanmu
        </h2>
        <p className="mt-1 mb-5 text-sm text-muted-foreground">
          Fondasi bersama tetap sama untuk keduanya. Pilihan bisa diganti kapan
          saja, progress fondasi tidak hilang.
        </p>
        <LangPicker />
      </section>

      {nm && cont && (
        <section>
          <h2 className="mb-4 text-xl font-semibold tracking-tight">
            Lanjutkan belajar
          </h2>
          <Card className="overflow-hidden py-0">
            <div className="grid sm:grid-cols-[180px_1fr_auto] sm:items-center">
              <BackendCover
                slug={cont.slug}
                group={cont.group}
                className="block aspect-[5/2] w-full sm:aspect-auto sm:h-full sm:min-h-40"
              />
              <div className="p-5">
                <div className="mb-2 flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    <span
                      className="size-2 rounded-full"
                      style={{ background: GROUP_COLOR[cont.group] }}
                    />
                    {GROUP_LABEL[cont.group]}
                  </Badge>
                  <Badge variant="outline">{cont.level}</Badge>
                </div>
                <h3 className="text-lg font-semibold">{cont.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Berikutnya:{" "}
                  <strong className="text-foreground">{nm.label}</strong>
                </p>
                <Progress
                  value={bePct(be, cont)}
                  className="mt-4 max-w-md"
                  aria-label="Progress course"
                />
                <p className="mt-2 text-sm text-muted-foreground">
                  {beDoneCount(be, cont)} dari {beMissions(cont)} selesai .{" "}
                  {bePct(be, cont)}%
                </p>
              </div>
              <div className="px-5 pb-5 sm:pr-6 sm:pb-0">
                <Button asChild size="lg">
                  <a href={beNextHref(cont, nm)}>
                    <HugeiconsIcon icon={PlayIcon} strokeWidth={2} />
                    Lanjutkan
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </section>
      )}

      <section>
        <h2 className="mb-4 text-xl font-semibold tracking-tight">
          Course yang sudah bisa dikerjakan
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {ready.map((c) => (
            <BackendCard key={c.slug} course={c} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold tracking-tight">
          Roadmap beginner sampai senior
        </h2>
        <p className="mt-1 mb-5 text-sm text-muted-foreground">
          Fondasi bersama, jalur bahasa pilihanmu, lalu lanjutan bersama
          termasuk Docker, CI/CD, deploy, microservices, dan system design.
          Seluruh 26 course sudah jadi dan terdokumentasi.
        </p>
        <div className="flex flex-col gap-6">
          {(["fondasi", be.lang, "lanjut"] as (BeGroup | null)[])
            .filter(Boolean)
            .map((g) => (
              <div key={g as string}>
                <h3 className="mb-3 flex items-center gap-2 font-semibold">
                  <span
                    className="size-2.5 rounded-full"
                    style={{ background: GROUP_COLOR[g as BeGroup] }}
                  />
                  {GROUP_LABEL[g as BeGroup]}
                </h3>
                <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {ROADMAP.filter((r) => r.group === g).map((r, i) => (
                    <li
                      key={r.slug}
                      className="flex items-start gap-3 rounded-xl border bg-card px-4 py-3.5"
                    >
                      <span
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                          r.ready
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {i + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block leading-snug font-medium">
                          {r.ready ? (
                            <a
                              href={`#/course/${r.slug}`}
                              className="hover:underline"
                            >
                              {r.title}
                            </a>
                          ) : (
                            r.title
                          )}
                        </span>
                        <span className="mt-0.5 block text-sm text-muted-foreground">
                          {r.level}
                          {r.ready ? " . Bisa dikerjakan" : " . Segera"}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          {!be.lang && (
            <p className="rounded-xl border border-dashed px-5 py-4 text-sm text-muted-foreground">
              Pilih Go atau TypeScript di atas untuk melihat jalur bahasa pada
              roadmap ini.
            </p>
          )}
        </div>
      </section>
    </div>
  )
}

export function BackendCatalogPage({
  initialGroup,
}: {
  initialGroup?: string
}) {
  const { be } = useBackend()
  const [q, setQ] = React.useState("")
  const [groupFilter, setGroupFilter] = React.useState<string | null>(
    initialGroup || null
  )
  React.useEffect(() => {
    setGroupFilter(initialGroup || null)
  }, [initialGroup])
  const items = visibleRoadmap(be.lang, groupFilter).filter((r) => {
    if (!q) return true
    return `${r.title} ${r.desc} ${GROUP_LABEL[r.group]}`
      .toLowerCase()
      .includes(q.toLowerCase())
  })
  const groups = (["fondasi", "go", "ts", "lanjut"] as BeGroup[]).filter(
    (g) =>
      (g === "fondasi" ||
        g === "lanjut" ||
        g === be.lang ||
        g === groupFilter) &&
      (!groupFilter || g === groupFilter)
  )

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">
        Katalog Backend Developer
      </h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Roadmap lengkap dari beginner sampai senior. Seluruh 26 course sudah
        jadi, 208 lesson terdokumentasi lengkap, dan setiap course punya satu
        studi kasus interaktif.
      </p>

      <div className="mt-6">
        <h2 className="mb-3 font-semibold">Bahasa pilihanmu</h2>
        <LangPicker compact />
      </div>

      <div className="relative mt-6 max-w-xl">
        <HugeiconsIcon
          icon={Search01Icon}
          strokeWidth={2}
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Label htmlFor="be-q" className="sr-only">
          Cari course backend
        </Label>
        <Input
          id="be-q"
          type="search"
          placeholder="Cari course, misalnya SQL, Docker, NestJS"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="h-10 pl-9"
        />
      </div>

      {groupFilter && (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Badge variant="secondary">
            Tahap: {GROUP_LABEL[groupFilter as BeGroup] || groupFilter}
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setGroupFilter(null)}
          >
            Tampilkan semua tahap
          </Button>
        </div>
      )}
      {!be.lang && (
        <p className="mt-6 rounded-xl border border-dashed px-5 py-4 text-sm text-muted-foreground">
          Kamu belum memilih bahasa. Fondasi bersama tetap bisa dikerjakan
          sekarang, pilih Go atau TypeScript untuk membuka jalur bahasanya.
        </p>
      )}

      {items.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed px-6 py-14 text-center">
          <h2 className="text-lg font-semibold">Tidak ada course yang cocok</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
            Coba kata kunci lain, atau ganti bahasa pilihanmu.
          </p>
          <Button variant="outline" className="mt-5" onClick={() => setQ("")}>
            Reset pencarian
          </Button>
        </div>
      ) : (
        groups.map((g) => {
          const list = items.filter((r) => r.group === g)
          if (!list.length) return null
          return (
            <section key={g} className="mt-10">
              <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
                <span
                  className="size-2.5 rounded-full"
                  style={{ background: GROUP_COLOR[g] }}
                />
                {GROUP_LABEL[g]}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {list.map((r) => {
                  const course = beCourse(r.slug)
                  return course ? (
                    <BackendCard key={r.slug} course={course} />
                  ) : (
                    <SegeraCard key={r.slug} item={r} />
                  )
                })}
              </div>
            </section>
          )
        })
      )}
    </div>
  )
}

export function BackendCoursePage({ course }: { course: BeCourse }) {
  const { be, updateBe } = useBackend()
  const { practice } = usePractice()
  React.useEffect(() => {
    if (be.last !== course.slug) updateBe((s) => ({ ...s, last: course.slug }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.slug])

  const pct = bePct(be, course)
  const nm = beNext(be, course)
  const finalDone = !!be.finals[course.slug]
  const finalOpen = beFinalUnlocked(be, course)

  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#/katalog">Katalog</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{GROUP_LABEL[course.group]}</BreadcrumbPage>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{course.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <section className="mt-4 overflow-hidden rounded-2xl border bg-card">
        <BackendCover
          slug={course.slug}
          group={course.group}
          className="block h-36 w-full sm:h-44"
        />
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">
              <span
                className="size-2 rounded-full"
                style={{ background: GROUP_COLOR[course.group] }}
              />
              {GROUP_LABEL[course.group]}
            </Badge>
            <Badge variant="outline">{course.level}</Badge>
            <Badge variant="outline">
              {practiceAvailableBackend(course.slug)
                ? "Praktik 3 langkah tiap lesson"
                : "Praktik menyusul"}
            </Badge>
            <StatusBadgeBe course={course} />
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight">
            {course.title}
          </h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
            {course.desc}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Progress
              value={pct}
              className="max-w-md min-w-40 flex-1 basis-48"
              aria-label="Progress course"
            />
            <span className="text-sm text-muted-foreground">
              {beDoneCount(be, course)} dari {beMissions(course)} selesai .{" "}
              {pct}%
            </span>
            {nm && (
              <Button asChild>
                <a href={beNextHref(course, nm)}>
                  <HugeiconsIcon icon={PlayIcon} strokeWidth={2} />
                  {beDoneCount(be, course) === 0
                    ? "Mulai belajar"
                    : "Lanjutkan"}
                </a>
              </Button>
            )}
          </div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-4 text-xl font-semibold tracking-tight">
          {practiceAvailableBackend(course.slug)
            ? "Lesson dan praktik bertahap"
            : "Lesson latihan ngoding"}
        </h2>
        <div className="flex flex-col gap-3">
          {course.lessons.map((lesson, i) => {
            const done = !!be.lessons[`${course.slug}:${i}`]
            const open = beUnlocked(be, course, i)
            return (
              <div
                key={lesson.title}
                className={cn(
                  "flex items-center gap-4 rounded-xl border bg-card px-4 py-3.5",
                  !open && "opacity-70"
                )}
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                    done && "bg-emerald-600 text-white",
                    !done && open && "bg-primary text-primary-foreground",
                    !open && "bg-muted text-muted-foreground"
                  )}
                >
                  {done ? (
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      strokeWidth={2}
                      className="size-5"
                    />
                  ) : open ? (
                    i + 1
                  ) : (
                    <HugeiconsIcon
                      icon={LockIcon}
                      strokeWidth={2}
                      className="size-4"
                    />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="leading-snug font-medium">{lesson.title}</div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                    <span>
                      {lesson.docs
                        ? "Dokumentasi lengkap, contoh kode, "
                        : "Penjelasan, contoh kode, "}
                      {practiceForBackend(course.slug, i)
                        ? "praktik 3 langkah"
                        : `latihan ${lesson.exercise.lang}`}{" "}
                      . 120 XP
                    </span>
                    {practice.done[practiceKeyBackend(course.slug, i)] && (
                      <Stars
                        n={
                          practice.done[practiceKeyBackend(course.slug, i)]
                            .stars
                        }
                      />
                    )}
                    {!practiceForBackend(course.slug, i) && (
                      <span>. Praktik menyusul</span>
                    )}
                  </div>
                </div>
                {open ? (
                  <Button
                    asChild
                    size="sm"
                    variant={done ? "outline" : "default"}
                  >
                    <a href={`#/lesson/${course.slug}/${i}`}>
                      {done ? "Ulangi" : "Mulai"}
                    </a>
                  </Button>
                ) : (
                  <span className="hidden text-sm text-muted-foreground sm:block">
                    Selesaikan lesson sebelumnya
                  </span>
                )}
              </div>
            )
          })}

          <div
            className={cn(
              "flex items-center gap-4 rounded-xl border bg-card px-4 py-3.5",
              !finalOpen && "opacity-70"
            )}
          >
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-full",
                finalDone && "bg-emerald-600 text-white",
                !finalDone && finalOpen && "bg-primary text-primary-foreground",
                !finalOpen && "bg-muted text-muted-foreground"
              )}
            >
              <HugeiconsIcon
                icon={Award01Icon}
                strokeWidth={2}
                className="size-5"
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="leading-snug font-medium">
                {course.final.title}
              </div>
              <div className="mt-0.5 text-sm text-muted-foreground">
                Satu latihan integratif . 280 XP . Sertifikat course
              </div>
            </div>
            {finalOpen ? (
              <Button
                asChild
                size="sm"
                variant={finalDone ? "outline" : "default"}
              >
                <a href={`#/final/${course.slug}`}>
                  {finalDone ? "Ulangi" : "Mulai"}
                </a>
              </Button>
            ) : (
              <span className="hidden text-sm text-muted-foreground sm:block">
                Selesaikan semua lesson
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-4 text-xl font-semibold tracking-tight">
          Studi Kasus
        </h2>
        <CaseStudyCard
          caseKey={caseKeyBackend(course.slug)}
          href={`#/studi-kasus/${course.slug}`}
          study={BE_CASES[course.slug]}
        />
      </section>

      <section className="mt-8 rounded-2xl border bg-card p-6">
        <h2 className="font-semibold">Referensi resmi</h2>
        <ul className="mt-3 flex flex-col gap-2">
          {course.refs.map(([label, url]) => (
            <li key={url}>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                {label}
                <HugeiconsIcon
                  icon={ExternalLinkIcon}
                  strokeWidth={2}
                  className="size-3.5"
                />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export function BackendLessonPage({
  course,
  idx,
}: {
  course: BeCourse
  idx: number
}) {
  const { be, updateBe } = useBackend()
  const { practice } = usePractice()
  const lesson = course.lessons[idx]
  const done = !!be.lessons[`${course.slug}:${idx}`]
  const [passed, setPassed] = React.useState(false)
  const practiceSession = practiceForBackend(course.slug, idx)
  const practiceDone = !!practice.done[practiceKeyBackend(course.slug, idx)]
  const lessonPassed = passed || practiceDone
  const pct = Math.round(((idx + 1) / course.lessons.length) * 100)

  React.useEffect(() => {
    setPassed(false)
    if (be.last !== course.slug) updateBe((s) => ({ ...s, last: course.slug }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.slug, idx])

  if (!beUnlocked(be, course, idx)) {
    return (
      <div className="rounded-xl border border-dashed px-6 py-14 text-center">
        <h1 className="text-lg font-semibold">Lesson ini masih terkunci</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          Selesaikan lesson sebelumnya di {course.title} untuk membuka lesson
          ini.
        </p>
        <Button asChild className="mt-5">
          <a href={`#/course/${course.slug}`}>Kembali ke course</a>
        </Button>
      </div>
    )
  }

  const complete = (goNext: boolean) => {
    if (!done) {
      updateBe((s) =>
        beTouchDay({
          ...s,
          last: course.slug,
          lessons: { ...s.lessons, [`${course.slug}:${idx}`]: 1 },
        })
      )
      toast.success("Lesson selesai", {
        description: `+120 XP dari ${lesson.title}. Progress tersimpan.`,
      })
    }
    if (goNext)
      location.hash =
        idx < course.lessons.length - 1
          ? `#/lesson/${course.slug}/${idx + 1}`
          : `#/final/${course.slug}`
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#/katalog">Katalog</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href={`#/course/${course.slug}`}>
              {course.title}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Lesson {idx + 1}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mt-5 flex items-center gap-3 text-sm text-muted-foreground">
        <span className="shrink-0">
          Lesson {idx + 1} dari {course.lessons.length}
        </span>
        <Progress value={pct} aria-label="Progress lesson dalam course" />
        <span className="shrink-0">{pct}%</span>
      </div>

      <article className="mt-5 rounded-2xl border bg-card p-6 sm:p-8">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">
            <span
              className="size-2 rounded-full"
              style={{ background: GROUP_COLOR[course.group] }}
            />
            {GROUP_LABEL[course.group]}
          </Badge>
          <Badge variant="outline">{course.level}</Badge>
          <Badge variant="outline">120 XP</Badge>
          {done && (
            <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
              Selesai
            </Badge>
          )}
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">
          {lesson.title}
        </h1>
        {lesson.intro.map((p) => (
          <p key={p} className="mt-4 leading-relaxed">
            {p}
          </p>
        ))}

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Contoh kode
        </h2>
        <pre className="codebox" aria-label="Contoh kode">
          {lesson.example.code}
        </pre>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          {lesson.example.note}
        </p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Poin penting
        </h2>
        <ul className="mt-3 flex flex-col gap-2 leading-relaxed">
          {lesson.points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <HugeiconsIcon
                icon={CheckmarkCircle02Icon}
                strokeWidth={2}
                className="mt-1 size-4.5 shrink-0 text-emerald-700"
              />
              {p}
            </li>
          ))}
        </ul>

        {lesson.docs && <BackendDocs docs={lesson.docs} />}
      </article>

      {practiceSession ? (
        <PracticeSection
          pkey={practiceKeyBackend(course.slug, idx)}
          session={practiceSession}
          label={`${course.title}: ${lesson.title}`}
          href={`#/lesson/${course.slug}/${idx}`}
          allowSolution
          codeSeed={be.code[`${course.slug}:${idx}`]}
          onCodeChange={(code) =>
            updateBe((s) => ({
              ...s,
              code: { ...s.code, [`${course.slug}:${idx}`]: code },
            }))
          }
          onFinish={() => {
            setPassed(true)
            complete(false)
          }}
        />
      ) : (
        <>
          <PracticeComingSoon note="Praktik learning by doing bertahap untuk course ini menyusul dan akan menyatu dengan latihan ngoding di bawah, bukan menjadi latihan kedua yang membingungkan. Saat ini praktik bertahap Backend tersedia di course 1-18 dan penuh di Keamanan Siber course 1-90." />
          <div className="mt-5">
            <CodeExercise
              exercise={lesson.exercise}
              storageKey={`${course.slug}:${idx}`}
              onPass={() => {
                setPassed(true)
                complete(false)
              }}
            />
          </div>
        </>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="outline">
          <a
            href={
              idx > 0
                ? `#/lesson/${course.slug}/${idx - 1}`
                : `#/course/${course.slug}`
            }
          >
            {idx > 0 ? "Lesson sebelumnya" : "Kembali ke course"}
          </a>
        </Button>
        <Button
          onClick={() => complete(true)}
          disabled={!done && !lessonPassed}
        >
          Tandai selesai dan lanjut
        </Button>
      </div>
      {!done && !lessonPassed && (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <p className="text-sm text-muted-foreground">
            {practiceSession
              ? "Selesaikan praktik 3 langkah di atas untuk menyelesaikan lesson ini."
              : "Luluskan latihan ngoding di atas untuk menyelesaikan lesson ini."}
          </p>
          <Button variant="ghost" size="sm" onClick={() => complete(true)}>
            Saya sudah praktik di komputer sendiri, tandai selesai
          </Button>
        </div>
      )}
      {(done || lessonPassed) && (
        <p className="mt-3 text-sm text-muted-foreground">
          Lesson ini selesai. Lanjut ke lesson berikutnya kapan pun siap.
        </p>
      )}
    </div>
  )
}

export function BackendFinalPage({ course }: { course: BeCourse }) {
  const { be, updateBe } = useBackend()
  const done = !!be.finals[course.slug]
  const [passed, setPassed] = React.useState(false)

  React.useEffect(() => {
    setPassed(false)
    if (be.last !== course.slug) updateBe((s) => ({ ...s, last: course.slug }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.slug])

  if (!beFinalUnlocked(be, course)) {
    return (
      <div className="rounded-xl border border-dashed px-6 py-14 text-center">
        <h1 className="text-lg font-semibold">Ujian praktik masih terkunci</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          Selesaikan semua lesson di {course.title} dulu.
        </p>
        <Button asChild className="mt-5">
          <a href={`#/course/${course.slug}`}>Kembali ke course</a>
        </Button>
      </div>
    )
  }

  const onPass = () => {
    setPassed(true)
    if (!done) {
      updateBe((s) =>
        beTouchDay({
          ...s,
          last: course.slug,
          finals: { ...s.finals, [course.slug]: 1 },
          certs: s.certs[course.slug]
            ? s.certs
            : { ...s.certs, [course.slug]: beToday() },
        })
      )
      toast.success("Course selesai", {
        description: `Sertifikat ${course.title} terbit. +280 XP.`,
      })
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href={`#/course/${course.slug}`}>
              {course.title}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Ujian Praktik</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <section className="mt-5 rounded-2xl border bg-card p-6 sm:p-8">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">Ujian praktik</Badge>
          <Badge variant="outline">280 XP</Badge>
          {done && (
            <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
              Sudah lulus
            </Badge>
          )}
        </div>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">
          {course.final.title}
        </h1>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          {course.final.intro} Lulus ujian ini untuk menyelesaikan course dan
          menerima sertifikat.
        </p>
      </section>

      <div className="mt-5">
        <CodeExercise
          exercise={course.final}
          storageKey={`${course.slug}:final`}
          onPass={onPass}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="outline">
          <a href={`#/course/${course.slug}`}>Kembali ke course</a>
        </Button>
        {(done || passed) && (
          <Button asChild>
            <a href="#/sertifikat">Lihat sertifikat</a>
          </Button>
        )}
      </div>
    </div>
  )
}

export function BackendProgressPage() {
  const { be } = useBackend()
  const { cases } = useCases()
  const beCasesDone = casesDoneCount(cases, "be:")
  const xp = beXP(be)
  const ready = BE_COURSES.filter(
    (c) => c.group === "fondasi" || c.group === be.lang
  )
  const lessons = Object.keys(be.lessons).length
  const totalLessons = ready.reduce((a, c) => a + c.lessons.length, 0)
  const doneCourses = ready.filter((c) => beStatus(be, c) === "selesai").length
  const running = ready.filter((c) => beStatus(be, c) === "berjalan")
  const totalMissions = ready.reduce((a, c) => a + beMissions(c), 0)
  const doneMissions = ready.reduce((a, c) => a + beDoneCount(be, c), 0)

  return (
    <div className="flex flex-col gap-10">
      <section>
        <h1 className="text-3xl font-semibold tracking-tight">
          Progress Backend saya
        </h1>
        <p className="mt-2 text-muted-foreground">
          Progress Backend tersimpan terpisah dari Keamanan Siber dan tetap ada
          setelah reload.
          {be.lang
            ? ` Bahasa pilihanmu: ${be.lang === "go" ? "Go" : "TypeScript"}.`
            : " Kamu belum memilih bahasa."}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
          <Stat
            num={xp.toLocaleString("id-ID")}
            lbl={`Total XP, rank ${rankOf(xp)}`}
          />
          <Stat num={`${lessons} / ${totalLessons}`} lbl="Lesson selesai" />
          <Stat num={`${doneCourses} / ${ready.length}`} lbl="Course selesai" />
          <Stat
            num={`${beCasesDone} / 26`}
            lbl={`Studi kasus selesai, +${beCasesDone * CASE_XP} XP`}
          />
          <Stat num={`${beStreak(be)} hari`} lbl="Streak belajar" />
        </div>
        <Card className="mt-3">
          <CardContent className="py-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-medium">
                Progress course yang sudah jadi
              </span>
              <span className="text-sm text-muted-foreground">
                {doneMissions} dari {totalMissions} selesai .{" "}
                {totalMissions
                  ? Math.round((doneMissions / totalMissions) * 100)
                  : 0}
                %
              </span>
            </div>
            <Progress
              value={totalMissions ? (doneMissions / totalMissions) * 100 : 0}
              className="mt-3"
              aria-label="Progress keseluruhan backend"
            />
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold tracking-tight">
          Sedang berjalan
        </h2>
        {running.length ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {running.map((c) => (
              <BackendCard key={c.slug} course={c} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed px-6 py-12 text-center">
            <h3 className="font-semibold">Belum ada course yang berjalan</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
              Mulai dari Cara Kerja Web dan HTTP, atau pilih bahasa dan buka
              course pertamanya.
            </p>
            <Button asChild className="mt-5">
              <a href="#/katalog">Buka katalog backend</a>
            </Button>
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold tracking-tight">
          Cakupan per tahap roadmap
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(["fondasi", "go", "ts", "lanjut"] as BeGroup[]).map((g) => {
            const roadmap = ROADMAP.filter((r) => r.group === g)
            const readyCount = roadmap.filter((r) => r.ready).length
            const courses = BE_COURSES.filter((c) => c.group === g)
            const tot = courses.reduce((a, c) => a + beMissions(c), 0)
            const done = courses.reduce((a, c) => a + beDoneCount(be, c), 0)
            const pct = tot ? Math.round((done / tot) * 100) : 0
            const Icon = GROUP_ICON[g]
            return (
              <Card key={g}>
                <CardContent className="py-1">
                  <div className="flex items-center gap-2.5">
                    <HugeiconsIcon
                      icon={Icon}
                      strokeWidth={2}
                      className="size-5"
                      style={{ color: GROUP_COLOR[g] }}
                    />
                    <span className="font-medium">{GROUP_LABEL[g]}</span>
                    <span className="ml-auto text-sm font-semibold">
                      {pct}%
                    </span>
                  </div>
                  <Progress
                    value={pct}
                    className="mt-3"
                    aria-label={`Progress ${GROUP_LABEL[g]}`}
                  />
                  <p className="mt-2 text-sm text-muted-foreground">
                    {readyCount} dari {roadmap.length} course sudah jadi
                    {tot ? ` . ${done} dari ${tot} selesai` : " . Segera"}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export function BackendCertsPage() {
  const { be } = useBackend()
  const slugs = Object.keys(be.certs).sort()
  const [copied, setCopied] = React.useState<string | null>(null)
  const [fallback, setFallback] = React.useState<Record<string, string>>({})

  const copy = async (slug: string) => {
    const c = beCourse(slug)
    if (!c) return
    const text = `SERTIFIKAT PENYELESAIAN\n${c.title}\nJalur Backend Developer, ${GROUP_LABEL[c.group]}, tingkat ${c.level}.\nDiterbitkan ${be.certs[slug]} oleh soloco.`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(slug)
      setTimeout(() => setCopied(null), 2000)
    } catch {
      setFallback((f) => ({ ...f, [slug]: text }))
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">
        Sertifikat Backend saya
      </h1>
      <p className="mt-2 text-muted-foreground">
        Sertifikat terbit otomatis saat kamu lulus ujian praktik sebuah course
        Backend.
      </p>
      {slugs.length ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {slugs.map((slug) => {
            const c = beCourse(slug)
            if (!c) return null
            return (
              <Card key={slug} className="overflow-hidden">
                <CardContent className="flex flex-col items-center px-6 py-6 text-center">
                  <img
                    src="assets/logo.svg"
                    alt="Logo soloco"
                    className="size-16 rounded-full object-cover"
                  />
                  <div className="mt-3 text-base font-semibold tracking-tight">
                    soloco
                  </div>
                  <div className="mt-4 text-xs font-semibold tracking-widest text-muted-foreground">
                    SERTIFIKAT PENYELESAIAN
                  </div>
                  <h2 className="mt-2 text-lg leading-snug font-semibold">
                    {c.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Backend Developer . {GROUP_LABEL[c.group]} . {c.level}
                  </p>
                  <Separator className="my-4" />
                  <p className="text-sm text-muted-foreground">
                    Diterbitkan {be.certs[slug]} oleh soloco
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    onClick={() => copy(slug)}
                  >
                    <HugeiconsIcon
                      icon={
                        copied === slug ? CheckmarkCircle02Icon : Copy01Icon
                      }
                      strokeWidth={2}
                    />
                    {copied === slug ? "Tersalin" : "Salin teks sertifikat"}
                  </Button>
                  {fallback[slug] && (
                    <pre className="codebox mt-4 w-full text-left">
                      {fallback[slug]}
                    </pre>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-dashed px-6 py-14 text-center">
          <HugeiconsIcon
            icon={Certificate01Icon}
            strokeWidth={2}
            className="mx-auto size-10 text-muted-foreground"
          />
          <h2 className="mt-4 text-lg font-semibold">Belum ada sertifikat</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
            Selesaikan satu course Backend sampai lulus ujian praktik,
            sertifikatnya akan muncul di sini.
          </p>
          <Button asChild className="mt-5">
            <a href="#/katalog">Pilih course backend</a>
          </Button>
        </div>
      )}
    </div>
  )
}
