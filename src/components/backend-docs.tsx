import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  AlertCircleIcon,
  BookOpen01Icon,
  ExternalLinkIcon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons"
import type { BeDocs } from "@/lib/backend-data"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"

/* Seksi Dokumentasi di lesson Backend (Fase BE-DOK-1).
   Pola tetap seperti halaman docs resmi: definisi, sintaks, tabel
   parameter/opsi, hasil, contoh lengkap plus output, error umum,
   catatan, dan tautan dokumentasi resmi. Isinya per lesson ada di
   lib/backend-docs-*.ts. */

function DocsTable({
  kolom,
  baris,
  monoFirst = true,
}: {
  kolom: string[]
  baris: string[][]
  monoFirst?: boolean
}) {
  const lebar =
    kolom.length >= 3 ? ["30%", "35%", "35%"] : ["38%", "62%"]
  return (
    <div className="mt-3 overflow-hidden rounded-lg border">
      <table className="w-full table-fixed text-sm">
        <colgroup>
          {kolom.map((k, i) => (
            <col key={k} style={{ width: lebar[i] }} />
          ))}
        </colgroup>
        <thead>
          <tr className="bg-muted/60 text-left">
            {kolom.map((k) => (
              <th key={k} className="px-3 py-2 font-medium break-words">
                {k}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {baris.map((row, i) => (
            <tr key={i} className={i > 0 ? "border-t" : undefined}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={
                    "px-3 py-2 align-top break-words " +
                    (j === 0 && monoFirst
                      ? "font-mono text-[13px] break-all"
                      : "leading-relaxed")
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function DocsHeading({ id, children }: { id: string; children: string }) {
  return (
    <h3 id={id} className="mt-7 scroll-mt-24 text-base font-semibold">
      {children}
    </h3>
  )
}

export function BackendDocs({ docs }: { docs: BeDocs }) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const sections: [string, string][] = [
    ["definisi", "Definisi"],
    ["sintaks", "Sintaks"],
    ["tabel", docs.tabel.judul],
    ["hasil", "Hasil"],
    ["contoh", "Contoh lengkap"],
    ["error", "Error umum"],
    ["catatan", "Catatan"],
    ["referensi", "Referensi resmi"],
  ]
  const jump = (key: string) => {
    document
      .getElementById(`dok-${uid}-${key}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" })
  }
  return (
    <section aria-label="Dokumentasi" className="mt-10 border-t pt-8">
      <div className="flex flex-wrap items-center gap-2.5">
        <HugeiconsIcon
          icon={BookOpen01Icon}
          strokeWidth={2}
          className="size-5 text-primary"
        />
        <h2 className="text-xl font-semibold tracking-tight">Dokumentasi</h2>
        <Badge variant="secondary">Baca sebelum latihan</Badge>
      </div>
      <nav aria-label="Daftar isi dokumentasi" className="mt-4 flex flex-wrap gap-1.5">
        {sections.map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => jump(key)}
            className="rounded-full border px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {label}
          </button>
        ))}
      </nav>

      <DocsHeading id={`dok-${uid}-definisi`}>Definisi dan kapan dipakai</DocsHeading>
      <p className="mt-2 leading-relaxed">{docs.definisi}</p>

      <DocsHeading id={`dok-${uid}-sintaks`}>Sintaks</DocsHeading>
      <pre className="codebox" aria-label={`Sintaks ${docs.sintaks.lang}`}>
        {docs.sintaks.code}
      </pre>

      <DocsHeading id={`dok-${uid}-tabel`}>{docs.tabel.judul}</DocsHeading>
      <DocsTable kolom={docs.tabel.kolom} baris={docs.tabel.baris} />

      <DocsHeading id={`dok-${uid}-hasil`}>Nilai balik dan hasil</DocsHeading>
      <p className="mt-2 leading-relaxed">{docs.hasil}</p>

      <DocsHeading id={`dok-${uid}-contoh`}>Contoh lengkap</DocsHeading>
      <pre className="codebox" aria-label={`Contoh ${docs.contoh.lang}`}>
        {docs.contoh.code}
      </pre>
      <p className="mt-3 text-sm font-medium">Output</p>
      <pre
        className="codebox !mt-1.5 border border-dashed !bg-muted !text-foreground"
        aria-label="Output contoh"
      >
        {docs.contoh.output}
      </pre>

      <DocsHeading id={`dok-${uid}-error`}>Error umum dan cara memperbaikinya</DocsHeading>
      <DocsTable
        kolom={["Error / gejala", "Penyebab dan perbaikan"]}
        baris={docs.error}
        monoFirst={false}
      />

      <div id={`dok-${uid}-catatan`} className="mt-7 scroll-mt-24">
        <Alert>
          <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={2} />
          <AlertTitle>Catatan penting dan jebakan</AlertTitle>
          <AlertDescription>
            <ul className="mt-1 flex list-disc flex-col gap-1 pl-4">
              {docs.catatan.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      </div>

      <DocsHeading id={`dok-${uid}-referensi`}>Referensi dokumentasi resmi</DocsHeading>
      <ul className="mt-2 flex flex-col gap-1.5">
        {docs.refs.map(([label, url]) => (
          <li key={url}>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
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
      <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
        <HugeiconsIcon
          icon={AlertCircleIcon}
          strokeWidth={2}
          className="mt-0.5 size-4 shrink-0"
        />
        Materi di atas parafrase original Bahasa Indonesia. Untuk detail
        paling lengkap dan terbaru, baca dokumentasi resminya lewat tautan
        di atas.
      </p>
    </section>
  )
}
