import * as React from "react"
import { toast } from "sonner"
import { HugeiconsIcon } from "@hugeicons/react"
import { CheckmarkCircle02Icon, Alert02Icon } from "@hugeicons/core-free-icons"
import { CATS, lessonBody, makeQuiz } from "@/lib/data"
import {
  useProgress,
  diffLabel,
  unlocked,
  touchDay,
  type Course,
} from "@/lib/store"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { QuizQuestions, grade, ResultAlert, type QuizResult } from "@/components/quiz"
import { practiceForCyber } from "@/lib/practice-data"
import { practiceKeyCyber } from "@/lib/practice"
import { PracticeSection, PracticeComingSoon } from "@/components/practice"

export function LessonPage({ course, idx }: { course: Course; idx: number }) {
  const { state, update } = useProgress()
  const body = lessonBody(course, idx)
  const questions = React.useMemo(() => makeQuiz(course, idx), [course, idx])
  const [answers, setAnswers] = React.useState<(number | null)[]>(
    Array(questions.length).fill(null)
  )
  const [result, setResult] = React.useState<QuizResult | null>(null)
  const [checked, setChecked] = React.useState<boolean[]>(
    Array(body.checklist.length).fill(false)
  )
  const done = !!state.lessons[`${course.id}:${idx}`]
  const pct = Math.round(((idx + 1) / course.topics.length) * 100)

  React.useEffect(() => {
    setAnswers(Array(questions.length).fill(null))
    setResult(null)
    setChecked(Array(body.checklist.length).fill(false))
    if (state.last !== course.id) update((s) => ({ ...s, last: course.id }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course.id, idx])

  if (!unlocked(state, course, "lesson", idx)) {
    return (
      <div className="rounded-xl border border-dashed px-6 py-14 text-center">
        <h1 className="text-lg font-semibold">Lesson ini masih terkunci</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          Selesaikan lesson sebelumnya di {course.title} untuk membuka lesson ini.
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
    const key = `${course.id}:${idx}`
    update((s) =>
      touchDay({
        ...s,
        quiz: {
          ...s.quiz,
          [key]: s.quiz[key] == null ? r.score : Math.max(s.quiz[key], r.score),
        },
      })
    )
  }

  const complete = () => {
    const wasDone = done
    update((s) =>
      touchDay({
        ...s,
        last: course.id,
        lessons: { ...s.lessons, [`${course.id}:${idx}`]: 1 },
      })
    )
    if (!wasDone)
      toast.success("Lesson selesai", {
        description: `+120 XP dari ${course.topics[idx]}. Progress tersimpan.`,
      })
    location.hash =
      idx < course.topics.length - 1
        ? `#/lesson/${course.id}/${idx + 1}`
        : `#/challenge/${course.id}`
  }

  const canComplete = done || (result != null && result.unanswered === 0 && result.score >= 2)

  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#/katalog">Katalog</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href={`#/course/${course.id}`}>{course.title}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Lesson {idx + 1}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mt-5 flex items-center gap-3 text-sm text-muted-foreground">
        <span className="shrink-0">
          Lesson {idx + 1} dari {course.topics.length}
        </span>
        <Progress value={pct} aria-label="Progress lesson dalam course" />
        <span className="shrink-0">{pct}%</span>
      </div>

      <article className="mt-5 rounded-2xl border bg-card p-6 sm:p-8">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">
            <span
              className="size-2 rounded-full"
              style={{ background: CATS[course.cat][1] }}
            />
            {CATS[course.cat][0]}
          </Badge>
          <Badge variant="outline">{diffLabel(course.diff)}</Badge>
          <Badge variant="outline">120 XP + quiz</Badge>
          {practiceForCyber(course.id, idx) && (
            <Badge variant="outline">Praktik 3 langkah</Badge>
          )}
          {done && (
            <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
              Selesai
            </Badge>
          )}
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">{body.topic}</h1>

        <div className="mt-6 rounded-xl bg-muted/60 p-5">
          <h2 className="text-sm font-semibold tracking-wide uppercase">
            Tujuan belajar
          </h2>
          <ul className="mt-3 flex flex-col gap-2 text-[15px] leading-relaxed">
            {body.goals.map((g: string) => (
              <li key={g} className="flex gap-2.5">
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  strokeWidth={2}
                  className="mt-0.5 size-4.5 shrink-0 text-primary"
                />
                {g}
              </li>
            ))}
          </ul>
        </div>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">Konsep inti</h2>
        <p className="mt-3 leading-relaxed">{body.core}</p>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Cara kerja dan hubungan sebab-akibatnya
        </h2>
        <p className="mt-3 leading-relaxed">{body.core2}</p>
        {body.table && (
          <div className="mt-5 overflow-x-auto rounded-xl border">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b bg-muted/60">
                  {body.table[0].map((h: string) => (
                    <th key={h} className="px-4 py-2.5 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.table.slice(1).map((row: string[], ri: number) => (
                  <tr key={ri} className="border-b last:border-0">
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-4 py-2.5 align-top">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {body.how && <p className="mt-4 leading-relaxed">{body.how}</p>}

        <div className="mt-8 rounded-xl border-l-4 border-primary bg-muted/40 p-5">
          <h2 className="font-semibold">Contoh konkret</h2>
          <p className="mt-2 leading-relaxed">{body.example}</p>
          {body.code && (
            <pre className="codebox" aria-label="Contoh perintah atau bukti">
              {body.code}
            </pre>
          )}
        </div>

        <div className="mt-5 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-5 text-amber-950">
          <h2 className="flex items-center gap-2 font-semibold">
            <HugeiconsIcon icon={Alert02Icon} strokeWidth={2} className="size-5" />
            Kesalahan umum dan miskonsepsi
          </h2>
          {body.mistakeClaim ? (
            <>
              <p className="mt-2 leading-relaxed">
                <strong>Anggapan keliru:</strong> {body.mistakeClaim}
              </p>
              <p className="mt-2 leading-relaxed">{body.mistakeWhy}</p>
            </>
          ) : (
            <p className="mt-2 leading-relaxed">{body.mistake}</p>
          )}
        </div>

        <div className="mt-5 rounded-xl border-l-4 border-emerald-600 bg-emerald-50 p-5 text-emerald-950">
          <h2 className="font-semibold">
            Sudut pandang defender: langkah praktik
          </h2>
          <div className="mt-3 flex flex-col gap-3">
            {body.checklist.map((item: string, i: number) => (
              <div key={i} className="flex items-start gap-3">
                <Checkbox
                  id={`check-${i}`}
                  checked={checked[i]}
                  onCheckedChange={(v) => {
                    const next = [...checked]
                    next[i] = v === true
                    setChecked(next)
                  }}
                  className="mt-0.5 bg-white"
                />
                <Label
                  htmlFor={`check-${i}`}
                  className="cursor-pointer text-[15px] leading-relaxed font-normal"
                >
                  {item}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Ringkasan poin kunci
        </h2>
        {body.summaryPoints ? (
          <ul className="mt-3 flex flex-col gap-2 leading-relaxed">
            {body.summaryPoints.map((s: string) => (
              <li key={s} className="flex gap-2.5">
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  strokeWidth={2}
                  className="mt-1 size-4.5 shrink-0 text-emerald-700"
                />
                {s}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 leading-relaxed">{body.summary}</p>
        )}
      </article>

      {practiceForCyber(course.id, idx) ? (
        <PracticeSection
          pkey={practiceKeyCyber(course.id, idx)}
          session={practiceForCyber(course.id, idx)!}
          label={`${course.title}: ${body.topic}`}
          href={`#/lesson/${course.id}/${idx}`}
        />
      ) : (
        <PracticeComingSoon
          note={`Praktik learning by doing untuk course ${course.id} menyusul di fase berikutnya. Saat ini praktik bertahap tersedia penuh di course 1-50, dan materi serta quiz lesson ini tetap bisa dikerjakan seperti biasa.`}
        />
      )}

      <section
        aria-label="Quiz lesson"
        className="mt-5 rounded-2xl border bg-card p-6 sm:p-8"
      >
        <h2 className="text-xl font-semibold tracking-tight">
          Quiz: cek pemahaman
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          3 soal berbasis skenario. Lulus minimal 2 benar untuk menyelesaikan
          lesson. Tiap jawaban benar bernilai 25 XP.
        </p>
        <form onSubmit={submit} className="mt-6 flex flex-col gap-6">
          <QuizQuestions
            questions={questions}
            answers={answers}
            setAnswers={setAnswers}
            graded={result != null && result.unanswered === 0}
            idPrefix="lq"
          />
          {result && result.unanswered > 0 && (
            <ResultAlert pass={false} title="Belum lengkap">
              Masih ada {result.unanswered} soal belum dijawab.
            </ResultAlert>
          )}
          {result && result.unanswered === 0 && (
            <ResultAlert
              pass={result.score >= 2}
              title={result.score >= 2 ? "Lulus" : "Belum lulus"}
            >
              {result.score >= 2
                ? `Skor kamu ${result.score} dari 3. Lesson siap ditandai selesai.`
                : `Skor kamu ${result.score} dari 3. Baca pembahasan di tiap soal, lalu coba lagi.`}
            </ResultAlert>
          )}
          <div>
            <Button type="submit">Periksa jawaban</Button>
          </div>
        </form>
      </section>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="outline">
          <a
            href={
              idx > 0 ? `#/lesson/${course.id}/${idx - 1}` : `#/course/${course.id}`
            }
          >
            {idx > 0 ? "Lesson sebelumnya" : "Kembali ke course"}
          </a>
        </Button>
        <Button onClick={complete} disabled={!canComplete}>
          Tandai selesai dan lanjut
        </Button>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        {done
          ? "Lesson ini sudah selesai. Kamu bisa mengulang quiz atau lanjut."
          : "Selesaikan quiz dengan minimal 2 jawaban benar untuk membuka tombol selesai."}
      </p>
    </div>
  )
}
