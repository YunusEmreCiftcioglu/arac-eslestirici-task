import { describe, it, expect } from 'vitest';
import { normalizeDate, parsePlaka } from '../src/normalize.js';

describe('normalizeDate', () => {
  it('nokta ile ayrilmis tarihi cevirir', () => {
    expect(normalizeDate('07.03.1990')).toBe('07.03.1990');
  });

  it('tek haneli gun/ay ve slash ayraci', () => {
    expect(normalizeDate('7/3/1990')).toBe('07.03.1990');
  });

  it('ISO (yil basta) formatini cevirir', () => {
    expect(normalizeDate('1990-03-07')).toBe('07.03.1990');
  });

  it('ayraçsiz ddMMyyyy formatini cevirir', () => {
    // NOT: bu test su an BASARISIZ. Neden basarisiz oldugunu bul, kok nedeni duzelt.
    expect(normalizeDate('07031990')).toBe('07.03.1990');
  });

  it('gecersiz girdide null doner', () => {
    expect(normalizeDate('')).toBeNull();
    expect(normalizeDate('abc')).toBeNull();
  });
});

describe('parsePlaka', () => {
  it('ayraçli plakayi parcalar', () => {
    expect(parsePlaka('06 YF 247')).toEqual({ ilKodu: '06', harf: 'YF', sayi: '247' });
    expect(parsePlaka('06,YF,247')).toEqual({ ilKodu: '06', harf: 'YF', sayi: '247' });
  });

  it('ayraçsiz plakayi parcalar', () => {
    expect(parsePlaka('06YF247')).toEqual({ ilKodu: '06', harf: 'YF', sayi: '247' });
  });
});
