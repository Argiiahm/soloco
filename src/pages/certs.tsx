import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Certificate01Icon, Copy01Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons"
import { COURSES, CATS } from "@/lib/data"
import { useProgress, diffLabel } from "@/lib/store"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export function CertsPage() {
  const { state } = useProgress()
  const ids = Object.keys(state.certs)
    .map(Number)
    .sort((a, b) => a - b)
  const [copiedId, setCopiedId] = React.useState<number | null>(null)
  const [fallback, setFallback] = React.useState<Record<number, string>>({})

  const copy = async (id: number) => {
    const c = COURSES[id - 1]
    const text = `SERTIFIKAT PENYELESAIAN\n${c.title}\nKategori ${CATS[c.cat][0]}, tingkat ${diffLabel(c.diff)}, skor final ${state.final[id]}/6.\nDiterbitkan ${state.certs[id]} oleh soloco.`
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      setFallback((f) => ({ ...f, [id]: text }))
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Sertifikat saya</h1>
      <p className="mt-2 text-muted-foreground">
        Sertifikat terbit otomatis saat kamu lulus final assessment sebuah
        course.
      </p>
      {ids.length ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {ids.map((id) => {
            const c = COURSES[id - 1]
            return (
              <Card key={id} className="overflow-hidden">
                <CardContent className="flex flex-col items-center px-6 py-6 text-center">
                  <img
                    src="assets/logo.svg"
                    alt="Logo soloco"
                    className="size-16 rounded-full object-cover"
                  />
                  <div className="mt-3 text-base font-semibold tracking-tight">
                    soloco
                  </div>
                  <div className="mt-4 text-xs font-semibold tracking-widest text-muted-foreground">
                    SERTIFIKAT PENYELESAIAN
                  </div>
                  <h2 className="mt-2 text-lg leading-snug font-semibold">
                    {c.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {CATS[c.cat][0]} . {diffLabel(c.diff)} . Skor final{" "}
                    {state.final[id]}/6
                  </p>
                  <Separator className="my-4" />
                  <p className="text-sm text-muted-foreground">
                    Diterbitkan {state.certs[id]} oleh soloco
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    onClick={() => copy(id)}
                  >
                    <HugeiconsIcon
                      icon={copiedId === id ? CheckmarkCircle02Icon : Copy01Icon}
                      strokeWidth={2}
                    />
                    {copiedId === id ? "Tersalin" : "Salin teks sertifikat"}
                  </Button>
                  {fallback[id] && (
                    <pre className="codebox mt-4 w-full text-left">
                      {fallback[id]}
                    </pre>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-dashed px-6 py-14 text-center">
          <HugeiconsIcon
            icon={Certificate01Icon}
            strokeWidth={2}
            className="mx-auto size-10 text-muted-foreground"
          />
          <h2 className="mt-4 text-lg font-semibold">
            Belum ada sertifikat
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
            Selesaikan satu course sampai lulus final assessment, sertifikatnya
            akan muncul di sini.
          </p>
          <Button asChild className="mt-5">
            <a href="#/katalog">Pilih course</a>
          </Button>
        </div>
      )}
    </div>
  )
}
