/**
 * Bir teklif isteginin (gercek sistemdeki TrafikTeklifParams'in cok kucuk bir alt kumesi)
 * arac ile ilgili alanlari.
 */
export interface AracParams {
  /**
   * Aracin markasi. UC farkli formatta gelebilir:
   *  - kod + ad:   "053 FORD"
   *  - ad + kod:   "FORD - 053"
   *  - sadece ad:  "FORD"
   */
  arac_marka_kodu: string;

  /**
   * Aracin model/tip bilgisi. Yine birden cok formatta gelebilir:
   *  - kod + ad:   "123 FOCUS"
   *  - sadece ad:  "FOCUS 1.6 TDCI"
   *  - adin basinda sayi olan model: "307 XR BREAK 1.6"  (buradaki 307 bir KOD degil, model ADIdir)
   */
  arac_marka_tipi: string;

  /**
   * Varsa, aracin tam kodu (ornek: "114825"). Ilk 3 hane marka kodudur.
   * Her zaman gelmeyebilir (opsiyonel).
   */
  arac_kodu?: string;
}

export interface DropdownOption {
  key: string;
  value: string;
}

export interface DropdownStore {
  markalar: DropdownOption[];
  modeller: Record<string, DropdownOption[]>;
}
