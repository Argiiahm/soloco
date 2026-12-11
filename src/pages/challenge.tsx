import * as React from "react"
import { toast } from "sonner"
import { HugeiconsIcon } from "@hugeicons/react"
import { Flag01Icon } from "@hugeicons/core-free-icons"
import { challengeData } from "@/lib/data"
import { useProgress, unlocked, touchDay, type Course } from "@/lib/store"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ResultAlert } from "@/components/quiz"
import { cn } from "@/lib/utils"

type Outcome = { pass: boolean; msg: string } | null

export function ChallengePage({ course }: { course: Course }) {
  const { state, update } = useProgress()
  const data = React.useMemo(() => challengeData(course), [course])
  const [answers, setAnswers] = React.useState<(number | string | null)[]>([])
  const [chosen, setChosen] = React.useState<string[]>([])
  const [outcome, setOutcome] = React.useState<Outcome>(null)
  const [graded, setGraded] = React.useState(false)

  React.useEffect(() => {
    setAnswers([])
    setChosen([])
    setOutcome(null)
    setGraded(false)
    if (state.last !== course.id) update((s) => ({ ...s, last: course.id }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id])

  if (!unlocked(state, course, "challenge")) {
    return (
      <div className="rounded-xl border border-dashed px-6 py-14 text-center">
        <h1 className="text-lg font-semibold">Field challenge masih terkunci</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          Selesaikan semua lesson di {course.title} dulu.
        </p>
        <Button asChild className="mt-5">
          <a href={`#/course/${course.id}`}>Kembali ke course</a>
        </Button>
      </div>
    )
  }

  const finish = (pass: boolean, msg: string) => {
    setOutcome({ pass, msg })
    setGraded(true)
    if (pass) {
      const wasDone = !!state.challenge[course.id]
      update((s) =>
        touchDay({
          ...s,
          challenge: { ...s.challenge, [course.id]: 1 },
        })
      )
      if (!wasDone)
        toast.success("Field challenge lulus", {
          description: `+200 XP. Final assessment ${course.title} terbuka.`,
        })
    }
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (data.kind === "sequence") {
      if (chosen.length < data.steps.length) {
        setOutcome({ pass: false, msg: "Pilih semua langkah dulu, baru periksa." })
        return
      }
      const correct = chosen.filter((s: string, i: number) => s === data.steps[i]).length
      finish(
        correct === data.steps.length,
        correct === data.steps.length
          ? "Urutan tepat. Kamu memahami alur penanganan dari identifikasi sampai lessons learned."
          : `Baru ${correct} dari ${data.steps.length} posisi yang tepat. Ingat alurnya: kenali, batasi, tangani akar, pulihkan, dokumentasikan.`
      )
    } else if (data.kind === "classify") {
      let score = 0
      let un = 0
      data.items.forEach((it: any, i: number) => {
        if (answers[i] == null) un++
        else if (answers[i] === it.answer) score++
      })
      if (un) {
        setOutcome({
          pass: false,
          msg: `Masih ada ${un} kondisi belum diklasifikasikan.`,
        })
        return
      }
      finish(
        score >= 5,
        `Skor kamu ${score} dari 6. ${
          score >= 5
            ? "Penilaian risikomu tajam."
            : "Periksa lagi kondisi yang berisiko: kredensial bersama, patch tertunda, dan secret bocor adalah tanda bahaya klasik."
        }`
      )
    } else {
      let score = 0
      let un = 0
      data.qs.forEach((q: any, i: number) => {
        if (answers[i] == null) un++
        else if (answers[i] === q[2]) score++
      })
      if (un) {
        setOutcome({
          pass: false,
          msg: `Masih ada ${un} pertanyaan belum dijawab.`,
        })
        return
      }
      finish(
        score >= 3,
        `Skor kamu ${score} dari 4. ${
          score >= 3
            ? "Analisismu tepat."
            : "Baca lagi buktinya dan coba lagi, perhatikan sinyal paling mencurigakan."
        }`
      )
    }
  }

  const poolOrder = [2, 4, 0, 3, 1]

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href={`#/course/${course.id}`}>{course.title}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Field Challenge</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <section className="mt-5 rounded-2xl border bg-card p-6 sm:p-8">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">
            <HugeiconsIcon icon={Flag01Icon} strokeWidth={2} />
            {course.challenge}
          </Badge>
          <Badge variant="outline">200 XP</Badge>
          {state.challenge[course.id] && (
            <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
              Sudah lulus
            </Badge>
          )}
        </div>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">{data.title}</h1>
        <p className="mt-2 leading-relaxed text-muted-foreground">{data.intro}</p>

        <form onSubmit={submit} className="mt-6 flex flex-col gap-6">
          {data.kind === "sequence" && (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2.5">
                {poolOrder.map((si) => {
                  const step = data.steps[si]
                  const used = chosen.includes(step)
                  return (
                    <button
                      key={step}
                      type="button"
                      disabled={used}
                      aria-disabled={used}
                      onClick={() => {
                        if (used) return
                        setChosen((c) => (c.includes(step) ? c : [...c, step]))
                      }}
                      className={cn(
                        "rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                        used
                          ? "cursor-not-allowed bg-muted text-muted-foreground line-through opacity-60"
                          : "hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                      )}
                    >
                      {step}
                    </button>
                  )
                })}
              </div>
              <div>
                <p className="text-sm font-medium">Urutan pilihanmu:</p>
                {chosen.length ? (
                  <ol className="mt-2 list-decimal flex-col gap-1 pl-5 text-sm leading-relaxed">
                    {chosen.map((s) => (
                      <li key={s} className="py-0.5">
                        {s}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="mt-1 text-sm text-muted-foreground">
                    Belum ada langkah dipilih.
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={chosen.length === 0}
                  onClick={() => setChosen((c) => c.slice(0, -1))}
                >
                  Batalkan pilihan terakhir
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setChosen([])
                    setOutcome(null)
                    setGraded(false)
                  }}
                >
                  Ulangi urutan
                </Button>
              </div>
            </div>
          )}

          {data.kind === "classify" &&
            data.items.map((it: any, i: number) => (
              <fieldset key={i} className="flex flex-col gap-3">
                <legend className="mb-1 text-[15px] font-medium">
                  {i + 1}. {it.label}
                </legend>
                <RadioGroup
                  value={answers[i] == null ? undefined : String(answers[i])}
                  onValueChange={(v) => {
                    const next = [...answers]
                    next[i] = v
                    setAnswers(next)
                  }}
                  className="grid grid-cols-2 gap-2.5"
                  aria-label={`Kondisi ${i + 1}`}
                >
                  {it.options.map((o: string) => {
                    const id = `cl-${i}-${o}`
                    const isAnswer = graded && o === it.answer
                    const isWrong = graded && answers[i] === o && o !== it.answer
                    return (
                      <Label
                        key={o}
                        htmlFor={id}
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm font-normal transition-colors hover:bg-muted/60",
                          isAnswer && "border-emerald-600 bg-emerald-50 text-emerald-950",
                          isWrong && "border-destructive bg-destructive/5"
                        )}
                      >
                        <RadioGroupItem value={o} id={id} />
                        {o}
                      </Label>
                    )
                  })}
                </RadioGroup>
              </fieldset>
            ))}

          {data.kind === "scenario" && (
            <>
              <pre className="codebox" aria-label="Bukti skenario">
                {data.log}
              </pre>
              {data.qs.map((q: any, qi: number) => (
                <fieldset key={qi} className="flex flex-col gap-3">
                  <legend className="mb-1 text-[15px] font-medium">
                    {qi + 1}. {q[0]}
                  </legend>
                  <RadioGroup
                    value={answers[qi] == null ? undefined : String(answers[qi])}
                    onValueChange={(v) => {
                      const next = [...answers]
                      next[qi] = +v
                      setAnswers(next)
                    }}
                    aria-label={`Pertanyaan ${qi + 1}`}
                  >
                    {q[1].map((o: string, oi: number) => {
                      const id = `ch-${qi}-${oi}`
                      const isAnswer = graded && oi === q[2]
                      const isWrong =
                        graded && answers[qi] === oi && oi !== q[2]
                      return (
                        <Label
                          key={oi}
                          htmlFor={id}
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-sm font-normal transition-colors hover:bg-muted/60",
                            isAnswer &&
                              "border-emerald-600 bg-emerald-50 text-emerald-950",
                            isWrong && "border-destructive bg-destructive/5"
                          )}
                        >
                          <RadioGroupItem value={String(oi)} id={id} className="mt-0.5" />
                          <span>{o}</span>
                        </Label>
                      )
                    })}
                  </RadioGroup>
                </fieldset>
              ))}
            </>
          )}

          {outcome && (
            <ResultAlert pass={outcome.pass} title={outcome.pass ? "Lulus" : "Belum lulus"}>
              {outcome.msg}
              {outcome.pass ? " Final assessment terbuka." : ""}
            </ResultAlert>
          )}
          <div>
            <Button type="submit">Periksa challenge</Button>
          </div>
        </form>
      </section>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="outline">
          <a href={`#/course/${course.id}`}>Kembali ke course</a>
        </Button>
        {state.challenge[course.id] && (
          <Button asChild>
            <a href={`#/final/${course.id}`}>Ke final assessment</a>
          </Button>
        )}
      </div>
    </div>
  )
}
