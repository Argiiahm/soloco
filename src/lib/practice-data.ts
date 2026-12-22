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

/* Registri praktik learning-by-doing.
   Fase Praktik 1: Keamanan Siber course 1-10, seluruh 81 lesson.
   Fase Praktik 2: course 11-20, seluruh 80 lesson (total 161 sesi).
   Fase Praktik 3: course 21-30, seluruh 80 lesson (total 241 sesi).
   Fase Praktik 4: course 31-40, seluruh 80 lesson (total 321 sesi).
   Fase Praktik 5: course 41-50, seluruh 80 lesson (total 401 sesi).
   Course cybersec 51-90 dan Backend menyusul per batch sampai
   seluruh 116 course; UI menandainya jujur sebagai menyusul. */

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
