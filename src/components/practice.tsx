import * as React from "react"
import { toast } from "sonner"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  AlertCircleIcon,
  CheckmarkCircle02Icon,
  Hammer01Icon,
  LightbulbIcon,
  RefreshIcon,
  StarIcon,
  Target01Icon,
} from "@hugeicons/core-free-icons"
import {
  checkIsi,
  checkKode,
  checkTandai,
  checkTerminal,
  starsFor,
  usePractice,
  xpForStars,
  type PracticeSession,
  type PracticeStep,
} from "@/lib/practice"
import { runInWorker, stripTypes } from "@/lib/code-runner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

export function Stars({ n, className }: { n: number; className?: string }) {
  return (
    <span
      className={cn("inline-flex items-center gap-0.5", className)}
      aria-label={`${n} dari 3 bintang`}
    >
      {[1, 2, 3].map((i) => (
        <HugeiconsIcon
          key={i}
          icon={StarIcon}
          strokeWidth={2}
          className={cn(
            "size-4",
            i <= n
              ? "fill-amber-400 text-amber-500"
              : "text-muted-foreground/40"
          )}
        />
      ))}
    </span>
  )
}

const LANGKAH_LABEL = ["Terbimbing", "Mandiri", "Tantangan kecil"]

function shuffleSeed(seed: string, n: number) {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0
  const arr = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0
    const j = h % (i + 1)
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  if (arr.every((v, i) => v === i) && n > 1) [arr[0], arr[1]] = [arr[1], arr[0]]
  return arr
}

type Feedback = { ok: boolean; pesan: string } | null

export function PracticeSection({
  pkey,
  session,
  label,
  href,
  onFinish,
  allowSolution = false,
  codeSeed,
  onCodeChange,
}: {
  pkey: string
  session: PracticeSession
  label: string
  href: string
  /** Dipanggil saat praktik selesai (Backend: menyelesaikan lesson). */
  onFinish?: () => void
  /** Tampilkan tombol solusi editor (Backend: solusi latihan lama dipertahankan). */
  allowSolution?: boolean
  /** Kode tersimpan dari latihan lama, dipakai sebagai isi awal editor. */
  codeSeed?: string
  /** Simpan perubahan editor tantangan (progress kode lama tetap utuh). */
  onCodeChange?: (code: string) => void
}) {
  const { practice, recordDraft, finishPractice, resetPractice } = usePractice()
  const done = practice.done[pkey]
  const draft = practice.draft[pkey]

  const [started, setStarted] = React.useState(false)
  const [stepIdx, setStepIdx] = React.useState(0)
  const [mistakes, setMistakes] = React.useState(0)
  const [hints, setHints] = React.useState(0)
  const [hintLevel, setHintLevel] = React.useState(0)
  const [feedback, setFeedback] = React.useState<Feedback>(null)
  const [stepDone, setStepDone] = React.useState(false)
  const [finished, setFinished] = React.useState<{
    stars: number
    xp: number
  } | null>(null)

  // Keadaan workspace per langkah
  const [cmd, setCmd] = React.useState("")
  const [picked, setPicked] = React.useState<number[]>([])
  const [order, setOrder] = React.useState<number[]>([])
  const [values, setValues] = React.useState<string[]>([])
  const [code, setCode] = React.useState("")
  const [codeChecks, setCodeChecks] = React.useState<boolean[] | null>(null)
  const [codeOutput, setCodeOutput] = React.useState<string | null>(null)
  const [codeRunning, setCodeRunning] = React.useState(false)
  const [wrongOpts, setWrongOpts] = React.useState<number[]>([])
  const [showSolution, setShowSolution] = React.useState(false)

  const step: PracticeStep = session.langkah[stepIdx]

  const resetWorkspace = React.useCallback(
    (idx: number) => {
      const s = session.langkah[idx]
      setCmd("")
      setPicked([])
      setOrder([])
      setValues(s.kind === "isi" ? s.fields.map(() => "") : [])
      setCode(s.kind === "kode" ? (codeSeed ?? s.starter) : "")
      setCodeChecks(null)
      setCodeOutput(null)
      setShowSolution(false)
      setWrongOpts([])
      setFeedback(null)
      setStepDone(false)
      setHintLevel(0)
    },
    [session, codeSeed]
  )

  const begin = (fromStep: number, m: number, h: number) => {
    setStarted(true)
    setFinished(null)
    setStepIdx(fromStep)
    setMistakes(m)
    setHints(h)
    resetWorkspace(fromStep)
  }

  const persist = (s: number, m: number, h: number) =>
    recordDraft(pkey, { step: s, mistakes: m, hints: h }, label, href)

  const fail = (pesan: string) => {
    const m = mistakes + 1
    setMistakes(m)
    setFeedback({ ok: false, pesan })
    persist(stepIdx, m, hints)
  }

  const succeed = () => {
    setStepDone(true)
    setFeedback({ ok: true, pesan: step.bahas })
    persist(stepIdx, mistakes, hints)
  }

  const next = () => {
    if (stepIdx < 2) {
      const n = stepIdx + 1
      setStepIdx(n)
      resetWorkspace(n)
      persist(n, mistakes, hints)
    } else {
      const stars = starsFor(mistakes, hints)
      finishPractice(pkey, stars)
      onFinish?.()
      setFinished({ stars, xp: xpForStars(stars) })
      toast.success("Praktik selesai", {
        description: `${stars} bintang, +${xpForStars(stars)} XP praktik dari ${session.judul}.`,
      })
    }
  }

  const useHint = () => {
    if (hintLevel >= 2) return
    const h = hints + 1
    setHints(h)
    setHintLevel(hintLevel + 1)
    persist(stepIdx, mistakes, h)
  }

  const restart = () => {
    resetPractice(pkey)
    begin(0, 0, 0)
  }

  const check = async () => {
    if (step.kind === "terminal") {
      const r = checkTerminal(step, cmd)
      if (r.ok) succeed()
      else fail(r.pesan!)
    } else if (step.kind === "tandai") {
      const r = checkTandai(step, picked)
      if (r.ok) succeed()
      else fail(r.pesan!)
    } else if (step.kind === "urut") {
      if (order.length < step.langkah.length) {
        fail("Urutannya belum lengkap. Susun semua langkah dulu, baru periksa.")
      } else if (order.every((v, i) => v === i)) succeed()
      else
        fail(
          "Urutan itu belum tepat. Pikirkan sebab-akibatnya: langkah mana yang harus terjadi sebelum langkah berikutnya bisa jalan?"
        )
    } else if (step.kind === "isi") {
      const r = checkIsi(step, values)
      if (r.ok) succeed()
      else fail(r.pesan!)
    } else if (step.kind === "kode" && step.run) {
      setCodeRunning(true)
      try {
        const { output, error } = await runInWorker(stripTypes(code))
        setCodeOutput(error ? `Error: ${error}` : output)
        if (!error && output.trim() === (step.expected ?? "").trim()) {
          succeed()
        } else {
          fail(
            error
              ? `Kode error saat dijalankan: ${error}. Perbaiki di editor lalu jalankan lagi.`
              : `Output program belum cocok. Diharapkan: ${(step.expected ?? "").replace(/\n/g, " / ")}. Periksa output di bawah editor lalu coba lagi.`
          )
        }
      } finally {
        setCodeRunning(false)
      }
    } else if (step.kind === "kode") {
      const r = checkKode(step, code)
      setCodeChecks(r.hasil)
      if (r.ok) succeed()
      else {
        const gagal = step.checks
          .filter((_, i) => !r.hasil[i])
          .map((c) => c.label)
        fail(
          `Belum lolos: ${gagal.join("; ")}. Perbaiki di editor lalu periksa lagi.`
        )
      }
    }
  }

  const pickOption = (i: number) => {
    if (step.kind !== "pilih" || stepDone || wrongOpts.includes(i)) return
    const opsi = step.opsi[i]
    if (opsi.benar) {
      setPicked([i])
      setStepDone(true)
      setFeedback({ ok: true, pesan: `${opsi.akibat} ${step.bahas}` })
      persist(stepIdx, mistakes, hints)
    } else {
      setWrongOpts([...wrongOpts, i])
      fail(opsi.akibat)
    }
  }

  const header = (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
          <HugeiconsIcon
            icon={Hammer01Icon}
            strokeWidth={2}
            className="size-5 text-primary"
          />
          Praktik: {session.judul}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Learning by doing, 3 langkah bertahap di workspace simulasi. Sampai 60
          XP praktik dan 3 bintang.
        </p>
      </div>
      {done && !started && (
        <div className="flex items-center gap-2">
          <Stars n={done.stars} />
          <Badge variant="secondary">{done.xp} XP</Badge>
        </div>
      )}
    </div>
  )

  if (!started) {
    return (
      <section
        aria-label="Praktik learning by doing"
        className="mt-5 rounded-2xl border bg-card p-6 sm:p-8"
      >
        {header}
        <p className="mt-4 leading-relaxed">{session.konteks}</p>
        <p className="mt-3 flex gap-2.5 leading-relaxed">
          <HugeiconsIcon
            icon={Target01Icon}
            strokeWidth={2}
            className="mt-1 size-4.5 shrink-0 text-primary"
          />
          <span>
            <strong>Tujuan:</strong> {session.tujuan}
          </span>
        </p>
        <ol className="mt-4 flex flex-col gap-2">
          {session.langkah.map((s, i) => (
            <li key={i} className="flex items-center gap-3 text-sm">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                {i + 1}
              </span>
              <span className="font-medium">{s.judul}</span>
              <Badge variant="outline">{LANGKAH_LABEL[i]}</Badge>
              {draft && draft.step > i && (
                <HugeiconsIcon
                  icon={CheckmarkCircle02Icon}
                  strokeWidth={2}
                  className="size-4 text-emerald-600"
                />
              )}
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {draft && draft.step > 0 ? (
            <>
              <Button
                onClick={() => begin(draft.step, draft.mistakes, draft.hints)}
              >
                Lanjutkan dari langkah {draft.step + 1}
              </Button>
              <Button variant="outline" onClick={restart}>
                Ulangi dari awal
              </Button>
            </>
          ) : (
            <Button onClick={() => begin(0, 0, 0)}>
              {done ? "Main lagi, perbaiki bintang" : "Mulai praktik"}
            </Button>
          )}
          {done && (
            <span className="text-sm text-muted-foreground">
              Sudah selesai dengan {done.stars} bintang. Main lagi tidak
              mengurangi bintang terbaikmu.
            </span>
          )}
        </div>
      </section>
    )
  }

  if (finished) {
    return (
      <section
        aria-label="Praktik selesai"
        className="mt-5 rounded-2xl border bg-card p-6 sm:p-8"
      >
        {header}
        <div className="mt-5 rounded-xl bg-emerald-50 p-5 text-emerald-950">
          <div className="flex flex-wrap items-center gap-3">
            <Stars n={finished.stars} />
            <span className="font-semibold">
              Selesai: {finished.stars} bintang, +{finished.xp} XP praktik
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed">
            {mistakes === 0 && hints === 0
              ? "Tanpa kesalahan dan tanpa petunjuk. Kerja bersih."
              : `${mistakes} kali coba lagi dan ${hints} petunjuk dipakai. Ulangi kapan pun untuk mengejar 3 bintang.`}
          </p>
        </div>
        <h3 className="mt-6 font-semibold">Pembahasan</h3>
        <p className="mt-2 leading-relaxed">{session.pembahasan}</p>
        <ul className="mt-3 flex flex-col gap-2 leading-relaxed">
          {session.pelajaran.map((p) => (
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
        <div className="mt-5">
          <Button variant="outline" onClick={restart}>
            <HugeiconsIcon icon={RefreshIcon} strokeWidth={2} />
            Ulangi praktik
          </Button>
        </div>
      </section>
    )
  }

  return (
    <section
      aria-label="Praktik learning by doing"
      className="mt-5 rounded-2xl border bg-card p-6 sm:p-8"
    >
      {header}
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
        <span className="shrink-0">
          Langkah {stepIdx + 1} dari 3 . {LANGKAH_LABEL[stepIdx]}
        </span>
        <Progress
          value={((stepIdx + (stepDone ? 1 : 0)) / 3) * 100}
          aria-label="Progress praktik"
        />
        <span className="shrink-0">
          {mistakes} salah . {hints} petunjuk
        </span>
      </div>

      <h3 className="mt-5 text-lg font-semibold">{step.judul}</h3>
      <p className="mt-2 leading-relaxed">{step.instruksi}</p>

      <div className="mt-4 rounded-xl border bg-muted/40 p-4 sm:p-5">
        {step.kind === "terminal" && (
          <div>
            <pre
              className="codebox !mt-0 break-words whitespace-pre-wrap"
              aria-label="Terminal simulasi"
            >
              {step.bukti}
            </pre>
            <form
              className="mt-3 flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                if (!stepDone) check()
              }}
            >
              <span className="font-mono text-sm font-semibold" aria-hidden>
                $
              </span>
              <Input
                value={cmd}
                onChange={(e) => setCmd(e.target.value)}
                placeholder="ketik perintah di sini"
                className="bg-background font-mono"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                disabled={stepDone}
                aria-label="Perintah terminal"
              />
              <Button type="submit" disabled={stepDone}>
                Jalankan
              </Button>
            </form>
          </div>
        )}

        {step.kind === "pilih" && (
          <div className="flex flex-col gap-2.5">
            {step.opsi.map((o, i) => {
              const salah = wrongOpts.includes(i)
              const benarDipilih = stepDone && picked[0] === i
              return (
                <Button
                  key={i}
                  variant="outline"
                  disabled={salah || stepDone}
                  onClick={() => pickOption(i)}
                  className={cn(
                    "h-auto justify-start px-4 py-3 text-left whitespace-normal",
                    benarDipilih &&
                      "border-emerald-600 bg-emerald-50 text-emerald-950 hover:bg-emerald-50",
                    salah && "border-red-300 bg-red-50 text-red-900 opacity-80"
                  )}
                >
                  {o.teks}
                </Button>
              )
            })}
          </div>
        )}

        {step.kind === "tandai" && (
          <div>
            <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {step.kolom.join(" . ")} — klik baris untuk menandai bukti
            </p>
            <div className="flex flex-col gap-2">
              {step.baris.map((row, i) => {
                const aktif = picked.includes(i)
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={stepDone}
                    aria-pressed={aktif}
                    onClick={() =>
                      setPicked(
                        aktif ? picked.filter((x) => x !== i) : [...picked, i]
                      )
                    }
                    className={cn(
                      "rounded-lg border bg-background px-3.5 py-2.5 text-left font-mono text-[13px] leading-relaxed break-words transition-colors",
                      aktif && "border-amber-500 bg-amber-50 text-amber-950",
                      stepDone &&
                        step.benar.includes(i) &&
                        "border-emerald-600 bg-emerald-50 text-emerald-950"
                    )}
                  >
                    {row.join("  |  ")}
                  </button>
                )
              })}
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              {picked.length} baris ditandai
            </p>
          </div>
        )}

        {step.kind === "urut" && (
          <div>
            <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Klik langkah sesuai urutan yang benar
            </p>
            <div className="flex flex-col gap-2">
              {shuffleSeed(`${pkey}:${stepIdx}`, step.langkah.length).map(
                (li) => {
                  const pos = order.indexOf(li)
                  return (
                    <button
                      key={li}
                      type="button"
                      disabled={stepDone || pos >= 0}
                      onClick={() => setOrder([...order, li])}
                      className={cn(
                        "flex items-center gap-3 rounded-lg border bg-background px-3.5 py-2.5 text-left text-sm leading-relaxed transition-colors",
                        pos >= 0 && "border-primary/60 bg-primary/5"
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                          pos >= 0
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {pos >= 0 ? pos + 1 : "·"}
                      </span>
                      {step.langkah[li]}
                    </button>
                  )
                }
              )}
            </div>
            {order.length > 0 && !stepDone && (
              <Button
                variant="ghost"
                size="sm"
                className="mt-3"
                onClick={() => setOrder(order.slice(0, -1))}
              >
                Hapus pilihan terakhir
              </Button>
            )}
          </div>
        )}

        {step.kind === "isi" && (
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {step.fields.map((f, i) => (
                <div key={f.label} className="flex min-w-0 flex-col gap-1.5">
                  <Label htmlFor={`pf-${i}`}>{f.label}</Label>
                  {f.opsi ? (
                    <select
                      id={`pf-${i}`}
                      value={values[i] ?? ""}
                      disabled={stepDone}
                      onChange={(e) => {
                        const v = [...values]
                        v[i] = e.target.value
                        setValues(v)
                      }}
                      className="h-9 w-full max-w-full min-w-0 truncate rounded-md border bg-background px-3 text-sm"
                    >
                      <option value="">Pilih…</option>
                      {f.opsi.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <Input
                      id={`pf-${i}`}
                      value={values[i] ?? ""}
                      disabled={stepDone}
                      onChange={(e) => {
                        const v = [...values]
                        v[i] = e.target.value
                        setValues(v)
                      }}
                      placeholder={f.placeholder}
                      className="bg-background font-mono"
                      autoComplete="off"
                      autoCapitalize="off"
                      spellCheck={false}
                    />
                  )}
                </div>
              ))}
            </div>
            <p className="mt-4 mb-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Pratinjau hasil simulasi
            </p>
            <pre
              className="codebox !mt-0 max-w-full !overflow-visible [overflow-wrap:anywhere] whitespace-pre-wrap"
              aria-label="Pratinjau hasil"
            >
              {step.template.replace(/\{(\d+)\}/g, (_, n) =>
                values[+n]?.trim() ? values[+n].trim() : "…"
              )}
            </pre>
          </div>
        )}

        {step.kind === "kode" && (
          <div>
            <Label htmlFor="practice-code" className="mb-1.5 block">
              Editor {step.lang}
              {step.run ? " — kode dijalankan di browser" : ""}
            </Label>
            {step.run && step.expected && (
              <p className="mb-2 text-sm text-muted-foreground">
                Output yang diharapkan:{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[13px] break-words text-foreground">
                  {step.expected.replace(/\n/g, " / ")}
                </code>
              </p>
            )}
            <Textarea
              id="practice-code"
              value={code}
              disabled={stepDone}
              onChange={(e) => {
                setCode(e.target.value)
                onCodeChange?.(e.target.value)
              }}
              className="min-h-40 bg-background font-mono text-[13px] leading-relaxed"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
            />
            {allowSolution && (
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowSolution(!showSolution)}
                >
                  {showSolution ? "Sembunyikan solusi" : "Lihat solusi"}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={stepDone}
                  onClick={() => {
                    setCode(step.starter)
                    onCodeChange?.(step.starter)
                    setCodeChecks(null)
                    setCodeOutput(null)
                  }}
                >
                  Reset kode
                </Button>
              </div>
            )}
            {allowSolution && showSolution && (
              <pre
                className="codebox max-w-full [overflow-wrap:anywhere] whitespace-pre-wrap"
                aria-label="Solusi tantangan"
              >
                {step.solusi}
              </pre>
            )}
            {codeOutput !== null && (
              <div className="mt-3">
                <p className="text-sm font-medium">Output program:</p>
                <pre
                  className="codebox max-w-full [overflow-wrap:anywhere] whitespace-pre-wrap"
                  aria-label="Output program"
                >
                  {codeOutput || "(tidak ada output)"}
                </pre>
              </div>
            )}
            {codeChecks && (
              <ul className="mt-3 flex flex-col gap-1.5 text-sm">
                {step.checks.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-2">
                    <HugeiconsIcon
                      icon={
                        codeChecks[i] ? CheckmarkCircle02Icon : AlertCircleIcon
                      }
                      strokeWidth={2}
                      className={cn(
                        "size-4 shrink-0",
                        codeChecks[i] ? "text-emerald-600" : "text-red-600"
                      )}
                    />
                    {c.label}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {hintLevel > 0 && (
        <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <HugeiconsIcon
              icon={LightbulbIcon}
              strokeWidth={2}
              className="size-4"
            />
            Petunjuk
          </p>
          <p className="mt-1.5 text-sm leading-relaxed">{step.petunjuk[0]}</p>
          {hintLevel > 1 && (
            <p className="mt-1.5 text-sm leading-relaxed">{step.petunjuk[1]}</p>
          )}
        </div>
      )}

      {feedback && (
        <div
          role="status"
          className={cn(
            "mt-4 rounded-xl border p-4",
            feedback.ok
              ? "border-emerald-300 bg-emerald-50 text-emerald-950"
              : "border-red-300 bg-red-50 text-red-950"
          )}
        >
          <p className="flex items-center gap-2 font-semibold">
            <HugeiconsIcon
              icon={feedback.ok ? CheckmarkCircle02Icon : AlertCircleIcon}
              strokeWidth={2}
              className="size-5"
            />
            {feedback.ok ? "Benar" : "Belum tepat, coba lagi"}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed">{feedback.pesan}</p>
          {feedback.ok && (
            <div className="mt-3 rounded-lg bg-white/70 p-3">
              <p className="text-xs font-medium tracking-wide uppercase">
                Workspace berubah
              </p>
              <p className="mt-1 font-mono text-[13px] leading-relaxed break-words whitespace-pre-wrap">
                {step.hasil}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {stepDone ? (
          <Button onClick={next}>
            {stepIdx < 2 ? "Langkah berikutnya" : "Selesaikan praktik"}
          </Button>
        ) : (
          step.kind !== "pilih" && (
            <Button onClick={check} disabled={codeRunning}>
              {codeRunning
                ? "Menjalankan..."
                : step.kind === "kode" && step.run
                  ? "Jalankan dan periksa"
                  : "Periksa"}
            </Button>
          )
        )}
        {!stepDone && hintLevel < 2 && (
          <Button variant="outline" onClick={useHint}>
            <HugeiconsIcon icon={LightbulbIcon} strokeWidth={2} />
            Petunjuk {hintLevel + 1} dari 2
          </Button>
        )}
        <Button variant="ghost" onClick={restart}>
          <HugeiconsIcon icon={RefreshIcon} strokeWidth={2} />
          Ulangi dari awal
        </Button>
      </div>
    </section>
  )
}

export function PracticeComingSoon({ note }: { note: string }) {
  return (
    <section
      aria-label="Praktik menyusul"
      className="mt-5 rounded-2xl border border-dashed bg-card p-6 sm:p-8"
    >
      <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
        <HugeiconsIcon
          icon={Hammer01Icon}
          strokeWidth={2}
          className="size-5 text-primary"
        />
        Praktik learning by doing
      </h2>
      <p className="mt-2 leading-relaxed text-muted-foreground">{note}</p>
    </section>
  )
}
