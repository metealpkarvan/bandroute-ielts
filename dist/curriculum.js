export const levels = {
  temel: {name:"Temel", aim:"Doğrudan bilgi, kısa metinler ve net yapı", tone:"green"},
  orta: {name:"Orta", aim:"Parafraz, çeldiriciler ve gelişen argümanlar", tone:"blue"},
  ileri: {name:"İleri", aim:"Yoğun metinler, ince ayrımlar ve nüans", tone:"purple"}
};

export const skills = {
  reading:{name:"Reading", icon:"book", tone:"purple", note:"Metni tara, kanıtı bul, anlamı ayırt et.", duration:"60 dk · 40 soru"},
  listening:{name:"Listening", icon:"audio", tone:"blue", note:"Konuşmadaki ipuçlarını ve düzeltmeleri yakala.", duration:"Yaklaşık 30 dk · 40 soru"},
  writing:{name:"Writing", icon:"pen", tone:"orange", note:"Görevi cevapla ve fikirlerini kanıtla geliştir.", duration:"60 dk · 2 görev"},
  speaking:{name:"Speaking", icon:"mic", tone:"green", note:"Akıcı konuş, örneklerle derinlik kat.", duration:"11–14 dk · 3 bölüm"}
};

const topic = (skill, name, intro, steps, examples) => ({skill,name,intro,steps,examples});
export const topics = {
  detail:topic("reading","Detay bulma ve tarama","Belirli bir bilgiyi metinde hızlıca konumlandır ve cevabı çevresindeki cümlelerle doğrula.",[
    "Soru kökündeki isim, tarih, sayı veya karşılaştırma gibi ayırt edici öğeleri işaretle.",
    "Metinde bunları veya parafrazlarını tara. Bulduğun cümlenin öncesini ve sonrasını da oku.",
    "Sorunun kapsamını kontrol et. Olayın tarihi, duyuru tarihiyle aynı olmayabilir."
  ],[
    "The workshop begins at 10.30. → What time does the workshop start? → 10.30. Begins ve starts aynı eylemi anlatır.",
    "Applications close on 7 June, although confirmation follows a week later. → Son başvuru 7 June. Onay tarihi farklıdır.",
    "The first trials took place in Leeds, but funding came from an organisation based in York. → Denemenin yeri Leeds, fon kuruluşunun yeri York."
  ]),
  tfng:topic("reading","True / False / Not Given","İfadeyi metindeki kanıtla karşılaştır. Kendi dünya bilgini ve tahminlerini değerlendirmeden çıkar.",[
    "Özne, iddia ve kapsam belirteçlerini (all, only, always) ayrı ayrı doğrula.",
    "Metin ifadeyi destekliyorsa True, açıkça çürütüyorsa False, karar için gerekli bilgi yoksa Not Given seç.",
    "Yes / No / Not Given sorularında aynı kanıt mantığını yazarın görüşü veya iddiası için kullan."
  ],[
    "The shop opens every Saturday. / It opens on Saturdays. → True. Gün ve eylem örtüşür.",
    "Some tours are free. / All tours require payment. → False. Ücretsiz turlar, all iddiasını çürütür.",
    "The trial ran for two months. / It was extended after a request by residents. → Not Given. Uzatılma ve nedeni belirtilmiyor."
  ]),
  headings:topic("reading","Ana fikir ve başlık eşleştirme","Bir paragrafın yaptığı işi bir cümleyle özetle. Başlıklar genellikle detayları değil paragrafın ana işlevini temsil eder.",[
    "Paragrafın ilk ve son cümlesini oku, ancak yön değiştiren bağlaçları da takip et.",
    "Başlıklara bakmadan önce paragrafı üç ila beş kelimeyle özetle.",
    "Kapsamı fazla geniş veya tek bir örneğe odaklanan seçenekleri ele."
  ],[
    "Bir paragraf bütünüyle kütüphaneye üyeliği açıklıyorsa ‘How to become a member’, açılış saatleri başlığından daha kapsayıcıdır.",
    "Önce eski sorun, sonra yeni çözüm anlatılıyorsa ‘A way to cut delays’ ana işlevi karşılayabilir.",
    "Örnek başarılarla başlayıp ancak verinin genellenemeyeceğiyle biten paragraf ‘Limits of the available evidence’ başlığına yönelebilir."
  ]),
  completion:topic("reading","Boşluk doldurma ve kelime sınırı","Soru talimatı, kelime türü ve metindeki kanıt birlikte doğru cevabı belirler.",[
    "Talimatı oku. ONE WORD ONLY ile NO MORE THAN TWO WORDS farklı sınırlardır.",
    "Boşluğa bir isim, sıfat veya sayı gelmesi gerektiğini tahmin et.",
    "Metinden gerekli kelimeyi aynen seç. Tamamlanan cümleyi anlam ve dilbilgisi açısından yeniden oku."
  ],[
    "Visitors use a locker. / Visitors use a ___. (ONE WORD ONLY) → locker.",
    "The results are entered in a shared spreadsheet. / Data go into a ___. (TWO WORDS) → shared spreadsheet.",
    "Some volunteers reported temporary discomfort. / Volunteers described the discomfort as ___. → temporary. İsim zaten soruda veriliyor."
  ]),
  inference:topic("reading","Çıkarım ve yazarın tutumu","İpucu destekli çıkarım yap. Bir seçeneğin metinle uyumlu olması, metinden çıkarılabilecek en doğru cevap olduğu anlamına gelmez.",[
    "Yazarın değerlendirme kelimelerini ve sınırlamalarını (however, may, only) işaretle.",
    "İddia ile aktarılan görüşü ayır. Yazarın bir araştırmacıyı aktarması o görüşü onayladığı anlamına gelmez.",
    "Her seçenek için destekleyici cümleyi bul. Kesinlik veya kapsam artıran seçenekleri yeniden incele."
  ],[
    "The project was delayed, but volunteers returned. → Gecikmeye rağmen destek sürdü.",
    "The approach looks promising, although evidence is limited. → Yazar temkinli biçimde olumlu.",
    "The improvement is consistent with the policy, but a simultaneous price change complicates attribution. → Politikanın tek neden olduğu çıkarılamaz."
  ]),
  vocabulary:topic("reading","Bağlamdan kelime ve parafraz","Kelimenin cümlede yaptığı işi belirle ve olası anlamı öncesi-sonrasıyla test et.",[
    "Sözcüğün türünü tanı ve onu seçenekle cümle içinde değiştir.",
    "Zıtlık, örnek, tanım ve neden-sonuç ipuçlarını ara.",
    "Çeviriye tam güvenme. Aynı sözcük farklı bağlamlarda farklı anlam taşır."
  ],[
    "The path is narrow, so only one cyclist can pass. → narrow burada ‘not wide’ demektir.",
    "The rule was relaxed to allow weekend access. → relaxed ‘made less strict’ demektir.",
    "The effect was modest, falling short of even the cautious forecast. → modest burada ‘limited in size’ demektir."
  ]),
  ldetails:topic("listening","Sayı, tarih ve yer bilgileri","İstenen bilgi türünü dinlemeden önce tahmin et. Benzer seslenen sayıları ve kişi/yer adlarını son bağlamla doğrula.",[
    "Boşluk çevresinden beklenen cevabı bul. Tarih mi, ücret mi, adres mi?",
    "Sayıları veya harfleri geçici olarak not et ve konuşmanın devamını dinle.",
    "Yazım, çoğul ek ve kelime sınırını son kontrolde gözden geçir."
  ],[
    "The fee is thirteen pounds. → 13. Thirteen ve thirty vurgusunu karşılaştır.",
    "Go to the east entrance beside the café. → east entrance; café yön tarifindeki ipucudur.",
    "The survey opens on the fourteenth, though staff are briefed on the fortieth day of the project. → Açılış için 14."
  ]),
  corrections:topic("listening","Düzeltmeler ve çeldiriciler","Birden fazla aday cevap duyulduğunda konuşmacının nihai tercihini, saatini veya şartını tespit et.",[
    "Actually, instead, originally, but ve rather gibi yön değiştiren ifadeleri dinle.",
    "İlk aday cevabı geçici tut. Sonraki ifade onu güncelleyebilir.",
    "Soru geçmiş planı mı yoksa geçerli düzenlemeyi mi istiyor, kontrol et."
  ],[
    "We said Monday, but make that Tuesday. → Tuesday.",
    "Normally it costs £12; under-18s pay £8. → Yaş koşulu hangi ücreti yazacağını belirler.",
    "We had provisionally booked Room 7; its projector failed, so we moved it to Studio B. → Şu anki yer Studio B."
  ]),
  paraphrase:topic("listening","Eş anlam ve parafraz","Ses kaydında soru kökündeki sözcüklerin birebir tekrarını bekleme. Eş anlamların yanı sıra cümlenin işlevini dinle.",[
    "Sorunun anahtar ifadesi için dinlemeden önce bir parafraz düşün.",
    "Bir seçenek tanıdık kelimeler içerdiği için doğru kabul etme.",
    "Aktarılan bilgi ile soruda istenen amaç, neden veya sonucu eşleştir."
  ],[
    "There’s no charge. → It is free.",
    "We brought the deadline forward. → It is earlier than before.",
    "The change was driven by unreliable deliveries. → Poor delivery reliability motivated the change."
  ]),
  signpost:topic("listening","Konuşmanın yapısını takip etme","Kayıt içindeki geçişler, yeni bir soruya geçildiğini veya örnek ile ana düşüncenin ayrıldığını gösterebilir.",[
    "Önce soru sırasını ve bölüm başlıklarını tara.",
    "First, now turning to, finally ve by contrast gibi geçişleri takip et.",
    "Kaçırdığın bir soru varsa yanına işaret koy ve sıradaki bilgiye dön."
  ],[
    "First, check in; after that, collect your badge. → İkinci adım collect your badge.",
    "Turning to maintenance, our main problem is the battery. → Yeni konu bakım, ana sorun batarya.",
    "That explains the findings. A final caveat concerns sampling. → Son uyarı örneklemle ilgili."
  ]),
  wreport:topic("writing","Academic Task 1 · Grafik ve tablo","Verilen görseli seçici biçimde özetle. Bir giriş, genel bakış ve ana karşılaştırmaları destekleyen detay paragrafları planla.",[
    "Birimleri ve zaman aralığını doğrula, girişte verilen görevi kendi kelimelerinle anlat.",
    "En belirgin iki eğilimi overview bölümüne yaz. Sebep uydurma.",
    "Benzer verileri grupla; her önemli karşılaştırmaya doğru değer ve birim ekle."
  ],[
    "Overall, rail use rose, while the share of bus journeys fell.",
    "The gap widened from five to fifteen percentage points. ‘Percentage points’ iki yüzdelik oran arasındaki farkı ifade eder.",
    "A retained the highest share throughout, although B recorded the largest absolute increase. Düzey ve artış farkını ayrı ifade et."
  ]),
  wletter:topic("writing","General Training Task 1 · Mektup","Alıcıya ve ilişkiye uygun bir tonla, görevdeki üç isteğin her birini geliştir.",[
    "Muhatabı ve amacı açılışta belli et. Resmî, yarı resmî veya samimi tonu seç.",
    "Her istek için belirli ve inandırıcı bilgi ekle. Paragrafları amaçlarına göre ayır.",
    "İstenen bir sonraki adımı veya kapanışı netleştir ve üslubu baştan sona koru."
  ],[
    "Dear Ms Patel, I am writing to ask whether I can change my booking from Friday to Saturday.",
    "I would be grateful if you could offer an alternative appointment after 4 p.m. Talep net ve uygun üslupta.",
    "I appreciate that the venue was unusually busy, but the issue prevented us from using the facilities we had reserved. Şikâyet ölçülü ve gerekçeli."
  ]),
  wessay:topic("writing","Task 2 · Argüman ve paragraf","Sorunun bütün bölümlerini karşıla, tutarlı bir konum al ve fikirleri gerekçe ile örneklerle geliştir.",[
    "Talimatı parçala. Discuss both views ile To what extent do you agree? farklı kapsamlar ister.",
    "Her gövde paragrafına tek bir ana sav, bir açıklama ve uygun bir örnek yerleştir.",
    "Sonuçta konumunu özetle. Yeni sav ekleme ve kelime sayısını kontrol et."
  ],[
    "A reliable bus service can reduce travel costs because households need fewer private vehicles.",
    "Örnek zinciri: cheaper fares → more frequent use → lower household transport costs. Her bağlantıyı gerekçelendir.",
    "While subsidies can improve access, their impact depends on service frequency. Nüans, görüşün hangi koşulda geçerli olduğunu gösterir."
  ]),
  sshort:topic("speaking","Part 1 · Kısa ve doğal cevaplar","Tanıdık konularda doğrudan cevap ver ve kısa bir gerekçe veya kişisel ayrıntıyla geliştir.",[
    "İlk cümleyle doğrudan cevap ver ve zaman kipini soruyla eşleştir.",
    "Tek bir gerekçe veya örnek ekle. Uzun, ezberlenmiş girişleri çıkar.",
    "Her heceyi eşit vurgulamak yerine anlam taşıyan kelimelere vurgu ver."
  ],[
    "Do you cook often? → Yes, most evenings. It helps me relax after work.",
    "Have your reading habits changed? → Yes. I used to read novels, but now I read short articles on my commute.",
    "Is your neighbourhood quiet? → Usually, apart from market mornings when the street fills with shoppers."
  ]),
  slong:topic("speaking","Part 2 · Uzun konuşma","Bir dakika hazırlıkta tüm cümleleri yazmak yerine konuşmanın yönergelerini hatırlatacak kısa notlar al.",[
    "Kişi, yer, zaman, olay ve neden için tek kelimelik notlar yaz.",
    "Anlatıyı bir açılış, olay ve kişisel sonuç olarak sırala.",
    "İki dakikaya yaklaşmak için bir ayrıntıyı aç. Yeni ve alakasız konuya geçme."
  ],[
    "Notlar: park → Sunday → cousin → peaceful. Her notu bir cümleyle geliştir.",
    "At first I was nervous … What changed my mind was … Looking back, I learnt … sırası ilerlemeyi görünür kılar.",
    "Bir olaydan ders çıkarırken somut sonuç ver: I now set aside ten minutes to prepare before every call."
  ]),
  sdiscuss:topic("speaking","Part 3 · Tartışma ve akıcılık","Daha soyut sorularda görüşünü gerekçelendir, karşılaştır ve gerekirse koşul veya istisna ekle.",[
    "İlk cümlede konumunu belirt. Nedenini, örneğini veya karşılaştırmanı takip eden cümlelerde geliştir.",
    "Bireysel deneyimden topluma geç. Bir genellemenin hangi durumda geçerli olduğunu belirt.",
    "Duraklamaları kontrol et, tekrarları kısalt ve anlam grupları arasında nefes al."
  ],[
    "Why do people use parks? → They offer a free place to relax. In crowded areas, that matters.",
    "Public transport benefits commuters, whereas cyclists may need more continuous routes.",
    "The effect depends on who can access it. In well-connected districts, a subsidy may work, but elsewhere reliability could matter more."
  ])
};

export const references = {
  academic:"https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test",
  general:"https://ielts.org/take-a-test/preparation-resources/sample-test-questions/general-training-test",
  scoring:"https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail",
  descriptors:"https://ielts.org/organisations/ielts-for-organisations/understanding-ielts-scoring/resources-for-setting-your-ielts-scores",
  guide:"https://cdn.ielts.org/ielts-guides/ielts-guide-for-test-takers.pdf",
  cambridgeAcademic:"https://shop.cambridge.org/english/product/2700250101",
  cambridgeGeneral:"https://shop.cambridge.org/english/product/2700250104",
  rights:"https://ielts.org/legal/ielts-copyright-and-trade-mark-statement"
};

export function availableTopic(key, track) {
  return key !== (track === "general" ? "wreport" : "wletter");
}
