import { HugeiconsIcon } from "@hugeicons/react"
import { COURSES, CATS } from "@/lib/data"
import {
  useProgress,
  totalXP,
  rankOf,
  streakOf,
  BADGES,
  courseStatus,
  doneCount,
  missions,
} from "@/lib/store"
import { CourseCard, CatIcon } from "@/components/course-card"
import { useCases, casesDoneCount, CASE_XP } from "@/lib/cases"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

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

export function ProgressPage() {
  const { state } = useProgress()
  const { cases } = useCases()
  const cyberCasesDone = casesDoneCount(cases, "cyber:")
  const xp = totalXP(state)
  const lessons = Object.keys(state.lessons).length
  const doneCourses = COURSES.filter(
    (c) => courseStatus(state, c) === "selesai"
  ).length
  const running = COURSES.filter(
    (c) => courseStatus(state, c) === "berjalan"
  ).slice(0, 6)
  const totalMissions = COURSES.reduce((a, c) => a + missions(c), 0)
  const doneMissions = COURSES.reduce((a, c) => a + doneCount(state, c), 0)

  return (
    <div className="flex flex-col gap-10">
      <section>
        <h1 className="text-3xl font-semibold tracking-tight">Progress saya</h1>
        <p className="mt-2 text-muted-foreground">
          Progress tersimpan di browser ini dan tetap ada setelah reload.
          Studi kasus tersedia untuk course 1-30, course 31-90 menyusul.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
          <Stat num={xp.toLocaleString("id-ID")} lbl={`Total XP, rank ${rankOf(xp)}`} />
          <Stat num={`${lessons} / 721`} lbl="Lesson selesai" />
          <Stat num={`${doneCourses} / 90`} lbl="Course selesai" />
          <Stat
            num={`${cyberCasesDone} / 30`}
            lbl={`Studi kasus selesai, +${cyberCasesDone * CASE_XP} XP`}
          />
          <Stat num={`${streakOf(state)} hari`} lbl="Streak belajar" />
        </div>
        <Card className="mt-3">
          <CardContent className="py-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-medium">Progress keseluruhan</span>
              <span className="text-sm text-muted-foreground">
                {doneMissions} dari {totalMissions} mission .{" "}
                {Math.round((doneMissions / totalMissions) * 100)}%
              </span>
            </div>
            <Progress
              value={(doneMissions / totalMissions) * 100}
              className="mt-3"
              aria-label="Progress keseluruhan"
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
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed px-6 py-12 text-center">
            <h3 className="font-semibold">Belum ada course yang berjalan</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
              Mulai dari Cybersecurity Fundamentals atau pilih topik yang kamu
              minati di katalog.
            </p>
            <Button asChild className="mt-5">
              <a href="#/katalog">Buka katalog</a>
            </Button>
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold tracking-tight">
          Cakupan per kategori
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.keys(CATS).map((k) => {
            const cs = COURSES.filter((c) => c.cat === k)
            const tot = cs.reduce((a, c) => a + missions(c), 0)
            const done = cs.reduce((a, c) => a + doneCount(state, c), 0)
            const pct = Math.round((done / tot) * 100)
            return (
              <Card key={k}>
                <CardContent className="py-1">
                  <div className="flex items-center gap-2.5">
                    <CatIcon cat={k} className="size-5" />
                    <span className="font-medium">{CATS[k][0]}</span>
                    <span className="ml-auto text-sm font-semibold">{pct}%</span>
                  </div>
                  <Progress
                    value={pct}
                    className="mt-3"
                    aria-label={`Progress ${CATS[k][0]}`}
                  />
                  <p className="mt-2 text-sm text-muted-foreground">
                    {done} dari {tot} mission . {cs.length} course
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold tracking-tight">Pencapaian</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BADGES.map(([name, desc, test, Icon]) => {
            const earned = test(state)
            return (
              <Card key={name} className={cn(!earned && "opacity-60")}>
                <CardContent className="flex flex-col items-start gap-2 py-1">
                  <span
                    className={cn(
                      "flex size-11 items-center justify-center rounded-full",
                      earned
                        ? "bg-amber-100 text-amber-700"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    <HugeiconsIcon icon={Icon} strokeWidth={2} className="size-5.5" />
                  </span>
                  <div className="font-semibold">{name}</div>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                  <Badge variant={earned ? "default" : "outline"}>
                    {earned ? "Sudah diraih" : "Belum diraih"}
                  </Badge>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>
    </div>
  )
}
