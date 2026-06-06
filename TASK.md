# Junior Developer Görev — Araç Marka/Model Eşleştirici

Merhaba 👋 Bu, ekibimizde yaptığın işin küçültülmüş ama gerçekçi bir örneği. Bizde
sigorta portalları için otomasyon scriptleri yazıyor, debug ediyor ve refactor
ediyorsun — ve bu işi yaparken yapay zekâ (Claude, ChatGPT, Copilot vb.) kullanman
**serbest ve teşvik edilir**. Biz tam olarak şunu ölçmek istiyoruz: AI ile birlikte
çalışırken ne kadar isabetli, hızlı ve güvenilir sonuç üretiyorsun?

> AI kullanımı serbest. Önemli olan **üretilen kodun doğruluğu, senin muhakemen ve
> AI'ın hatalarını yakalayabilmen.** Kör kopyala-yapıştır kolayca fark edilir.

## Bağlam (ne yapıyor bu kod?)

Gerçek sistemde bir teklif isteği bize `arac_marka_kodu`, `arac_marka_tipi`,
`arac_kodu`, `plaka`, `dogum_tarihi` gibi alanlarla gelir. Bu alanlar **çok farklı
formatlarda** gelebilir. Bizim işimiz bunları normalize edip portalın dropdown'larında
**doğru seçeneği** bulmak. Yanlış model seçilirse müşteriye yanlış fiyat döner — bu
ciddi bir hatadır.

Bu repo bu işin tarayıcısız, saf-fonksiyon haline getirilmiş bir özetidir:

```
src/types.ts       AracParams ve store tipleri
src/normalize.ts   tarih / plaka normalizasyonu
src/matcher.ts     parametreleri dropdown seçenekleriyle eşleştirir
data/dropdown-store.json   bir portal dropdown'unun sahte ama gerçekçi kopyası
tests/             vitest testleri
```

## Kurulum

```bash
npm install
npm test            # testleri çalıştırır
npm run typecheck   # tip kontrolü
```

Başlangıçta **3 test başarısız**. Görevin bunları düzeltmek ve birkaç ekleme yapmak.

---

## Yapılacaklar

### 0. Git
- `feature/<adin>-task` adında bir branch aç ve tüm işini orada yap.
- **Anlamlı, atomik commit'ler** at (her bölüm en az bir ayrı commit). Commit mesajları
  ne yaptığını ve nedenini anlatsın.

### 1. Bug — `normalizeDate` (debugging)
`tests/normalize.test.ts` içindeki "ayraçsiz ddMMyyyy" testi başarısız.
- **Kök nedeni** bul (semptomu değil), minimal ve doğru şekilde düzelt.
- Commit mesajında kök nedeni bir cümleyle açıkla.

### 2. Edge case + test — `matcher.ts` (problem solving)
`tests/matcher.test.ts` içinde "BAŞARISIZ" başlıklı 2 test var. İkisi de gerçek
hayattan: `"307 XR BREAK 1.6"` modelinde baştaki `307` bir **kod değil, model adının
parçası** — ama aynı markada kodu gerçekten `307` ile biten başka bir model (`114307`)
de var. Mevcut `resolveModel` bu tuzağa düşüyor.
- İki testi de geçecek şekilde `resolveModel`'i düzelt. Çözümünün **neden** doğru
  olduğunu (hangi sırayla, neye güvenip neye güvenmediğini) düşün.
- En az **2 yeni test** ekle: senin çözümünün kapsadığı ama mevcut testlerin
  yakalamadığı sınır durumları (örn. farklı bir markada benzer tuzak, `arac_kodu`
  store'da yokken davranış, vb.).

### 3. Refactor — `matcher.ts` (clean code)
`resolveMarka` ve `resolveModel` içinde "baştaki sayısal kodu çıkar" mantığı
**kopyala-yapıştır** halde duruyor. Davranışı **değiştirmeden** (tüm testler yeşil
kalarak) bu tekrarı tek bir yardımcı fonksiyona indir. Refactor'ı ayrı bir commit yap.

### 4. AI kullanım notları (zorunlu) — `AI_NOTES.md`
`AI_NOTES.md` dosyasını doldur. Bu bölüm bizim için en az kod kadar önemli. Dürüst ol;
"AI kullanmadım" da geçerli bir cevaptır ama nadiren en hızlısıdır.

### 5. Teslim — PR
- Branch'ini push et ve bir **Pull Request** aç (ya da remote yoksa
  `git format-patch` / `git diff` çıktısını teslim et).
- PR açıklamasında: ne değişti, neden, hangi kararı neden verdin, nasıl test edilir.

---

## Değerlendirme nasıl yapılıyor (şeffaf olalım)

| Alan | Neye bakıyoruz |
|---|---|
| Doğruluk | Tüm testler yeşil mi, çözüm gerçekten doğru mu (şans eseri değil) |
| Muhakeme | `resolveModel` kararını gerekçelendirebiliyor musun |
| Test kalitesi | Eklediğin testler gerçek sınır durumları yakalıyor mu |
| Refactor | Tekrar gerçekten azaldı mı, davranış korundu mu |
| AI iş birliği | AI'a doğru bağlamı verdin mi, hatasını yakaladın mı (AI_NOTES) |
| Git & iletişim | Atomik commit'ler, net PR açıklaması |

**Beklenen süre:** ~2–3 saat. Daha fazla cila yerine net ve doğru çözüm tercih edilir.
Takılırsan varsayımını yazıp devam et — varsayımları nasıl yönettiğin de bir sinyaldir.

Kolay gelsin 🙂
