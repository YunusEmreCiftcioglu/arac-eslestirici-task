/**
 * Giris verisini normalize eden saf yardimci fonksiyonlar.
 * Gercek portallarda kullanici/parametre verisi cok farkli formatlarda gelir;
 * portala gondermeden once tek bir standarda cevirmemiz gerekir.
 */

/**
 * Cesitli formatlardaki tarihleri "DD.MM.YYYY" formatina cevirir.
 * Gecersiz girdide null doner.
 *
 * Desteklenen girdiler:
 *   "07.03.1990", "7/3/1990", "07-03-1990"   (gun-ay-yil, ayraçli)
 *   "1990-03-07", "1990.03.07"               (ISO, yil basta)
 *   "07031990"                               (ayraçsiz, ddMMyyyy)
 */
export function normalizeDate(input: string): string | null {
  const s = input.trim();
  if (!s) return null;

  const parts = s.split(/[.\-/]/).map((p) => p.trim()).filter(Boolean);

  if (parts.length !== 3) {
    // Ayraçsiz "ddMMyyyy" formati olabilir
    if (/^\d{8}$/.test(s)) {
      return `${s.slice(0, 2)}.${s.slice(2, 4)}.${s.slice(4)}`;
    }
    return null;
  }

  let [a, b, c] = parts;

  // ISO formati: yil basta (YYYY-MM-DD)
  if (a.length === 4) {
    return `${c.padStart(2, '0')}.${b.padStart(2, '0')}.${a}`;
  }

  // gun-ay-yil
  return `${a.padStart(2, '0')}.${b.padStart(2, '0')}.${c}`;
}

/**
 * Plakayi parcalara ayirir.
 * Girdi ayraçli ("06 YF 247", "06,YF,247", "06-YF-247") veya
 * ayraçsiz ("06YF247") olabilir.
 */
export function parsePlaka(raw: string): { ilKodu: string; harf: string; sayi: string } {
  const cleaned = raw.trim().toUpperCase();

  const parts = cleaned.split(/[\s,.\-]+/).filter(Boolean);
  if (parts.length >= 3) {
    return { ilKodu: parts[0], harf: parts[1], sayi: parts[2] };
  }

  const m = cleaned.match(/^(\d{2})([A-ZÇĞİÖŞÜ]+)(\d+)$/);
  if (m) {
    return { ilKodu: m[1], harf: m[2], sayi: m[3] };
  }

  throw new Error(`Gecersiz plaka formati: "${raw}"`);
}
