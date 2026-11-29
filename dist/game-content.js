export const games = {
  kelime:{title:"Kelime Düellosu",description:"İngilizce ifadeyi bağlamdaki en yakın anlamıyla eşleştir.",icon:"bolt",tone:"purple",skill:"Kelime ve parafraz",topic:"vocabulary"},
  paragraf:{title:"Paragraf Dedektifi",description:"Kısa metindeki kanıtı bul. True, False veya Not Given seç.",icon:"target",tone:"blue",skill:"Reading",topic:"tfng"},
  cumle:{title:"Cümle Labirenti",description:"Karışık parçaları doğru sıraya diz ve bir IELTS cümlesi kur.",icon:"layers",tone:"green",skill:"Writing",topic:"wessay"},
  magaza:{title:"Mağaza Görevi",description:"Beden, kumaş ve iade senaryolarında doğru İngilizce yanıtı ver.",icon:"hanger",tone:"orange",skill:"Giyim satış danışmanlığı"}
};

const words = {
  temel:[
    ["The fee <b>includes</b> delivery.","Delivery is part of the price.","Delivery costs extra.","Delivery takes longer.","Include, bir şeyin verilen fiyata veya gruba dâhil olduğunu söyler."],
    ["Seats are <b>limited</b>.","There are only a few seats.","The seats are free.","All seats are taken.","Limited, sayının kısıtlı olduğunu gösterir. Henüz tüm koltukların dolduğu anlamına gelmez."],
    ["Please <b>return</b> the book by Friday.","Bring the book back by Friday.","Read it again on Friday.","Keep it until next month.","Return the book, kitabı geri getirmek demektir."],
    ["The museum is <b>nearby</b>.","The museum is close.","The museum is outdoors.","The museum is moving.","Nearby, kısa bir mesafede veya yakınlarda demektir."],
    ["Payment is <b>required</b> before the lesson.","You must pay before the lesson.","You can pay after the lesson.","The lesson is free.","Required, bir eylemin zorunlu olduğunu gösterir."],
    ["The office is <b>closed</b> on Sundays.","You cannot visit the office on Sundays.","The office opens late on Sundays.","Staff work longer on Sundays.","Closed, o gün ofisin ziyarete açık olmadığını anlatır."],
    ["Please <b>collect</b> your ticket at the gate.","Pick up your ticket at the gate.","Pay for the gate at the ticket office.","Leave your ticket inside.","Collect, bir şeyi bulunduğu yerden teslim almak anlamına gelir."],
    ["Water is <b>available</b> at reception.","You can get water at reception.","You should bring water to reception.","Reception has run out of water.","Available, ihtiyaç duyulduğunda erişilebilir veya temin edilebilir demektir."]
  ],
  orta:[
    ["Attendance <b>declined</b> in June.","Fewer people attended in June.","Attendance remained stable in June.","People refused entry in June.","Bu bağlamda decline, sayı veya oranın düşmesi anlamına gelir."],
    ["The survey <b>revealed</b> a gap in services.","The survey uncovered a problem.","The survey solved a problem.","The survey caused a problem.","Reveal, önceden bilinmeyen bir durumu ortaya çıkarmaktır."],
    ["The old schedule is <b>no longer in effect</b>.","The old timetable no longer applies.","The old schedule runs for longer.","The timetable has never existed.","In effect, yürürlükte veya geçerli demektir."],
    ["Extra buses <b>ease</b> pressure on the metro.","Extra buses reduce strain on the metro.","Extra buses create new metro stations.","Extra buses increase fares on the metro.","Ease pressure, baskıyı veya yükü hafifletmektir."],
    ["The team <b>ruled out</b> the first explanation.","They rejected the first explanation.","They proved the first explanation.","They postponed all investigation.","Rule out, bir açıklamayı artık olası görmemek ve elemek demektir."],
    ["The new price is <b>roughly</b> double the old one.","It is about twice the old price.","It is exactly the old price.","It is nearly half the old price.","Roughly, yaklaşık anlamı katar. İki kat ifadesi korunur."],
    ["The new rule will <b>apply to</b> part-time staff.","Part-time employees will be covered by the rule.","Part-time employees wrote the rule.","Part-time employees can decide whether to follow it.","Apply to, kuralın hangi kişileri veya durumları kapsadığını belirtir."],
    ["Demand <b>levelled off</b> after three months of growth.","Demand stopped rising and became stable.","Demand dropped below its starting point.","Demand rose faster than before.","Level off, artış ya da azalış sonrasında yatay seyretmeye başlamaktır."]
  ],
  ileri:[
    ["The impact was <b>negligible</b>.","The effect was too small to matter.","The effect was unusually widespread.","The study did not measure the effect.","Negligible, göz ardı edilebilecek kadar küçük anlamına gelir."],
    ["The researchers <b>qualified</b> their conclusion.","They limited the scope of their claim.","They confirmed the claim in all settings.","They withdrew all of their findings.","Qualify a conclusion, geçerli olduğu koşulları veya sınırları belirterek iddiayı daraltmaktır."],
    ["The two findings are <b>not mutually exclusive</b>.","Both findings could be true.","Both findings are necessarily false.","One finding automatically cancels the other.","Mutually exclusive olan iki durum bir arada gerçekleşemez. Buradaki olumsuzluk ikisine de yer açar."],
    ["The measure may <b>exacerbate</b> existing inequality.","It may make inequality worse.","It may remove inequality.","It may make inequality easier to measure.","Exacerbate, var olan olumsuz bir durumu daha kötü hâle getirmektir."],
    ["The benefits are <b>contingent on</b> local funding.","The benefits depend on local funding.","The benefits replace local funding.","The benefits eliminate the need for funding.","Contingent on, sonucun belirtilen koşula bağlı olduğunu gösterir."],
    ["The result is <b>consistent with</b> the hypothesis.","The result fits the hypothesis.","The result proves the hypothesis beyond doubt.","The result contradicts the hypothesis.","Consistent with, uyumluluk bildirir. Tek başına kesin kanıt anlamına gelmez."],
    ["The figures should be viewed <b>in isolation</b> from regional trends.","The figures should be considered separately from regional trends.","Regional trends should replace the figures.","The figures should be merged with regional averages.","In isolation from, iki bilgi kümesini birbirinden ayrı değerlendirmek anlamına gelir."],
    ["The intervention yielded <b>mixed</b> results.","Some outcomes were positive and others were less favourable.","Every outcome improved by the same amount.","No outcomes could be measured.","Mixed results, bütün sonuçların aynı yönde veya aynı ölçüde olumlu olmadığını anlatır."]
  ]
};

const paragraphs = {
  temel:[
    ["The pool opens at 7 a.m. on weekdays and at 9 a.m. on Saturdays.","The pool opens earlier on weekdays than on Saturdays.","True","Saat 7, saat 9’dan daha erkendir. Karşılaştırma metindeki iki bilgiyle doğrulanır."],
    ["Readers may borrow up to three books. Magazines must stay in the library.","Readers can take magazines home.","False","Dergilerin kütüphanede kalması gerektiği açıkça yazıyor."],
    ["The class takes place on Tuesdays. Students should bring their own notebook.","The teacher sells notebooks before class.","Not Given","Defter getirme şartı var. Öğretmenin defter satıp satmadığı belirtilmiyor."],
    ["Tickets for children under twelve cost £4. Adult tickets cost £8.","An adult ticket costs twice as much as a ticket for a ten-year-old.","True","On yaşındaki çocuk £4, yetişkin £8 öder. £8, £4’ün iki katıdır."],
    ["The last ferry leaves at 8 p.m. on Fridays. On Saturdays it leaves at 10 p.m.","The last ferry leaves at the same time on Fridays and Saturdays.","False","Cuma ve cumartesi için farklı saatler veriliyor."],
    ["All lockers are on the ground floor. Visitors need a coin to use one.","The lockers are cleaned every morning.","Not Given","Metin konumu ve kullanım koşulunu açıklıyor. Temizlik sıklığına değinmiyor."],
    ["Weekend tours leave from the main entrance. Each tour lasts forty minutes.","Visitors should go to the main entrance for a weekend tour.","True","Metin hafta sonu turlarının ana girişten başladığını söylüyor."],
    ["Staff can reserve a room by phone. Visitors must reserve rooms through the website.","Visitors can reserve a room by phone.","False","Telefonla rezervasyon çalışanlara açık. Ziyaretçilerin web sitesini kullanması zorunlu."]
  ],
  orta:[
    ["Applications close on 18 May. Those shortlisted will receive an email by 2 June.","All applicants will receive an email by 2 June.","Not Given","Metin kısa listeye kalanlar için tarih veriyor. Diğer adaylara da e-posta gelip gelmeyeceğini açıklamıyor."],
    ["The trial began in Leeds, although its main source of funding was based in York.","York was where the trial first took place.","False","Deneme Leeds’te başladı. York finansmanın geldiği yer."],
    ["In the month evening classes were introduced, registrations rose. The number of morning classes remained unchanged.","The increase in registrations coincided with the addition of evening classes.","True","Metin kayıt artışını ve akşam derslerinin başlamasını aynı aya yerleştiriyor. İddia nedensellik kurmuyor."],
    ["The gallery offers discounted entry on Wednesdays to visitors with a student card.","Students pay a lower entry fee on Wednesdays if they show a student card.","True","Discounted entry, lower entry fee ile aynı anlama geliyor. Öğrenci kartı şartı da korunuyor."],
    ["For safety reasons, helmets are compulsory on the guided ride. The organiser provides them at no extra charge.","Participants must pay separately for a helmet.","False","At no extra charge, ilave ücret alınmadığını açıkça gösteriyor."],
    ["The council replaced several diesel buses with electric ones after a six-month pilot.","The replacements have reduced the council’s annual operating costs.","Not Given","Değişim ve pilot süresi var. İşletme masraflarına ilişkin sonuç verilmiyor."],
    ["The repair service is free during the first year of ownership, unless the owner has damaged the product by misusing it.","Misuse can make a first-year repair ineligible for free service.","True","Unless ile belirtilen istisna, yanlış kullanımdan doğan hasarı ücretsiz hizmet kapsamı dışında bırakır."],
    ["The library moved its collection to a larger building by the station. Most staff transferred to the new site.","The new library has more evening visitors than the old one.","Not Given","Binanın boyutu ve çalışanların taşınması belirtiliyor. Akşam ziyaretçi sayıları karşılaştırılmıyor."]
  ],
  ileri:[
    ["The researchers found improved recall under quiet conditions. They cautioned that the results could not be generalised to busy classrooms.","The researchers considered the findings applicable to busy classrooms.","False","Araştırmacılar genelleme yapılamayacağını açıkça söylüyor. İddia tersini söylüyor."],
    ["The policy coincided with a reduction in traffic. The authors could not establish whether the policy was the principal cause.","Traffic fell during the period in which the policy operated.","True","İddia aynı dönemde gerçekleşmeyi söylüyor. Asıl nedenin hangisi olduğunu iddia etmiyor."],
    ["A small rise was observed in both groups, but only the treatment group’s increase reached statistical significance.","The control group’s average score decreased.","False","Both groups için küçük artış var. İstatistiksel anlamlılık, değişimin yönünden ayrı bir ölçüttür."],
    ["The researchers tracked rainfall and soil temperature at four sites. They excluded observations collected before May.","No observations collected before May were used in the analysis.","True","Excluded observations, bu gözlemlerin analize dâhil edilmediğini söyler."],
    ["The authors used a household survey to estimate changes in domestic energy use. They combined results from urban and rural households.","Rural households reduced their energy use more than urban households did.","Not Given","Kentsel ve kırsal cevapların birleştirildiğini biliyoruz. Ayrı ayrı ne kadar değiştikleri açıklanmıyor."],
    ["The pilot recruited volunteers through two local universities. The authors called for trials in other settings before national adoption.","The study offered participants a financial incentive.","Not Given","Gönüllülerin nereden katıldığı var. Ödeme veya teşvik bilgisi verilmiyor."],
    ["Several lakes showed clearer water in spring. The authors noted that the change was not sustained into autumn.","The improved clarity persisted into autumn.","False","Not sustained into autumn ifadesi iyileşmenin sonbahara taşınmadığını açıkça söyler."],
    ["The paper distinguished access to public transport from its affordability. It measured journey times and fares separately.","The study treated journey time and fare as separate measures.","True","Metin iki ölçümün separately yapıldığını söylüyor. İddia bu ayrımı doğru aktarıyor."]
  ]
};

const sentences = {
  temel:[
    ["The course starts|on Monday|at nine o’clock.","Özne ve fiilden sonra zaman bilgisi geliyor."],
    ["Tickets can be bought|online|before the event.","Can be bought edilgen yapısı, nerede ve ne zaman bilgisiyle tamamlanıyor."],
    ["The price includes|a free map|of the city.","Includes fiilinden sonra nesne geliyor. Of the city, haritanın neyi gösterdiğini açıklıyor."],
    ["The staff will help|any visitor|who needs directions.","Who needs directions, yardımcı olunacak ziyaretçiyi tanımlıyor."],
    ["The café opens|when the first train|arrives.","When ile başlayan yan cümle, kafenin ne zaman açıldığını açıklıyor."],
    ["Cycling is|a cheap way|to get to work.","A way to + fiil, bir amaca ulaşma yolunu ifade ediyor."],
    ["You can collect|your ticket|at the front desk.","Can collect sonrasında alınan şey nesne olarak, teslim yeri ise sonda geliyor."],
    ["The bus stop|is next to|the post office.","Next to, iki yerin yan yana olduğunu belirtir."]
  ],
  orta:[
    ["Although demand rose,|the company kept|its prices unchanged.","Although ilk yan cümlede zıtlığı kuruyor. Ana cümle prices unchanged ile tamamlanıyor."],
    ["People who work remotely|may save time|by avoiding a daily commute.","Who work remotely özneyi ayrıntılandırır. By avoiding, zamanın nasıl kazanıldığını açıklar."],
    ["The survey shows|that most residents|prefer a local library.","Shows that ile giriş yapıldıktan sonra yan cümlenin öznesi ve fiili geliyor."],
    ["Public transport is cheaper|when passengers buy|a weekly pass.","When yan cümlesi, ulaşımın hangi durumda ucuzladığını anlatıyor."],
    ["One reason for the decline|is that many families|moved to nearby towns.","One reason ile başlayan öznenin ardından is that yapısı gerekçeyi tanıtıyor."],
    ["If cities build|more cycle lanes,|more people may cycle to work.","If koşulunu cities build + nesne tamamlar. Sonuç ana cümlede verilir."],
    ["Rather than raising fares,|the operator decided|to reduce evening services.","Rather than ilk alternatifi tanıtır. Decided to + fiil, seçilen eylemi verir."],
    ["The council launched a scheme|to help residents|who cannot afford insulation.","To help amacı, who cannot afford insulation hedef grubu açıklar."]
  ],
  ileri:[
    ["Even if demand increases,|the scheme will remain viable|only if funding is secured.","Even if bir varsayımı, only if ise planın uygulanabilir kalması için gerekli koşulu belirtiyor."],
    ["The apparent improvement|should be interpreted cautiously|given the small sample size.","Should be interpreted edilgen yapıdır. Given the small sample size, temkinin gerekçesini verir."],
    ["What matters most|is whether the benefit|can be sustained over time.","What ile başlayan bölüm öznedir. Whether, ana sorunun sürdürülebilirlik olduğunu gösterir."],
    ["While the proposal may cut costs,|its long-term effects|remain uncertain.","While yan cümlesi olumlu ihtimali tanır. Ana cümle uzun vadeli belirsizliği belirtir."],
    ["A broader sample would help|determine whether the effect|extends to other regions.","Would help determine, geniş örneklemin neyi test edeceğini açıklar."],
    ["It is unlikely that|one intervention alone|will address every cause.","It is unlikely that, temkinli bir iddia kurar. Yan cümle tam özne ve fiil içerir."],
    ["Had the sample been larger,|the researchers might have detected|more subtle regional differences.","Had the sample been larger, If the sample had been larger yapısının devrik biçimidir. Might have detected geçmişteki olası sonucu anlatır."],
    ["Not only did the policy lower costs,|but it also improved access|for households outside the city centre.","Not only öne gelince did yardımcı fiili özneden önce gelir. But it also ikinci sonucu ekler."]
  ]
};

const shop = {
  temel:[
    ["Karşılama","I’m looking for a jacket.","Of course. What size do you usually wear?","Have you paid for it already?","The checkout closes at nine.","İhtiyacı kabul edip müşterinin bedenini sor. Böylece doğru ürün grubuna geçersin."],
    ["Prova","Can I try this on?","Yes. The fitting rooms are just over there.","Yes. The warehouse opens on Monday.","Yes. The price is on the receipt.","Try on, ürünü üzerinde denemek demektir. Fitting rooms prova kabinleridir."],
    ["Beden","This one feels too tight.","Would you like to try the next size up?","Would you like a smaller size?","Would you like the same fit again?","Too tight için bir büyük beden veya daha rahat bir kalıp önerilir. Size up daha büyük bedendir."],
    ["Kumaş","Is this shirt made of cotton?","Let me check the fabric label for you.","Let me check the opening hours for you.","Let me check the till number for you.","Fabric label, kumaş bileşimini doğrulamak için doğru kaynaktır."],
    ["Stok","Do you have this in black?","Let me check whether we have it in black.","Would you like the white one in a smaller size?","The jacket comes with a receipt.","Müşterinin sorduğu renk için stok kontrolü teklif et."],
    ["Ödeme","Can I pay by card?","Yes. You can tap your card here.","Yes. The fitting room is on the left.","Yes. It runs a little small.","Pay by card için ödeme terminalini göster. Tap, temassız ödeme yapmayı tarif eder."],
    ["Reyon","Where are the jeans?","They’re on the second floor, next to the stairs.","You can return them within seven days.","They’re made of cotton.","Where are sorusu konum ister. Kat ve yakın bir işaret vermek müşteriyi yönlendirir."],
    ["Kabin","Could I have a different size, please?","Of course. Which size would you like to try?","Please pay before you try anything on.","There’s a shoe department upstairs.","Farklı beden isteyen müşteriye hangi bedeni getirebileceğini sor."]
  ],
  orta:[
    ["Kalıp danışmanlığı","The shoulders fit, but the sleeves are too long.","I can show you the same style in a shorter sleeve length.","You should go down two sizes across the body.","You could try a longer sleeve in the same fit.","Omuzlar uyduğu için problemi kol boyuna odaklanan bir alternatifle çöz."],
    ["Kombin önerisi","I need a top to go with these navy trousers for work.","This ivory shirt pairs well with navy. Would you like to try them together?","We only have trousers in black.","Most people buy these trousers twice.","Uygun renk önerip iki ürünü birlikte denemeyi teklif etmek ihtiyaca doğrudan cevap verir."],
    ["Stok alternatifi","I need this today, but my size is sold out.","I can check nearby branches or show you a similar style in your size.","It will definitely arrive tomorrow.","You could buy the wrong size and see.","Bugünkü ihtiyacı karşılamak için doğrulanabilir iki seçenek sun. Teslimat garantisi verme."],
    ["İtiraz karşılama","I like the coat, but it’s over my budget.","What price range would work for you? I can show you a similar option.","You should buy this one before the prices rise.","Everyone thinks it’s worth it.","Bütçe aralığını sorup benzer seçeneğe yönelmek baskı kurmadan çözüm sunar."],
    ["İade işlemi","I bought this last week. Can I exchange it?","May I see your receipt so I can check the exchange conditions?","All returns are always approved.","We only explain our policy after payment.","Fişi ve değişim koşullarını kontrol et. Sonuç işlem şartlarına bağlı olabilir."],
    ["Bakım bilgisi","Can I put this wool jumper in the tumble dryer?","Let’s check the care label for the drying instructions.","All wool garments can go in the dryer.","Just use the hottest setting.","Kurutma talimatını ürünün bakım etiketinden doğrula. Tüm yün ürünler için aynı talimat geçerli olmayabilir."],
    ["İhtiyaç keşfi","I need something smart for an outdoor evening event.","What’s the dress code? I can show you pieces you can layer if it gets cooler.","You should get a swimsuit for the evening.","Here’s our warmest coat. There’s no need to ask about the event.","Dress code etkinliğe uygunluğu netleştirir. Layer, hava serinlediğinde katmanlı giyinmeyi anlatır."],
    ["Ürün karşılaştırma","What’s the difference between slim and straight fit?","Slim fit is closer through the leg. Straight fit keeps a similar width from knee to hem.","Slim fit means the fabric is thinner.","Both terms describe only the waist measurement.","İki kalıbı kumaş veya beden üzerinden değil, paça ve bacak kesimi üzerinden karşılaştır."]
  ],
  ileri:[
    ["Zor itiraz","The customer says the website price is lower. You haven’t confirmed whether it’s an online-only offer.","I understand the confusion. Let me check whether the online price applies in store.","We always match the website, so I’ll promise you that price.","Online prices have nothing to do with us.","Fiyat farkını kabul et, kampanya kapsamını doğrula ve kontrol tamamlanmadan söz verme."],
    ["Ölçü ve kalıp","The customer wants a relaxed fit without extra width at the shoulders.","Let’s keep the shoulder fit and try a style with more room through the body.","Size up until the shoulders are much wider.","Choose the tightest style and stretch it out.","Sorun iki ayrı ölçüyle ilgili. Omuzu koruyup gövde kısmı daha rahat kesilen ürünü öner."],
    ["Stil randevusu","The customer needs three work outfits that can share the same pieces.","Let’s choose two bottoms and three tops that work together, then build three combinations.","Choose three complete outfits with no pieces in common.","Pick one expensive piece first and ignore how it combines.","Birbiriyle eşleşebilen parçalar seçmek değiştirilebilir kombin hedefini doğrudan karşılar."],
    ["İade anlaşmazlığı","A customer is upset about a return and says another colleague approved it yesterday.","I can see why that’s frustrating. May I check the receipt and speak with my colleague or manager?","Your colleague must be wrong about this.","Leave the item here and I’ll guarantee a refund.","Duyguyu kabul edip işlem kaydını ve önceki sözü doğrula. Sonuç için yetkiliye danışabilirsin."],
    ["Ürün içeriği","The customer asks whether the coat is entirely recycled. The label says 60% recycled polyester.","The label lists 60% recycled polyester. I can check the remaining composition with you.","Yes, the label says it is entirely recycled.","Polyester is always fully recycled.","Yalnızca etikette doğrulanan oranı belirt. Kalan bileşimi kontrol etmeyi öner."],
    ["Özel sipariş","A customer asks for a suit by a fixed date, but the supplier has not confirmed delivery.","I’ll check the supplier’s earliest confirmed date and show you an in-stock backup for your event.","It will certainly arrive before the event.","We can discuss other options after your event.","Teyitli tarih ve stokta yedek seçenek istemek, belirsiz teslimat riskini yönetir."],
    ["Kusurlu ürün","The customer found a small tear after buying a discounted item. You haven’t assessed the purchase yet.","May I look at the tear and check your receipt so I can explain the options for a faulty item?","A discount automatically removes any return options.","I’ll approve a full refund before checking the purchase.","Hasarı ve satın alma kaydını incele. Kusurlu ürün için uygulanabilir seçenekleri doğruladıktan sonra açıkla."],
    ["Terzi tadilatı","The customer wants the trousers shortened today, but same-day alterations depend on the tailor’s workload.","I’ll confirm the tailor’s availability. If today isn’t possible, I can show you a ready-to-wear alternative.","Every alteration is completed the same day.","You’ll need to buy them before I can ask about timing.","Tadilat kapasitesini doğrula. Zaman kısıtlıysa stoktan giyime hazır bir alternatif sun."]
  ]
};

const build = (key,levels,convert) => Object.fromEntries(Object.entries(levels).map(([level,items])=>
  [level,items.map((row,index)=>({id:`${key}-${level}-${index+1}`,...convert(row)}))]));

export const gameQuestions = {
  kelime:build("kelime",words,([prompt,answer,a,b,why])=>({prompt,options:[answer,a,b],answer,why})),
  paragraf:build("paragraf",paragraphs,([passage,prompt,answer,why])=>({passage,prompt,options:["True","False","Not Given"],answer,why})),
  cumle:build("cumle",sentences,([text,why])=>({pieces:text.split("|"),answer:text.replaceAll("|"," "),why})),
  magaza:build("magaza",shop,([scene,prompt,answer,a,b,why])=>({scene,prompt,options:[answer,a,b],answer,why}))
};

export const gameQuestionById = Object.fromEntries(Object.values(gameQuestions).flatMap(bank=>Object.values(bank).flat())
  .map(item=>[item.id,item]));
