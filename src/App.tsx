import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Home01Icon,
  BookOpen01Icon,
  ChartBarLineIcon,
  Award01Icon,
  Search01Icon,
  FireIcon,
} from "@hugeicons/core-free-icons"
import { COURSES, CATS } from "@/lib/data"
import {
  ProgressProvider,
  useProgress,
  totalXP,
  rankOf,
  streakOf,
} from "@/lib/store"
import { CatIcon } from "@/components/course-card"
import { HomePage } from "@/pages/home"
import { CatalogPage } from "@/pages/catalog"
import { CoursePage } from "@/pages/course"
import { LessonPage } from "@/pages/lesson"
import { ChallengePage } from "@/pages/challenge"
import { FinalPage } from "@/pages/final"
import { ProgressPage } from "@/pages/progress"
import { CertsPage } from "@/pages/certs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Toaster } from "@/components/ui/sonner"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

function useHashRoute() {
  const [hash, setHash] = React.useState(location.hash || "#/")
  React.useEffect(() => {
    const on = () => {
      setHash(location.hash || "#/")
      window.scrollTo({ top: 0 })
      /* Jaring pengaman: overlay dialog/sheet yang sudah tertutup tidak
         boleh meninggalkan pointer-events:none di body yang memblokir klik. */
      document.body.style.removeProperty("pointer-events")
    }
    window.addEventListener("hashchange", on)
    return () => window.removeEventListener("hashchange", on)
  }, [])
  return hash
}

function routePage(hash: string) {
  const [path, query] = hash.replace(/^#/, "").split("?")
  const seg = path.split("/").filter(Boolean)
  const params = new URLSearchParams(query || "")
  if (seg.length === 0) return { page: <HomePage />, key: "home" }
  if (seg[0] === "katalog")
    return {
      page: <CatalogPage initialCat={params.get("cat") || undefined} />,
      key: "katalog",
    }
  if (seg[0] === "course" && COURSES[+seg[1] - 1])
    return {
      page: <CoursePage course={COURSES[+seg[1] - 1]} />,
      key: `course-${seg[1]}`,
    }
  if (
    seg[0] === "lesson" &&
    COURSES[+seg[1] - 1] &&
    COURSES[+seg[1] - 1].topics[+seg[2]] != null
  )
    return {
      page: <LessonPage course={COURSES[+seg[1] - 1]} idx={+seg[2]} />,
      key: `lesson-${seg[1]}-${seg[2]}`,
    }
  if (seg[0] === "challenge" && COURSES[+seg[1] - 1])
    return {
      page: <ChallengePage course={COURSES[+seg[1] - 1]} />,
      key: `challenge-${seg[1]}`,
    }
  if (seg[0] === "final" && COURSES[+seg[1] - 1])
    return {
      page: <FinalPage course={COURSES[+seg[1] - 1]} />,
      key: `final-${seg[1]}`,
    }
  if (seg[0] === "progress") return { page: <ProgressPage />, key: "progress" }
  if (seg[0] === "sertifikat") return { page: <CertsPage />, key: "sertifikat" }
  return {
    page: (
      <div className="rounded-xl border border-dashed px-6 py-14 text-center">
        <h1 className="text-lg font-semibold">Halaman tidak ditemukan</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          Alamat yang kamu buka tidak ada. Kembali ke beranda atau katalog course.
        </p>
        <Button asChild className="mt-5">
          <a href="#/">Ke beranda</a>
        </Button>
      </div>
    ),
    key: "404",
  }
}

const NAV = [
  {
    href: "#/",
    label: "Beranda",
    icon: Home01Icon,
    match: (h: string) => h === "#/" || h === "#" || h === "",
  },
  {
    href: "#/katalog",
    label: "Katalog Course",
    icon: BookOpen01Icon,
    match: (h: string) =>
      h.startsWith("#/katalog") ||
      h.startsWith("#/course") ||
      h.startsWith("#/lesson") ||
      h.startsWith("#/challenge") ||
      h.startsWith("#/final"),
  },
  {
    href: "#/progress",
    label: "Progress",
    icon: ChartBarLineIcon,
    match: (h: string) => h.startsWith("#/progress"),
  },
  {
    href: "#/sertifikat",
    label: "Sertifikat",
    icon: Award01Icon,
    match: (h: string) => h.startsWith("#/sertifikat"),
  },
]

function AppSidebar({ hash }: { hash: string }) {
  const { state } = useProgress()
  const { setOpenMobile } = useSidebar()
  const certs = Object.keys(state.certs).length
  /* Sheet sidebar mobile wajib tertutup saat menu diklik; tanpa ini halaman
     berpindah di balik overlay blur dan terasa stuck tidak bisa diklik. */
  const closeMobile = () => setOpenMobile(false)
  React.useEffect(() => {
    setOpenMobile(false)
  }, [hash, setOpenMobile])
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <a href="#/" onClick={closeMobile} className="flex items-center gap-3 px-2 py-1.5">
          <img
            src="assets/logo.svg"
            alt="Logo soloco"
            className="size-10 shrink-0 rounded-full object-cover"
          />
          <span className="min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="block text-base leading-tight font-semibold tracking-tight">
              soloco
            </span>
            <span className="block truncate text-xs text-muted-foreground">
              Belajar Keamanan Siber
            </span>
          </span>
        </a>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {NAV.slice(0, 2).map((n) => (
                <SidebarMenuItem key={n.href}>
                  <SidebarMenuButton asChild isActive={n.match(hash)} tooltip={n.label}>
                    <a href={n.href} onClick={closeMobile}>
                      <HugeiconsIcon icon={n.icon} strokeWidth={2} />
                      <span>{n.label}</span>
                    </a>
                  </SidebarMenuButton>
                  {n.href === "#/katalog" && <SidebarMenuBadge>90</SidebarMenuBadge>}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Belajar Saya</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {NAV.slice(2).map((n) => (
                <SidebarMenuItem key={n.href}>
                  <SidebarMenuButton asChild isActive={n.match(hash)} tooltip={n.label}>
                    <a href={n.href} onClick={closeMobile}>
                      <HugeiconsIcon icon={n.icon} strokeWidth={2} />
                      <span>{n.label}</span>
                    </a>
                  </SidebarMenuButton>
                  {n.href === "#/sertifikat" && certs > 0 && (
                    <SidebarMenuBadge>{certs}</SidebarMenuBadge>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Kategori</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {Object.keys(CATS).map((k) => (
                <SidebarMenuItem key={k}>
                  <SidebarMenuButton
                    asChild
                    isActive={hash === `#/katalog?cat=${k}`}
                    tooltip={CATS[k][0]}
                  >
                    <a href={`#/katalog?cat=${k}`} onClick={closeMobile}>
                      <CatIcon cat={k} className="size-4" />
                      <span>{CATS[k][0]}</span>
                    </a>
                  </SidebarMenuButton>
                  <SidebarMenuBadge>
                    {COURSES.filter((c) => c.cat === k).length}
                  </SidebarMenuBadge>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <p className="px-2 text-xs leading-relaxed text-muted-foreground group-data-[collapsible=icon]:hidden">
          90 course terbuka semua. Progress tersimpan di browser ini.
        </p>
      </SidebarFooter>
    </Sidebar>
  )
}

function CommandSearch({
  open,
  setOpen,
}: {
  open: boolean
  setOpen: (v: boolean) => void
}) {
  const [q, setQ] = React.useState("")
  const results = React.useMemo(() => {
    const query = q.trim().toLowerCase()
    const pool = query
      ? COURSES.filter((c) =>
          `${c.title} ${c.topics.join(" ")} ${CATS[c.cat][0]}`
            .toLowerCase()
            .includes(query)
        )
      : COURSES.slice(0, 6)
    return pool.slice(0, 9)
  }, [q])

  const go = (href: string) => {
    setOpen(false)
    setQ("")
    location.hash = href
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput
        placeholder="Cari course atau topik..."
        value={q}
        onValueChange={setQ}
      />
      <CommandList>
        <CommandEmpty>Tidak ada course yang cocok.</CommandEmpty>
        <CommandGroup heading="Navigasi">
          {NAV.map((n) => (
            <CommandItem key={n.href} value={n.label} onSelect={() => go(n.href)}>
              <HugeiconsIcon icon={n.icon} strokeWidth={2} />
              {n.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Course">
          {results.map((c) => (
            <CommandItem
              key={c.id}
              value={`${c.title} ${c.topics.join(" ")}`}
              onSelect={() => go(`#/course/${c.id}`)}
            >
              <CatIcon cat={c.cat} className="size-4" />
              <span className="min-w-0 flex-1 truncate">{c.title}</span>
              <span className="text-xs text-muted-foreground">{CATS[c.cat][0]}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}

function Header({ onSearch }: { onSearch: () => void }) {
  const { state } = useProgress()
  const xp = totalXP(state)
  const streak = streakOf(state)
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-2 border-b bg-background/95 px-3 backdrop-blur sm:px-4">
      <Tooltip>
        <TooltipTrigger asChild>
          <SidebarTrigger aria-label="Buka atau tutup sidebar" />
        </TooltipTrigger>
        <TooltipContent>Sidebar</TooltipContent>
      </Tooltip>
      <a href="#/" className="flex min-w-0 items-center gap-2 md:hidden">
        <img
          src="assets/logo.svg"
          alt="Logo soloco"
          className="size-9 shrink-0 rounded-full object-cover"
        />
        <span className="truncate text-base font-semibold tracking-tight">
          soloco
        </span>
      </a>
      <button
        type="button"
        onClick={onSearch}
        className="ml-2 hidden h-9 w-full max-w-sm items-center gap-2 rounded-md border bg-muted/50 px-3 text-sm text-muted-foreground transition-colors hover:bg-muted md:flex"
        aria-label="Cari course atau topik"
      >
        <HugeiconsIcon icon={Search01Icon} strokeWidth={2} className="size-4" />
        <span className="flex-1 text-left">Cari course atau topik...</span>
        <kbd className="rounded border bg-background px-1.5 py-0.5 font-mono text-[11px]">
          Ctrl K
        </kbd>
      </button>
      <div className="ml-auto flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={onSearch}
          aria-label="Cari course atau topik"
        >
          <HugeiconsIcon icon={Search01Icon} strokeWidth={2} className="size-5" />
        </Button>
        <Badge variant="secondary" className="hidden h-8 gap-2 px-3 sm:flex">
          <span className="size-2 rounded-full bg-emerald-500" />
          {xp.toLocaleString("id-ID")} XP . {rankOf(xp)}
          <Separator orientation="vertical" className="h-4" />
          <HugeiconsIcon
            icon={FireIcon}
            strokeWidth={2}
            className="size-3.5 text-orange-500"
          />
          {streak} hari
        </Badge>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Menu akun belajar"
            >
              <img
                src="assets/logo.svg"
                alt="Logo soloco"
                className="size-9 rounded-full object-cover"
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <span className="block font-semibold tracking-tight">soloco</span>
              <span className="block text-xs font-normal text-muted-foreground">
                Belajar Keamanan Siber
              </span>
              <span className="block text-xs font-normal text-muted-foreground">
                {xp.toLocaleString("id-ID")} XP . Rank {rankOf(xp)} . Streak {streak}{" "}
                hari
              </span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <a href="#/progress">
                <HugeiconsIcon icon={ChartBarLineIcon} strokeWidth={2} />
                Progress saya
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <a href="#/sertifikat">
                <HugeiconsIcon icon={Award01Icon} strokeWidth={2} />
                Sertifikat saya
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <a href="#/katalog">
                <HugeiconsIcon icon={BookOpen01Icon} strokeWidth={2} />
                Katalog course
              </a>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

function BottomNav({ hash }: { hash: string }) {
  return (
    <nav
      aria-label="Navigasi utama"
      className="bottom-nav fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 backdrop-blur md:hidden"
    >
      <div className="grid grid-cols-4">
        {NAV.map((n) => {
          const active = n.match(hash)
          return (
            <a
              key={n.href}
              href={n.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium",
                active ? "text-primary" : "text-muted-foreground"
              )}
            >
              <HugeiconsIcon icon={n.icon} strokeWidth={2} className="size-5" />
              {n.label.replace(" Course", "")}
            </a>
          )
        })}
      </div>
    </nav>
  )
}

function Shell() {
  const hash = useHashRoute()
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [ready, setReady] = React.useState(false)

  React.useEffect(() => {
    setReady(true)
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setSearchOpen((v) => !v)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const { page, key } = routePage(hash)

  return (
    <SidebarProvider>
      <AppSidebar hash={hash} />
      <SidebarInset>
        <Header onSearch={() => setSearchOpen(true)} />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 pb-24 sm:px-6 md:pb-10">
          {ready ? (
            <div key={key}>{page}</div>
          ) : (
            <div className="flex flex-col gap-4" aria-label="Memuat">
              <Skeleton className="h-10 w-2/3" />
              <Skeleton className="h-5 w-1/2" />
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <Skeleton className="h-56" />
                <Skeleton className="h-56" />
                <Skeleton className="h-56" />
              </div>
            </div>
          )}
        </main>
        <footer className="border-t px-4 py-6 pb-24 text-sm text-muted-foreground sm:px-6 md:pb-6">
          <p className="mx-auto max-w-7xl">
            Materi ditulis ulang dalam Bahasa Indonesia berdasarkan sumber resmi
            seperti NIST, OWASP, CISA, MITRE ATT&amp;CK, dan IETF. 90 course, 721
            lesson, 90 field challenge, 90 final assessment.
          </p>
        </footer>
      </SidebarInset>
      <BottomNav hash={hash} />
      <CommandSearch open={searchOpen} setOpen={setSearchOpen} />
      <Toaster position="bottom-right" />
    </SidebarProvider>
  )
}

export default function App() {
  return (
    <ProgressProvider>
      <TooltipProvider>
        <Shell />
      </TooltipProvider>
    </ProgressProvider>
  )
}
