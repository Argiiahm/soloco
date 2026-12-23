import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  PlayIcon,
  Flag01Icon,
  Award01Icon,
  LockIcon,
  CheckmarkCircle02Icon,
  ExternalLinkIcon,
} from "@hugeicons/core-free-icons"
import { CATS, courseDesc, refsFor } from "@/lib/data"
import {
  useProgress,
  coursePct,
  diffLabel,
  unlocked,
  nextMission,
  missionHref,
  type Course,
} from "@/lib/store"
import { CatIcon, CourseCover, StatusBadge } from "@/components/course-card"
import { CYBER_CASES } from "@/lib/cases-cyber"
import { useCases, caseKeyCyber } from "@/lib/cases"
import { CaseStudyCard } from "@/components/case-study"
import { practiceAvailableCyber, practiceForCyber } from "@/lib/practice-data"
import {
  practiceCourseStats,
  practiceKeyCyber,
  usePractice,
} from "@/lib/practice"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { cn } from "@/lib/utils"

function MissionRow({
  state: rowState,
  index,
  title,
  sub,
  href,
  lockedHint,
}: {
  state: "done" | "open" | "locked"
  index: React.ReactNode
  title: string
  sub: string
  href?: string
  lockedHint: string
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-xl border px-4 py-3.5",
        rowState === "locked" && "opacity-70"
      )}
    >
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
          rowState === "done" && "bg-emerald-600 text-white",
          rowState === "open" && "bg-primary text-primary-foreground",
          rowState === "locked" && "bg-muted text-muted-foreground"
        )}
      >
        {index}
      </span>
      <div className="min-w-0 flex-1">
        <div className="leading-snug font-medium">{title}</div>
        <div className="mt-0.5 text-sm text-muted-foreground">{sub}</div>
      </div>
      {href ? (
        <Button
          asChild
          size="sm"
          variant={rowState === "done" ? "outline" : "default"}
        >
          <a href={href}>{rowState === "done" ? "Ulangi" : "Mulai"}</a>
        </Button>
      ) : (
        <span className="hidden text-sm text-muted-foreground sm:block">
          {lockedHint}
        </span>
      )}
    </div>
  )
}

export function CoursePage({ course }: { course: Course }) {
  const { state, update } = useProgress()
  const { cases } = useCases()
  const { practice } = usePractice()
  const pStats = practiceCourseStats(practice, course.id, course.topics.length)
  const pAda = practiceAvailableCyber(course.id)
  React.useEffect(() => {
    if (state.last !== course.id) update((s) => ({ ...s, last: course.id }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id])

  const pct = coursePct(state, course)
  const nm = nextMission(state, course)
  const chDone = !!state.challenge[course.id]
  const chOpen = unlocked(state, course, "challenge")
  const fDone = !!state.final[course.id]
  const fOpen = unlocked(state, course, "final")
  const refs = refsFor(course) as [string, string][]

  const summary: [string, string][] = [
    ["Lesson", String(course.topics.length)],
    ["Field challenge", course.challenge],
    ["Final assessment", "6 soal"],
    [
      "Studi kasus",
      CYBER_CASES[course.id]
        ? cases.done[caseKeyCyber(course.id)]
          ? "Selesai"
          : "Tersedia"
        : "Segera (fase berikutnya)",
    ],
    [
      "Praktik",
      pAda
        ? `${pStats.selesai}/${course.topics.length} selesai . ${pStats.bintang}/${pStats.maksBintang} bintang`
        : "Tersedia",
    ],
    ["Total XP course", String(course.topics.length * 195 + 540)],
    ["Progress kamu", `${pct}%`],
  ]

  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#/katalog">Katalog</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href={`#/katalog?cat=${course.cat}`}>
              {CATS[course.cat][0]}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{course.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <section className="mt-4 overflow-hidden rounded-2xl border bg-card">
        <div className="relative">
          <CourseCover course={course} className="block h-36 w-full sm:h-44" />
          <span className="absolute bottom-0 left-6 flex size-16 translate-y-1/2 items-center justify-center rounded-2xl bg-card shadow-md ring-1 ring-border">
            <CatIcon cat={course.cat} className="size-8" />
          </span>
        </div>
        <div className="grid gap-8 px-6 pt-12 pb-6 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">
                <span
                  className="size-2 rounded-full"
                  style={{ background: CATS[course.cat][1] }}
                />
                {CATS[course.cat][0]}
              </Badge>
              <Badge variant="outline">{diffLabel(course.diff)}</Badge>
              <StatusBadge course={course} />
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">
              {course.title}
            </h1>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              {courseDesc(course)}
            </p>
            <div className="mt-6">
              {nm ? (
                <Button asChild size="lg">
                  <a href={missionHref(course, nm)}>
                    <HugeiconsIcon icon={PlayIcon} strokeWidth={2} />
                    {pct > 0 ? "Lanjutkan: " : "Mulai: "}
                    {nm.label}
                  </a>
                </Button>
              ) : (
                <Button asChild size="lg">
                  <a href="#/sertifikat">
                    <HugeiconsIcon icon={Award01Icon} strokeWidth={2} />
                    Lihat sertifikat
                  </a>
                </Button>
              )}
            </div>
          </div>
          <aside aria-label="Ringkasan course" className="lg:border-l lg:pl-8">
            <dl className="flex flex-col">
              {summary.map(([k, v], i) => (
                <React.Fragment key={k}>
                  {i > 0 && <Separator />}
                  <div className="flex items-center justify-between py-2.5 text-sm">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="font-semibold">{v}</dd>
                  </div>
                </React.Fragment>
              ))}
            </dl>
            <Progress
              value={pct}
              aria-label="Progress course"
              className="mt-2"
            />
          </aside>
        </div>
      </section>

      <Tabs defaultValue="materi" className="mt-8">
        <TabsList>
          <TabsTrigger value="materi">Materi</TabsTrigger>
          <TabsTrigger value="studi-kasus">
            Studi Kasus
            {CYBER_CASES[course.id] && cases.done[caseKeyCyber(course.id)] && (
              <HugeiconsIcon
                icon={CheckmarkCircle02Icon}
                strokeWidth={2}
                className="size-4 text-emerald-600"
              />
            )}
          </TabsTrigger>
          <TabsTrigger value="referensi">Referensi</TabsTrigger>
        </TabsList>
        <TabsContent value="materi" className="mt-4">
          <Accordion
            type="multiple"
            defaultValue={[
              "lesson",
              ...(chDone || chOpen ? ["challenge"] : []),
              ...(fDone || fOpen ? ["final"] : []),
            ]}
            className="rounded-2xl border bg-card px-5"
          >
            <AccordionItem value="lesson">
              <AccordionTrigger className="text-base">
                <span>
                  Lesson{" "}
                  <span className="ml-2 text-sm font-normal text-muted-foreground">
                    {course.topics.length} lesson
                    {pAda
                      ? `, praktik 3 langkah dan quiz di tiap lesson (${pStats.selesai} praktik selesai)`
                      : ", praktik 3 langkah dan quiz di tiap lesson"}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="flex flex-col gap-2.5 pb-2">
                  {course.topics.map((t: string, i: number) => {
                    const done = !!state.lessons[`${course.id}:${i}`]
                    const open = unlocked(state, course, "lesson", i)
                    return (
                      <MissionRow
                        key={i}
                        state={done ? "done" : open ? "open" : "locked"}
                        index={
                          done ? (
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
                          )
                        }
                        title={t}
                        sub={`Lesson ${i + 1} . Materi, praktik, dan quiz 3 soal . 120 XP${
                          state.quiz[`${course.id}:${i}`] != null
                            ? ` . Quiz terbaik ${state.quiz[`${course.id}:${i}`]}/3`
                            : ""
                        }${
                          practiceForCyber(course.id, i)
                            ? practice.done[practiceKeyCyber(course.id, i)]
                              ? ` . Praktik ${practice.done[practiceKeyCyber(course.id, i)].stars}/3 bintang`
                              : practice.draft[practiceKeyCyber(course.id, i)]
                                ? " . Praktik berjalan"
                                : " . Praktik tersedia"
                            : " . Praktik tersedia"
                        }`}
                        href={open ? `#/lesson/${course.id}/${i}` : undefined}
                        lockedHint="Selesaikan lesson sebelumnya"
                      />
                    )
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="challenge">
              <AccordionTrigger className="text-base">
                <span>
                  Field Challenge{" "}
                  <span className="ml-2 text-sm font-normal text-muted-foreground">
                    {course.challenge}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="pb-2">
                  <MissionRow
                    state={chDone ? "done" : chOpen ? "open" : "locked"}
                    index={
                      chDone ? (
                        <HugeiconsIcon
                          icon={CheckmarkCircle02Icon}
                          strokeWidth={2}
                          className="size-5"
                        />
                      ) : chOpen ? (
                        <HugeiconsIcon
                          icon={Flag01Icon}
                          strokeWidth={2}
                          className="size-4"
                        />
                      ) : (
                        <HugeiconsIcon
                          icon={LockIcon}
                          strokeWidth={2}
                          className="size-4"
                        />
                      )
                    }
                    title={`Field Challenge: ${course.challenge}`}
                    sub="Simulasi interaktif . 200 XP"
                    href={chOpen ? `#/challenge/${course.id}` : undefined}
                    lockedHint="Selesaikan semua lesson"
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="final">
              <AccordionTrigger className="text-base">
                <span>
                  Final Assessment{" "}
                  <span className="ml-2 text-sm font-normal text-muted-foreground">
                    6 soal, lulus minimal 4 benar
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="pb-2">
                  <MissionRow
                    state={fDone ? "done" : fOpen ? "open" : "locked"}
                    index={
                      fDone ? (
                        <HugeiconsIcon
                          icon={CheckmarkCircle02Icon}
                          strokeWidth={2}
                          className="size-5"
                        />
                      ) : fOpen ? (
                        <HugeiconsIcon
                          icon={Award01Icon}
                          strokeWidth={2}
                          className="size-4"
                        />
                      ) : (
                        <HugeiconsIcon
                          icon={LockIcon}
                          strokeWidth={2}
                          className="size-4"
                        />
                      )
                    }
                    title="Final Assessment"
                    sub={`6 soal berbeda . Lulus minimal 4 benar . 280 XP${
                      fDone ? ` . Skor ${state.final[course.id]}/6` : ""
                    }`}
                    href={fOpen ? `#/final/${course.id}` : undefined}
                    lockedHint="Lulus field challenge dulu"
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </TabsContent>
        <TabsContent value="studi-kasus" className="mt-4">
          <CaseStudyCard
            caseKey={caseKeyCyber(course.id)}
            href={`#/studi-kasus/${course.id}`}
            study={CYBER_CASES[course.id]}
            segeraNote={`Studi kasus course ${course.id} sedang disiapkan.`}
          />
        </TabsContent>
        <TabsContent value="referensi" className="mt-4">
          <section className="rounded-2xl border bg-card p-6">
            <h2 className="text-lg font-semibold">Referensi resmi</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Materi course ini disusun dan ditulis ulang dalam Bahasa Indonesia
              berdasarkan sumber resmi berikut. Baca sumber aslinya untuk
              pendalaman.
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {refs.map(([title, url]) => (
                <li key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    {title}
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
        </TabsContent>
      </Tabs>
    </div>
  )
}
