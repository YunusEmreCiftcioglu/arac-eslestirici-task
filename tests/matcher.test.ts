import { describe, it, expect } from 'vitest';
import { eslestir } from '../src/matcher.js';
import type { DropdownStore } from '../src/types.js';
import storeJson from '../data/dropdown-store.json' assert { type: 'json' };

const store = storeJson as unknown as DropdownStore;

describe('eslestir - marka (calisan baz senaryolar)', () => {
  it('kod + ad formati: "053 FORD"', () => {
    expect(
      eslestir(store, {
        arac_marka_kodu: '053 FORD',
        arac_marka_tipi: 'FOCUS 1.6 TDCI',
      }).markaKey
    ).toBe('053');
  });

  it('ad + kod formati: "FORD - 053"', () => {
    expect(
      eslestir(store, {
        arac_marka_kodu: 'FORD - 053',
        arac_marka_tipi: 'FOCUS 1.6 TDCI',
      }).markaKey
    ).toBe('053');
  });

  it('sadece ad formati: "FORD"', () => {
    expect(
      eslestir(store, {
        arac_marka_kodu: 'FORD',
        arac_marka_tipi: 'FOCUS 1.6 TDCI',
      }).markaKey
    ).toBe('053');
  });
});

describe('eslestir - model (calisan baz senaryolar)', () => {
  it('kod + ad model: "123 FOCUS" arac_kodu ile', () => {
    const r = eslestir(store, {
      arac_marka_kodu: '053 FORD',
      arac_marka_tipi: '123 FOCUS',
      arac_kodu: '053123',
    });

    expect(r.modelKey).toBe('053123');
  });

  it('sadece ad model: "FOCUS 1.6 TDCI"', () => {
    const r = eslestir(store, {
      arac_marka_kodu: 'FORD',
      arac_marka_tipi: 'FOCUS 1.6 TDCI',
    });

    expect(r.modelKey).toBe('053123');
  });
});

describe('eslestir - model (su an BASARISIZ - duzeltilmesi gereken senaryolar)', () => {
  it('arac_kodu verildiyse onu kullanmali (kesin dogru sonuc)', () => {
    // "307 XR BREAK 1.6" modelinin gercek kodu 114825'tir.
    // Portalda ayni markada "307 SW" (114307) diye baska bir model de var.
    const r = eslestir(store, {
      arac_marka_kodu: 'PEUGEOT',
      arac_marka_tipi: '307 XR BREAK 1.6',
      arac_kodu: '114825',
    });

    expect(r.modelKey).toBe('114825');
  });

  it('adin basindaki sayi bir KOD degil model adidir: "307 XR BREAK 1.6"', () => {
    // arac_kodu YOK. "307" model adinin parcasidir, model kodu degil.
    // Dogru eslesme isimle yapilmali -> 114825 (114307 SW DEGIL).
    const r = eslestir(store, {
      arac_marka_kodu: 'PEUGEOT',
      arac_marka_tipi: '307 XR BREAK 1.6',
    });

    expect(r.modelKey).toBe('114825');
  });

  it('storeda olmayan marka ve model icin null donmeli', () => {
    const r = eslestir(store, {
      arac_marka_kodu: 'XYZ',
      arac_marka_tipi: 'UCAN ARABA',
    });

    expect(r.markaKey).toBeNull();
    expect(r.modelKey).toBeNull();
  });

  it('arac_kodu storeda yoksa model adiyla eslesmeli', () => {
    const r = eslestir(store, {
      arac_marka_kodu: 'PEUGEOT',
      arac_marka_tipi: '307 XR BREAK 1.6',
      arac_kodu: '114999',
    });

    expect(r.modelKey).toBe('114825');
  });

  it('208 ACTIVE modelindeki bastaki sayiyi kod sanmamali', () => {
    const r = eslestir(store, {
      arac_marka_kodu: 'PEUGEOT',
      arac_marka_tipi: '208 ACTIVE',
    });

    expect(r.modelKey).toBe('114301');
  });

  it('model adinda buyuk kucuk harf ve bastaki sondaki bosluklari tolere etmeli', () => {
    const r = eslestir(store, {
      arac_marka_kodu: 'FORD',
      arac_marka_tipi: '   focus 1.6 tdci   ',
    });

    expect(r.modelKey).toBe('053123');
  });
});