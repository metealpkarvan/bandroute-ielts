export const apparelReferences = [
  {label:"British Council · Mağazada giyim diyaloğu",url:"https://learnenglish.britishcouncil.org/free-resources/listening/a1/shopping-clothes"},
  {label:"Levi’s · Örnek beden ve ölçüm rehberi",url:"https://help.levi.com/hc/en-us/articles/360025097092-Levi-s-Product-Size-Guide"},
  {label:"GINETEX · Tekstil bakım etiketleri",url:"https://www.ginetex.net/gb/labelling/care-labelling/"},
  {label:"Skills England · Perakende görev standardı",url:"https://occupational-maps.skillsengland.education.gov.uk/maps/occupation/OCC0327"},
  {label:"Shopify · Perakende dönüşüm ve sepet metrikleri",url:"https://www.shopify.com/blog/retail-conversion-rate"}
];

export const apparelLevels = {
  temel:{title:"Mağazada ilk temas",summary:"Müşteriyi karşıla, beden ve etiketi anlat, kasada işlemi tamamla."},
  orta:{title:"Prova ve satış süreci",summary:"Kombin kur, fiyat kaygısını yanıtla, stok ve hizmet sorunlarını çöz."},
  ileri:{title:"Danışmanlık ve mağaza yönetimi",summary:"Stil randevusu yönet, tadilatı koordine et ve mağaza performansını yorumla."}
};

const lesson = (level,slug,title,intro,content) => ({
  ...content,id:`sector-satis-${level}-${slug}`,sector:"satis",level,slug,title,intro,
  variants:3,quizSize:6
});
const q = (prompt,answer,why,...choices) => ({prompt,answer,why,choices});
const task = (title,prompt,model,rubric) => ({title,prompt,model,rubric});

export const apparelLessons = [
lesson("temel","karsilama","Karşılama ve ihtiyaç analizi","Müşteriye alan tanı, kullanım amacını ve bütçesini öğren, iki uygun seçenek sun.",{
  dialogue:true,
  passage:[
    "Adviser: Hi there. Would you like some help, or would you prefer to browse first?",
    "Customer: A little help, please. I need a shirt for a job interview on Friday. I’d like to stay under £45.",
    "Adviser: Of course. Do you have a colour or fit in mind?",
    "Customer: Something pale blue, and a little room through the shoulders.",
    "Adviser: This regular-fit shirt is £39. The £49 one is a slim fit. I can bring the regular fit in two sizes so you can see how the shoulders feel.",
    "Customer: The regular fit sounds good. I’d like to try it on with my jacket."
  ],
  steps:[
    "Karşılamada seçenek sun. ‘Would you like some help, or would you prefer to browse?’ müşteriye ne kadar destek istediğini seçme alanı verir.",
    "Kullanım amacı, bütçe ve rahatlık için kısa sorular sor. Bir görüşmede iki işe yarar soru, art arda beş sorudan daha doğal duyulur.",
    "Müşterinin söylediğini tek cümlede özetle. ‘So, a pale blue shirt for Friday, under £45.’ Böylece önerini birlikte doğrularsınız.",
    "Bir veya iki seçenek göster ve özelliği faydaya bağla. Sonraki adımı prova, stok kontrolü ya da ölçü karşılaştırması olarak açıkça öner."
  ],
  terms:[
    ["browse","raflara kendi başına göz atmak","Feel free to browse. I’ll be nearby if you need a size."],
    ["occasion","giysinin kullanılacağı etkinlik veya durum","Is it for a particular occasion?"],
    ["price range","fiyat aralığı","What price range would you like to stay within?"],
    ["regular fit","standart kalıp","This regular fit gives you more room through the shoulders."],
    ["try on","giysiyi prova etmek","Would you like to try on both sizes?"],
    ["in mind","aklında veya tercihinde olmak","Do you have a colour in mind?"]
  ],
  phrases:[
    ["What are you shopping for today?","Bugün ne arıyorsunuz?","Ürün önermeden önce ihtiyacı açar."],
    ["How would you like it to fit?","Üzerinizde nasıl durmasını istersiniz?","Beden numarasından önce kalıp tercihine odaklanır."],
    ["This one is within your budget.","Bu seçenek bütçenize uygun.","Avantajı müşterinin verdiği sınıra bağlar."],
    ["Shall I bring another size?","Başka bir beden getireyim mi?","Prova için açık ve kibar bir sonraki adım önerir."]
  ],
  pitfalls:[
    ["What size are you?","What size do you usually wear in this style?","Marka ve ürün değiştikçe ölçünün değişebileceğini kabul eder."],
    ["Everyone buys this one.","This cut gives you the shoulder room you asked for.","Popülerlik yerine müşterinin ihtiyacını gerekçe gösterir."]
  ],
  reading:[
    q("Which shirt fits the stated budget and shoulder preference?","The £39 regular-fit shirt.","Bütçe 45 sterlinin altında. £39’luk standart kalıp, omuz rahatlığı tercihine de uyuyor.","The £49 slim-fit shirt.","Both shirts meet the budget."),
    q("When does the customer need the shirt?","For a Friday job interview.","Friday, ürünün kullanılacağı gün. Görüşme, renk ve kalıp tercihlerine bağlam veriyor.","For a Saturday party.","For an interview next month."),
    q("What does the customer want to wear during the fitting?","Their jacket.","Müşteri gömleği kendi ceketiyle denemek istediğini söylüyor. Bu, katmanlar arası uyumu kontrol eder.","A store-provided coat.","A matching pair of shoes.")
  ],
  tone:[
    q("How could you reply to ‘I’m just looking’?","Of course. I’ll be nearby if you’d like help with a size.","Müşteriye alan bırakır ve ihtiyaç duyduğunda destek alabileceğini söyler.","You should tell me what you want now.","You’ll get a better deal if you decide quickly."),
    q("Which question uncovers a fit preference?","Would you prefer a closer fit or more room through the shoulders?","İki somut kalıp deneyimi sunar ve müşteri kendi tercihine göre cevap verebilir.","Are you sure that’s your real size?","Everyone prefers the slim fit, right?"),
    q("Which recommendation ties the product to the customer’s needs?","The £39 regular fit stays under budget and gives you more shoulder room.","Fiyatı ve omuz rahatlığını müşterinin daha önce verdiği iki kritere bağlar.","The most expensive shirt is always better.","This is the shirt I wear, so you should take it.")
  ],
  writing:task("Müşteriye ürün teyidi",[
    "Write a short follow-up to a customer who needs a pale blue interview shirt by Friday and wants to spend under £45.",
    "Confirm a suitable option, explain the fit and offer one practical next step."
  ],[
    "Hi Alex, I’ve found a pale blue regular-fit shirt at £39 for your Friday interview. It gives you more room through the shoulders than the slim fit. I can set aside two sizes for you to try on with your jacket. Please let me know when you’d like to come in."
  ],["Renk, kullanım amacı ve bütçeyi doğru yazdım","Kalıbın yararını müşterinin ihtiyacına bağladım","Müşteriye bir sonraki adımı sundum","Kısa ve samimi bir üslup kullandım"]),
  speaking:task("Mağazada ilk görüşme",[
    "A customer says, ‘I need something smart for work, but I’m not sure what.’",
    "Ask about the workplace, fit preference and budget. Summarise the need, suggest an option and invite the customer to try it on."
  ],[
    "Of course. How formal is your workplace? Do you prefer a closer fit, or would you like some room to move? And what price range suits you? So, something smart for the office, with a relaxed fit, under forty-five pounds. I can show you a regular-fit shirt in two sizes, if you’d like to try it on."
  ],["Açık uçlu sorularla ihtiyacı öğrendim","Müşteri tercihlerini kısa ve doğru özetledim","Önerimin neden uygun olduğunu açıkladım","Prova davetini baskı kurmadan yaptım"])
}),
lesson("temel","beden-kalip","Beden, kalıp ve ölçü","Kot pantolonda bel, iç bacak boyu ve kalıbı ayrı ayrı İngilizce anlat.",{
  dialogue:true,
  passage:[
    "Customer: I usually wear W30 L32, but the thighs feel tight in this slim pair. I’d like more room without a wide leg opening.",
    "Adviser: Our straight fit has more room through the thigh. We also have a relaxed taper with extra room at the top and a narrower opening at the ankle.",
    "Customer: I’d prefer the relaxed taper. The waist on this pair feels right. Does L30 change the waist?",
    "Adviser: The L is the inside leg measurement. I’ll bring W30 L30 and W30 L32 in the same relaxed taper so you can compare the lengths.",
    "Customer: Great. I’ll try both with the trainers I’m wearing."
  ],
  steps:[
    "W genellikle etiketlenen bel ölçüsünü, L iç bacak boyunu gösterir. Etiket ölçüsü ile mezurayla alınan vücut veya giysi ölçüsünü ilgili marka tablosunda ayrı kontrol et.",
    "Kalıbı bölge bölge tarif et. Relaxed through the thigh üst bacakta boşluk, tapered below the knee diz altında daralma anlamına gelir.",
    "Rise, pantolonun ağ dikişi ile bel bandı arasındaki yüksekliği anlatır. Inseam ise ağdan paçaya iç dikiş boyunca ölçülür.",
    "Prova sırasında beden hakkında yargı kurmadan giysiyi tarif et. ‘Does it feel tight when you sit?’ hareketi ve konforu kontrol eder."
  ],
  terms:[
    ["inseam","iç bacak boyu, ağ dikişinden paçaya","L30 refers to a 30-inch inseam on this label."],
    ["tapered leg","paçaya doğru daralan bacak kesimi","This pair has a tapered leg below the knee."],
    ["rise","ağ dikişinden bel bandına yükseklik","A higher rise sits higher on the waist."],
    ["waistband","bel bandı","How does the waistband feel when you sit?"],
    ["leg opening","paça ağzı genişliği","This fit has a narrower leg opening."],
    ["room through the thigh","üst bacak bölgesinde hareket alanı","The relaxed fit has more room through the thigh."]
  ],
  phrases:[
    ["The waist stays the same. Only the leg length changes.","Bel aynı kalıyor. Yalnızca bacak boyu değişiyor.","Bu örnekte aynı model ve aynı W için geçerli."],
    ["Would you like more room through the thigh?","Üst bacakta daha fazla hareket alanı ister misiniz?","Kalıp tercihine odaklanır."],
    ["Could you try sitting down in both pairs?","İki pantolonla da oturmayı dener misiniz?","Ayağa kalktığında ve oturduğunda farklı hissedebileceğini hesaba katar."],
    ["Let’s check this brand’s size chart.","Bu markanın beden tablosuna bakalım.","Beden dönüşümünü kesin varsaymak yerine ürüne özel tablo kullanır."]
  ],
  table:{
    caption:"Kot etiketini ve kalıbı okuma",
    headings:["İfade","Neyi anlatır?","Provada kontrol"],
    rows:[
      ["W30 L32","Etikette bel ve iç bacak boyu, inç","Bel bandı ve paçayı ayrı değerlendir."],
      ["Mid rise","Orta bel yüksekliği","Bel bandının otururken nerede kaldığına bak."],
      ["Straight leg","Dizden aşağı daha düz çizgi","Paçanın ayakkabının üzerinde duruşunu kontrol et."],
      ["Relaxed taper","Üstte daha rahat, aşağıya doğru daralan kesim","Üst bacak rahatlığı ile paça ağzını birlikte değerlendir."]
    ]
  },
  pitfalls:[
    ["You’re definitely a W30 in every brand.","W30 is a useful starting point. Let’s check this fit.","Numarayı deneme başlangıcı olarak sunar."],
    ["This is too big for you.","How does the waistband feel when you sit?","Bedeni değerlendirmek yerine giysinin davranışını sorar."]
  ],
  reading:[
    q("Which fit meets the request for thigh room and a narrower ankle?","The relaxed taper.","Relaxed taper üst bacakta alan sağlar, bileğe doğru daralır.","The slim pair the customer is wearing.","A wide-leg cut."),
    q("What changes between W30 L30 and W30 L32 in the same fit?","The labelled inside leg length.","W30 her iki üründe aynı. L etiketi değişiyor.","The labelled waist size.","The fit name."),
    q("Why does the adviser bring two pairs in the same cut?","To compare the lengths without changing the fit.","Danışman değişen tek özelliği bacak boyu olarak tutuyor. Böylece karşılaştırma daha net.","To compare two fabric compositions.","To test whether a wider waist is required.")
  ],
  tone:[
    q("How should you respond to ‘It pulls when I sit’?","Let’s try a cut with more room through the thigh.","Çekme şikâyetine giysinin kalıbı üzerinden somut çözüm önerir.","You just need to get used to it.","All jeans are supposed to pull."),
    q("Which question checks the hem appropriately?","Would you like to see where the hem sits over your trainers?","Paça duruşunu kullanılacak ayakkabıyla ve müşterinin tercihiyle ilişkilendirir.","Are your trainers the reason it looks wrong?","Everyone should wear the same leg length."),
    q("Which statement explains sizing without overpromising?","This chart is for this brand. Trying both sizes will help confirm the fit.","Tablonun kapsamını söyler ve provayla doğrulama önerir.","In this brand every W30 will fit exactly the same.","If the tag says W30, no fitting is needed.")
  ],
  writing:task("Kot seçeneklerini müşteriye yaz",[
    "Write a message comparing W30 L30 and W30 L32 in a relaxed taper.",
    "Explain what stays the same, what changes, and what to check during the fitting."
  ],[
    "Both pairs have the same labelled waist and relaxed taper. W30 L30 has a shorter inside leg than W30 L32. The cut gives you room through the thigh and narrows at the ankle. I’d suggest trying both with the shoes you wear most often, then checking the waistband while sitting down."
  ],["W ve L farkını doğru açıkladım","Boy ile kalıbı ayrı anlattım","Provada bir hareket kontrolü önerdim","Ürüne özel sınırları belirttim"]),
  speaking:task("Prova kabininde kalıp karşılaştırması",[
    "A customer wants jeans with more room through the thigh but dislikes a wide opening.",
    "Compare a straight fit and a relaxed taper. Explain W30 L30 and suggest how to compare the fit in motion."
  ],[
    "The straight fit has extra room through the thigh and stays straighter towards the hem. The relaxed taper also gives you room at the top, with a narrower leg opening. W30 L30 refers to the labelled waist and inside leg. Let’s try the two cuts with your usual shoes and check how each pair feels when you sit."
  ],["İki kalıbın farkını somut anlattım","Ölçü etiketini doğru yorumladım","Giysinin oturuşuna odaklandım","Müşteriye karşılaştırma adımı verdim"])
}),
lesson("temel","urun-etiketi","Kumaş, ürün etiketi ve bakım","Kompozisyonu oku, astar ve esnekliği tarif et, bakım talimatını etiket üzerinden doğrula.",{
  passage:[
    "Product card: Stretch poplin shirt, 97% cotton and 3% elastane. It is unlined. The care label says machine wash at 30°C on a gentle cycle, do not tumble dry and iron on low.",
    "Product card: Lined jacket, shell 55% linen and 45% cotton, lining 100% polyester. The care label specifies professional dry cleaning.",
    "A customer wants a shirt they can wash at home for weekly wear. They ask whether both garments can go in the same wash and whether the percentages describe the lining."
  ],
  steps:[
    "Kompozisyonu etiket sırasıyla oku. Shell dış kumaş, lining astar, trim kenar ve aksesuar gibi ek parçaları ifade edebilir.",
    "Lif yüzdesi ile kumaş yapısını ayır. Cotton bir lif, poplin bir kumaş türü, stretch ise esneme özelliğidir.",
    "Yıkama, kurutma ve ütüleme talimatlarını ayrı aktar. Bakımı liften tahmin etme. Bir giysinin tüm yapısı etiketteki işlemi belirler.",
    "Gözlemlenen özelliği dikkatli söyle. ‘This sample has a little give.’ ifadesi, ürüne her koşulda çekmez veya kırışmaz garantisi vermez."
  ],
  terms:[
    ["shell","giysinin dış kumaşı","The shell is a linen and cotton blend."],
    ["lining","giysinin iç astarı","The lining is listed separately on the label."],
    ["gentle cycle","hassas yıkama programı","Wash this shirt at thirty degrees on a gentle cycle."],
    ["blend","birden fazla lifin karışımı","This fabric is a linen-cotton blend."],
    ["tumble dry","kurutma makinesinde döndürerek kurutmak","The label says do not tumble dry."],
    ["elastane","esneme sağlayan elastik lif","The shirt contains three percent elastane."]
  ],
  phrases:[
    ["Let’s check the care label together.","Bakım etiketine birlikte bakalım.","Bakım sorusunda ürüne özgü bilgiye yöneltir."],
    ["It has a little give across the shoulders.","Omuzlarda biraz esneme payı var.","Lif oranından ayrı olarak prova sırasında hissedilen özelliği anlatır."],
    ["The lining is listed separately.","Astarın bileşimi ayrı belirtilmiş.","Dış kumaş yüzdelerini yanlışlıkla astara atfetmeyi önler."],
    ["The label specifies professional dry cleaning.","Etikette profesyonel kuru temizleme belirtiliyor.","Tavsiye ile doğrulanmış ürün talimatını ayırır."]
  ],
  pitfalls:[
    ["Cotton always goes in the dryer.","This label says do not tumble dry.","Liften bakım garantisi çıkarmaz."],
    ["It’s a linen jacket all the way through.","The outer fabric is a linen blend. The lining is polyester.","Dış kumaşı ve astarı doğru adlandırır."]
  ],
  reading:[
    q("What can be washed at home on a gentle 30°C cycle?","The stretch poplin shirt.","Yalnız gömleğin etiketi bu programa izin veriyor. Ceket profesyonel kuru temizleme istiyor.","The lined jacket.","Both garments."),
    q("What is the jacket lining made of?","100% polyester.","Keten ve pamuk değerleri dış kumaş içindir. Astarın bileşimi ayrıca veriliyor.","55% linen and 45% cotton.","97% cotton and 3% elastane."),
    q("Which two after-wash instructions apply to the shirt?","Do not tumble dry and iron on low.","Hassas yıkama izni, makinede kurutma izni anlamına gelmez. Ütü ayarı düşük olmalı.","Tumble dry on high and iron on high.","Dry clean and do not iron.")
  ],
  tone:[
    q("A customer asks ‘Can I tumble dry it?’ What is the most accurate reply?","The label says not to tumble dry this shirt.","Kısıt ürüne özel etikete dayandırılıyor.","A cotton shirt can always be tumble dried.","Try high heat first and see what happens."),
    q("How do you describe a modest amount of stretch?","This sample has a little give. Try it on to see how it feels.","Özellik gözleme dayanıyor ve müşterinin prova deneyimine bağlanıyor.","The fabric will stretch to any size.","This shirt will never crease or shrink."),
    q("How should you answer ‘Is the whole jacket linen?’","The shell is partly linen. The lining is polyester.","Astar ve dış kumaş ayrımı net, oranlar yanlış genellenmiyor.","Yes, all parts are pure linen.","No, it’s all elastane.")
  ],
  writing:task("Ürün ve bakım mesajı",[
    "A customer wants the washable shirt, not the jacket. Write a message covering the fibre percentages and the three key care instructions.",
    "Add one sentence clarifying the jacket lining."
  ],[
    "The poplin shirt is 97% cotton and 3% elastane. Its label says to machine wash at 30°C on a gentle cycle, avoid tumble drying and iron on low. The jacket is a separate item with professional dry-cleaning instructions. Its linen-cotton percentages refer to the shell, while the lining is 100% polyester."
  ],["Lif yüzdelerini doğru aktardım","Yıkama, kurutma ve ütüyü ayrı yazdım","Astarı ve dış kumaşı ayırdım","Ürüne özel etiket bilgisine dayandım"]),
  speaking:task("Etiketi müşteriyle birlikte oku",[
    "A customer thinks both garments can go in the same wash because they contain cotton.",
    "Explain the shirt label, the jacket label and the difference between a shell and a lining."
  ],[
    "Both garments contain cotton, but their care instructions differ. This shirt can go in a gentle wash at thirty degrees. Its label says not to tumble dry it. The jacket calls for professional dry cleaning. The linen and cotton are the outer fabric. The inside lining is polyester."
  ],["Bakımı ürün bazında açıkladım","Karşılaştırmayı kolay takip edilir kurdum","Shell ve lining terimlerini doğru kullandım","Yıkama talimatını net söyledim"])
}),
lesson("temel","kasa-degisim","Kasa, kampanya ve değişim koşulları","İndirim kapsamını ve model mağazanın değişim koşullarını satıştan önce netleştir.",{
  passage:[
    "Training store notice: Standard-price knitwear is 20% off from Friday to Sunday. The offer excludes clearance items and cannot be combined with another discount.",
    "The grey cardigan is £50 before the offer. The striped jumper is already on clearance at £28. A gift receipt is available on request.",
    "Training-store policy: For change-of-mind exchanges on eligible purchases, bring the unworn item with its tags and proof of purchase within 30 days. Fault reports are referred to the service desk for assessment."
  ],
  steps:[
    "Kampanyayı ürün grubu, tarih ve istisnalarla açıkla. Excludes, applies to ve cannot be combined with kalıpları kasada işe yarar.",
    "İndirimli tutarı toplam üzerinden teyit et. £50’nin %20 indirimi £10, ödenecek tutar £40.",
    "Exchange, değişim; refund, ücret iadesi; gift receipt, hediye fişi. İşlem türünü müşterinin isteğine göre adlandır.",
    "Değişim, kusur bildirimi ve değerlendirme yollarını ayrı aktar. Bu derste kullanılan süre ve koşullar kurgusal mağazaya aittir."
  ],
  terms:[
    ["clearance item","stok eritme veya sezon sonu indirimli ürün","Clearance items are excluded from this offer."],
    ["proof of purchase","satın almayı gösteren belge","Please bring proof of purchase for the exchange."],
    ["gift receipt","fiyatı göstermeyen hediye fişi","Would you like a gift receipt?"],
    ["exchange","ürün değişimi","Would you prefer an exchange in a different size?"],
    ["refund","ücret iadesi","I can check which options apply to your request."],
    ["unworn","giyilmemiş","The change-of-mind policy covers eligible unworn items."]
  ],
  phrases:[
    ["This offer applies to full-price knitwear.","Kampanya normal fiyatlı triko ürünlerinde geçerli.","İndirimin hangi gruba uygulandığını söyler."],
    ["Your total after the discount is forty pounds.","İndirim sonrası toplamınız kırk sterlin.","Ödenecek tutarı doğrudan teyit eder."],
    ["Would you like a gift receipt?","Hediye fişi ister misiniz?","Kasada kısa ve net bir teklif sunar."],
    ["The service desk can assess the fault.","Danışma noktası ürün kusurunu inceleyebilir.","Sonuç hakkında erken taahhüt vermez."]
  ],
  pitfalls:[
    ["Everything is twenty percent off.","The offer excludes clearance items.","Kampanya istisnasını görünür kılar."],
    ["All returns work the same way.","Is this a change of mind, or is there a fault with the item?","Müşteriyi doğru işlem yoluna yönlendirir."]
  ],
  reading:[
    q("What is the cardigan’s price during the promotion?","£40.","50 sterlinin %20’si 10 sterlin. Ödenecek 40 sterlin.","£28.","£45."),
    q("Does the striped jumper get a further 20% off?","No, it is already a clearance item.","Kampanya normal fiyatlı trikoda geçerli. Clearance ürünler hariç.","Yes, all knitwear qualifies.","Yes, if the customer asks for a gift receipt."),
    q("Where does a reported fault go in this scenario?","To the service desk for assessment.","Kusur bildirimi, fikir değişikliği işleminden ayrılıyor ve değerlendirmeye yönleniyor.","Straight to the standard exchange queue without review.","To the stockroom for another markdown.")
  ],
  tone:[
    q("Which cashier reply states the limit clearly?","The offer applies to full-price knitwear, so the clearance jumper stays at £28.","Fiyat ve istisna tek cümlede açıklanıyor.","The till is wrong, but there’s nothing I can do.","You should have read the sign."),
    q("How should you explain the change-of-mind exchange?","For eligible items, please bring it unworn with tags and proof of purchase within 30 days.","Süreyi, ürün durumunu ve belgeyi doğru koşullarla veriyor.","Come back whenever, with or without the tags.","Every return automatically goes back on your card."),
    q("What should you say when a customer reports a seam fault?","Let’s have the service desk assess the seam and explain your options.","Önce üründeki durumu inceliyor, sonra seçenekleri aktarıyor.","You must have damaged it yourself.","The promotion means faults cannot be reported.")
  ],
  writing:task("Kampanya ve işlem teyidi",[
    "Write a short customer message explaining the grey cardigan price during the offer, why the striped jumper is excluded, and what is needed for an eligible exchange."
  ],[
    "The grey cardigan is £40 during the full-price knitwear offer. The striped jumper stays at £28 because it is a clearance item. For an eligible change-of-mind exchange in this store, bring the unworn item, its tags and proof of purchase within 30 days. I can provide a gift receipt at checkout."
  ],["Kampanyalı fiyatı doğru hesapladım","İstisnayı açıkça yazdım","Değişim için süre, fiş ve ürün durumunu belirttim","Yalnız senaryodaki mağaza koşulunu aktardım"]),
  speaking:task("Kasada kampanya sorusu",[
    "A customer thought the clearance jumper would receive an extra discount. Acknowledge the confusion, explain both prices and offer a useful next step."
  ],[
    "I can see why that was confusing. The extra twenty percent applies to full-price knitwear. The clearance jumper stays at twenty-eight pounds, and the grey cardigan comes to forty pounds with the offer. Would you like either item, or shall I show you another option in your budget?"
  ],["Kampanya karışıklığını sakin karşıladım","İki ürünün fiyatını karıştırmadım","İstisnayı doğru açıkladım","Müşteriye seçim alanı bıraktım"])
}),
lesson("orta","prova-kombin","Prova yönetimi ve kombin önerisi","Bütçeye uygun kombin kur, prova gizliliğini koru ve ek öneriyi müşterinin ihtiyacına bağla.",{
  dialogue:true,
  passage:[
    "Customer: I need an outfit for a smart-casual conference. I already own navy trousers and have up to £95 to spend.",
    "Adviser: The ivory shirt is £38 and the charcoal cardigan is £52. The navy blazer is £82. The shirt and cardigan would come to £90 together.",
    "Customer: I like the cardigan, but the shirt pulls across the buttons when I sit down.",
    "Adviser: I can bring the same shirt in a roomier cut. I’ll leave it on the hook outside your fitting room unless you’d like me to hand it to you.",
    "Customer: The hook is fine, thank you. I don’t need a belt today.",
    "Adviser: No problem. Let’s check the sleeve length with the cardigan on."
  ],
  steps:[
    "Kombini müşterinin zaten sahip olduğu parçadan başlat. Renk, etkinlik düzeyi, katman ve bütçe arasında denge kur.",
    "Prova geri bildirimini giysinin davranışı üzerinden ver. Pulls across the buttons, rides up ve feels restrictive ifadeleri gözlemlenebilir durumları anlatır.",
    "Alternatif beden veya kalıp getirirken müşterinin tercih ettiği teslim biçimini sor. Kapıyı açmadan güvenli ve rahat bir iletişim alanı bırak.",
    "Tamamlayıcı ürün gerekiyorsa tek öneri yap ve toplam fiyatı söyle. Müşteri istemediğini belirttiğinde öneriyi tekrarlama."
  ],
  terms:[
    ["layering","giysileri katmanlı kullanma","The cardigan works well for layering over the shirt."],
    ["pull across the buttons","düğme hattında gerilmek","Does it pull across the buttons when you sit?"],
    ["complementary item","kombini tamamlayan ek parça","Offer a complementary item only if it helps the customer."],
    ["roomier cut","daha fazla boşluk bırakan kalıp","I can bring the same shirt in a roomier cut."],
    ["smart casual","rahat ama özenli giyim tarzı","They need a smart-casual outfit for a conference."],
    ["sleeve length","kol boyu","Let’s check the sleeve length under the cardigan."]
  ],
  phrases:[
    ["What do you already have that you’d like to wear with it?","Bununla giymek istediğiniz, elinizde olan bir parça var mı?","Kombini mevcut gardıroptan başlatır."],
    ["How does it feel when you sit or reach?","Oturduğunuzda veya uzandığınızda nasıl hissediyorsunuz?","Görünüm kadar hareket rahatlığını da kontrol eder."],
    ["I can leave the next size on the hook outside.","Bir sonraki bedeni dışarıdaki askıya bırakabilirim.","Müşteri gizliliğini ve seçimini korur."],
    ["The two pieces come to ninety pounds together.","İki parçanın toplamı doksan sterlin.","İsteğe bağlı ek ürünün toplamı bütçeyle karşılaştırılır."]
  ],
  pitfalls:[
    ["You need the belt to make it work.","The two pieces work on their own. Would you like to see an optional belt?","Ek satışın zorunlu olmadığını ve seçimin müşteride olduğunu gösterir."],
    ["Can I come in and see?","Would you like me to leave the next size outside?","Varsayım yapmadan prova alanına saygı gösterir."]
  ],
  reading:[
    q("Which two items build on the customer’s trousers and stay within budget?","The ivory shirt and charcoal cardigan.","£38 + £52 = £90. £95 bütçenin altında ve mevcut lacivert pantolonla katman oluşturuyor.","The ivory shirt and navy blazer.","The cardigan and navy blazer."),
    q("What fit issue does the customer describe?","The shirt pulls at the buttons when they sit.","Müşteri oturunca düğme hattının gerildiğini söylüyor. Kol boyu henüz kontrol edilecek.","The cardigan sleeves are too short.","The trousers feel loose at the waist."),
    q("Where does the customer want the next shirt left?","On the hook outside the fitting room.","Müşteri dışarıdaki askıyı tercih ediyor.","Inside the fitting room without asking.","At the checkout.")
  ],
  tone:[
    q("What is the best reply after the customer declines a belt?","No problem. Let’s check how the shirt and cardigan work together.","Müşterinin kararını kabul edip mevcut ihtiyaca dönüyor.","You should still buy one while it’s available.","A belt is required with this outfit."),
    q("Which suggestion addresses the fit issue respectfully?","I can bring a roomier cut so you can compare how it feels when seated.","Odağı bedenden giysinin kalıbına ve oturuşuna kaydırıyor.","You can’t wear that size.","You need to stand up for the shirt to look right."),
    q("Which reply gives the customer control in the fitting room?","Would you prefer me to leave the next size outside or hand it to you?","Müşteriye iki seçenek sunuyor ve açık onay bekliyor.","I’ll open the door and leave it inside.","You need to come out before I bring anything.")
  ],
  writing:task("Kombin ve bütçe özeti",[
    "Write a follow-up proposing the shirt and cardigan with the customer’s existing navy trousers.",
    "Show the combined price, note the fit change and offer a fitting-room handover option."
  ],[
    "For the conference, I’d pair your navy trousers with the £38 ivory shirt and the £52 charcoal cardigan. The total is £90, within your £95 budget. I can bring the shirt in a roomier cut so you can compare it while seated. I’ll leave it outside the fitting room if that suits you."
  ],["Mevcut kıyafeti ve kullanım amacını kullandım","Toplam fiyatı ve bütçeyi doğru karşılaştırdım","Kalıp alternatifini belirttim","Prova teslimi için tercih alanı bıraktım"]),
  speaking:task("Prova kabininde bütçeli stil önerisi",[
    "A customer owns navy trousers, wants a smart-casual outfit under £95 and says the first shirt pulls.",
    "Recommend a combination, explain the two prices and respond naturally when they decline a belt."
  ],[
    "I’d build around your navy trousers. The ivory shirt is thirty-eight pounds and the charcoal cardigan is fifty-two, so together they come to ninety. I can bring a roomier shirt for you to test while sitting. No problem about the belt. Shall I leave the shirt on the hook outside?"
  ],["Fiyattan önce müşterinin ihtiyacına bağlandım","Toplamı doğru söyledim","Prova sorununa somut alternatif sundum","Ek ürün reddini saygıyla karşıladım"])
}),
lesson("orta","kumas-deger","Kumaş farkı ve fiyat itirazı","İki benzer ürün arasında yapı, kullanım ve bakım ödünleşimini açıkla.",{
  passage:[
    "Two trousers are both navy. Style A costs £65. It is a lightweight, unlined twill and can be washed at 30°C on a gentle cycle. It has a straight cut.",
    "Style B costs £95. It has a structured waistband, a sharper front crease and a half lining. Its label requires professional dry cleaning.",
    "The customer will travel twice a month and wants a pair that looks presentable after a journey. They have £75 to spend and prefer home care. They ask why style B costs more."
  ],
  steps:[
    "Fiyat itirazında ‘What matters most to you: easy care or a more structured finish?’ gibi bir soru sor. Kıyaslama ölçütünü müşteri belirlesin.",
    "Özellik, yarar ve ödünleşimi ayrı anlat. Half-lined and structured, daha biçimli bir görünüm sunabilir. Bakım maliyeti ve bütçe de karara girer.",
    "Kumaşın görünümü ve hissi hakkında doğrulanabilir bilgi ver. Wrinkle-free, sustainable veya waterproof ifadesini ürün kanıtı olmadan kullanma.",
    "Müşterinin belirttiği bütçe ve bakım tercihiyle önerini bağla. Daha pahalı ürünün güçlü tarafını da doğru aktar."
  ],
  terms:[
    ["structured waistband","formunu destekleyen yapılı bel bandı","Style B has a structured waistband."],
    ["half lining","giysinin bir bölümünü kaplayan yarım astar","The half lining is part of the trousers’ construction."],
    ["trade-off","bir avantaj karşılığında alınan ödün","The trade-off is a sharper finish with professional care."],
    ["twill","çapraz çizgili dokuma yapı","Style A is a lightweight twill."],
    ["front crease","pantolonun ön ütü çizgisi","The front crease gives a sharper look."],
    ["easy care","günlük bakımı daha kolay","The washable style is better for easy care."]
  ],
  phrases:[
    ["I understand you’d like to stay under seventy-five pounds.","Yetmiş beş sterlinin altında kalmak istediğinizi anlıyorum.","Fiyat itirazına savunmaya geçmeden başlar."],
    ["The higher-priced pair has a half lining and a more structured finish.","Daha yüksek fiyatlı modelin yarım astarı ve daha biçimli duruşu var.","Ölçülebilir ürün farkı verir."],
    ["If home washing matters most, I’d suggest this pair.","Evde yıkama daha önemliyse bu modeli öneririm.","Bütçe ile bakım tercihine dayalı öneri kurar."],
    ["We can compare the two finishes in the fitting room.","İki modelin duruşunu provada karşılaştırabiliriz.","Öznel görünümü müşterinin kendi denemesine bırakır."]
  ],
  pitfalls:[
    ["It costs more, so it’s better for everyone.","It has a sharper finish. The washable pair may suit your travel routine better.","Fiyatı genel kalite garantisine çevirmeden kullanım farkını açıklar."],
    ["These never wrinkle.","This pair has a sharper front crease. You can compare the finish in person.","Kanıtsız performans garantisinden kaçınır."]
  ],
  reading:[
    q("Which style meets both the budget and home-care preference?","Style A.","£65 bütçede kalır ve hassas 30°C yıkama etiketi vardır.","Style B.","Neither style, because both are dry-clean only."),
    q("What can be objectively compared about the higher-priced pair?","Its structured waistband, sharper crease and half lining.","Üç özellik ürün kartında açıkça verilmiş. Dayanıklılık veya sürdürülebilirlik ispatı yok.","Its guaranteed wrinkle resistance.","Its lower maintenance cost."),
    q("Why might style B be less convenient for this customer?","It requires professional dry cleaning.","Müşteri evde bakım tercih ediyor. Kuru temizleme bu ihtiyaca uymaz.","It is the only model washable at home.","It costs less than the stated budget.")
  ],
  tone:[
    q("How do you respond when the customer asks why B costs more?","B has a more structured finish and a half lining. If you need home care, A may suit you better.","Ürün farkını anlatır ve müşterinin kullanımına göre alternatif sunar.","The higher price proves it will last twice as long.","I can’t explain it, but you should buy B."),
    q("What is an appropriate response to a travel-related wrinkle question?","We can compare how both fabrics look after handling them. The label gives the care instructions.","Gözlem ve ürün bakımı ile yanıt verir, garantiden kaçınır.","Neither pair will ever crease.","The colour makes both fabrics wrinkle-proof."),
    q("Which question helps decide which feature is more valuable?","Would you prioritise easy washing or a more structured finish?","Satışçı kendi tercihini dayatmadan müşterinin kullanım ölçütünü öğreniyor.","You don’t care about washing, do you?","Is the lower price the only thing you care about?")
  ],
  writing:task("İki ürün arasında öneri e-postası",[
    "Compare style A and style B for a customer who travels, has a £75 budget and prefers home care.",
    "Include price, construction, care and one suggestion for verifying the fit or finish."
  ],[
    "Style A costs £65 and is a lightweight, unlined twill that can be washed at home on a gentle 30°C cycle. Style B is £95 and has a structured waistband, a sharper crease and a half lining. It requires professional dry cleaning. For your budget and care routine I’d try A first, then compare the two finishes in the fitting room."
  ],["İki ürünün fiyat ve yapı farkını doğru yazdım","Bakım koşullarını karıştırmadım","Öneriyi müşterinin kullanımına bağladım","Kanıtlanmamış ürün özelliği vaat etmedim"]),
  speaking:task("Pahalı ürün itirazı",[
    "Respond to ‘If the cheaper pair is washable, why would anyone buy the other one?’",
    "Acknowledge the concern, explain the construction difference and recommend an option based on the customer’s needs."
  ],[
    "That’s a fair question. The pricier pair has a half lining and a more structured finish, which some customers prefer for more formal wear. Its label does call for professional cleaning. Since you travel often and want to wash the trousers at home, I’d start with the sixty-five-pound pair."
  ],["İtirazı yargılamadan karşıladım","Yapı ve bakım farkını açıkladım","Uygun ürünü müşteri önceliğine bağladım","Abartısız ve doğal konuştum"])
}),
lesson("orta","stok-siparis","Stok, mağazadan teslim ve rezervasyon","Stok sinyalini fiziksel teyitten ayır, teslim alım şartlarını ve alternatifleri müşteriyle paylaş.",{
  dialogue:true,
  passage:[
    "Customer: Do you have the stone trench coat in size twelve? I need it by Thursday afternoon.",
    "Adviser: The system shows one at our Central branch. I need the team to check the rail and stockroom before I confirm.",
    "Customer: If they find it, can I collect it on Thursday?",
    "Adviser: Yes, they can hold it until four p.m. Thursday after they confirm the item. You’ll need the collection reference. We should know by noon tomorrow.",
    "Customer: And if the count is wrong?",
    "Adviser: This branch has the same cut in navy in size twelve. I can set it aside for you to try today if you prefer."
  ],
  steps:[
    "Kontrol için ürün modelini, rengi ve bedeni birlikte tekrar et. SKU ürün varyantını tanımlar. Aynı modelin farklı renk veya bedeni farklı stok kalemi olabilir.",
    "Shows in stock sistem sinyalidir. Confirmed by the store, fiziksel teyittir. Teyitsiz ürüne kesin söz verme.",
    "Reserve, mağazada tutma; collect, teslim alma. Tutma süresini, referans gereksinimini ve güncellemeyi kimin ne zaman vereceğini belirt.",
    "Önce müşterinin son tarihini koruyacak alternatif sun. Renk veya teslimat kanalını değiştirdiğinde bunu açık söyle."
  ],
  terms:[
    ["stock check","mağazada ürün varlığının teyidi","I’ll ask the branch for a physical stock check."],
    ["collection reference","mağazadan teslim referansı","Please bring the collection reference."],
    ["hold until","belirtilen zamana kadar ayırmak","We can hold it until four p.m. Thursday."],
    ["stockroom","mağazanın stok odası","The team will check both the rail and the stockroom."],
    ["SKU","ürün varyantının stok kodu","Check the SKU for the stone coat in size twelve."],
    ["click and collect","çevrim içi sipariş verip mağazadan teslim alma","Wait for the ready-to-collect message."]
  ],
  phrases:[
    ["The system shows one. I’ll confirm it with the branch.","Sistem bir adet gösteriyor. Şubeyle teyit edeceğim.","Stok ekranının fiziksel kontrol yerine geçmediğini açıklar."],
    ["Once it’s confirmed, we can hold it until Thursday at four.","Teyit edilince perşembe dörde kadar ayırabiliriz.","Teyit koşulu ile son saati birlikte verir."],
    ["Please have your collection reference ready.","Teslim referansınızı hazır bulundurun.","Teslim sürecindeki müşterinin yapacağı işi söyler."],
    ["If it isn’t available, I can show you the same cut in navy.","Ürün bulunamazsa aynı kalıbın lacivertini gösterebilirim.","Renk farkını saklamadan alternatif sunar."]
  ],
  pitfalls:[
    ["The computer says one, so it’ll definitely be there.","The system shows one. We’ll check it before you travel.","Ziyaret öncesi fiziksel teyit ister."],
    ["It’ll be ready at noon tomorrow.","We expect a stock update by noon tomorrow.","Teyit haberi ile ürünün teslim hazır oluşunu ayırır."]
  ],
  reading:[
    q("What must happen before the stone coat can be reserved?","The Central branch must physically find and confirm it.","Ekranda görünen bir adet, fiziksel teyit alınmadan rezervasyon sayılmaz.","The customer must visit both branches first.","The coat must be transferred to another country."),
    q("Until when can the confirmed coat be held?","Thursday at 4 p.m.","Yarın öğle zamanı teyit haberini, perşembe 16.00 ise ayırma süresini belirtir.","Noon tomorrow.","Friday at 4 p.m."),
    q("What can the adviser set aside locally today?","The same cut in navy in size twelve.","Yerel alternatif aynı kalıp ve bedendedir. Rengi değişir.","The stone coat in a smaller size.","The confirmed item from Central.")
  ],
  tone:[
    q("Which status message avoids an unconfirmed promise?","We expect a stock update by noon tomorrow, and I’ll let you know once it is checked.","Güncelleme saatini verir, ürünü fiziksel teyide bağlar.","It’s definitely ready. Make the journey now.","You’ll hear from us sometime."),
    q("How should you explain reservation and collection together?","If it’s confirmed, we’ll hold it until four on Thursday. Bring the collection reference.","Teyit, son tarih ve müşteriden beklenen bilgiyi net söyler.","Just come before Friday. We can find the order later.","You can collect it now without confirmation."),
    q("How do you offer the navy alternative honestly?","We have the same cut and size in navy here today. Would you like to try it?","Renk, model ve beden açıkça belirtiliyor. Karar müşteriye bırakılıyor.","It’s basically the same colour.","You’ll have to buy navy because stone is unavailable everywhere.")
  ],
  writing:task("Rezervasyon durumu mesajı",[
    "Write a customer update for the stone trench coat in size 12.",
    "Include what is pending, when you will update them, the hold deadline and a local alternative."
  ],[
    "Our system shows one stone trench in size 12 at Central. The branch is checking it, and I’ll update you by noon tomorrow. If confirmed, they can hold it until 4 p.m. Thursday. Please bring the collection reference. The same cut in navy is available in our branch today if you prefer to try it first."
  ],["Model, renk ve bedeni doğru belirttim","Stok sinyalini teyitten ayırdım","Son saat ve teslim referansını yazdım","Zamanında denenebilecek alternatif sundum"]),
  speaking:task("Müşteriye telefonla stok teyidi",[
    "The customer is about to travel and asks if the coat is definitely available.",
    "Explain the pending physical check, give the next update time and offer the navy alternative."
  ],[
    "The system currently shows one in stone at Central, but the team hasn’t physically confirmed it yet. I’ll update you by noon tomorrow so you can avoid an unnecessary trip. If you need a coat today, I can hold the same cut in navy in size twelve at this branch."
  ],["Kesinleşmemiş bilgiyi doğru üslupla aktardım","Güncelleme zamanını söyledim","Alternatifte değişen rengi belirttim","Karar için müşteriye net adım verdim"])
}),
lesson("orta","hizmet-telafisi","Şikâyet ve hizmet telafisi","Kusur bildirimini açıkça kaydet, müşteriye mevcut seçenekleri ve değerlendirmenin sonraki adımını aktar.",{
  passage:[
    "A customer says the side seam on a black dress opened after one wear. They have the digital receipt and need a dress for an event tomorrow.",
    "In this training scenario, staff can record the report and request a same-day inspection by the service lead. The outcome is not yet known.",
    "The original dress in the customer’s size is out of stock. The store can hold a similar dress in navy until closing. It is £8 more. The customer prefers a quiet place to discuss the concern."
  ],
  steps:[
    "Önce yaşanan durumu kısa ve somut biçimde kabul et. ‘I’m sorry the seam opened before your event.’ gibi bir ifade sorunu tanır, nedeni varsaymaz.",
    "Kayıt için işlem belgesi, ürün varyantı, kusurun yeri ve müşterinin zaman ihtiyacını netleştir. Gereksiz kişisel ayrıntı isteme.",
    "İnceleme süresi ile sonuç kararını ayır. Ekip yetkisini ve son güncelleme saatini belirt. Herhangi bir yasal hak veya kesin iade sonucu hakkında senaryodan genelleme yapma.",
    "İhtiyaç acilse gerçekten mevcut bir alternatif göster ve fiyat farkını açıkla. Müşteriye konuşma ortamı konusunda seçenek sun."
  ],
  terms:[
    ["seam","kumaş parçalarını birleştiren dikiş hattı","The side seam opened after one wear."],
    ["inspection","ürünün incelenmesi","The service lead can arrange a same-day inspection."],
    ["escalate","durumu yetkiliye iletmek","I’ll escalate the report to our service lead."],
    ["digital receipt","dijital satın alma fişi","Could I check your digital receipt?"],
    ["service recovery","şikâyet sonrası hizmeti düzeltme","A useful service recovery gives the customer a clear next step."],
    ["price difference","fiyat farkı","The navy alternative is eight pounds more."]
  ],
  phrases:[
    ["I’m sorry this happened before your event.","Etkinliğinizden önce bunu yaşadığınız için üzgünüm.","Müşterinin zaman baskısını da kabul eder."],
    ["I can log the issue and ask our service lead to inspect it today.","Sorunu kaydedip mağaza yetkilisinden bugün incelemesini isteyebilirim.","Yapabileceğin adımı ve karar yetkisini doğru söyler."],
    ["Would you prefer to discuss this somewhere quieter?","Bunu daha sakin bir yerde konuşmak ister misiniz?","Müşteriye mahremiyet tercihi sunar."],
    ["We can hold a similar navy dress. It is eight pounds more.","Benzer lacivert elbiseyi ayırabiliriz. Sekiz sterlin daha pahalı.","Hızlı çözümü ve bedel farkını açıkça aktarır."]
  ],
  pitfalls:[
    ["That was definitely your fault.","Let’s look at where the seam opened and record what happened.","Suçlama yapmadan incelenebilir olguyu kaydeder."],
    ["You’ll definitely get a refund today.","I’ll ask the service lead to inspect it today and explain the next steps.","İncelemeyi kesinleşmemiş sonuçtan ayırır."]
  ],
  reading:[
    q("What can the adviser offer immediately under the scenario’s procedure?","Log the issue and request a same-day inspection.","İşlem kaydı ve aynı gün değerlendirme talebi yapılabilir. Sonuç bilinmiyor.","Guarantee a refund already approved.","Replace it with an identical dress from stock."),
    q("What is known about the navy alternative?","It can be held until closing and costs £8 more.","Orijinal ürünün doğru bedeni yok. Lacivert alternatifin süresi ve fiyat farkı verilmiş.","It is identical to the original and costs less.","It has already been approved as a free exchange."),
    q("Why does the customer need a quick alternative?","They need a dress for an event tomorrow.","Teslim ihtiyacı ertesi günkü etkinliğe bağlı.","Their digital receipt expires today.","They have already decided to buy two dresses.")
  ],
  tone:[
    q("Which opening recognises the customer’s concern professionally?","I’m sorry the seam opened before your event. Let’s see what we can arrange today.","Somut sorunu ve aciliyeti duyduğunu gösterip eyleme geçiyor.","You probably wore it incorrectly.","It’s only a seam, so let’s move on."),
    q("What should you say about the assessment result?","The service lead can inspect it today and explain the available options afterwards.","İnceleme ile karar ayrılıyor. İnceleme sonucu önceden varsayılmıyor.","You’ll get a refund as soon as I open the report.","Faults are always handled as change-of-mind exchanges."),
    q("Which reply respects the customer’s preference for privacy?","Would you like to discuss the details at the quieter counter?","Konuşma ortamını bir seçenek olarak sunar.","Tell everyone in the queue what happened.","I’ll read out your purchase details here.")
  ],
  writing:task("Kusur kaydı ve takip mesajı",[
    "Write a customer-facing recap of what was reported, the inspection step and a time-sensitive alternative.",
    "State what is pending and explain the £8 price difference without guaranteeing a refund."
  ],[
    "Thank you for showing us the open side seam and your digital receipt. I’ve logged the issue and requested a same-day review by our service lead. The outcome is still pending. As your event is tomorrow, we can hold a similar navy dress until closing. It is £8 more. I’ll explain the options once the review is complete."
  ],["Kusuru ve zaman ihtiyacını tarafsız kaydettim","İncelemeyi kesin sonuçtan ayırdım","Alternatifin süre ve fiyat farkını belirttim","Bir sonraki iletişim adımını net yazdım"]),
  speaking:task("Acil şikâyet görüşmesi",[
    "A customer says a dress seam opened after one wear and they need something for tomorrow.",
    "Acknowledge the concern, offer privacy, explain the inspection process and give an honest alternative."
  ],[
    "I’m sorry this happened just before your event. Would you prefer to talk at the quieter counter? I can check your receipt and ask our service lead to assess the seam today. We don’t have another black dress in this size, but I can hold a similar navy one until closing. It is eight pounds more."
  ],["Empatiyi müşterinin asıl sorununa bağladım","Mahremiyet için seçenek sundum","İnceleme ve karar sınırını doğru anlattım","Alternatifin farklarını saklamadım"])
}),
lesson("ileri","stil-randevusu","Kapsül gardırop ve stil randevusu","Birden fazla kullanım amacını, mevcut parçaları, bakım tercihini ve müşteri bütçesini tek öneride birleştir.",{
  dialogue:true,
  passage:[
    "Customer: I need clothes for two office days and a dinner on the same trip. I already own charcoal trousers. My budget is £160 and I’ll travel with hand luggage only.",
    "Adviser: What would you wear again after the trip? And do you want to wash the pieces at home?",
    "Customer: Yes, home washing matters. I’d also like a jacket or layer I can use twice.",
    "Adviser: The £72 unlined navy jacket is labelled machine washable. The £46 ivory shirt and £36 muted-green knit are also washable. All three come to £154. The £110 lined blazer is dry-clean only.",
    "Customer: Let’s start with the navy jacket and one top. Could you write down both combinations?",
    "Adviser: Of course. I can write a card now. If you’d like it sent later, I’ll first ask which contact method you prefer."
  ],
  steps:[
    "Kullanım senaryolarını ve mevcut parçaları listele. Aynı ana parçayı iki ortamda nasıl kullanacağını göster: ofis için gömlek, akşam yemeği için ince triko.",
    "Üç üründen önce bir ana parça ve tek tamamlayıcı ürün öner. Bütçenin yetmesi, müşterinin bütün parçaları almak istediği anlamına gelmez.",
    "Bakım etiketi, taşınabilir katmanlar ve ayakkabıyla uyum gibi somut ölçütleri kullan. Renk önerisini müşterinin tercihine bağla.",
    "Randevudan sonra müşteriye iki kombin ve toplam tutarı kısa not olarak sun. Takip gerekiyorsa tercih edilen iletişim kanalını sor ve izin çerçevesinde ilerle."
  ],
  terms:[
    ["capsule wardrobe","birbiriyle eşleşebilen az sayıda parçalı gardırop","A capsule wardrobe starts with pieces the customer already owns."],
    ["anchor piece","kombinlerin merkezindeki ana parça","The washable navy jacket can be the anchor piece."],
    ["dress code","ortama uygun giyim kuralları","What dress code applies at the office and dinner?"],
    ["mix and match","parçaları farklı kombinlerde eşleştirmek","You can mix and match these tops with the same jacket."],
    ["hand luggage","kabin bagajı","They need layers that fit in hand luggage."],
    ["follow-up preference","takip iletişimi tercihi","Ask for their follow-up preference before sending the notes."]
  ],
  phrases:[
    ["Which of these pieces would you wear again after the trip?","Bu parçalardan hangilerini seyahatten sonra da giyersiniz?","Öneriyi tek etkinlikten uzun vadeli kullanıma bağlar."],
    ["The same jacket works with either top.","Aynı ceket iki üstle de kullanılabilir.","Bir ana parçanın birden çok kullanımını açıklar."],
    ["We can start with the jacket and one top.","Ceket ve bir üst parçayla başlayabiliriz.","Müşterinin satın almak istediği parça sayısına uyar."],
    ["Would you like a written recap, and how would you prefer to receive it?","Yazılı özet ister misiniz, isterseniz nasıl almak istersiniz?","Takip kanalını varsaymadan sorar."]
  ],
  pitfalls:[
    ["You should buy all three to make it work.","The jacket works with either top, so you can start with the combination you’ll use most.","Stil önerisini satış baskısına çevirmeden somut seçenek verir."],
    ["I’ll add you to our mailing list.","Would you like me to send this outfit summary?","Belirli takip mesajı ile genel tanıtım iletişimini ayrı tutar."]
  ],
  reading:[
    q("What is the cost of the navy jacket, ivory shirt and green knit together?","£154.","72 + 46 + 36 = 154. Üçü toplam bütçenin altında, fakat müşteri başlangıçta bir üst parça istiyor.","£160.","£192."),
    q("Which jacket meets the home-washing preference?","The £72 navy jacket.","Makine yıkamaya uygun etiket, lacivert astarsız cekete ait. Astarlı blazer kuru temizleme gerektiriyor.","The £110 lined blazer.","Neither jacket."),
    q("What has the customer asked to buy or try first?","The navy jacket and one top.","Müşteri kombinleri yazılı görmek istiyor, fakat başlangıç seçimini iki parçayla sınırlandırıyor.","All three pieces together.","The lined blazer and both tops.")
  ],
  tone:[
    q("How do you offer both combinations without pushing a larger sale?","I’ll show you both combinations with the same jacket. You can choose one top today.","İki kombin fikrini verir ve müşterinin parça sayısı tercihini korur.","You need both tops or the jacket won’t work.","Let’s ring up all three before you decide."),
    q("Which response makes the recommendation relevant after the trip?","Which top would you be most likely to wear again with your existing trousers?","Mevcut gardırop ve tekrar kullanımı birlikte değerlendiriyor.","Would you like to buy new trousers before comparing tops?","Everyone should choose the same top for work."),
    q("Which follow-up respects the customer’s preference?","I can write the combinations down now. If you want them sent, which contact method suits you?","Hemen verilebilecek notu ve isteğe bağlı iletişimi ayırıyor.","I’ll use any number in your account and send more offers.","I can only help if you give me a mobile number.")
  ],
  writing:task("Stil randevusu takip notu",[
    "Write an outfit recap for a client travelling with hand luggage. Build around their charcoal trousers.",
    "Give two combinations, their separate totals, the relevant care consideration and a proportionate next step."
  ],[
    "For office days, pair your charcoal trousers with the washable £72 navy jacket and the £46 ivory shirt. That combination comes to £118. For dinner, the same jacket works with the £36 green knit for £108. Both tops are labelled washable. As you’d like to start with one top, choose the one you expect to wear most after the trip."
  ],["İki bağlam için farklı kombin yazdım","İki toplamı ayrı ve doğru hesapladım","Var olan parçayı ve bakım tercihini kullandım","Sonraki adımı müşterinin talebiyle sınırladım"]),
  speaking:task("Stil danışmanlığı randevusu",[
    "A customer needs a compact work-and-dinner capsule and wants to buy only two pieces today.",
    "Confirm priorities, suggest a versatile anchor piece and compare two combinations while allowing the customer to choose."
  ],[
    "Let’s build around the charcoal trousers you already own. The washable navy jacket can work for both occasions. The ivory shirt makes it more formal for the office, and the green knit gives you a softer look for dinner. Each combination is within budget. Which top would you wear more often after the trip?"
  ],["İhtiyaç ve mevcut gardırobu kısaca teyit ettim","Ana parçanın iki kullanımını açıkladım","Müşteriye parça sayısı ve tercih alanı bıraktım","Doğal bir takip sorusuyla bitirdim"])
}),
lesson("ileri","tadilat-prova","Tadilat, prova ve teslim taahhüdü","Terzilik talebini doğru kaydet, süre ve fiyatın hangi aşamada teyit edildiğini açıkla.",{
  passage:[
    "A client needs charcoal trousers for a Saturday wedding. The waist and seat fit comfortably, but the hem bunches over their usual shoes.",
    "The adviser can request a hem adjustment. Preserving the original finish costs £18 once the tailor confirms that the hem allowance is sufficient. Tapering the leg is a separate service with a separate quote.",
    "The tailor needs the client’s event shoes at a Tuesday 11 a.m. fitting. Friday 3 p.m. collection can be confirmed only after Tuesday’s assessment. If the alteration is unsuitable, a shorter ready-to-wear length may be available to try on."
  ],
  steps:[
    "Fitting sırasında talebi gözlemle ve teyit et. Hem bunches over the shoe, yerde biriken paçayı; hem sits just above the shoe, ayakkabı üstüne yakın paçayı tarif eder.",
    "Tadilatı tek tek adlandır. Take up the hem paçayı kısaltmak, taper the leg paçaya doğru daraltmak. Müşteri yalnız bir değişiklik istemiş olabilir.",
    "Ücret, teknik yapılabilirlik ve teslim zamanını ayrı durumlar olarak kaydet. Confirmed, quoted ve subject to assessment aynı kesinliği taşımaz.",
    "Prova kaydında istenen sonuç, etkinlik ayakkabısı, değerlendirme randevusu, bir sonraki durum mesajı ve alternatif ürün bulunmalı."
  ],
  terms:[
    ["take up the hem","paçayı kısaltmak","We can ask the tailor to take up the hem."],
    ["hem allowance","paça dikiş payı","The tailor will check whether there is enough hem allowance."],
    ["original finish","ürünün orijinal paça bitişi","Please confirm whether we can preserve the original finish."],
    ["taper the leg","bacağı paçaya doğru daraltmak","Tapering the leg is quoted separately."],
    ["subject to assessment","inceleme ve teyide bağlı","Friday collection is subject to Tuesday’s assessment."],
    ["ready-to-wear","hazır giyim, tadilatsız seçenek","A shorter ready-to-wear length may be available."]
  ],
  phrases:[
    ["Please bring the shoes you’ll wear to the wedding.","Düğünde giyeceğiniz ayakkabıları lütfen getirin.","Paça konumunu gerçek kullanım ayakkabısıyla değerlendirir."],
    ["The hem and the leg width are separate alterations.","Paça boyu ve bacak genişliği ayrı tadilat işlemleridir.","Kapsam ve fiyatın karışmasını önler."],
    ["I can confirm the collection time after the tailor’s assessment.","Teslim saatini terzinin incelemesinden sonra teyit edebilirim.","Teslim için ön koşulu açıklar."],
    ["If the alteration isn’t suitable, we can check a shorter stock length.","Tadilat uygun olmazsa stoktan daha kısa bir boyu kontrol edebiliriz.","Zamanı kısıtlı müşteri için geri dönüş seçeneği sunar."]
  ],
  pitfalls:[
    ["We can do anything by Friday.","Friday at three is provisional until the tailor checks the hem on Tuesday.","Etkinlik tarihi için yanlış kesinlik oluşturmaz."],
    ["The £18 covers all changes.","The £18 covers the original-finish hem work if feasible. A taper is quoted separately.","Ücreti tek işleme ve yapılabilirlik koşuluna bağlar."]
  ],
  reading:[
    q("What should the client bring to Tuesday’s fitting?","The shoes they plan to wear to the wedding.","Paça konumu etkinlikte kullanılacak ayakkabıyla değerlendirilecek.","The original receipt only.","Another pair of trousers for comparison."),
    q("When can Friday at 3 p.m. be confirmed for collection?","After the tailor’s Tuesday assessment.","Cuma saati aday bir zaman. Salı teknik incelemesi tamamlanmadan kesinleşmez.","As soon as the estimate is mentioned.","Only after the Saturday wedding."),
    q("Which work requires a separate quotation?","Tapering the leg.","18 sterlinlik tutar yapılabilir orijinal bitişli paça içindir. Bacak daraltma ayrı işlem.","Trying on a shorter ready-to-wear length.","Bringing the event shoes to the fitting.")
  ],
  tone:[
    q("How do you answer ‘Can you promise it by Friday?’","Friday at three is our provisional slot. I can confirm it after the tailor checks the trousers on Tuesday.","Bir hedef zaman verir ve ne zaman kesinleşeceğini doğru açıklar.","Yes, Friday is guaranteed regardless of the assessment.","I can’t tell you anything until Saturday."),
    q("Which question records the alteration scope accurately?","Would you like only the hem shortened, or are you also considering a narrower leg?","İki değişikliği ayırır ve müşterinin tercihine göre kayıt oluşturur.","Shall I book every alteration we offer?","Your size must be wrong if the hem is too long."),
    q("Which reply preserves a time-sensitive backup?","If the hem work isn’t feasible, I can check whether a shorter stock length is available to try.","Alternatifi uygulanabilirlik koşuluyla sunar ve stok teyidi yapacağını söyler.","There will definitely be a shorter pair in stock.","If tailoring fails, there are no options.")
  ],
  writing:task("Terziye iş emri ve müşteri teyidi",[
    "Write an internal tailoring handover with the client’s requested change and desired date.",
    "Include assessment, shoes, conditional Friday collection, the £18 scope, and a backup option."
  ],[
    "The client wants the charcoal trousers shortened for a Saturday wedding. Waist and seat fit comfortably. Please assess the hem allowance at Tuesday’s 11 a.m. fitting with the wedding shoes. The £18 original-finish adjustment applies if feasible. Quote any taper separately. Confirm Friday at 3 p.m. only after assessment. We’ll check a shorter stock length if needed."
  ],["İstenen tadilat ve kapsamı doğru aktardım","Prova zamanı ve ayakkabıyı yazdım","Teslim ve fiyat koşullarını netleştirdim","Zaman baskısına uygun bir alternatif belirttim"]),
  speaking:task("Teslim tarihi itirazı",[
    "The client needs the trousers for Saturday and asks you to guarantee the deadline today.",
    "Explain the provisional Friday slot, what the tailor needs to assess and a realistic backup."
  ],[
    "I understand you need the trousers for Saturday. We’re aiming for three p.m. Friday, but the tailor needs to check the hem allowance at Tuesday’s fitting first. Please bring your wedding shoes so we can judge the length correctly. If the original finish can’t be preserved in time, I can check the shorter ready-to-wear option."
  ],["Müşterinin etkinlik tarihini kabul ettim","Kesin olmayan teslimi doğru ifade ettim","Gerekli prova koşulunu açıkladım","Uygulanabilir bir geri dönüş seçeneği sundum"])
}),
lesson("ileri","vitrin-vardiya","Görsel düzenleme ve vardiya brifingi","Kampanya, beden bulunurluğu, prova dönüşleri ve ekip sorumluluğu için net iş İngilizcesi kullan.",{
  dialogue:true,
  passage:[
    "Team lead: The front display launches at eleven. The floor plan calls for the sand trench in three sizes, but size twelve is missing from the rail.",
    "Adviser: The system shows two in the stockroom. I’ll physically check the stone and sand codes before we move anything.",
    "Team lead: Good. Replenish the rail if you confirm the sand size twelve. If it is missing, flag it to me by ten thirty and put the available navy sample on the stand with its matching ticket.",
    "Adviser: Who will process the fitting-room returns?",
    "Team lead: Sam will sort them at ten forty-five and check condition before returning stock to the floor. I’ll check the display ticket and walkway before launch."
  ],
  steps:[
    "Brifingde eylem, sorumlu, saat ve koşulu aynı cümlede tut. ‘Sam will sort the return rail at 10:45.’, takip edilebilir bir görevdir.",
    "Display sample, satışa hazır stok ve ekranda görünen stok farklı durumlar. Renk ve beden kodunu fiziksel ürünle karşılaştır.",
    "Replenish, mağaza alanına stok takviye etmek. Return to the floor, provadan dönen uygun ürünü satış alanına geri almak. Durum kontrolünü atlama.",
    "Bir ürün eksikse onaylanan alternatifin ürün kartı ve fiyatı kendi varyantıyla eşleşmeli. Vitrin veya girişte müşterinin geçişini kontrol et."
  ],
  terms:[
    ["replenish","eksilen bedeni veya ürünü satış alanına takviye etmek","Replenish the rail after confirming the stock."],
    ["display ticket","sergilenen ürünün bilgi veya fiyat kartı","Match the display ticket to the navy sample."],
    ["floor plan","mağaza yerleşim planı","Check the front display against the floor plan."],
    ["fitting-room returns","provadan satışa geri dönecek ürünler","Sam will sort the fitting-room returns."],
    ["size run","aynı varyantın sergilenen beden dizisi","Check that the size run is complete."],
    ["flag an issue","sorunu ilgili kişiye bildirmek","Flag the missing size by ten thirty."]
  ],
  phrases:[
    ["Please check the colour and size codes before replenishing.","Takviye etmeden önce renk ve beden kodlarını kontrol edin.","Birbirine yakın ton ve varyant karışıklığını önler."],
    ["If it’s missing, flag it to me by ten thirty.","Eksikse saat on buçuğa kadar bana bildir.","Koşul, sorumlu ve zamanı birlikte verir."],
    ["Make sure the ticket matches the item on display.","Ürün kartının sergilenen ürünle eşleştiğinden emin olun.","Vitrin ürününün fiyat ve model bilgisini doğrular."],
    ["Check the condition before putting it back on the floor.","Satış alanına geri koymadan önce ürünün durumunu kontrol edin.","Prova sonrasında kalite kontrolünü tarif eder."]
  ],
  pitfalls:[
    ["Put any trench with the same price in that spot.","Use the approved navy sample and its matching ticket.","Eş fiyatı doğru ürün kimliğinin yerine koymaz."],
    ["Someone needs to sort the rail soon.","Sam will check the fitting-room rail at ten forty-five.","Sorumluluğu ve zamanı ölçülebilir hâle getirir."]
  ],
  reading:[
    q("What should happen before the adviser replenishes size twelve?","Physically confirm the sand coat and its variant code.","Sistem iki adet gösterse de stone ve sand kodları karşılaştırılmalı, doğru ürün fiziksel teyit edilmeli.","Move the first coat on the shelf immediately.","Replace the front ticket before checking the item."),
    q("What is the fallback if the sand coat cannot be found?","Escalate by 10:30 and display the navy sample with its own ticket.","Hem haber verme saati hem de alternatif ürün kartının eşleşmesi belirtiliyor.","Wait until after 11 and leave the wrong ticket.","Use any coat with the sand ticket."),
    q("Who will sort and inspect the fitting-room returns?","Sam, at 10:45.","Sam’e prova dönüşleri ve durum kontrolü atanıyor. Ekip lideri kart ve geçiş yolunu kontrol ediyor.","The team lead, at 10:30.","The adviser, after 11.")
  ],
  tone:[
    q("Which briefing instruction assigns a clear owner and deadline?","Sam, please sort the fitting-room returns at 10:45 and check each item’s condition.","Sorumlu, saat ve kontrol adımı tek komutta açık.","Could someone check a few things later?","Everybody should move all items now."),
    q("How should you tell the lead the stock is unconfirmed?","I’ve found two in the system. I’ll verify the sand code in the stockroom before moving them.","Ekran sayısını fiziksel stoktan ayırır ve bir doğrulama adımı verir.","There are definitely two on the shelf.","That colour seems close enough to use."),
    q("Which end-of-briefing check prevents confusion for customers?","I’ll match the ticket to the displayed sample and check the walkway before launch.","Doğru ürün bilgisi ve rahat geçiş için yapılacak iki somut kontrolü söyler.","We can leave last week’s ticket because it looks tidy.","Checking prices can wait until customers ask.")
  ],
  writing:task("Vardiya devir notu",[
    "Write a concise handover covering the promotion launch, size-12 issue, fallback sample, owners and readiness checks."
  ],[
    "The front display launches at 11:00. The adviser will verify the sand trench in size 12 and report by 10:30 if it cannot be located. Then use the approved navy sample with its own ticket. Sam will sort and inspect fitting-room returns at 10:45. Before launch, the team lead will verify the display ticket and walkway."
  ],["Kampanya saati ve stok koşulunu ayırdım","Alternatif ürün ve kartını belirttim","Görevleri isim ve saatle yazdım","Satışa dönüşte durum kontrolünü ekledim"]),
  speaking:task("Açılış öncesi ekip brifingi",[
    "Brief colleagues in under three minutes. Give each person an action, deadline and escalation condition for the front display."
  ],[
    "We’re launching the front display at eleven. Please confirm the sand trench in size twelve by checking the stockroom and the colour code. If it’s missing, tell me by ten thirty and use the navy sample with its matching ticket. Sam, please sort and inspect the fitting-room returns at ten forty-five. I’ll check the price information and walkway before we open the display."
  ],["Kısa ve takip edilebilir bir görev sırası verdim","Sorumlu, saat ve koşulları belirttim","Ürün kartı ve geçiş kontrolünü açıkladım","Doğal bir vardiya brifingi üslubu kullandım"])
}),
lesson("ileri","performans","Mağaza KPI’ları ve gelişim planı","Ciro, dönüşüm, işlem başına ürün ve ortalama sepeti ayrı yorumla. Kanıta dayalı küçük bir saha denemesi öner.",{
  passage:[
    "Store report: In week 1, the branch counted 240 visits, 60 completed sale transactions, 96 units and £3,600 in sales. In week 2, it counted 300 visits, 66 transactions, 99 units and £3,828 in sales.",
    "Both weeks use the same opening hours and reporting rules. Returns are recorded separately and are outside these exercise figures.",
    "Fitting-room logs mention several occasions when the requested W30 was unavailable on Friday afternoon. No one tracked why individual visitors left without buying.",
    "The supervisor suggests a Friday trial: check core denim sizes and replenish the rail every hour, record requested sizes that could not be supplied, and compare Friday-afternoon conversion with the previous Friday."
  ],
  steps:[
    "Conversion rate = tamamlanan satış işlemi ÷ ziyaret × 100. Bu örnekte işlem sayısı artarken ziyaret sayısı daha hızlı artıyor.",
    "UPT = satılan adet ÷ tamamlanan satış işlemi. ATV = aynı kapsamda raporlanan satış tutarı ÷ tamamlanan satış işlemi. Birim, zaman aralığı ve iade kuralı tutarlı olmalı.",
    "Yüzde ile yüzde puanını ayır. %25’ten %22’ye düşüş 3 yüzde puanı. ‘Sales rose, while conversion fell by three percentage points.’",
    "Veri ile olası nedeni ayır. W30 eksikliği incelenebilir bir hipotez. Bir saatlik takviye ritmi, karşılanamayan beden talepleri ve aynı vardiya dönüşümüyle test edilir."
  ],
  terms:[
    ["footfall","mağaza ziyaret sayısı","Footfall rose from 240 to 300."],
    ["conversion rate","ziyaretin satış işlemine dönüşme oranı","Conversion fell from 25% to 22%."],
    ["units per transaction","işlem başına satılan ürün adedi","Units per transaction fell to 1.5."],
    ["average transaction value","ortalama işlem tutarı","Average transaction value fell from £60 to £58."],
    ["percentage point","iki yüzde arasındaki fark birimi","Conversion fell by three percentage points."],
    ["unfulfilled size request","karşılanamayan beden talebi","Record unfulfilled size requests during the trial."]
  ],
  phrases:[
    ["Sales rose, while conversion fell by three percentage points.","Ciro arttı, dönüşüm üç yüzde puanı düştü.","Birbirinden farklı göstergeleri aynı cümlede doğru ayırır."],
    ["Availability may have contributed, but we need more evidence.","Ürün bulunurluğu etkili olmuş olabilir, ancak daha fazla kanıta ihtiyacımız var.","Gözlemi kesin nedene çevirmeden raporlar."],
    ["Let’s compare the same Friday time window.","Aynı cuma saat aralığını karşılaştıralım.","Ölçümün karşılaştırılabilirliğini korur."],
    ["We’ll track which requested sizes we couldn’t supply.","Karşılayamadığımız beden taleplerini kaydedeceğiz.","Denemenin müşteriye etkisini gözlenebilir bir olayla ilişkilendirir."]
  ],
  table:{
    caption:"Kurgusal haftalık mağaza göstergeleri",
    headings:["Ölçüm","Hesap","Hafta 1","Hafta 2"],
    rows:[
      ["Ziyaret","Sayaç","240","300"],
      ["Satış işlemi","Tamamlanan işlem","60","66"],
      ["Dönüşüm","İşlem ÷ ziyaret","%25","%22"],
      ["UPT","96 ÷ 60 / 99 ÷ 66","1,60","1,50"],
      ["ATV","£3.600 ÷ 60 / £3.828 ÷ 66","£60","£58"]
    ]
  },
  pitfalls:[
    ["Conversion dropped by three percent.","Conversion dropped by three percentage points.","%25’ten %22’ye mutlak fark yüzde puanıdır."],
    ["W30 stockouts caused the whole decline.","Several W30 requests went unfulfilled. Let’s test whether better availability helps.","Gözlemin kanıt gücünü doğru ifade eder."]
  ],
  reading:[
    q("What is the change in conversion between the two weeks?","It fell by 3 percentage points, from 25% to 22%.","60/240 = %25, 66/300 = %22. İki oran arasındaki fark üç yüzde puanı.","It rose from 22% to 25%.","It stayed the same because transactions increased."),
    q("What are week 2’s UPT and average transaction value?","1.5 units and £58.","99 ÷ 66 = 1,5 ürün. £3.828 ÷ 66 = £58. İki göstergenin de paydası işlem sayısı.","1.6 units and £60.","1.5 units and £3,828."),
    q("Which comparison is specified for the replenishment trial?","Friday-afternoon conversion versus the previous Friday afternoon.","Brifing aynı zaman penceresinde dönüşümü kıyaslamayı ve beden taleplerini kaydetmeyi öneriyor.","Week 2 cash sales versus next month’s online visits.","Total sales on any two unrelated days.")
  ],
  tone:[
    q("Which wording reports the result without overstating causality?","W30 was unavailable on several occasions. We don’t yet know how much it affected conversion.","Gözlemi net aktarır ve etki miktarının bilinmediğini söyler.","W30 availability explains every missed sale.","The fitting-room team definitely caused the drop."),
    q("Which team instruction supports the trial?","Check core denim sizes hourly and record each request we cannot supply.","Her saat yapılacak eylem ve ölçülecek olay açık.","Sell more expensive jeans to raise conversion.","Only record requests when a sale is completed."),
    q("Which summary helps the manager interpret the indicators?","Sales were higher, but conversion, units per transaction and average transaction value all declined.","Ciro, ziyaret dönüşümü ve sepet göstergelerinin farklı yönlerini birlikte açıklıyor.","Higher sales prove that all performance indicators improved.","Fewer units were sold overall, so sales must have fallen.")
  ],
  writing:task("Haftalık performans notu",[
    "Write a management update on the two weeks. Report sales, conversion in percentage points, UPT and average transaction value.",
    "Distinguish the W30 observation from a proven cause and set out one measurable next action."
  ],[
    "Sales rose from £3,600 to £3,828, but conversion fell from 25% to 22%, a three-percentage-point decline. UPT fell from 1.6 to 1.5 and average transaction value from £60 to £58. Unfulfilled W30 requests suggest an availability issue, but they do not explain the full decline. On Friday, we’ll replenish core sizes hourly and compare same-window conversion and unfulfilled requests."
  ],["Dört göstergeyi doğru hesap ve birimle sundum","Yüzde puanını doğru kullandım","Varsayımı gözlemden ayırdım","Takip eylemine ölçüm ve dönem ekledim"]),
  speaking:task("Yöneticiye KPI sunumu",[
    "Your manager says higher sales prove the store performed better in every respect.",
    "Present the four indicators and recommend a limited stock-availability trial. Explain what the data cannot yet establish."
  ],[
    "Sales increased by two hundred and twenty-eight pounds, and we completed more transactions. Visits rose faster, so conversion fell from twenty-five to twenty-two percent. Units per transaction and average transaction value were also lower. We noticed some unfulfilled size requests, but we can’t attribute the decline to that alone. This Friday, let’s replenish core sizes hourly and compare the same afternoon period."
  ],["Göstergeleri tek bir performans iddiasına indirgemedim","Sayısal değişimleri açık anlattım","Kısıt ve hipotezi ayırdım","Ölçülebilir saha denemesi önerdim"])
})
];
