import type { BeExercise } from "./backend-data"

export function stripTypes(code: string): string {
  let out = code
  // Hapus deklarasi interface dan type alias (hanya ada di TypeScript)
  out = out.replace(/interface\s+[A-Za-z_$][\w$]*\s*\{[^}]*\}/g, "")
  out = out.replace(
    /type\s+[A-Za-z_$][\w$]*\s*=\s*[^;]+;/g,
    ""
  )
  // Hapus generics pada pemanggilan dan deklarasi function: nama<T>(...)
  out = out.replace(/([A-Za-z_$][\w$]*)<[^<>\n]+>(\s*\()/g, "$1$2")
  // Hapus anotasi tipe: : string, : number[], : Produk, : Promise<number>, union
  out = out.replace(
    /:\s*(?:Promise<[^<>]+>|[A-Za-z_$][\w$]*(?:\[\])?)(?:\s*\|\s*(?:[A-Za-z_$][\w$]*(?:\[\])?|"[^"]*"))*/g,
    (m, offset: number, whole: string) => {
      // Jangan sentuh object literal seperti { nama: "Budi" } atau ternary.
      const before = whole.slice(Math.max(0, offset - 40), offset)
      if (/[{,]\s*[A-Za-z_$][\w$]*$/.test(before) && !/(const|let|var)\s+[A-Za-z_$][\w$]*$/.test(before) && !/\(\s*[A-Za-z_$][\w$]*$/.test(before) && !/,\s*[A-Za-z_$][\w$]*$/.test(before.replace(/[{,]\s*[A-Za-z_$][\w$]*$/, ","))) {
        // Heuristik konservatif di bawah memutuskan berdasarkan tipe-nya.
      }
      const typePart = m.replace(/^:\s*/, "")
      const isKnownType =
        /^(string|number|boolean|void|any|unknown|never|object|Promise<)/.test(
          typePart
        ) ||
        /^[A-Z]/.test(typePart) ||
        /\[\]$/.test(typePart.split("|")[0].trim())
      return isKnownType ? "" : m
    }
  )
  // Hapus "as Type" dan modifier akses class
  out = out.replace(/\s+as\s+[A-Za-z_$][\w$]*(?:\[\])?/g, "")
  out = out.replace(/\b(private|public|protected|readonly)\s+/g, "")
  return out
}

export function checkCode(exercise: BeExercise, code: string) {
  const normalized = code.replace(/\r\n/g, "\n")
  return (exercise.checks || []).map((c) => {
    let ok: boolean
    try {
      ok = new RegExp(c.pattern, c.flags || "").test(normalized)
    } catch {
      ok = false
    }
    return { label: c.label, ok }
  })
}

