import * as React from "react"
import { toast } from "sonner"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CheckmarkCircle02Icon,
  Cancel01Icon,
  LockIcon,
  PlayIcon,
  RefreshIcon,
  EyeIcon,
  InformationCircleIcon,
  ExternalLinkIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons"
import {
  useCases,
  CASE_XP,
  type CaseStudy,
  type CaseStep,
} from "@/lib/cases"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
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

/* Mesin studi kasus interaktif bertahap untuk kedua jalur.
   Alur: latar dan masalah, bukti (log/data/kode/tabel), tahapan
   keputusan yang terbuka berurutan, lalu pembahasan lengkap. */

/** Kartu studi kasus di halaman course. */
export function CaseStudyCard({
  caseKey,
  href,
  study,
  segeraNote,
}: {
  caseKey: string
  href: string
  study?: CaseStudy
  segeraNote?: string
}) {
  const { cases } = useCases()
  const done = !!cases.done[caseKey]
  if (!study) {
    return (
      <section
        aria-label="Studi kasus"
        className="rounded-2xl border border-dashed bg-card p-6"
      >
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-semibold">Studi kasus course ini menyusul</h3>
          <Badge variant="outline">
            <HugeiconsIcon icon={LockIcon} strokeWidth={2} />
            Segera
          </Badge>
        </div>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {segeraNote ||
            "Studi kasus untuk course ini sedang disiapkan dan akan tampil di sini."}
        </p>
      </section>
    )
  }
  return (
    <section
      aria-label="Studi kasus"
      className="rounded-2xl border bg-card p-6"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary">
          <HugeiconsIcon icon={Search01Icon} strokeWidth={2} />
          Studi Kasus
        </Badge>
        <Badge variant="outline">{CASE_XP} XP</Badge>
        {done ? (
          <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
            Selesai {cases.done[caseKey]}
          </Badge>
        ) : (
          <Badge variant="outline">Belum dikerjakan</Badge>
        )}
      </div>
      <h3 className="mt-3 text-lg leading-snug font-semibold">
        {study.judul}
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">{study.org}</p>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
        {study.masalah}
      </p>
      <p className="mt-3 text-sm text-muted-foreground">
        {study.tahapan.length} tahap keputusan interaktif, bukti log dan data,
        lalu pembahasan lengkap. Statusnya tersimpan terpisah dari progress
        lesson.
      </p>
      <Button asChild className="mt-5" variant={done ? "outline" : "default"}>
        <a href={href}>
          <HugeiconsIcon icon={PlayIcon} strokeWidth={2} />
          {done ? "Ulangi studi kasus" : "Mulai studi kasus"}
        </a>
      </Button>
    </section>
  )
}

function PilihStep({
  step,
  onDone,
}: {
  step: Extract<CaseStep, { kind: "pilih" }>
  onDone: () => void
}) {
  const [picked, setPicked] = React.useState<number | null>(null)
  const [wrong, setWrong] = React.useState<number[]>([])
  const solved = picked != null && !!step.opsi[picked].benar
  const pick = (i: number) => {
    if (solved) return
    setPicked(i)
    if (step.opsi[i].benar) onDone()
    else setWrong((w) => (w.includes(i) ? w : [...w, i]))
  }
  return (
    <div>
      <p className="leading-relaxed">{step.soal}</p>
      <div className="mt-4 flex flex-col gap-2.5" role="group" aria-label="Pilihan keputusan">
        {step.opsi.map((o, i) => {
          const isPicked = picked === i
          const isWrong = wrong.includes(i)
          return (
            <button
              key={i}
              type="button"
              onClick={() => pick(i)}
              disabled={solved && !isPicked}
              aria-pressed={isPicked}
              className={cn(
                "rounded-xl border px-4 py-3 text-left text-sm leading-relaxed transition-colors",
                !isPicked && !isWrong && "hover:bg-muted/60",
                isWrong && "border-amber-500/60 bg-amber-50 text-amber-950",
                solved && isPicked &&
                  "border-emerald-600 bg-emerald-50 text-emerald-950",
                solved && !isPicked && "opacity-60"
              )}
            >
              <span className="flex items-start gap-2.5">
                {solved && isPicked ? (
                  <HugeiconsIcon
                    icon={CheckmarkCircle02Icon}
                    strokeWidth={2}
                    className="mt-0.5 size-4.5 shrink-0 text-emerald-700"
                  />
                ) : isWrong ? (
                  <HugeiconsIcon
                    icon={Cancel01Icon}
                    strokeWidth={2}
                    className="mt-0.5 size-4.5 shrink-0 text-amber-700"
                  />
                ) : (
                  <span className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold text-muted-foreground">
                    {String.fromCharCode(65 + i)}
                  </span>
                )}
                <span>{o.teks}</span>
              </span>
            </button>
          )
        })}
      </div>
      {picked != null && (
        <div
          aria-live="polite"
          className={cn(
            "mt-4 rounded-xl border px-4 py-3 text-sm leading-relaxed",
            solved
              ? "border-emerald-600/40 bg-emerald-50 text-emerald-950"
              : "border-amber-500/50 bg-amber-50 text-amber-950"
          )}
        >
          <strong>{solved ? "Keputusan tepat. " : "Belum tepat. "}</strong>
          {step.opsi[picked].bahas}
          {!solved && " Coba pilihan lain."}
        </div>
      )}
    </div>
  )
}

function shuffledOrder(n: number, seed: string) {
  const idx = Array.from({ length: n }, (_, i) => i)
  let h = 0
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  for (let i = n - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0
    const j = h % (i + 1)
    ;[idx[i], idx[j]] = [idx[j], idx[i]]
  }
  if (idx.every((v, i) => v === i) && n > 1) idx.push(idx.shift()!)
  return idx
}

function UrutStep({
  step,
  seed,
  onDone,
}: {
  step: Extract<CaseStep, { kind: "urut" }>
  seed: string
  onDone: () => void
}) {
  const order = React.useMemo(
    () => shuffledOrder(step.langkah.length, seed + step.judul),
    [seed, step]
  )
  const [picks, setPicks] = React.useState<number[]>([])
  const [result, setResult] = React.useState<null | { ok: boolean; tepat: number }>(
    null
  )
  const solved = !!result?.ok
  const toggle = (i: number) => {
    if (solved) return
    setResult(null)
    setPicks((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]))
  }
  const check = () => {
    const tepat = picks.filter((v, i) => v === i).length
    const ok = tepat === step.langkah.length
    setResult({ ok, tepat })
    if (ok) onDone()
  }
  return (
    <div>
      <p className="leading-relaxed">{step.soal}</p>
      <p className="mt-2 text-sm text-muted-foreground">
        Klik langkah-langkah berikut sesuai urutan pengerjaannya. Klik lagi
        untuk membatalkan pilihan.
      </p>
      <div className="mt-4 flex flex-col gap-2.5">
        {order.map((li) => {
          const pos = picks.indexOf(li)
          return (
            <button
              key={li}
              type="button"
              onClick={() => toggle(li)}
              disabled={solved}
              aria-pressed={pos >= 0}
              className={cn(
                "rounded-xl border px-4 py-3 text-left text-sm leading-relaxed transition-colors",
                pos < 0 && "hover:bg-muted/60",
                pos >= 0 && !solved && "border-primary bg-primary/5",
                solved && "border-emerald-600 bg-emerald-50 text-emerald-950"
              )}
            >
              <span className="flex items-start gap-3">
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                    pos >= 0
                      ? solved
                        ? "bg-emerald-600 text-white"
                        : "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {pos >= 0 ? pos + 1 : "·"}
                </span>
                <span>{step.langkah[li]}</span>
              </span>
            </button>
          )
        })}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          onClick={check}
          disabled={picks.length !== step.langkah.length || solved}
        >
          Periksa urutan
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            setPicks([])
            setResult(null)
          }}
          disabled={solved || picks.length === 0}
        >
          <HugeiconsIcon icon={RefreshIcon} strokeWidth={2} />
          Ulangi pilihan
        </Button>
      </div>
      {result && (
        <div
          aria-live="polite"
          className={cn(
            "mt-4 rounded-xl border px-4 py-3 text-sm leading-relaxed",
            result.ok
              ? "border-emerald-600/40 bg-emerald-50 text-emerald-950"
              : "border-amber-500/50 bg-amber-50 text-amber-950"
          )}
        >
          {result.ok ? (
            <>
              <strong>Urutan benar. </strong>
              {step.bahas}
            </>
          ) : (
            <>
              <strong>Belum tepat. </strong>
              {result.tepat} dari {step.langkah.length} posisi sudah benar.
              Pikirkan langkah mana yang harus mendahului yang lain, lalu coba
              lagi.
            </>
          )}
        </div>
      )}
    </div>
  )
}

function KodeStep({
  step,
  onDone,
}: {
  step: Extract<CaseStep, { kind: "kode" }>
  onDone: () => void
}) {
  const [code, setCode] = React.useState(step.starter)
  const [result, setResult] = React.useState<
    null | { pass: boolean; checks: { label: string; ok: boolean }[] }
  >(null)
  const [showHint, setShowHint] = React.useState(false)
  const [showSolution, setShowSolution] = React.useState(false)
  const solved = !!result?.pass
  const check = () => {
    const checks = step.checks.map((c) => {
      let ok = false
      try {
        ok = new RegExp(c.pattern, c.flags || "").test(code)
      } catch {
        ok = false
      }
      return { label: c.label, ok }
    })
    const pass = checks.every((c) => c.ok)
    setResult({ pass, checks })
    if (pass) onDone()
  }
  return (
    <div>
      <p className="leading-relaxed">{step.soal}</p>
      <div className="mt-4 overflow-hidden rounded-xl border bg-neutral-950">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2">
          <Badge variant="secondary" className="font-mono">
            {step.lang}
          </Badge>
          <span className="text-xs text-neutral-400">
            Perbaiki kode ini, lalu periksa
          </span>
          {solved && (
            <Badge className="ml-auto bg-emerald-600 text-white hover:bg-emerald-600">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
              Lulus
            </Badge>
          )}
        </div>
        <label htmlFor={`case-editor-${step.judul}`} className="sr-only">
          Editor perbaikan kode studi kasus
        </label>
        <textarea
          id={`case-editor-${step.judul}`}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Tab") {
              e.preventDefault()
              const el = e.currentTarget
              const start = el.selectionStart
              const next = code.slice(0, start) + "  " + code.slice(el.selectionEnd)
              setCode(next)
              requestAnimationFrame(() => {
                el.selectionStart = el.selectionEnd = start + 2
              })
            }
          }}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          rows={Math.min(Math.max(code.split("\n").length, 5), 16)}
          className="max-h-96 w-full resize-y bg-transparent px-4 py-3 font-mono text-[13px] leading-6 whitespace-pre text-neutral-100 outline-none"
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button onClick={check}>Periksa perbaikan</Button>
        <Button
          variant="outline"
          onClick={() => {
            setCode(step.starter)
            setResult(null)
          }}
        >
          <HugeiconsIcon icon={RefreshIcon} strokeWidth={2} />
          Reset
        </Button>
        <Button
          variant="outline"
          onClick={() => setShowHint((v) => !v)}
          aria-expanded={showHint}
        >
          <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={2} />
          Petunjuk
        </Button>
        <Button
          variant="ghost"
          onClick={() => setShowSolution((v) => !v)}
          aria-expanded={showSolution}
        >
          <HugeiconsIcon icon={EyeIcon} strokeWidth={2} />
          {showSolution ? "Sembunyikan solusi" : "Lihat solusi"}
        </Button>
      </div>
      {showHint && (
        <div className="mt-4 rounded-xl bg-muted/60 px-4 py-3 text-sm leading-relaxed">
          <strong>Petunjuk:</strong> {step.hint}
        </div>
      )}
      {result && (
        <div
          aria-live="polite"
          className={cn(
            "mt-4 rounded-xl border px-4 py-3 text-sm leading-relaxed",
            result.pass
              ? "border-emerald-600/40 bg-emerald-50 text-emerald-950"
              : "border-amber-500/50 bg-amber-50 text-amber-950"
          )}
        >
          <strong>{result.pass ? "Perbaikan diterima. " : "Belum lulus. "}</strong>
          <ul className="mt-2.5 flex flex-col gap-1.5">
            {result.checks.map((c) => (
              <li key={c.label} className="flex items-start gap-2">
                <HugeiconsIcon
                  icon={c.ok ? CheckmarkCircle02Icon : Cancel01Icon}
                  strokeWidth={2}
                  className={cn(
                    "mt-0.5 size-4 shrink-0",
                    c.ok ? "text-emerald-700" : "text-amber-700"
                  )}
                />
                {c.label}
              </li>
            ))}
          </ul>
          {result.pass && <p className="mt-3">{step.bahas}</p>}
        </div>
      )}
      {showSolution && (
        <div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-semibold">Solusi</h4>
            <Button size="sm" variant="outline" onClick={() => setCode(step.solusi)}>
              Pakai solusi ini di editor
            </Button>
          </div>
          <pre className="codebox" aria-label="Kode solusi studi kasus">
            {step.solusi}
          </pre>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {step.bahas}
          </p>
        </div>
      )}
    </div>
  )
}

export function CaseStudyPage({
  caseKey,
  study,
  courseTitle,
  courseHref,
  refs,
}: {
  caseKey: string
  study: CaseStudy
  courseTitle: string
  courseHref: string
  refs: [string, string][]
}) {
  const { cases, completeCase } = useCases()
  const alreadyDone = !!cases.done[caseKey]
  const [doneSteps, setDoneSteps] = React.useState<boolean[]>(
    study.tahapan.map(() => false)
  )
  const [runId, setRunId] = React.useState(0)
  const allDone = doneSteps.every(Boolean)
  const doneCount = doneSteps.filter(Boolean).length

  React.useEffect(() => {
    if (allDone && !alreadyDone) {
      completeCase(caseKey)
      toast.success("Studi kasus selesai", {
        description: `+${CASE_XP} XP dari ${study.judul}. Status tersimpan terpisah dari progress lesson.`,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allDone])

  const restart = () => {
    setDoneSteps(study.tahapan.map(() => false))
    setRunId((v) => v + 1)
    window.scrollTo({ top: 0, behavior: "smooth" })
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
            <BreadcrumbLink href={courseHref}>{courseTitle}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Studi Kasus</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <article className="mt-5 rounded-2xl border bg-card p-6 sm:p-8">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">
            <HugeiconsIcon icon={Search01Icon} strokeWidth={2} />
            Studi Kasus
          </Badge>
          <Badge variant="outline">{CASE_XP} XP</Badge>
          <Badge variant="outline">{courseTitle}</Badge>
          {(alreadyDone || allDone) && (
            <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
              Selesai{cases.done[caseKey] ? ` ${cases.done[caseKey]}` : ""}
            </Badge>
          )}
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance">
          {study.judul}
        </h1>
        <p className="mt-2 text-sm font-medium text-muted-foreground">
          {study.org}
        </p>
        {study.latar.map((p) => (
          <p key={p} className="mt-4 leading-relaxed">
            {p}
          </p>
        ))}
        <div className="mt-5 rounded-xl bg-muted/60 px-4 py-3.5 leading-relaxed">
          <strong>Masalahnya:</strong> {study.masalah}
        </div>

        <h2 className="mt-8 text-xl font-semibold tracking-tight">
          Bukti yang tersedia
        </h2>
        <div className="mt-4 flex flex-col gap-5">
          {study.bukti.map((b) => (
            <div key={b.judul}>
              <h3 className="text-sm font-semibold">{b.judul}</h3>
              {b.isi && (
                <pre className="codebox" aria-label={b.judul}>
                  {b.isi}
                </pre>
              )}
              {b.tabel && (
                <div className="mt-2 overflow-x-auto rounded-xl border">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b bg-muted/60">
                        {b.tabel.kolom.map((k) => (
                          <th key={k} className="px-3.5 py-2.5 font-semibold">
                            {k}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.tabel.baris.map((row, ri) => (
                        <tr key={ri} className="border-b last:border-0">
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className="px-3.5 py-2.5 align-top whitespace-pre-wrap"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      </article>

      <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
        <span className="shrink-0">
          Tahap {Math.min(doneCount + 1, study.tahapan.length)} dari{" "}
          {study.tahapan.length}
        </span>
        <Progress
          value={(doneCount / study.tahapan.length) * 100}
          aria-label="Progress tahapan studi kasus"
        />
        <span className="shrink-0">
          {doneCount}/{study.tahapan.length} selesai
        </span>
      </div>

      <div key={runId} className="mt-4 flex flex-col gap-4">
        {study.tahapan.map((step, i) => {
          const unlocked = i === 0 || doneSteps[i - 1]
          const done = doneSteps[i]
          return (
            <section
              key={`${runId}-${i}`}
              aria-label={step.judul}
              className={cn(
                "rounded-2xl border bg-card p-6 sm:p-7",
                !unlocked && "opacity-70"
              )}
            >
              <div className="mb-4 flex items-center gap-3">
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                    done && "bg-emerald-600 text-white",
                    !done && unlocked && "bg-primary text-primary-foreground",
                    !unlocked && "bg-muted text-muted-foreground"
                  )}
                >
                  {done ? (
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      strokeWidth={2}
                      className="size-4.5"
                    />
                  ) : unlocked ? (
                    i + 1
                  ) : (
                    <HugeiconsIcon icon={LockIcon} strokeWidth={2} className="size-4" />
                  )}
                </span>
                <h2 className="text-lg font-semibold tracking-tight">
                  {step.judul}
                </h2>
                <Badge variant="outline" className="ml-auto shrink-0">
                  {step.kind === "pilih"
                    ? "Keputusan"
                    : step.kind === "urut"
                      ? "Urutan langkah"
                      : "Perbaikan kode"}
                </Badge>
              </div>
              {unlocked ? (
                step.kind === "pilih" ? (
                  <PilihStep
                    step={step}
                    onDone={() =>
                      setDoneSteps((d) => d.map((v, j) => (j === i ? true : v)))
                    }
                  />
                ) : step.kind === "urut" ? (
                  <UrutStep
                    step={step}
                    seed={caseKey}
                    onDone={() =>
                      setDoneSteps((d) => d.map((v, j) => (j === i ? true : v)))
                    }
                  />
                ) : (
                  <KodeStep
                    step={step}
                    onDone={() =>
                      setDoneSteps((d) => d.map((v, j) => (j === i ? true : v)))
                    }
                  />
                )
              ) : (
                <p className="text-sm text-muted-foreground">
                  Selesaikan tahap sebelumnya untuk membuka tahap ini.
                </p>
              )}
            </section>
          )
        })}
      </div>

      {(allDone || alreadyDone) && (
        <article className="mt-6 rounded-2xl border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold tracking-tight">
              Pembahasan lengkap
            </h2>
            <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
              Studi kasus selesai
            </Badge>
          </div>
          <h3 className="mt-5 font-semibold">Akar masalah</h3>
          <p className="mt-2 leading-relaxed">{study.pembahasan.akar}</p>
          <h3 className="mt-6 font-semibold">Langkah penyelesaian</h3>
          <ol className="mt-3 flex flex-col gap-2.5 leading-relaxed">
            {study.pembahasan.langkah.map((l, i) => (
              <li key={l} className="flex gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <span>{l}</span>
              </li>
            ))}
          </ol>
          <h3 className="mt-6 font-semibold">Hasil</h3>
          <p className="mt-2 leading-relaxed">{study.pembahasan.hasil}</p>
          <h3 className="mt-6 font-semibold">Pelajaran</h3>
          <ul className="mt-3 flex flex-col gap-2 leading-relaxed">
            {study.pembahasan.pelajaran.map((p) => (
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
          <Separator className="my-6" />
          <h3 className="font-semibold">Referensi resmi</h3>
          <ul className="mt-3 flex flex-col gap-2">
            {refs.map(([label, url]) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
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
        </article>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="outline">
          <a href={courseHref}>Kembali ke course</a>
        </Button>
        {(allDone || alreadyDone) && (
          <Button variant="outline" onClick={restart}>
            <HugeiconsIcon icon={RefreshIcon} strokeWidth={2} />
            Ulangi dari tahap pertama
          </Button>
        )}
      </div>
    </div>
  )
}
