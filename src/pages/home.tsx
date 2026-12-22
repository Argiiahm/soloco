import { HugeiconsIcon } from "@hugeicons/react"
import {
  Shield01Icon,
  PlayIcon,
  CheckmarkCircle02Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons"
import { COURSES, ENTRY, CATS } from "@/lib/data"
import {
  useProgress,
  totalXP,
  rankOf,
  streakOf,
  BADGES,
  coursePct,
  courseStatus,
  doneCount,
  missions,
  nextMission,
  missionHref,
  diffLabel,
} from "@/lib/store"
import { CourseCard, CatIcon, CourseCover } from "@/components/course-card"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { practiceXpTotal, usePractice } from "@/lib/practice"
import { Hammer01Icon } from "@hugeicons/core-free-icons"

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

export function HomePage() {
  const { state } = useProgress()
  const { practice } = usePractice()
  const xp = totalXP(state) + practiceXpTotal(practice)
  const praktikLanjut =
    practice.last && !practice.done[practice.last.key] ? practice.last : null
  const lessonsDone = Object.keys(state.lessons).length
  const certs = Object.keys(state.certs).length
  const badges = BADGES.filter((b) => b[2](state)).length

  let cont = state.last ? COURSES[state.last - 1] : undefined
  if (!cont || !nextMission(state, cont))
    cont = COURSES.find((c) => courseStatus(state, c) === "berjalan") || COURSES[0]
  const nm = nextMission(state, cont)
  const started = lessonsDone > 0

  let firstOpen = true

  return (
    <div className="flex flex-col gap-10">
      <section className="grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Badge variant="secondary" className="mb-4">
            <HugeiconsIcon icon={Shield01Icon} strokeWidth={2} />
            90 course . 721 lesson . Bahasa Indonesia
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {started
              ? "Lanjutkan belajar keamanan siber"
              : "Belajar keamanan siber, dari dasar sampai lanjutan"}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Materi disusun dari sumber resmi seperti NIST, OWASP, CISA, MITRE
            ATT&amp;CK, dan IETF. Tiap course berisi lesson, quiz dengan
            pembahasan, field challenge interaktif, dan final assessment. Semua
            terbuka, tanpa paywall.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#/katalog">
                Lihat katalog course
                <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#/course/1">Mulai dari dasar</a>
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Stat num={xp.toLocaleString("id-ID")} lbl={`Total XP, rank ${rankOf(xp)}`} />
          <Stat num={`${lessonsDone} / 721`} lbl="Lesson selesai" />
          <Stat num={`${streakOf(state)} hari`} lbl="Streak belajar" />
          <Stat num={`${badges} badge`} lbl={`${certs} sertifikat course`} />
        </div>
      </section>

      {nm && (
        <section>
          <h2 className="mb-4 text-xl font-semibold tracking-tight">
            Lanjutkan belajar
          </h2>
          <Card className="overflow-hidden py-0">
            <div className="grid sm:grid-cols-[180px_1fr_auto] sm:items-center">
              <CourseCover
                course={cont}
                className="block aspect-[5/2] w-full sm:aspect-auto sm:h-full sm:min-h-40"
              />
              <div className="p-5">
                <div className="mb-2 flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    <span
                      className="size-2 rounded-full"
                      style={{ background: CATS[cont.cat][1] }}
                    />
                    {CATS[cont.cat][0]}
                  </Badge>
                  <Badge variant="outline">{diffLabel(cont.diff)}</Badge>
                </div>
                <h3 className="text-lg font-semibold">{cont.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Mission berikutnya:{" "}
                  <strong className="text-foreground">{nm.label}</strong>
                </p>
                <Progress
                  value={coursePct(state, cont)}
                  className="mt-4 max-w-md"
                  aria-label="Progress course"
                />
                <p className="mt-2 text-sm text-muted-foreground">
                  {doneCount(state, cont)} dari {missions(cont)} mission selesai .{" "}
                  {coursePct(state, cont)}%
                </p>
              </div>
              <div className="px-5 pb-5 sm:pr-6 sm:pb-0">
                <Button asChild size="lg">
                  <a href={missionHref(cont, nm)}>
                    <HugeiconsIcon icon={PlayIcon} strokeWidth={2} />
                    Lanjutkan
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </section>
      )}

      {praktikLanjut && (
        <section>
          <Card className="py-0">
            <div className="flex flex-wrap items-center gap-4 p-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <HugeiconsIcon icon={Hammer01Icon} strokeWidth={2} className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-semibold">Lanjutkan praktik</h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {praktikLanjut.label}
                  {practice.draft[praktikLanjut.key]
                    ? ` . Berhenti di langkah ${practice.draft[praktikLanjut.key].step + 1} dari 3`
                    : ""}
                </p>
              </div>
              <Button asChild>
                <a href={praktikLanjut.href}>
                  <HugeiconsIcon icon={PlayIcon} strokeWidth={2} />
                  Lanjutkan praktik
                </a>
              </Button>
            </div>
          </Card>
        </section>
      )}

      <section>
        <h2 className="text-xl font-semibold tracking-tight">
          Jalur belajar pemula
        </h2>
        <p className="mt-1 mb-5 text-sm text-muted-foreground">
          Enam course entry berurutan untuk fondasi yang kokoh, lalu naik ke
          kategori yang kamu minati.
        </p>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ENTRY.map((id, i) => {
            const c = COURSES[id - 1]
            const done = courseStatus(state, c) === "selesai"
            const now = !done && firstOpen
            if (now) firstOpen = false
            return (
              <li key={id}>
                <Card className={now ? "border-primary/50" : undefined}>
                  <CardContent className="flex items-start gap-4 py-1">
                    <span
                      className={
                        done
                          ? "flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white"
                          : now
                            ? "flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground"
                            : "flex size-9 shrink-0 items-center justify-center rounded-full bg-muted font-semibold text-muted-foreground"
                      }
                    >
                      {done ? (
                        <HugeiconsIcon
                          icon={CheckmarkCircle02Icon}
                          strokeWidth={2}
                          className="size-5"
                        />
                      ) : (
                        i + 1
                      )}
                    </span>
                    <div className="min-w-0">
                      <h3 className="leading-snug font-semibold">
                        <a href={`#/course/${c.id}`} className="hover:underline">
                          {c.title}
                        </a>
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {CATS[c.cat][0]} . {coursePct(state, c)}% selesai
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </li>
            )
          })}
        </ol>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold tracking-tight">
          Course untuk memulai
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {ENTRY.map((id) => (
            <CourseCard key={id} course={COURSES[id - 1]} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold tracking-tight">
          Jelajahi berdasarkan kategori
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.keys(CATS).map((k) => {
            const n = COURSES.filter((c) => c.cat === k).length
            return (
              <a
                key={k}
                href={`#/katalog?cat=${k}`}
                className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3.5 transition-colors hover:bg-muted/60"
              >
                <CatIcon cat={k} className="size-5 shrink-0" />
                <span className="font-medium">{CATS[k][0]}</span>
                <span className="ml-auto text-sm text-muted-foreground">
                  {n} course
                </span>
              </a>
            )
          })}
        </div>
      </section>
    </div>
  )
}
