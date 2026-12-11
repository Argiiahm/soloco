import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  PlayIcon,
  RefreshIcon,
  EyeIcon,
  CheckmarkCircle02Icon,
  Cancel01Icon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons"
import type { BeExercise } from "@/lib/backend-data"
import { stripTypes, checkCode } from "@/lib/code-runner"
import { useBackend } from "@/lib/backend-store"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

/* Mesin latihan ngoding gaya W3Schools.
   - kind "run": TypeScript/JavaScript dijalankan sungguhan di Web Worker
     terisolasi (tanpa DOM, fetch, dan importScripts), output dicek.
   - kind "check": Go, SQL, HTTP, Git, JSON, dan sejenisnya dicek dengan
     pola yang toleran spasi, plus instruksi menjalankan di komputer sendiri. */

function runInWorker(code: string): Promise<{ output: string; error?: string }> {
  return new Promise((resolve) => {
    const prelude = [
      "const __logs = [];",
      "const __fmt = (v) => typeof v === 'string' ? v : (v === undefined ? 'undefined' : JSON.stringify(v) ?? String(v));",
      "console.log = (...a) => { __logs.push(a.map(__fmt).join(' ')); };",
      "console.error = console.log;",
      "self.fetch = undefined;",
      "self.XMLHttpRequest = undefined;",
      "self.WebSocket = undefined;",
      "self.importScripts = undefined;",
      "(async () => {",
    ].join("\n")
    const epilogue = [
      "})().then(() => self.postMessage({ output: __logs.join('\\n') }))",
      ".catch((e) => self.postMessage({ output: __logs.join('\\n'), error: String(e && e.message ? e.message : e) }));",
    ].join("\n")
    let worker: Worker
    try {
      const blob = new Blob([prelude + "\n" + code + "\n" + epilogue], {
        type: "text/javascript",
      })
      worker = new Worker(URL.createObjectURL(blob))
    } catch {
      resolve({ output: "", error: "Browser tidak mendukung Web Worker." })
      return
    }
    const timer = setTimeout(() => {
      worker.terminate()
      resolve({
        output: "",
        error: "Kode berjalan lebih dari 3 detik dan dihentikan. Periksa loop yang tidak berhenti.",
      })
    }, 3000)
    worker.onmessage = (e) => {
      clearTimeout(timer)
      worker.terminate()
      resolve(e.data)
    }
    worker.onerror = (e) => {
      clearTimeout(timer)
      worker.terminate()
      resolve({ output: "", error: e.message || "Terjadi error saat menjalankan kode." })
    }
  })
}

type RunResult = {
  pass: boolean
  output: string
  error?: string
  checks?: { label: string; ok: boolean }[]
}

export function CodeExercise({
  exercise,
  storageKey,
  onPass,
}: {
  exercise: BeExercise
  storageKey: string
  onPass: () => void
}) {
  const { be, updateBe } = useBackend()
  const saved = be.code[storageKey]
  const [code, setCode] = React.useState(saved ?? exercise.starter)
  const [result, setResult] = React.useState<RunResult | null>(null)
  const [running, setRunning] = React.useState(false)
  const [showSolution, setShowSolution] = React.useState(false)
  const [showHint, setShowHint] = React.useState(false)
  const gutterRef = React.useRef<HTMLPreElement>(null)
  const passedRef = React.useRef(false)

  React.useEffect(() => {
    setCode(be.code[storageKey] ?? exercise.starter)
    setResult(null)
    setShowSolution(false)
    setShowHint(false)
    passedRef.current = false
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey])

  const saveCode = (next: string) => {
    setCode(next)
    updateBe((s) => ({ ...s, code: { ...s.code, [storageKey]: next } }))
  }

  const run = async () => {
    setRunning(true)
    try {
      if (exercise.kind === "run") {
        const js = stripTypes(code)
        const { output, error } = await runInWorker(js)
        const pass =
          !error && output.trim() === (exercise.expected || "").trim()
        setResult({ pass, output, error })
        if (pass && !passedRef.current) {
          passedRef.current = true
          onPass()
        }
      } else {
        const checks = checkCode(exercise, code)
        const pass = checks.every((c) => c.ok)
        const done = checks.filter((c) => c.ok).length
        setResult({
          pass,
          checks,
          output: pass
            ? "Semua pemeriksaan lulus. Kode kamu memenuhi syarat latihan ini."
            : `${done} dari ${checks.length} pemeriksaan lulus. Perbaiki yang masih tanda silang.`,
        })
        if (pass && !passedRef.current) {
          passedRef.current = true
          onPass()
        }
      }
    } finally {
      setRunning(false)
    }
  }

  const reset = () => {
    saveCode(exercise.starter)
    setResult(null)
  }

  const lines = code.split("\n").length

  return (
    <section
      aria-label="Latihan ngoding"
      className="overflow-hidden rounded-2xl border bg-card"
    >
      <div className="flex flex-wrap items-center gap-2 border-b px-5 py-3.5">
        <h2 className="font-semibold">Latihan ngoding</h2>
        <Badge variant="secondary" className="font-mono">
          {exercise.lang}
        </Badge>
        <Badge variant="outline">
          {exercise.kind === "run"
            ? "Kode dijalankan di browser"
            : "Kode dicek otomatis"}
        </Badge>
        {result?.pass && (
          <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
            Lulus
          </Badge>
        )}
      </div>

      <div className="px-5 pt-4">
        <p className="leading-relaxed">{exercise.prompt}</p>
        {exercise.kind === "run" && exercise.expected && (
          <p className="mt-2 text-sm text-muted-foreground">
            Output yang diharapkan:{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[13px] text-foreground">
              {exercise.expected.replace(/\n/g, " / ")}
            </code>
          </p>
        )}
      </div>

      <div className="px-5 pt-4">
        <div className="flex overflow-hidden rounded-xl border bg-neutral-950">
          <pre
            ref={gutterRef}
            aria-hidden="true"
            className="max-h-96 overflow-hidden border-r border-white/10 px-3 py-3 text-right font-mono text-[13px] leading-6 text-neutral-500 select-none"
          >
            {Array.from({ length: lines }, (_, i) => i + 1).join("\n")}
          </pre>
          <label htmlFor={`editor-${storageKey}`} className="sr-only">
            Editor kode latihan
          </label>
          <textarea
            id={`editor-${storageKey}`}
            value={code}
            onChange={(e) => saveCode(e.target.value)}
            onScroll={(e) => {
              if (gutterRef.current)
                gutterRef.current.scrollTop = e.currentTarget.scrollTop
            }}
            onKeyDown={(e) => {
              if (e.key === "Tab") {
                e.preventDefault()
                const el = e.currentTarget
                const start = el.selectionStart
                const next =
                  code.slice(0, start) + "  " + code.slice(el.selectionEnd)
                saveCode(next)
                requestAnimationFrame(() => {
                  el.selectionStart = el.selectionEnd = start + 2
                })
              }
            }}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            rows={Math.min(Math.max(lines, 6), 16)}
            className="max-h-96 min-w-0 flex-1 resize-y bg-transparent px-4 py-3 font-mono text-[13px] leading-6 whitespace-pre text-neutral-100 outline-none"
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Kode kamu tersimpan otomatis di browser ini. Tab menyisipkan dua
          spasi.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 px-5 pt-4">
        <Button onClick={run} disabled={running}>
          <HugeiconsIcon icon={PlayIcon} strokeWidth={2} />
          {running ? "Menjalankan..." : "Jalankan"}
        </Button>
        <Button variant="outline" onClick={reset}>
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
        <div className="mx-5 mt-4 rounded-xl bg-muted/60 px-4 py-3 text-sm leading-relaxed">
          <strong>Petunjuk:</strong> {exercise.hint}
        </div>
      )}

      {result && (
        <div className="px-5 pt-4" aria-live="polite">
          <div
            className={cn(
              "rounded-xl border px-4 py-3",
              result.pass
                ? "border-emerald-600/40 bg-emerald-50 text-emerald-950"
                : "border-amber-500/50 bg-amber-50 text-amber-950"
            )}
          >
            <div className="flex items-center gap-2 font-semibold">
              <HugeiconsIcon
                icon={result.pass ? CheckmarkCircle02Icon : Cancel01Icon}
                strokeWidth={2}
                className="size-5"
              />
              {result.pass ? "Lulus" : "Belum lulus"}
            </div>
            {result.checks ? (
              <>
                <ul className="mt-3 flex flex-col gap-1.5 text-sm">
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
                <p className="mt-3 text-sm">{result.output}</p>
              </>
            ) : (
              <>
                <p className="mt-2 text-sm font-medium">Output program:</p>
                <pre className="mt-1.5 overflow-x-auto rounded-lg bg-neutral-950 px-3.5 py-2.5 font-mono text-[13px] leading-6 whitespace-pre text-neutral-100">
                  {result.error
                    ? `Error: ${result.error}`
                    : result.output || "(tidak ada output)"}
                </pre>
                {!result.pass && exercise.expected && (
                  <p className="mt-2 text-sm">
                    Diharapkan:{" "}
                    <code className="font-mono">{exercise.expected}</code>
                  </p>
                )}
              </>
            )}
            {result.pass && (
              <p className="mt-3 text-sm leading-relaxed">{exercise.explain}</p>
            )}
          </div>
        </div>
      )}

      {showSolution && (
        <div className="px-5 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold">Solusi</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() => saveCode(exercise.solution)}
            >
              Pakai solusi ini di editor
            </Button>
          </div>
          <pre className="codebox" aria-label="Kode solusi">
            {exercise.solution}
          </pre>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {exercise.explain}
          </p>
        </div>
      )}

      <div className="px-5 py-5">
        <div className="rounded-xl bg-muted/60 px-4 py-3 text-sm leading-relaxed">
          <strong>Jalankan di komputermu:</strong> {exercise.local}
        </div>
      </div>
    </section>
  )
}
