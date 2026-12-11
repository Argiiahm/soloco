import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon } from "@hugeicons/core-free-icons"
import { COURSES, CATS } from "@/lib/data"
import { useProgress, courseStatus, diffLabel } from "@/lib/store"
import { CourseCard } from "@/components/course-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

export function CatalogPage({ initialCat }: { initialCat?: string }) {
  const { state } = useProgress()
  const [q, setQ] = React.useState("")
  const [cat, setCat] = React.useState(
    initialCat && CATS[initialCat] ? initialCat : "ALL"
  )
  const [diff, setDiff] = React.useState("0")
  const [status, setStatus] = React.useState("ALL")

  React.useEffect(() => {
    if (initialCat && CATS[initialCat]) setCat(initialCat)
  }, [initialCat])

  const list = COURSES.filter((c) => {
    if (cat !== "ALL" && c.cat !== cat) return false
    if (diff !== "0" && c.diff !== +diff) return false
    if (status !== "ALL" && courseStatus(state, c) !== status) return false
    if (q) {
      const hay = `${c.title} ${c.topics.join(" ")} ${CATS[c.cat][0]}`.toLowerCase()
      if (!hay.includes(q.toLowerCase())) return false
    }
    return true
  })

  const chip = (value: string, label: string) => (
    <button
      key={value}
      type="button"
      onClick={() => setCat(value)}
      aria-pressed={cat === value}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
        cat === value
          ? "border-primary bg-primary text-primary-foreground"
          : "bg-card hover:bg-muted"
      )}
    >
      {label}
    </button>
  )

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Katalog course</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        90 course, 721 lesson. Cari topik, saring berdasarkan kategori, tingkat
        kesulitan, atau status belajarmu.
      </p>

      <div className="mt-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="relative min-w-60 flex-1">
            <HugeiconsIcon
              icon={Search01Icon}
              strokeWidth={2}
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Label htmlFor="q" className="sr-only">
              Cari course
            </Label>
            <Input
              id="q"
              type="search"
              placeholder="Cari course atau topik, misalnya phishing, Linux, cloud"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="h-10 pl-9"
            />
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="diff" className="text-sm text-muted-foreground">
              Tingkat
            </Label>
            <Select value={diff} onValueChange={setDiff}>
              <SelectTrigger id="diff" className="h-10 w-40" aria-label="Filter tingkat kesulitan">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">Semua tingkat</SelectItem>
                {[1, 2, 3, 4].map((d) => (
                  <SelectItem key={d} value={String(d)}>
                    {diffLabel(d)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="status" className="text-sm text-muted-foreground">
              Status
            </Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger id="status" className="h-10 w-40" aria-label="Filter status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">Semua status</SelectItem>
                <SelectItem value="belum">Belum mulai</SelectItem>
                <SelectItem value="berjalan">Berjalan</SelectItem>
                <SelectItem value="selesai">Selesai</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
          {chip("ALL", "Semua kategori")}
          {Object.keys(CATS).map((k) => chip(k, CATS[k][0]))}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        {list.length} course ditemukan
      </p>
      {list.length ? (
        <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      ) : (
        <div className="mt-3 rounded-xl border border-dashed px-6 py-14 text-center">
          <h2 className="text-lg font-semibold">Tidak ada course yang cocok</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
            Coba kata kunci lain atau reset filter untuk melihat semua 90 course.
          </p>
          <Button
            variant="outline"
            className="mt-5"
            onClick={() => {
              setQ("")
              setCat("ALL")
              setDiff("0")
              setStatus("ALL")
            }}
          >
            Reset filter
          </Button>
        </div>
      )}
    </div>
  )
}
