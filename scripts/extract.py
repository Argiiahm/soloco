#!/usr/bin/env python3
"""Ekstrak data course dari index.html vanilla (Batch 1) menjadi src/lib/data.ts.
Batch 2 (course 11-20) ditambahkan lewat src/lib/batch2.ts dan digabung di akhir file."""
import pathlib

root = pathlib.Path(__file__).resolve().parents[2]
src = root / "app-src/vanilla-index.html"
lines = (src if src.exists() else root / "index.html").read_text(encoding="utf-8").split("\n")

def chunk(a, b):  # 1-indexed inclusive
    return "\n".join(lines[a - 1:b])

parts = [
    chunk(333, 484),    # CATS, RAW, COURSES, ENTRY, R, CATREFS, CREFS, refsFor
    chunk(486, 902),    # G, gloss, CONTEXTS, MISTAKES, pick, hash, courseDesc
    chunk(905, 1769),   # DEEP (Batch 1), DCHAL (Batch 1)
    chunk(1770, 1852),  # shuffledOpts, lessonBody, makeQuiz, makeFinal
    chunk(2277, 2361),  # challengeDataBase, challengeData
]
body = "\n".join(parts)
for marker in ["var CATS=", "var RAW=", "var DEEP=", "var DCHAL=",
               "function lessonBody", "function makeFinal", "function challengeData("]:
    assert marker in body, marker

header = """// @ts-nocheck
/* Data course diekstrak dari versi vanilla (Batch 1) oleh scripts/extract.py.
   Jangan edit manual; pendalaman batch berikutnya masuk lewat batch2.ts dst. */
import { DEEP2, DCHAL2, R2, CREFS2 } from "./batch2"
"""
footer = """
/* Gabungan Batch 2: materi course 11-20, challenge spesifik, referensi resmi */
Object.assign(R, R2)
for (const id in CREFS2) CREFS[id] = CREFS2[id].map((k) => R[k])
Object.assign(DEEP, DEEP2)
/* Normalisasi 19 lesson Batch 1 berformat 11 elemen (code + tabel):
   buang placeholder 0 di indeks 4 agar tabel, miskonsepsi, checklist,
   ringkasan, dan skenario kembali ke indeks standar. */
for (const id in DEEP)
  DEEP[id] = DEEP[id].map((l) =>
    l.length === 11 && l[4] === 0
      ? [l[0], l[1], l[2], l[3], l[5], l[6], l[7], l[8], l[9], l[10]]
      : l
  )
Object.assign(DCHAL, DCHAL2)

export type CourseData = {
  id: number
  title: string
  cat: string
  diff: number
  challenge: string
  topics: string[]
}
const _CATS: Record<string, [string, string]> = CATS
const _COURSES: CourseData[] = COURSES
const _ENTRY: number[] = ENTRY
export {
  _CATS as CATS,
  RAW,
  _COURSES as COURSES,
  _ENTRY as ENTRY,
  R,
  CATREFS,
  CREFS,
  refsFor,
  G,
  gloss,
  CONTEXTS,
  MISTAKES,
  pick,
  hash,
  courseDesc,
  DEEP,
  DCHAL,
  shuffledOpts,
  lessonBody,
  makeQuiz,
  makeFinal,
  challengeDataBase,
  challengeData,
}
"""
out = root / "app-src/src/lib/data.ts"
out.write_text(header + body + footer, encoding="utf-8")
print("wrote", out, out.stat().st_size, "bytes")
