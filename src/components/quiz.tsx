import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { CheckmarkCircle02Icon, Alert02Icon } from "@hugeicons/core-free-icons"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { cn } from "@/lib/utils"

export type QuizQuestion = {
  q: string
  options: string[]
  answer: number
  explain: string
}

export type QuizResult = { score: number; unanswered: number }

export function QuizQuestions({
  questions,
  answers,
  setAnswers,
  graded,
  idPrefix,
}: {
  questions: QuizQuestion[]
  answers: (number | null)[]
  setAnswers: (a: (number | null)[]) => void
  graded: boolean
  idPrefix: string
}) {
  return (
    <div className="flex flex-col gap-6">
      {questions.map((q, qi) => (
        <fieldset key={qi} className="flex flex-col gap-3">
          <legend className="mb-1 text-[15px] font-medium">
            {qi + 1}. {q.q}
          </legend>
          <RadioGroup
            value={answers[qi] == null ? undefined : String(answers[qi])}
            onValueChange={(v) => {
              const next = [...answers]
              next[qi] = +v
              setAnswers(next)
            }}
            aria-label={`Soal ${qi + 1}`}
          >
            {q.options.map((o, oi) => {
              const id = `${idPrefix}-${qi}-${oi}`
              const isAnswer = graded && oi === q.answer
              const isWrong = graded && answers[qi] === oi && oi !== q.answer
              return (
                <Label
                  key={oi}
                  htmlFor={id}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-sm font-normal transition-colors hover:bg-muted/60",
                    isAnswer && "border-emerald-600 bg-emerald-50 text-emerald-950",
                    isWrong && "border-destructive bg-destructive/5"
                  )}
                >
                  <RadioGroupItem value={String(oi)} id={id} className="mt-0.5" />
                  <span>{o}</span>
                </Label>
              )
            })}
          </RadioGroup>
          {graded && answers[qi] != null && (
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">
                {answers[qi] === q.answer ? "Benar. " : "Belum tepat. "}
              </strong>
              {q.explain}
            </p>
          )}
        </fieldset>
      ))}
    </div>
  )
}

export function grade(questions: QuizQuestion[], answers: (number | null)[]): QuizResult {
  let score = 0
  let unanswered = 0
  questions.forEach((q, i) => {
    if (answers[i] == null) unanswered++
    else if (answers[i] === q.answer) score++
  })
  return { score, unanswered }
}

export function ResultAlert({
  pass,
  title,
  children,
}: {
  pass: boolean
  title: string
  children: React.ReactNode
}) {
  return (
    <Alert
      className={cn(
        pass
          ? "border-emerald-600/40 bg-emerald-50 text-emerald-950 [&>svg]:text-emerald-700"
          : "border-destructive/40 bg-destructive/5 [&>svg]:text-destructive"
      )}
    >
      <HugeiconsIcon icon={pass ? CheckmarkCircle02Icon : Alert02Icon} strokeWidth={2} />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className="text-inherit/80">{children}</AlertDescription>
    </Alert>
  )
}
