# AI Kullanım Notları

> Dürüst doldur. Bu dosya senin AI ile nasıl çalıştığını anlamamızı sağlıyor;
> mükemmel görünmek zorunda değil, gerçek olsun.

## 1. Hangi araçları kullandın?
Bu görevde ChatGPT ve Gemini kullandım.

ChatGPT'yi daha çok kodu anlamak, test hatalarını yorumlamak, normalizeDate ve resolveModel problemlerini adım adım çözmek için kullandım. Ayrıca ek test senaryoları ve refactor kısmında da destek aldım.

Gemini'yi ise daha çok bilmediğim kavramları araştırmak için kullandım. Mantığını kısa özetlerle anlamaya çalıştım.

Son kararları test sonuçlarına ve proje dosyalarına bakarak verdim.

## 2. En işine yarayan prompt(lar)
En çok işe yarayan 1–2 prompt'unu **aynen** buraya yapıştır. Yanına bir cümleyle:
bu prompt'ta hangi bağlamı verdin ve **neden o bağlam önemliydi**?

## Prompt 1

resolveModel testlerinde beklenen 114825 olmasına rağmen 114307 geliyor. 307 XR BBREAK modelinde baştaki 307’nin kod değil araba modelinin bir parçası. Bu hatanın kök nedeni ne? Doğru eşleşme nasıl olmalı?

Neden o bağlam önemliydi?

Bu prompt'ta başarısız testte beklenen ve gelen sonucu açıkça verdim. Çünkü problem sadece bir string eşleştirme hatası değildi. Araç kodu ile model adının karışmasından kaynaklanıyordu.

## Prompt 2

resolveMarka ve resolveModel içinde baştaki sayısal kodu çıkarma mantığı tekrar ediyor. Durumu değiştirmeden bu tekrar eden kodu nasıl tek bir yardımcı fonksiyona taşıyabilirim?

Bu prompt'u refactor adımında kullandım. Amacım kodun davranışını değiştirmeden tekrar eden kısmı tek bir yardımcı fonksiyona almaktı.

## 3. AI'ın yanlış / yanıltıcı bir çıktısı
AI en az bir yerde yanlış ya da eksik bir şey önerdi mi? (Bu task'ta buna düşmek
kolay.) Ne önerdi, **nasıl fark ettin**, ne yaptın?

Model adını karşılaştırmak için store’daki değerle gelen değeri doğrudan eşitlemeyi önerebilecek bir mantık sundu. Bu ilk bakışta mantıklı geldi sonuçta tam eşleşme güvenlidir. Ancak store dosyasını kontrol edince bu yapının projeye tam uymadığını fark ettim. Çünkü store içindeki model değerleri sadece model adından oluşmuyordu, "MODEL ADI | KOD" formatındaydı. Örnek vermek gerekirse store içerindeki veri “307 XR BREAK 1.6 | 114825” dışarıdan gelen parametre “307 XR BREAK 1.6” olduğundan birebir eşleşme durumu olmayacaktı ve false olarak dönecekti. Bu yüzden AI’ın önerdiği doğrudan eşitlik kontrolü bu projede çalışmazdı. Bu yüzden doğrudan eşitlik kontrolü yapmak yerine önce “|” karakterinden önceki gerçek model adını ayırdım. Böylece AI’ın önerisini doğrudan kullanmak yerine proje verisine göre uyarlamış oldum.

Ayrıca daha büyük bir refactor fikrini değerlendirdim. Fikir şuydu: resolveModel içindeki arama adımlarını ayrı strateji fonksiyonlarına bölmek. Fakat görevde istenen şey daha küçük olduğundan dolayı sadece tekrar eden sayısal kod çıkarma mantığını helper fonksiyona taşıdım.

## 4. Hangi kararı kendin verdin?
AI'ın halletmediği / sana bıraktığın, senin muhakemenle verdiğin bir karar.

Modelin nasıl bulunacağına dair öncelik sırasını ben kurdum. Hepsi aynı güvenirlikte olmadığı için hangisine önce bakacağıma ben karar verdim. Baştaki sayısal değeri doğrudan kod kabul etmek yerine önce daha güvenilir olan arac_kodu ve model adı eşleşmelerini kontrol etmeye karar verdim.
Bu yüzden sıralamayı şu şekilde kurdum:
1.	arac_kodu
2.	Tam model adı
3.	Kısmi model adı
4.	Baştaki sayı fallback
Böylece "307 XR BREAK 1.6" ve "208 ACTIVE" gibi sayı ile başlayan model adları yanlışlıkla kod gibi yorumlanmadı.
Ek testlerde de sadece mevcut hatayı değil; store'da olmayan veri, hatalı arac_kodu, sayı ile başlayan model adı ve büyük/küçük harf-boşluk toleransı gibi durumları da kontrol etmeyi tercih ettim.

## 5. Tekrar yapsan neyi değiştirirdin?

En başta sadece test hatalarına değil, verinin nasıl tutulduğuna da daha erken bakardım. Çünkü model değerlerinin "MODEL ADI | KOD" formatında olduğunu erken fark etmek, doğru eşleşme mantığını daha hızlı kurmamı sağlardı. Ayrıca her küçük değişiklikten sonra sadece ilgili test dosyasını çalıştırmanın süreci kolaylaştırdığını gördüm. Çünkü hangi değişikliğin hangi hatayı düzelttiğini daha net anladım.
