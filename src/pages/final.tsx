import * as React from "react"
import { toast } from "sonner"
import { makeFinal } from "@/lib/data"
import { useProgress, unlocked, touchDay, today, type Course } from "@/lib/store"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { QuizQuestions, grade, ResultAlert, type QuizResult } from "@/components/quiz"

export function FinalPage({ course }: { course: Course }) {
  const { state, update } = useProgress()
  const questions = React.useMemo(() => makeFinal(course), [course])
  const [answers, setAnswers] = React.useState<(number | null)[]>(
    Array(questions.length).fill(null)
  )
  const [result, setResult] = React.useState<QuizResult | null>(null)

  React.useEffect(() => {
    setAnswers(Array(questions.length).fill(null))
    setResult(null)
    if (state.last !== course.id) update((s) => ({ ...s, last: course.id }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id])

  if (!unlocked(state, course, "final")) {
    return (
      <div className="rounded-xl border border-dashed px-6 py-14 text-center">
        <h1 className="text-lg font-semibold">Final assessment masih terkunci</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          Lulus field challenge di {course.title} dulu.
        </p>
        <Button asChild className="mt-5">
          <a href={`#/course/${course.id}`}>Kembali ke course</a>
        </Button>
      </div>
    )
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const r = grade(questions, answers)
    setResult(r)
    if (r.unanswered > 0) return
    if (r.score >= 4) {
      update((s) =>
        touchDay({
          ...s,
          final: {
            ...s.final,
            [course.id]:
              s.final[course.id] == null
                ? r.score
                : Math.max(s.final[course.id], r.score),
          },
          certs: s.certs[course.id]
            ? s.certs
            : { ...s.certs, [course.id]: today() },
        })
      )
      toast.success("Course selesai", {
        description: `Sertifikat ${course.title} terbit. Skor final ${r.score} dari 6.`,
      })
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href={`#/course/${course.id}`}>{course.title}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Final Assessment</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <section className="mt-5 rounded-2xl border bg-card p-6 sm:p-8">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">Final</Badge>
          <Badge variant="outline">280 XP</Badge>
          {state.final[course.id] != null && (
            <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
              Skor terbaik {state.final[course.id]}/6
            </Badge>
          )}
        </div>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">
          Final Assessment: {course.title}
        </h1>
        <p className="mt-2 leading-relaxed text-muted-foreground">
          6 soal dari seluruh lesson course ini. Lulus minimal 4 benar untuk
          menyelesaikan course dan menerima sertifikat.
        </p>
        <form onSubmit={submit} className="mt-6 flex flex-col gap-6">
          <QuizQuestions
            questions={questions}
            answers={answers}
            setAnswers={setAnswers}
            graded={result != null && result.unanswered === 0}
            idPrefix="fq"
          />
          {result && result.unanswered > 0 && (
            <ResultAlert pass={false} title="Belum lengkap">
              Masih ada {result.unanswered} soal belum dijawab.
            </ResultAlert>
          )}
          {result && result.unanswered === 0 && (
            <ResultAlert
              pass={result.score >= 4}
              title={result.score >= 4 ? "Lulus" : "Belum lulus"}
            >
              {result.score >= 4
                ? `Lulus dengan skor ${result.score} dari 6. Course ${course.title} selesai dan sertifikatmu terbit.`
                : `Skor kamu ${result.score} dari 6, belum mencapai batas lulus 4. Ulangi lesson yang pembahasannya belum tepat, lalu coba lagi.`}
            </ResultAlert>
          )}
          <div>
            <Button type="submit">Kirim final assessment</Button>
          </div>
        </form>
      </section>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="outline">
          <a href={`#/course/${course.id}`}>Kembali ke course</a>
        </Button>
        {state.final[course.id] != null && (
          <Button asChild>
            <a href="#/sertifikat">Lihat sertifikat</a>
          </Button>
        )}
      </div>
    </div>
  )
}
