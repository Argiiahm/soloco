import type { PracticeSession } from "./practice"
import { PRACTICE_CYBER_A } from "./practice-cyber-a"
import { PRACTICE_CYBER_B } from "./practice-cyber-b"
import { PRACTICE_CYBER_C } from "./practice-cyber-c"
import { PRACTICE_CYBER_D } from "./practice-cyber-d"
import { PRACTICE_CYBER_E } from "./practice-cyber-e"
import { PRACTICE_CYBER_F } from "./practice-cyber-f"
import { PRACTICE_CYBER_G } from "./practice-cyber-g"
import { PRACTICE_CYBER_H } from "./practice-cyber-h"
import { PRACTICE_CYBER_I } from "./practice-cyber-i"
import { PRACTICE_CYBER_J } from "./practice-cyber-j"
import { PRACTICE_CYBER_K } from "./practice-cyber-k"
import { PRACTICE_CYBER_L } from "./practice-cyber-l"
import { PRACTICE_CYBER_M } from "./practice-cyber-m"
import { PRACTICE_CYBER_N } from "./practice-cyber-n"
import { PRACTICE_CYBER_O } from "./practice-cyber-o"
import { PRACTICE_CYBER_P } from "./practice-cyber-p"
import { PRACTICE_CYBER_Q } from "./practice-cyber-q"
import { PRACTICE_CYBER_R } from "./practice-cyber-r"
import { PRACTICE_CYBER_S } from "./practice-cyber-s"
import { PRACTICE_CYBER_T } from "./practice-cyber-t"
import { PRACTICE_CYBER_U } from "./practice-cyber-u"
import { PRACTICE_CYBER_V } from "./practice-cyber-v"
import { PRACTICE_CYBER_W } from "./practice-cyber-w"
import { PRACTICE_CYBER_X } from "./practice-cyber-x"
import { PRACTICE_CYBER_Y } from "./practice-cyber-y"
import { PRACTICE_CYBER_Z } from "./practice-cyber-z"
import { PRACTICE_CYBER_AA } from "./practice-cyber-aa"
import { PRACTICE_CYBER_AB } from "./practice-cyber-ab"
import { PRACTICE_CYBER_AC } from "./practice-cyber-ac"
import { PRACTICE_CYBER_AD } from "./practice-cyber-ad"
import { PRACTICE_CYBER_AE } from "./practice-cyber-ae"
import { PRACTICE_CYBER_AF } from "./practice-cyber-af"
import { PRACTICE_CYBER_AG } from "./practice-cyber-ag"
import { PRACTICE_CYBER_AH } from "./practice-cyber-ah"
import { PRACTICE_CYBER_AI } from "./practice-cyber-ai"
import { PRACTICE_CYBER_AJ } from "./practice-cyber-aj"
import { PRACTICE_CYBER_AK } from "./practice-cyber-ak"
import { PRACTICE_CYBER_AL } from "./practice-cyber-al"
import { PRACTICE_CYBER_AM } from "./practice-cyber-am"
import { PRACTICE_CYBER_AN } from "./practice-cyber-an"
import { PRACTICE_CYBER_AO } from "./practice-cyber-ao"
import { PRACTICE_CYBER_AP } from "./practice-cyber-ap"
import { PRACTICE_CYBER_AQ } from "./practice-cyber-aq"
import { PRACTICE_CYBER_AR } from "./practice-cyber-ar"
import { PRACTICE_CYBER_AS } from "./practice-cyber-as"
import { PRACTICE_BACKEND_A } from "./practice-backend-a"
import { PRACTICE_BACKEND_B } from "./practice-backend-b"
import { PRACTICE_BACKEND_C } from "./practice-backend-c"
import { PRACTICE_BACKEND_D } from "./practice-backend-d"
import { PRACTICE_BACKEND_E } from "./practice-backend-e"
import { PRACTICE_BACKEND_F } from "./practice-backend-f"
import { PRACTICE_BACKEND_G } from "./practice-backend-g"
import { PRACTICE_BACKEND_H } from "./practice-backend-h"
import { PRACTICE_BACKEND_I } from "./practice-backend-i"
import { BE_COURSES } from "./backend-data"

/* Registri praktik learning-by-doing.
   Fase Praktik 1: Keamanan Siber course 1-10, seluruh 81 lesson.
   Fase Praktik 2: course 11-20, seluruh 80 lesson (total 161 sesi).
   Fase Praktik 3: course 21-30, seluruh 80 lesson (total 241 sesi).
   Fase Praktik 4: course 31-40, seluruh 80 lesson (total 321 sesi).
   Fase Praktik 5: course 41-50, seluruh 80 lesson (total 401 sesi).
   Fase Praktik 6: course 51-60, seluruh 80 lesson (total 481 sesi):
   wireless, email, ransomware, Active Directory, Kubernetes, AWS,
   Entra ID dan Azure, supply chain, GraphQL, OAuth dan OIDC.
   Fase Praktik 7: course 61-70, seluruh 80 lesson (total 561 sesi):
   PKI, post-quantum, detection engineering, threat hunting, memory
   forensics, cloud incident response, ICS dan OT, AI dan LLM,
   bug bounty, purple team.
   Fase Praktik 8: course 71-80, seluruh 80 lesson (total 641 sesi):
   secrets management, backup dan recovery, endpoint hardening,
   macOS security, risk management dan GRC, GDPR dan privacy
   compliance, ISO 27001 dan SOC 2, security awareness programs,
   OSINT, DDoS defense. OSINT hanya sumber publik dan etika privasi.
   Fase Praktik 9 (penutup Keamanan Siber): course 81-90, seluruh
   80 lesson (total 721 sesi): protective DNS, browser security,
   threat modeling, reverse engineering, vulnerability management
   program, SOC analyst bootcamp, network traffic analysis, secure
   authentication design, privacy engineering, security leadership.
   Reverse engineering hanya sampel lab aman dan sah. Praktik
   Keamanan Siber kini lengkap course 1-90.
   Fase Praktik Backend 1: Backend course 1-9 (web-http, git-terminal,
   database-sql, desain-rest-api, go-dari-nol, go-lanjutan, go-gin-api,
   go-database, go-auth), seluruh 72 lesson di practice-backend-a.ts
   sampai -c.ts. Dua langkah workspace spesifik lesson, langkah ketiga
   adalah latihan ngoding lama lesson yang sama (checker, solusi,
   petunjuk, dan penjelasan dipertahankan), jadi satu alur praktik
   sesudah materi/dokumentasi.
   Fase Praktik Backend 2: Backend course 10-18 (go-testing,
   go-arsitektur, go-proyek-akhir, typescript-dari-nol, node-dasar,
   nestjs-dari-nol, nestjs-database, nestjs-auth, nestjs-testing),
   seluruh 72 lesson di practice-backend-d.ts sampai -f.ts, pola
   yang sama: dua langkah workspace spesifik lesson plus tantangan
   latihan ngoding lama. Total praktik Backend saat itu 144 sesi
   course 1-18.
   Fase Praktik Backend 3 (penutup): Backend course 19-26
   (nestjs-arsitektur, nestjs-proyek-akhir, database-lanjutan-redis,
   docker-dari-nol, cicd-github-actions, deploy-observability,
   microservices-queue, system-design), seluruh 64 lesson di
   practice-backend-g.ts sampai -i.ts, pola yang sama. Praktik kini
   lengkap: Keamanan Siber 90 course 721 sesi, Backend 26 course
   208 sesi, total 116 course 929 sesi. */

export const PRACTICE_CYBER: Record<number, PracticeSession[]> = {
  ...PRACTICE_CYBER_A,
  ...PRACTICE_CYBER_B,
  ...PRACTICE_CYBER_C,
  ...PRACTICE_CYBER_D,
  ...PRACTICE_CYBER_E,
  ...PRACTICE_CYBER_F,
  ...PRACTICE_CYBER_G,
  ...PRACTICE_CYBER_H,
  ...PRACTICE_CYBER_I,
  ...PRACTICE_CYBER_J,
  ...PRACTICE_CYBER_K,
  ...PRACTICE_CYBER_L,
  ...PRACTICE_CYBER_M,
  ...PRACTICE_CYBER_N,
  ...PRACTICE_CYBER_O,
  ...PRACTICE_CYBER_P,
  ...PRACTICE_CYBER_Q,
  ...PRACTICE_CYBER_R,
  ...PRACTICE_CYBER_S,
  ...PRACTICE_CYBER_T,
  ...PRACTICE_CYBER_U,
  ...PRACTICE_CYBER_V,
  ...PRACTICE_CYBER_W,
  ...PRACTICE_CYBER_X,
  ...PRACTICE_CYBER_Y,
  ...PRACTICE_CYBER_Z,
  ...PRACTICE_CYBER_AA,
  ...PRACTICE_CYBER_AB,
  ...PRACTICE_CYBER_AC,
  ...PRACTICE_CYBER_AD,
  ...PRACTICE_CYBER_AE,
  ...PRACTICE_CYBER_AF,
  ...PRACTICE_CYBER_AG,
  ...PRACTICE_CYBER_AH,
  ...PRACTICE_CYBER_AI,
  ...PRACTICE_CYBER_AJ,
  ...PRACTICE_CYBER_AK,
  ...PRACTICE_CYBER_AL,
  ...PRACTICE_CYBER_AM,
  ...PRACTICE_CYBER_AN,
  ...PRACTICE_CYBER_AO,
  ...PRACTICE_CYBER_AP,
  ...PRACTICE_CYBER_AQ,
  ...PRACTICE_CYBER_AR,
  ...PRACTICE_CYBER_AS,
}

export function practiceForCyber(
  courseId: number,
  idx: number
): PracticeSession | undefined {
  return PRACTICE_CYBER[courseId]?.[idx]
}

export function practiceAvailableCyber(courseId: number) {
  return (PRACTICE_CYBER[courseId]?.length ?? 0) > 0
}

const PRACTICE_BACKEND_SPEC = {
  ...PRACTICE_BACKEND_A,
  ...PRACTICE_BACKEND_B,
  ...PRACTICE_BACKEND_C,
  ...PRACTICE_BACKEND_D,
  ...PRACTICE_BACKEND_E,
  ...PRACTICE_BACKEND_F,
  ...PRACTICE_BACKEND_G,
  ...PRACTICE_BACKEND_H,
  ...PRACTICE_BACKEND_I,
}

/* Sesi praktik Backend dibangun dari spesifikasi dua langkah plus
   latihan ngoding lama sebagai langkah tantangan. Pelajaran diambil
   dari poin penting lesson agar tetap menyatu dengan materinya. */
export const PRACTICE_BACKEND: Record<string, PracticeSession[]> =
  Object.fromEntries(
    BE_COURSES.filter((course) => PRACTICE_BACKEND_SPEC[course.slug]).map(
      (course) => [
        course.slug,
        course.lessons.map((lesson, i) => {
          const spec = PRACTICE_BACKEND_SPEC[course.slug][i]
          const ex = lesson.exercise
          return {
            judul: spec.judul,
            konteks: spec.konteks,
            tujuan: spec.tujuan,
            langkah: [
              spec.langkah[0],
              spec.langkah[1],
              {
                kind: "kode" as const,
                judul: `Tantangan: ${lesson.title}`,
                instruksi: ex.prompt,
                lang: ex.lang,
                starter: ex.starter,
                checks: (ex.checks ?? []).map((c) => ({
                  label: c.label,
                  pattern: c.pattern,
                  flags: c.flags ?? "",
                })),
                solusi: ex.solution,
                run: ex.kind === "run",
                expected: ex.expected,
                petunjuk: [ex.hint, ex.local] as [string, string],
                bahas: ex.explain,
                hasil:
                  ex.kind === "run"
                    ? `Output program cocok dengan yang diharapkan: ${(ex.expected ?? "").replace(/\n/g, " / ")}.`
                    : `Latihan ngoding lulus: ${(ex.checks ?? [])
                        .map((c) => c.label)
                        .join("; ")}.`,
              },
            ] as PracticeSession["langkah"],
            pembahasan: spec.pembahasan,
            pelajaran: lesson.points,
          }
        }),
      ]
    )
  )

export function practiceForBackend(
  slug: string,
  idx: number
): PracticeSession | undefined {
  return PRACTICE_BACKEND[slug]?.[idx]
}

export function practiceAvailableBackend(slug: string) {
  return (PRACTICE_BACKEND[slug]?.length ?? 0) > 0
}
