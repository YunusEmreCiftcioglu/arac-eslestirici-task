import type { AracParams, DropdownStore } from './types.js';

/**
 * Teklif parametrelerini portaldaki dropdown secenekleriyle eslestirir.
 *
 * Akis:
 *   1) arac_marka_kodu -> dogru marka key'i bulunur
 *   2) marka key + arac_marka_tipi/arac_kodu -> dogru model key'i bulunur
 *
 * Her iki adim da {markaKey, modelKey} doner. Eslesme bulunamazsa ilgili alan null olur.
 */
export function eslestir(
  store: DropdownStore,
  params: AracParams
): { markaKey: string | null; modelKey: string | null } {
  const markaKey = resolveMarka(store, params.arac_marka_kodu);
  const modelKey = markaKey ? resolveModel(store, markaKey, params) : null;
  return { markaKey, modelKey };
}

function resolveMarka(store: DropdownStore, aracMarkaKodu: string): string | null {
  const normalized = aracMarkaKodu.replace(/ - /g, '-');

  // --- Bastaki sayisal kodu cikar ---
  const firstToken = normalized.split(/[-\s]/)[0].trim();
  const digits = firstToken.replace(/\D/g, '');
  let code: string | null = null;
  if (digits.length > 0) {
    const n = parseInt(digits, 10);
    if (n > 0) {
      code = n.toString().padStart(3, '0');
    }
  }

  if (code) {
    const byCode = store.markalar.find((m) => m.key === code);
    if (byCode) return byCode.key;
  }

  // Sayisal kod yok / eslesmedi -> marka adina gore ara
  const nameTokens = normalized.split('-').map((t) => t.trim()).filter(Boolean);
  const nameToken = nameTokens.find((t) => /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(t)) ?? '';
  const name = nameToken.toUpperCase();
  if (!name) return null;

  const exact = store.markalar.find((m) => m.value.toUpperCase() === name);
  if (exact) return exact.key;

  const partial = store.markalar.find((m) => m.value.toUpperCase().includes(name));
  return partial ? partial.key : null;
}

function resolveModel(
  store: DropdownStore,
  markaKey: string,
  params: AracParams
): string | null {
  const models = store.modeller[markaKey] ?? [];
  if (models.length === 0) return null;

  if (params.arac_kodu) {
    const aracKoduylaEslesme = models.find((m) => m.key === params.arac_kodu);
    if (aracKoduylaEslesme) return aracKoduylaEslesme.key;
  }

  const arananModelAdi = params.arac_marka_tipi.trim().toUpperCase();

  const tamAdEslesmesi = models.find((m) => {
    const modelAdi = m.value.split('|')[0].trim().toUpperCase();
    return modelAdi === arananModelAdi;
  });

  if (tamAdEslesmesi) return tamAdEslesmesi.key;

  const kismiAdEslesmesi = models.find((m) =>
    m.value.toUpperCase().includes(arananModelAdi)
  );

  if (kismiAdEslesmesi) return kismiAdEslesmesi.key;

  const normalized = params.arac_marka_tipi.replace(/ - /g, '-');
  const firstToken = normalized.split(/[-\s]/)[0].trim();
  const digits = firstToken.replace(/\D/g, '');

  if (digits.length > 0) {
    const n = parseInt(digits, 10);

    if (n > 0) {
      const fullCode = markaKey + n.toString().padStart(3, '0');
      const byCode = models.find((m) => m.key === fullCode);

      if (byCode) return byCode.key;
    }
  }

  return null;
}
