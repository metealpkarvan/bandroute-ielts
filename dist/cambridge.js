const truth = ["True","False","Not Given"];
const letters = ["A","B","C","D","E"];
const shared = (track,level,id,slug,count,items) => ({
  track,level,id,items,skill:"reading", pages:"16–19",
  title:`Cambridge IELTS 19 · ${track==="academic" ? "Academic" : "General Training"} · Test 1`,
  source:`https://assets.cambridge.org/97810094/${slug}/excerpt/97810094${slug}_excerpt.pdf#page=7`,
  sourceLabel:`Reading · Sorular 1–${count}`
});

function item(number,topic,answer,why,page,options) {
  return [topic,`Cambridge kaynak sorusu ${number}`,answer,why,`Cambridge PDF · Kitap sayfası ${page}.`,options];
}
const tf = (n,answer,why,page) => item(n,"tfng",answer,why,page,truth);
const blank = (n,answer,why,page) => item(n,"completion",answer,why,page);
const match = (n,answer,why) => item(n,"detail",answer,why,18,letters);

const general17 = {
  id:"cambridge17-general",track:"general",level:"temel",skill:"reading",pages:"16–19",
  title:"Cambridge IELTS 17 · General Training · Test 1",
  source:"https://assets.cambridge.org/97811089/33834/excerpt/9781108933834_excerpt.pdf#page=7",
  sourceLabel:"Reading · Sorular 1–10",
  items:[
    item(1,"detail","C","Hasarlı bagaj bildirimi için kayıp ve buluntu bankosuna yönlendiriliyor.",16,["A","B","C","D","E","F","G","H"]),
    item(2,"detail","G","Transit otelleri için ayrı resepsiyon kullanılıyor. Genel otel rezervasyon bankosu bu tür otele işlem yapmıyor.",16,["A","B","C","D","E","F","G","H"]),
    item(3,"detail","D","Gümrük muafiyeti konusunda emin olmayan yolcu, beyan gereken hatta yönlendiriliyor.",16,["A","B","C","D","E","F","G","H"]),
    item(4,"detail","F","Bagajın hangi banttan alınacağını öğrenmek için ikinci kattaki bilgi ekranlarına bakılır.",16,["A","B","C","D","E","F","G","H"]),
    item(5,"detail","A","Taşıma yardımı gerektiğinde danışma bankosuna başvuruluyor. Bagaj hasarı bankosu farklı bir işleve sahip.",16,["A","B","C","D","E","F","G","H"]),
    tf(6,"False","Metin, koşulları karşılayan yolculara muafiyet sağlanabileceğini belirtiyor. Herkesin ödemek zorunda olduğu iddiasıyla çelişiyor.",18),
    tf(7,"True","Vergi iadesi için belirli bir işaret taşıyan mağazalardan alışveriş yapma şartı var.",18),
    tf(8,"False","Tek mağaza alt sınırının yanında toplamda en az 300 Singapur doları gerekiyor. 150 toplam harcama yetmiyor.",18),
    tf(9,"Not Given","Koşullar ve iade biçimleri sayılıyor ancak başvuruya ilişkin bir süre sınırı verilmiyor.",18),
    tf(10,"True","İade tutarından işlem bedeli kesileceği belirtiliyor.",18)
  ]
};

export const cambridgeSets = [
  shared("academic","orta","cambridge19-academic","54735",13,[
    tf(1,"False","Murray 2016’dan beş yıl önce yetenekli ama turnuvaların favorisi olmayan bir aday olarak görülüyordu. Bu, uzun süredir birinciliğinin beklendiği iddiasıyla çelişir.",16),
    tf(2,"False","Koç değişikliği geniş ilgi gördü. Raket tellerindeki değişiklik ise büyük ölçüde fark edilmedi.",16),
    tf(3,"Not Given","Raketlerin kişiye göre uyarlandığı belirtiliyor. Oyuncuların turneye bir uzman götürüp götürmediğine dair oran verilmiyor.",16),
    tf(4,"False","Bryan kardeşlerin kullandığı raketler ortalama bir modelden daha ağır. İfade ters yöndeki karşılaştırmayı yapıyor.",16),
    tf(5,"Not Given","Fischer’in bu raketle oynadığını biliyoruz. Tasarımı kimin yaptığı açıklanmıyor.",17),
    tf(6,"True","Oyuncular tel tercihlerini ve gerginliğini değiştirirken iklim koşullarını da hesaba katıyor.",17),
    tf(7,"True","Sampras’ın güçlü servisinin bir kısmı raketlerine eklenen kurşun ağırlıklara bağlanıyor.",17),
    blank(8,"paint","Boy ve ağırlık gibi başka değişiklikler de anlatılıyor. Boşlukta çerçeveye uygulanan ve türü değiştirilen malzeme isteniyor.",16),
    blank(9,"topspin","Yasaklamanın nedeni raketin ürettiği güçlü ileri dönüş. Metindeki daha özgül terimi kullan.",17),
    blank(10,"training","Metin raket uyarlamasını beslenme ve antrenmanla aynı önem düzeyinde değerlendiriyor.",17),
    blank(11,"intestines","Not, hayvandaki organı soruyor. Metne göre doğal teller bu organın dış katmanından elde ediliyordu.",17),
    blank(12,"weights","Sampras’ın çerçevesine kurşundan ağırlıklar eklendi. Boşluk malzeme adını değil nesneyi istiyor.",17),
    blank(13,"grips","Oliveira’nın değiştirip daha incesini taktığı parça, raketin elle kavranan kaplaması.",17)
  ]),
  shared("general","temel","cambridge19-general","54742",14,[
    tf(1,"False","İlk şehir otobüsü, merkezden çıkan ilk tramvaydan yarım saat önce hareket ediyor.",16),
    tf(2,"False","Akşam geçişinden sonra tramvayın varış noktası tren istasyonu ve seferler gece yarısından önce bitiyor.",16),
    tf(3,"Not Given","207 otobüsünün gece çalıştığı yazıyor. Tren istasyonuna uğrayıp uğramadığı belirtilmiyor.",16),
    tf(4,"True","Yolculara güzergâha uygun fiyattaki bileti seçmeleri söyleniyor. Bilet fiyatı yolculuğa bağlı.",16),
    tf(5,"False","Sabah bisikletle binilebilen ilk zaman aralığı 07.30’da sona eriyor. Sonraki aralık 10.00’da başlıyor.",16),
    tf(6,"Not Given","Etkinlikte tramvaylar daha çok yolcu taşıdığı için bisiklet kısıtlanabilir. Ek tramvay seferlerinden söz edilmiyor.",16),
    tf(7,"Not Given","Yolcular çıkışı kapatmamalı, ancak bunu ihlal edeni tramvaydan indirme yaptırımı açıklanmıyor.",16),
    match(8,"B","Davina fotoğrafa bakarak morun daha açık bir tonunu beklemiş."),
    match(9,"A","Mary-Anne fiyat nedeniyle almadan önce bir süre düşünmüş."),
    match(10,"C","Naga’nın ilk seçtiği orta beden dar gelmiş ve ürünü değiştirmiş."),
    match(11,"E","Laura iki renk almış, birini iade etmeyi planlarken ikisini de tutmuş."),
    match(12,"A","Mary-Anne normalde orta beden alıyor, bu alışverişte büyük bedeni seçmiş."),
    match(13,"E","Laura kazağı hem kotla hem işe giderken giyilebilecek bir parça olarak tanımlıyor."),
    match(14,"C","Naga ürünü almadan önce üzerinde iyi duracağından emin değilmiş.")
  ]),
  general17
];
