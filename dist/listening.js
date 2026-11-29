const listen = (id,level,title,roles,transcript,items) => ({id,level,title,roles,transcript,items,track:"all",skill:"listening"});

export const listening = [
listen("course","temel","Booking a pottery course",["Daniel","Samantha"],[
  [0,"Good morning, Oak Street Arts. How can I help?"],
  [1,"I’d like to try pottery. What days do your beginners meet?"],
  [0,"We used to run the class on Mondays, but the next course meets on Wednesdays. It starts at half past six and the session lasts for ninety minutes."],
  [1,"Do I need to buy any equipment?"],
  [0,"There’s no separate charge for tools. We do ask that you bring an apron. First, come to the reception desk; then a volunteer will show you to the workshop."]
],[
  ["corrections","Which day will the next course meet?","Wednesday","Pazartesi eski program. ‘But the next course’ yeni günü tanıtıyor.","The next course meets on Wednesdays.",["Monday","Tuesday","Wednesday"]],
  ["ldetails","The session begins at ___. (Enter a time, e.g. 5:00)","6:30|18:30|6.30|half past six","Half past six, 6:30. Süre olan 90 dakikayı başlangıç saatiyle karıştırma.","It starts at half past six."],
  ["paraphrase","What is included at no extra cost?","Tools","‘No separate charge’ ücretsiz dahil edildiğini anlatır. Apron, katılımcının getirmesi gereken şey.","There’s no separate charge for tools.",["An apron","Tools","Transport"]],
  ["signpost","Where should learners go first?","Reception","‘First’ ile karşılanan yer reception; workshop ikinci adım.","First, come to the reception desk.",["Reception","Workshop","Storage room"]]
]),
listen("ferry","temel","Weekend ferry information",["Karen"],[
  [0,"Welcome to Lake Ferry Services. The Saturday boat usually leaves from gate three. This weekend the gate is being repaired, so please use gate five. The departure time remains nine fifteen in the morning. Tickets cost twelve dollars for adults. Children under twelve travel free. After showing your ticket, wait beside the blue sign. The crew will call you when it is time to board."]
],[
  ["corrections","Which gate will be used this weekend?","Gate five","Gate three normalde kullanılıyor; tamir yüzünden bu hafta gate five seçiliyor.","This weekend the gate is being repaired, so please use gate five.",["Gate three","Gate four","Gate five"]],
  ["ldetails","At what time does the boat depart?","9:15|09:15|9.15|nine fifteen","Saat değişmiyor ve nine fifteen olarak veriliyor.","The departure time remains nine fifteen in the morning."],
  ["paraphrase","Who can travel without a fare?","Children under twelve","Travel free, ücret ödemeden seyahat etmek demek.","Children under twelve travel free.",["All teenagers","Children under twelve","Any adult with a ticket"]],
  ["signpost","After showing a ticket, what should passengers do?","Wait by the blue sign","‘After’ gösterilecek biletin ardından yapılacak adımı işaretler.","After showing your ticket, wait beside the blue sign.",["Board immediately","Wait by the blue sign","Return to gate three"]]
]),
listen("bike","temel","Hiring a bicycle",["Moira","Daniel"],[
  [0,"Hello. I have a bicycle booking under the name Walsh."],
  [1,"I see it. You asked for a small bike. We measured the frame this morning and the medium bike will fit you better. Both cost sixteen pounds for the day."],
  [0,"Can I get something to wear on my head?"],
  [1,"Yes, a helmet comes with the bike. Before you leave, we’ll adjust the seat. When you return, leave the bike at the covered rack next to the shop."]
],[
  ["corrections","Which size will the customer receive?","Medium","Small ilk talep; medium önerilen ve hazırlanacak boy.","The medium bike will fit you better.",["Small","Medium","Large"]],
  ["ldetails","What is the cost per day in pounds?","16|sixteen","Both cost sixteen, iki boyun da aynı ücrete sahip olduğunu gösteriyor.","Both cost sixteen pounds for the day."],
  ["paraphrase","Which item is supplied with the rental?","Helmet","Something to wear on my head parafrazı ve yanıt birlikte helmet’i gösterir.","A helmet comes with the bike.",["Helmet","Gloves","Jacket"]],
  ["signpost","What should the customer do on returning?","Leave the bike at the covered rack","‘When you return’ son aşamadaki konumu belirtir.","When you return, leave the bike at the covered rack next to the shop.",["Adjust the seat","Leave the bike at the covered rack","Ask to be measured again"]]
]),
listen("field","orta","A field trip briefing",["Daniel","Karen"],[
  [0,"Our field trip is on the twenty-third of May. The coach was due to pick us up at the station, but there’s road work there. We’ll meet outside the town hall."],
  [1,"Are we collecting leaves for the laboratory?"],
  [0,"Not this year. The reserve wants us to record plants without disturbing them, so we’ll take photographs. You’ll work with a partner. Once you’ve finished that task, upload one image with a location note. Finally, we’ll compare how frequently each plant was recorded."]
],[
  ["ldetails","What day of May is the trip?","23|23rd|twenty-third|twenty third","Twenty-third ayın 23. günüdür.","Our field trip is on the twenty-third of May."],
  ["corrections","Where will the coach pick up the participants?","Outside the town hall","İstasyondaki yol çalışması önceki buluşma yerini değiştiriyor.","We’ll meet outside the town hall.",["At the station","Outside the town hall","At the laboratory"]],
  ["paraphrase","How will students observe plants without affecting them?","By taking photographs","‘Without disturbing’ bitkilere müdahale etmeden gözlem demek; yaprak toplama planı kaldırılmış.","We’ll take photographs.",["By taking photographs","By collecting leaves","By digging up samples"]],
  ["signpost","What will the group do at the end?","Compare how often each plant was noted","Finally son adımı bildirir. Recorded frequently, how often ile eşleşir.","Finally, we’ll compare how frequently each plant was recorded.",["Select a partner","Upload the first location note","Compare how often each plant was noted"]]
]),
listen("exhibit","orta","Preparing an exhibition",["Samantha","Moira"],[
  [0,"For the exhibition opening, I booked a room for eighty. We received more expressions of interest, so it has moved to the west gallery; it can hold a hundred and twenty."],
  [1,"Can visitors take pictures?"],
  [0,"Photography is allowed near the entrance. The lenders have asked us to keep cameras away from the drawings. To get visitors through more quickly, look for three signs. The first is for ticket collection, the second for cloakroom services, and the last for access to the gallery."]
],[
  ["corrections","Where will the opening take place?","West gallery","İlk ayrılan salon kapasitesi dolunca etkinlik west gallery’ye taşınmış.","It has moved to the west gallery.",["East gallery","West gallery","The original room"]],
  ["ldetails","How many people can the new location hold?","120|a hundred and twenty|one hundred and twenty","80 eski oda, 120 yeni yer kapasitesi.","It can hold a hundred and twenty."],
  ["paraphrase","What restriction did the lenders request?","No photography near the drawings","Keep cameras away, o bölgede fotoğraf çekmemek demek.","Keep cameras away from the drawings.",["No photography near the drawings","Photography only inside the cloakroom","No admission without a camera"]],
  ["signpost","What does the second sign direct visitors to?","The cloakroom","First bilet, second vestiyer, last galeri girişi.","The second for cloakroom services.",["Ticket collection","The cloakroom","The gallery"]]
]),
listen("team","orta","A volunteer team meeting",["Moira"],[
  [0,"The Saturday shift is already full. We first asked for help on Sunday afternoon, but an overlap with another event means we now need people on Sunday morning. Bring a bottle for water, but leave gloves at home; we provide them. Volunteers will spend the first hour sorting donations. Next, those trained for reception will show newcomers how to check items into the system. The briefing for everyone starts at ten to nine."]
],[
  ["corrections","When are more volunteers needed?","Sunday morning","Sunday afternoon daha önceki talep. ‘Now’ ile güncel ihtiyaç değişiyor.","We now need people on Sunday morning.",["Saturday morning","Sunday afternoon","Sunday morning"]],
  ["paraphrase","What should volunteers bring themselves?","A water bottle","Gloves sağlanıyor. Kendi getirecekleri nesne su için bir şişe.","Bring a bottle for water.",["Gloves","A water bottle","Donation labels"]],
  ["signpost","What happens after the first hour?","Newcomers learn how to log items","Next sıralamadan sonraki adımı, yeni gelenlere kayıt öğretmeyi gösteriyor.","Next, those trained for reception will show newcomers how to check items into the system.",["Donations are first sorted","Newcomers learn how to log items","The shift moves to Saturday"]],
  ["ldetails","At what time does the briefing start?","8:50|08:50|8.50|ten to nine","Dokuzdan on dakika önce, 8:50.","The briefing for everyone starts at ten to nine."]
]),
listen("research","ileri","Reviewing a transport study",["Karen","Daniel"],[
  [0,"Our original survey counted cyclists twice a week. We had planned to combine those counts across both campuses, but the northern route was closed for maintenance. We reported the southern campus separately. Data collection there continued for fourteen weeks."],
  [1,"Did fewer riders say they owned cars?"],
  [0,"Possibly, but the questionnaire asked how they travelled that day, not what vehicles they had. Turning to our main limitation, the counters were usually in place before ten and rarely ran in the evening, which probably excluded some regular riders."]
],[
  ["corrections","What was ultimately done with the southern campus data?","It was reported on its own.","İki kampüsü birleştirme planı yol kapanınca uygulanmıyor; güneydeki veriler ayrı raporlanıyor.","We reported the southern campus separately.",["It was combined with northern data.","It was reported on its own.","It was discarded after maintenance."]],
  ["ldetails","For how many weeks were observations made at the southern campus?","14|fourteen","‘There’ güney kampüsüne dönüyor ve süre fourteen weeks.","Data collection there continued for fourteen weeks."],
  ["paraphrase","What information did the questionnaire actually collect?","The mode of travel on the survey day","‘How they travelled that day’ o gün kullanılan ulaşım aracı veya biçimidir; araç sahipliği sorulmamış.","The questionnaire asked how they travelled that day.",["The cost of owning a vehicle","How many vehicles a household owned","The mode of travel on the survey day"]],
  ["signpost","What limitation is introduced at the end?","Observations rarely covered the evening.","Turning to our main limitation, ana sınırlamaya geçişi duyuruyor. Sayaçlar akşam nadiren çalışmış.","The counters … rarely ran in the evening.",["The survey focused entirely on the evening.","Observations rarely covered the evening.","Cyclists were counted on every route."]]
]),
listen("river","ileri","A river monitoring update",["Daniel"],[
  [0,"The council originally asked us to sample five locations monthly. An upstream construction site opened, and we changed to fortnightly measurements at three points instead. The point nearest the works is station seventeen. A fall in clarity there was transient: within two weeks readings recovered. Before I turn to costs, there is an important proviso. The instrument had been recalibrated in August, so comparisons with the first round should be treated cautiously."]
],[
  ["corrections","How often are measurements now made?","Every two weeks","Monthly eski plan. Fortnightly, her iki haftada bir demek.","We changed to fortnightly measurements at three points instead.",["Every week","Every two weeks","Every month"]],
  ["ldetails","What is the number of the station nearest the works?","17|seventeen","En yakın istasyona dair sayı seventeen.","The point nearest the works is station seventeen."],
  ["paraphrase","What does the speaker say about the fall in clarity?","It was temporary.","Transient, kısa süren demek; ölçüm iki haftada toparlanıyor.","A fall in clarity there was transient: within two weeks readings recovered.",["It was expected to be permanent.","It was temporary.","It was noticed at all five locations."]],
  ["signpost","What caution does the speaker raise before discussing costs?","Equipment changes may affect the comparison.","Proviso sonraki başlıktan önce önemli bir uyarı getiriyor; kalibrasyon ölçümlerin kıyasını etkileyebilir.","The instrument had been recalibrated in August.",["Construction spending rose unexpectedly.","Equipment changes may affect the comparison.","The council requires monthly reports."]]
]),
listen("studio","ileri","Evaluating a studio trial",["Samantha","Moira"],[
  [0,"I assumed the quiet room would be the busiest, so I proposed opening it all day. But the logs show that demand peaks between one and three. We now suggest opening the room just after lunch during the trial."],
  [1,"Does that explain why people complained about access?"],
  [0,"Partly. The room wasn’t hard to find; the key was kept in a building that closes at noon. Thirty-eight people had signed up before we discovered this. As a final point, we’ll need to ask the same users again once key collection has moved to the studio."]
],[
  ["corrections","What opening schedule is now proposed?","Only after lunch","Bütün gün eski öneri. Araştırma, öğle yemeğinden hemen sonrasını destekliyor.","We now suggest opening the room just after lunch during the trial.",["All day","Before noon only","Only after lunch"]],
  ["paraphrase","What made the room difficult to use?","The key was not always available.","Oda bulunabiliyor. Anahtarı bulunduran bina öğlen kapanıyor, bu da erişimi kısıtlıyor.","The key was kept in a building that closes at noon.",["The room was hard to find.","The key was not always available.","The room was permanently reserved."]],
  ["ldetails","How many people had signed up before the problem was found?","38|thirty-eight|thirty eight","Kayıt sayısı thirty-eight. Açılış saatleri bu soruda çeldirici.","Thirty-eight people had signed up before we discovered this."],
  ["signpost","What follow-up does the speaker propose?","Consult the original users again.","‘As a final point’ bir sonraki adımı tanıtıyor. Daha önce katılan aynı kişilerle tekrar görüşülecek.","We’ll need to ask the same users again.",["Replace the original participants.","Consult the original users again.","Close the studio at noon."]]
])
];
