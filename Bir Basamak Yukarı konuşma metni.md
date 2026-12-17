# Bir Basamak Yukarı: konuşma metni

Dec 16, 2026 · @Mustafa Buğra Avcı

Bu metin, web sunumundaki 16 slaytı sırayla izler. Konuşma yaklaşık 41 dakika sürer, 4 dakika soru-cevaba kalır. İtalik satırlar sahne notlarıdır, yüksek sesle okunmaz. Salon geliştiricilerden oluşuyor: teknik terimleri (prompt, code review, production) çevirmeye uğraşma, olduğu gibi kullan.

Üç yerde kendi sesini koymalısın: Nazım Hikmet dizesi (tanıtım ve kapanış), Kılavuz deneyimin (yapay zekâ bölümü) ve canlı karşılaştırma (slayt 8).

## Açılış: Compute ve Computer (slayt 1–3, 0–3 dk)

*\[Slayt 1, kapak. Sahneye çık, salona bak, bir saniye bekle.\]*

Herkese merhaba. Başlamadan bir soru: Bu hafta yapay zekâya kod yazdıran el kaldırabilir mi?

*\[Elleri say, gülümse.\]*

Güzel. O zaman doğru yerdeyiz. Bugün size araçların hikâyesinden bir kesit anlatacağım: makineye her iş devrettiğimizde bize ne olduğunu. Başlık “Bir Basamak Yukarı”. Neden basamak dediğimi sona doğru göreceksiniz.

*\[Slayt 2: Compute. Kelimeyi okuttur, birkaç saniye sessiz kal.\]*

Ekranda tek bir kelime var: compute. Bu kelimenin anlamını bilmeyen alkışlayabilir mi? Türkçesi, hesaplamak.

*\[Slayt 3: Computer. Salona sor, cevap bekle.\]*

Şimdi sonuna bir harf ekliyorum: computer. Bu kelimenin anlamını bilmeyen alkışlayabilir mi? Güzel, devam edebiliriz.

Ama size küçük bir sürprizim var: Bu kelime önce bir makinenin değil, bir mesleğin adıydı.

**Geçiş:** “Şimdi 1940’larda bir iş ilanına bakalım.”

## 1940’larda bir iş ilanı (slayt 4, 3–6 dk)

1940’lardayız. NACA Langley, yani bugünkü NASA’nın öncüsü olan havacılık laboratuvarı eleman arıyor. İlanın başlığı: Junior Computer.

İşin tanımı şu: Rüzgâr tünelinden gelen verileri okumak, hesaplamak, grafiğe dökmek. Bugün olsa buna bir veri pipeline’ı derdik: oku, işle, görselleştir. Bugün bir Python script’inin yaptığı işi, o gün bir oda dolusu insan yapıyordu.

Aranan nitelikler de tanıdık: matematik ya da fen eğitimi. İşe alınanların çoğu en az lisans mezunu. Herkes Civil Service sınavına giriyor. İşe alımcılar kampüsleri geziyor, dergilere ilan veriyor. Yani bir nevi 1940’ların yazılım şirketi işe alımı.

*\[Sağdaki iki rakamı sırayla göster.\]*

Maaşlara bakalım. Junior Computer yılda 1.440 dolar alıyor. En üst basamaktaki Chief Computer 3.200 dolar. Yani bu meslekte de bir kariyer merdiveni vardı.

Buradan çıkaracağımız ders şu: Computer, bir “insan hesap makinesi” değildi. Eğitimli, sınavı geçmiş, verinin başında oturan bir bilgi işçisiydi. İşi tekrarlıydı, kurallıydı ve hataya açıktı. Yani tam da otomatikleştirilmeye aday bir işti.

**Geçiş:** “Bu hikâyeyi neden anlatıyorum? Çünkü ben de bir problemi görüp ona araç aramayı meslek edindim. Kısaca kendimi tanıtayım, neden buradayım daha iyi anlaşılsın.”

## Kendimi tanıtma (slayt 5, 6–9 dk)

*\[Slayt 5. Beş kartı soldan sağa sırayla anlat. Her kart için en fazla 30 saniye.\]*

Ben Mustafa Buğra Avcı. 29 yaşındayım, elektrik-elektronik mühendisliği okudum ve kendime seri girişimci diyorum. Seri diyorum, çünkü tek bir fikre değil, bir yönteme bağlıyım. Yöntemi sonda söyleyeceğim.

**1. Alt ekstremite dış iskeleti.** İlk girişimim, engelli çocuklar için bir fizik tedavi robotuydu. Robotun bütün yazılımını ben yazdım, hem de yapay zekâ öncesi. Doktorlardan aldığım bilgiyi matematiğe, matematiği koda çevirdim. *\[Kartın üstündeki videoya tıkla: 20 saniye, sessiz döngü. Üzerine konuş, sonra Esc ile kapat.\]*

**2. eurasan.com.** Sonra bir B2B ticaret platformu kurmak istedim. Amacım işletmeler arası bir ihale platformu oluşturmaktı. Başarılı olamadım. İçerisi bir hayalet kasaba şu an ama hala canlı isterseniz girip inceleyebilirsiniz.

**3. Kılavuz.** Paralel olarak çok sevdiğim, saydığım bir akademisyen arkadaşımdan dernek kurma teklifi geldi. Derneğimizin adı ALVA. Derneğimiz için Avrupa Birliği’nden hibe almak istedik. Ama bunun için TÜBİTAK ya da KOSGEB tarzı bir proje yazmamız gerekiyordu ve bu iş tamamen manueldi. Bir geliştirici olarak ilk refleksim şu oldu: “Bunu neden otomatikleştirmiyoruz?” Hibe projesi yazan bir yapay zekâ ajanı geliştirdim. kilavuz.app böyle doğdu.

**4. Optozon.** Sonra sevdiğim bir abimle optikçiler için bir yazılım geliştirdik. Amacı bayiler arasında alışveriş yaptırıp alt bayi oluşturmaktı. Tek bir dikey için pazaryeri. optozon.com.tr.

**5. Üç–dört yeni girişim.** Şu an farklı alanlarda üç–dört girişimle çalışıyorum. Henüz hiçbirinden bahsedemiyorum. 
Sadece Bursa Combinator diye bir oluşumdan bahsetmek istiyorum. Hiç bir yerde paylaşmadan yürüttüğümüz bir operasyon, bir websitemiz var ama şifreyle giriş yapılabiliyor ve şifreyi sadece ben atayabilirim. Özgün bir girişimcilik ekosistemi kurmak istiyoruz ve bunu değerli insanlarla ilerletiyoruz. Şimdilik bu kadar. 

*\[Alttaki şeridi göster.\]*

Bunların ortak paydası şu: Bulunduğum yerdeki problemi bulup çözmek. Araç her seferinde değişti: önce gömülü yazılım, sonra web, sonra yapay zekâ. Yöntem aynı kaldı.

Amacım ve motivasyonuma gelecek olursak, sevsek de sevmesek de içinde bulunduğumuz güzel bir dünya bir ülke var bir şehir var. Birileri bizim için bir şeyler yaptı, bıraktı ve onları kullanıyoruz. bende bir şeyler bırakmak istiyorum. Nazım Hikmetin dediği gibi bir dikili ağacımız olsun.

**Köprü:** “Kılavuz’u özellikle anlattım. Elle hibe projesi yazmak, bugünün ‘computer’ mesleği gibiydi: kurallı, tekrarlı, hataya açık bir bilgi işi. O zaman başa dönelim: O mesleğe gerçekte ne oldu?”

## Computer’dan programcıya (slayt 6, 9–13 dk)

*\[Slayt 6. Zaman çizgisini soldan sağa ilerle, her duraktan sonra bir nefes al.\]*

Bu mesleğin hikâyesi çok eski.

**1790’lar, Prony.** Fransa’da Prony adlı bir mühendise, Napolyon dönemi için devasa logaritma tabloları hazırlama görevi veriliyor. Prony bunu bir fabrika gibi kuruyor. En üstte birkaç matematikçi algoritmayı tasarlıyor. Ortada bir ekip işi küçük adımlara bölüyor. En altta 60–90 kişi sadece toplama ve çıkarma yapıyor. Bugün buna dağıtık hesaplama derdik; tek farkla: worker’lar insandı. Anlatıya göre bu insanların çoğu, devrimde işsiz kalmış kuaförlerdi.

İnsanlar yoruluyor, hata yapıyordu. 1820’lerde Babbage tam da bu hatalardan kurtulmak için Fark Makinesi’ni tasarladı. Yani “bu işi otomatikleştirelim” refleksi 200 yıllık.

**1881, Harvard Gözlemevi.** Gözlemevinin müdürü Pickering, evindeki hizmetçi Williamina Fleming’i gözlemevine hesaplayıcı olarak alıyor. Fleming orada 34 yıl çalıştı, bir ekibi yönetti ve yıldız sınıflandırmasına katkı yaptı. Bu hesaplayıcıların saatlik ücreti 25 ile 50 sent arasındaydı.

**1935, NACA Langley.** Beş kadınla ilk “computer pool” kuruldu. 1946’ya gelindiğinde yaklaşık 400 kadın çalışıyordu. Az önce gördüğünüz ilan, bu ekibin ilanıydı.

**1945, ENIAC.** Ordu, yaklaşık 100 insan hesaplayıcı arasından altı kadını ENIAC’ın ilk programcıları olarak seçti. İronik olan şu: Makine, tam da bu hesaplayıcıların işini devralmak için yapılmıştı. Ama onu programlayabilecek başka kimse yoktu. Yani ilk developer’lar, kendi işini otomatikleştiren makineyi programlayan insanlardı. Ve 1946’daki tanıtımda adları bile anılmadı.

*\[Alttaki kutuyu göster.\]*

İşte ilk basamak: Hesap makineye geçti. İnsan, makineye ne yaptıracağını düşünmeye geçti. Meslek yok olmadı, basamak değiştirdi.

**Geçiş:** “Bu ilk basamaktı. Sonrası, hepimizin bildiği bir hikâye.”

## Dillerin yolculuğu: makine kodundan Python’a (slayt 7, 13–17 dk)

*\[Slayt 7. Merdiveni soldan sağa anlat; her basamakta kısa dur.\]*

Bu merdiveni hepiniz biliyorsunuz, çünkü her gün üstünde çalışıyorsunuz. Her basamakta makineye bir iş devrettik ve karşılığında daha büyük bir problemle uğraşmaya başladık.

**Makine kodu, 1940’lar.** Devredilen bir şey yok. Anahtarları ve sayıları elle giriyorsunuz. Tek bir hesabı doğru çalıştırmak bile büyük iş.

**Assembly, 1940’ların sonu.** Sayı yerine `mov`, `add` gibi isimler yazıyoruz, adresleri etiketlere bırakıyoruz. Karşılığında daha uzun programlar yazmaya başlıyoruz.

**Fortran, 1950’ler.** Adı “FORmula TRANslation”. Formülü yazıyorsunuz, derleyici makine koduna çeviriyor. Makine düzeyindeki ayrıntı artık sizin derdiniz değil; bilim insanları çok daha büyük modeller kuruyor.

**C, 1970’ler.** Aynı kod farklı işlemcilerde derlenebiliyor; donanım farklılıklarını derleyiciye devrediyoruz. Unix’in C ile yazılması bu yüzden mümkün oluyor.

**Python, 1990’lar.** `malloc` yok, `free` yok; belleği garbage collector yönetiyor. Veri bilimi, web, otomasyon; bir anda herkes yazılım yazabiliyor.

**Doğal dil ve yapay zekâ, 2020’ler.** Bu sefer kod yazmanın bir kısmını devrediyoruz. Fonksiyonu tarif ediyorsunuz, kodu o yazıyor. Sizin yeni işiniz: ne istediğinizi net anlatmak, çıktıyı review etmek, test etmek ve sorumluluğu almak.

*\[Sağdaki kesikli çerçeveyi göster, üç saniye bekle.\]*

Ve bu kutu boş. Sonraki basamak ne olacak? Bunu konuşmanın sonunda soracağım.

**Geçiş:** “Basamakları konuşmak kolay. Gelin, aralarındaki farkı canlı görelim.”

## Canlı karşılaştırma: Assembly, C ve Python (slayt 8, 17–19 dk)

*\[Slayt 8. Bu slayt sunucuda gerçekten çalışır. Konuşmadan önce bir kez çalıştırıp rakamları gör; sahnede tahmin etme. Geliştirme bilgisayarındaki denemede 10 MB dosyayla C ve Assembly 11–17 ms, Python 70–80 ms civarında çıktı.\]*

Aynı problemi üç basamakta çözdüm: Bir dosyadaki kelimeleri saymak. Bu, sunucuda 10 megabaytlık gerçek bir dosya.

*\[Soldaki listeden dilleri ve sağdaki kod sekmelerini göster.\]*

Önce satır sayılarına bakın. Assembly’de 84 satır: dosyayı açmak, okumak, boşlukları saymak, sonucu ekrana yazmak; hepsi doğrudan sistem çağrısıyla. C’de 26 satır. Python’da 3 satır.

*\[“Canlı Çalıştır”a bas, sonuçları bekle.\]*

Şimdi süreler. Python birkaç kat yavaş; ama aradaki fark milisaniyeler. Yazma süresindeki fark ise saatler. Ve asıl ilginç olanı: Derleyicinin ürettiği C kodu, elle yazdığım Assembly’ye yetişiyor, çoğu zaman geçiyor.

*\[Sonuç farklı çıkarsa ekrandakini oku; mesaj değişmez: hız farkı küçük, emek farkı büyük.\]*

**Geçiş:** “Bu son cümle önemli. Çünkü 70 yıl önce tam da bunun imkânsız olduğu söylendi.”

## Araç kolaylaştı, programcı çoğaldı (slayt 9, 19–21 dk)

*\[Slayt 9. Önce sağdaki itiraz kartını anlat, sonra büyük rakama geç.\]*

1954’te otomatik programlama fikri ortaya çıktığında programcıların birçoğu buna inanmadı. İtiraz şuydu: “Derleyici, elle yazılmış koddan yavaş olur.” Fortran’ın yaratıcısı John Backus yıllar sonra bu şüpheyi anlatırken, o dönemin programcılarının işlerini yaratıcı bir sanat gibi gördüğünü yazdı. Backus’ın kendi itirafı daha da güzel: Fortran’ı biraz da tembelliğinden yazmış. Program yazmayı sevmediği için, yazmayı kolaylaştıran bir sistem yapmış. Az önce gördüğünüz gibi, sonunda haklı çıktı.

Peki bu kolaylık programcıları azalttı mı? Ekrandaki rakam %123. Avrupa Birliği’nde bilişim uzmanlarının sayısı 2011 ile 2023 arasında iki katından fazla arttı: 1,24 milyondan 2,76 milyona.

Bugün kimse assembly yazmıyor, ama bu işi yapan insan sayısı katlandı.

*\[Dikkat: Eurofound verisi otomasyonun etkisini ölçmüyor. “Araçlar yüzünden arttı” deme; “araçlar programcıyı azaltmadı” de.\]*

**Geçiş:** “Bu bir tesadüf mü, yoksa bir kural mı? Bunu üç düşünür çok güzel açıklıyor.”

## Üç kavram: Brooks, Jevons, Bainbridge (slayt 10, 21–26 dk)

*\[Slayt 10. Üç kartı sırayla göster; her biri için bir geliştirici örneği ver.\]*

Üç düşünür, aynı şeyi farklı açılardan söylüyor: Araç kolay kısmı alır, zor kısmı büyütür.

**1986, Fred Brooks: tesadüfi ve özsel karmaşıklık.** Bunu “No Silver Bullet” makalesinden tanıyor olabilirsiniz. Brooks yazılımdaki karmaşıklığı ikiye ayırıyor. Tesadüfi karmaşıklık, araçtan gelen yük: sözdizimi, bellek, build ayarları, boilerplate. Özsel karmaşıklık ise problemin kendisi: Kullanıcı ne istiyor? Edge case’ler neler? Sistem nasıl tasarlanmalı? Araçlar birincisini azaltır, ikincisi hep bizde kalır. Python’da bellekle uğraşmıyorsunuz, ama “bu sistem ne yapmalı?” sorusu hiç kolaylaşmadı.

**1865, William Stanley Jevons: Jevons paradoksu.** Jevons, İngiltere’de kömürün daha verimli kullanılmasını inceliyor ve şaşırtıcı bir şey görüyor: Kaynak verimli kullanılınca toplam tüketim azalmıyor, artıyor. Bunu hepimiz bulutta yaşadık. Sunucu ucuzladı; daha az sunucu kullanmadık, her şeyi buluta taşıdık. Yazılımda da aynısı oldu: Kod yazmak kolaylaştıkça daha az değil, çok daha fazla yazılım yazdık. Az önceki %123 bunun bir izi.

**1983, Lisanne Bainbridge: otomasyonun ironileri.** Bainbridge’in tespiti şu: Otomasyon kolay işi alır, insana en zor ve en kritik kısmı bırakır. Uçaklarda otopilot uçağı uçurur, ama işler kötüye gidince kumanda pilota geçer ve pilot en zor anı yönetir. On-call’da nöbet tutan herkes bunu bilir: Auto-scaling, retry’lar, health check’ler kolay vakaları kendi çözer. Gece 3’te pager çaldığında önünüze gelen şey, her zaman en zor vakadır. Yük yok olmaz, yukarı taşınır.

*\[Dikkat: “İş zorlaştı” deme. Salondan “Python yazmak assembly yazmaktan kolay” itirazı gelir; haklılar. “Yük yok olmadı, yukarı taşındı” de.\]*

Bu yüzden basamak benzetmesi benim için bir slogan değil, bir gözlem. Her basamakta alttaki iş kolaylaşıyor, üstteki problem büyüyor.

**Geçiş:** “Bu kavramlar işin ekonomisini anlatıyor. Ama araçlar ‘bilmek’ dediğimiz şeyi de değiştirdi.”

## Bilmek ve hatırlamak (slayt 11, 26–30 dk)

*\[Slayt 11. İki kartı kısa anlat, asıl süreyi alttaki soruya ayır.\]*

Araçlar sadece işimizi değil, neyi “bildiğimizi” de değiştirdi.

**1976, makine kanıtladı.** Dört Renk Teoremi şunu söyler: Her haritayı, komşu ülkeler aynı renk olmadan dört renkle boyayabilirsiniz. 1976’da bu teorem ilk kez büyük ölçüde bilgisayarla kanıtlandı: yaklaşık 1.200 saatlik hesap. Hiçbir insan bunu baştan sona kontrol edemezdi. Matematikçiler ikiye bölündü: Makinenin kontrol ettiği bir şeyi gerçekten biliyor muyuz? İşin ilginç tarafı, insan kanıtları da hatasız değildi. Aynı teorem için daha önce yayımlanan bir insan kanıtının yanlış olduğu ancak 11 yıl sonra anlaşılmıştı.

**Platon: Yazı hafızayı zayıflatır mı?** Bu kaygı 2.400 yıllık. Platon’un bir diyaloğunda kral Thamus, yazının icadından endişelenir: İnsanlar artık hatırlamayacak, sadece hatırlatılacak. Bugünkü kaygımız da aynı: Kodu artık kendimiz yazmıyoruz; peki hâlâ anlıyor muyuz?

*\[Alttaki soruyu göster. Salona sor, 30 saniye cevap bekle.\]*

Size bir soru: Derleyicinizin ürettiği makine kodunu hiç okudunuz mu? Okumadınız. Yine de ona güveniyorsunuz. Neden?

*\[Cevapları topla. Genelde “testler”, “yıllardır çalışıyor”, “herkes kullanıyor” gelir.\]*

Cevaplar hep aynı yere varıyor: testler, tekrarlanabilirlik ve topluluğun ortak güveni. Yani okumadığımız koda güvenmeyi zaten biliyoruz. Asıl soru şu: Bu güveni nasıl kuruyoruz?

**Geçiş:** “Derleyiciye güveniyoruz. Yapay zekâya da aynı şekilde güvenebilir miyiz?”

## Yapay zekâ: yeni bir basamak mı, farklı bir şey mi? (slayt 12, 30–34 dk)

*\[Slayt 12. Tabloyu satır satır anlat. Her satırda bir geliştirici örneği ver.\]*

Konuşmanın en zor sorusu bu. Yapay zekâ merdivenin devamı gibi görünüyor. Ama önceki araçlardan beş noktada ayrılıyor. İtirazı sizden önce ben söyleyeyim: “Bu sefer farklı, çünkü düşünmenin kendisi otomatikleşiyor.” Bunu ciddiye alıyorum.

**Davranış.** Derleyici deterministiktir: aynı girdi, aynı çıktı. Yapay zekâya aynı prompt’u iki kez verin, iki farklı cevap alabilirsiniz. Davranışı eğitimden öğrenilmiş ve sınırlarını kimse tam bilmiyor.

**Hata biçimi.** Derleyici hata yaptığında kırmızı bir hata mesajı görürsünüz. Yapay zekâ ise var olmayan bir kütüphane fonksiyonunu kendinden emin bir şekilde çağırabilir. Kod düzgün görünür, hatta derlenir bile. Akıcı ve ikna edici biçimde yanlış olabilir.

**Kapsam.** Derleyici tek iş yapar. Yapay zekâ kod da yazar, doküman da, analiz de.

**Eylem.** Derleyici sadece çevirir. Yapay zekâ ajanı ise adım planlar: terminalde komut çalıştırır, dosya siler, pull request açar.

**Doğrulama.** İşte asıl fark burada. Kod yazmanın maliyeti çok düştü, ama review’un maliyeti düşmedi. Darboğaz artık kod yazmak değil, doğrulamak.

*\[Tablodan sonra dur ve beklenen soruyu dürüstçe cevapla.\]*

“Peki yapay zekâ gerçekten anlıyor mu?” Bu soruyu çok duyuyorum. Dürüst cevabım: bilmiyorum, ve bu soru henüz açık. “Sadece bir hesap makinesi” demek de, “bilinçli bir zihin” demek de elimizdeki kanıtın ötesine geçer. Merdiven benzetmesini bir kanıt olarak değil, bir düşünme aracı olarak kullanıyorum. Ve bu benzetme, tablodaki beş noktada zorlanıyor.

*\[Kendi deneyimini anlat, 2 dk. Aşağıdaki cevaplar senin; istersen örnekle genişlet.\]*

Kendi deneyimimden söyleyeyim. Kılavuz’da proje metninin yazımını tamamen yapay zekâya devrettim. Çıktıyı, araç içindeki başka bir yapay zekâ ajanıyla doğruluyorum. Hâlâ bende kalan kısım ise şu: problemi tespit etmek ve çözümü kurgulamak.

**Geçiş:** “Peki elimizdeki veri ne diyor?”

## Pozitif tez ve veriler (slayt 13, 34–38 dk)

*\[Slayt 13. Üç kartı soldan sağa göster, en son alttaki kırmızı çerçeveye geç.\]*

Tezim şu: Üretmek kolaylaştı. Neyi üreteceğimize karar vermek ve doğrulamak hâlâ bizde. Verilere bakalım.

**%34.** Stanford ve MIT’den araştırmacılar, 5.172 müşteri destek çalışanına bir yapay zekâ asistanı verip sonucu ölçtü. Ortalama verim yaklaşık %14–15 arttı. Ama en büyük artış yeni başlayanlarda oldu: %34. İki aylık bir çalışan, asistanla, altı aylık bir çalışan kadar iyi iş çıkardı. Yani araç, merdivenin ilk basamağını herkese yaklaştırıyor.

**%55.** GitHub’ın kontrollü deneyinde Copilot kullanan geliştiriciler aynı görevi %55 daha hızlı bitirdi: 2 saat 41 dakika yerine 1 saat 11 dakika. Bir not düşeyim: Bu çalışma, aracı satan şirkete ait.

**+89 milyon.** Dünya Ekonomik Forumu, 2027–2032 arasında 217 milyon yeni iş yaratılacağını, 128 milyon işin ise yok olacağını öngörüyor. Net artış 89 milyon. Bu bir ölçüm değil, şirket anketlerine dayanan bir tahmin. Bugüne kadarki ölçümler de genel tabloda bir felaket görmüyor: Yale’in Budget Lab’ı ChatGPT’den sonraki 33 ayda meslek dağılımında belirgin bir bozulma bulmadı.

*\[Kırmızı çerçeveyi göster. Bu kısmı atlama; güven buradan gelir.\]*

Ama dürüst olmam lazım; karşı veri de var.

Stanford’un yeni çalışmasına göre, 22–25 yaş arasındaki gençlerin yapay zekâya açık mesleklerdeki istihdamı beklenen eğilimin yaklaşık %19 altında. Bu mesleklerin başında yazılım geliştirme ve müşteri hizmetleri geliyor. Deneyimli çalışanlarda böyle bir düşüş yok. Yale’e göre bunun bir kısmı zayıf iş piyasasından da kaynaklanıyor olabilir.

Ve geliştiriciler için en ilginç veri: METR adlı bir kuruluş, deneyimli 16 açık kaynak geliştiricisiyle randomize bir deney yaptı. Yapay zekâ araçlarıyla görevler %19 daha uzun sürdü. Ama geliştiriciler kendilerini yaklaşık %20 daha hızlı sanıyordu. Örneklem küçük, araçlar 2025 başının araçları. Yine de mesaj net: Hızlandığınızı hissetmek, hızlandığınız anlamına gelmiyor. Ölçün.

Bu verileri şöyle okuyorum: Yapay zekâ tek başına ne iyi ne kötü. Sonucu, onu nasıl kullandığımız, ekiplerimizi nasıl kurduğumuz ve junior’ları nasıl yetiştirdiğimiz belirliyor. Giriş seviyesindeki bu daralma da bana şunu söylüyor: Arkanızdan gelene bir basamak bırakın. Code review’da junior’a sadece “düzelt” demeyin, nedenini anlatın.

**Geçiş:** “Peki gelecek ne getirecek? Tek bir tahmin yapmayacağım; size dört senaryo göstereceğim.”

## Gelecek: dört senaryo ve bir açık soru (slayt 14, 38–41 dk)

*\[Slayt 14. Dört kutuyu sırayla göster; her biri için en fazla 30 saniye. Sonra alttaki şeridi göster.\]*

Sonucu siz çıkarın.

**1. Niyet yeni programlama dili olur.** Kaynak kodun yerini spesifikasyon alabilir. Ne istediğinizi net tarif etmek, çıktıyı doğrulamak ve sorumluluk almak temel beceri olur. Bir sonraki basamağın adı belki de “ne istediğini net söylemek”.

**2. Yeni problemler erişilebilir olur.** Bilimde, sağlıkta, altyapıda daha önce denemeye cesaret edemediğimiz işler masaya gelir. Bu, Jevons’ın devamı: Araç kolaylaşınca daha büyük problemlere girişiriz.

**3. Körelme riski.** Hiç debug etmemiş, hiç bellek hatası görmemiş bir nesil temelleri anlayabilir mi? Junior geliştirici, senior olmayı nasıl öğrenecek? En ciddiye aldığım senaryo bu, çünkü az önceki %19’luk veri de buraya işaret ediyor.

**4. Sorumluluk ve güven sorusu büyür.** Bir ajan production’da yanlış bir migration çalıştırırsa, sorumlu kim? Bu sorunun cevabı sadece teknik değil; hukuki ve toplumsal da olacak.

*\[Şeridi göster, sessiz kal.\]*

Ve açık soru: Bu sefer merdivenin bir üst basamağı var mı, yoksa basamakların bir sonu mu var? Cevabını bilmiyorum. Bilmediğimi söylemenin bu konuşmayı daha dürüst yaptığını düşünüyorum.

**Geçiş:** “Hepsini tek bir cümleye sığdırsam...”

## Kapanış ve soru-cevap (slayt 15–16, 41–45 dk)

*\[Slayt 15. Ana mesajı oku, yavaş konuş.\]*

Başa döneyim. Computer mesleği kalmadı, ama hesaplama bitmedi; o insanlar programcı oldu. Prony’nin onlarca insanla yıllarca hazırladığı tablolar, bugün bir dizüstünde çok kısa sürede üretilir. Bu kolaylık bize daha büyük hayaller kurma hakkı veriyor.

Tüm konuşmayı tek cümleye sığdırıyorum: Elimizdeki araçla neler üretebileceğimize odaklanalım. Hayallerimize bu kadar kolay erişebildiğimiz bir dönem olmadı. Bir basamak yukarı çıkmak da şunu öğrenmek demek: neyi üreteceğine karar vermek, doğrulamak ve sorumluluk almak.

*\[Motivasyonuna dönüş: Nazım Hikmet’in ağaç dikme dizesine burada geri dön. Metne yazmadım; dizeyi kendin yaz, tam ifadesini ve hangi şiirden olduğunu önce kontrol et. Bağlayacağın cümle: Her araç, arkadan gelenler için dikilmiş bir ağaçtır; sen de çıkarken sonraki kuşağa bir basamak bırak.\]*

*\[Alttaki çerçeveyi göster.\]*

Ve size bir çağrım var. Bu hafta, yıllardır ertelediğiniz o side project’i açın. Elinizdeki araçla küçük bir prototip çıkarın. Ama bir şartla: Çıktıyı nasıl doğruladığınızı not edin. Bir test, bir checklist, bir ölçüm; ne olursa. Çünkü bugün merdivenin asıl basamağı ikinci kısım: doğrulamak.

*\[Slayt 16, Teşekkürler.\]*

Dinlediğiniz için teşekkür ederim. Sorularınızı alayım.

### Beklenen sorular ve yaklaşım

| Soru | Yaklaşım |
| --- | --- |
| “İşimiz gidecek mi?” | Computer mesleğini ve geçişin bedelini dürüstçe hatırlat. Alanla bireyi ayır: Alan büyüyebilir, ama bireyin geçişi zor olabilir. Giriş seviyesi verisini saklama. |
| “Bu sefer neden farklı olabilir?” | 12. slayttaki tabloya dön. Beş farkı say, sonra “açık soru” de. |
| “Junior geliştiriciler ne yapmalı?” | Temelleri öğrensinler: debug, bellek, ağ. Çıktıyı doğrulamayı pratik etsinler. Verimin en çok yeni başlayanlarda arttığı veriyi de söyle. |
| “Yapay zekâ anlıyor mu, bilinçli mi?” | Açık soru. Kanıtın ötesine geçme; bilmediğini söyle. |
| “Yapay zekâyı yine yapay zekâyla doğrulamak yeterli mi?” | Kılavuz’daki doğrulamanı anlatırken bu soru gelebilir. Önceden kendi cevabını hazırla: Süreçte insan hangi noktada kontrol ediyor? |
| “Kolay erişim tehlikeli değil mi?” | Üretmek kolaylaşınca doğrulamak ve sorumluluk almak asıl iş olur; 12. slayttaki tabloya ve METR verisine dön. |

## Sahneye çıkmadan önce kontrol listesi

- Nazım Hikmet dizesinin tam ifadesini ve hangi şiirden olduğunu kontrol et; slayt 5 ve 15’te kullanacaksın.
- Canlı karşılaştırmayı (slayt 8) sunumun yapılacağı sunucuda bir kez çalıştır, süreleri not al.
- Rakamların çoğu arama sonuçlarının özetlerinden alındı; sahneye çıkmadan önce aşağıdaki kaynaklarda doğrula. Özellikle: %34 ve %14–15, %55, +89 milyon, %19 (Stanford) ve %19 (METR).
- Brooks, Jevons, Bainbridge, Platon (Phaidros), Dört Renk Teoremi (1976, Appel ve Haken; 1995 sadeleştirilmiş kanıt) ve Backus alıntısının yıl ve künyelerini ayrıca doğrula.
- Prony’nin kuaförleri ve Fleming’in hikâyesi anlatı düzeyinde; sahnede “anlatıya göre” demeyi unutma.

## Kaynaklar

Ayrıntılı tarihçe ve veri tabloları önceki dokümanda, Ek, Ek 2 ve Ek 3 bölümlerinde.

- [NASA History, Langley’s Computers, 1935–1970](https://www.nasa.gov/history/langleys-computers-1935-1970/): ilan kartının kaynağı (unvan, maaş, şartlar, işe alım)
- [Purdue, Women Computers](https://www.cs.purdue.edu/about/womens-history/women_computers.html): New York Times’ta yayımlanmış bir computer ilanı görseli (metni okunamadı)
- [Eurofound, Annual review 2023](https://www.lavorosi.it/wp-content/uploads/documenti/PRASSI_2024/eurofund-i-cambiamenti-della-struttura-occupazionale-nell-unione-europea-2023_compressed__1_.pdf): bilişim uzmanları ve programlama sektörü verileri
- [Backus, The History of FORTRAN I, II, and III](https://www.softwarepreservation.org/projects/FORTRAN/paper/p25-backus.pdf): programcıların otomatik programlamaya şüphesi
- [SIEPR / NBER, Generative AI at Work](https://siepr.stanford.edu/publications/working-paper/generative-ai-work) ve [Stanford GSB](https://www.gsb.stanford.edu/insights/generative-ai-boost-can-boost-productivity-without-replacing-workers): %34, %14–15
- [GitHub, Copilot deneyi](https://github.blog/2024-06-26-research-quantifying-github-copilots-impact-on-developer-productivity-and-happiness/): %55
- [WEF, Jobs outlook](https://www.weforum.org/publications/the-future-of-jobs-report-2027/2-jobs-outlook): +89 milyon (projeksiyon)
- [Yale Budget Lab](https://budgetlab.yale.edu/research/evaluating-impact-ai-labor-market-current-state-affairs) ve [Brookings](https://www.brookings.edu/articles/new-data-show-no-ai-jobs-apocalypse-for-now/): meslek karışımında belirgin bozulma yok
- [Stanford Digital Economy Lab, Ağustos 2026](https://digitaleconomy.stanford.edu/app/uploads/2026/08/Canaries_August2026.pdf): 22–25 yaş grubunda yaklaşık %19 geride
- [METR, 2025 deneyi](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/): %19 daha yavaş
