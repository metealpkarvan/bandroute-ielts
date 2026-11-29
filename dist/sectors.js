import {apparelLessons} from "./apparel.js?v=9";

export const sectors = {
  satis:{name:"Giyim satış danışmanlığı",summary:"Beden ve kalıptan stil randevularına, prova yönetiminden mağaza performansına.",icon:"hanger",tone:"purple"},
  finans:{name:"Finans ve bankacılık",summary:"Ücretler, bütçe sapmaları ve riskleri anlaşılır bir dille açıklama.",icon:"wallet",tone:"green"},
  teknoloji:{name:"Teknoloji ve BT",summary:"Destek talepleri, olay güncellemeleri ve teknik kararların iletişimi.",icon:"code",tone:"blue"},
  turizm:{name:"Turizm ve otelcilik",summary:"Rezervasyon, şikâyet yönetimi ve grup organizasyonu.",icon:"hotel",tone:"orange"},
  lojistik:{name:"Lojistik ve tedarik",summary:"Teslimat, stok planı, tedarikçi görüşmesi ve sevkiyat güncellemesi.",icon:"truck",tone:"blue"},
  ik:{name:"İnsan kaynakları",summary:"Aday iletişimi, işe başlama, geri bildirim ve politika açıklama.",icon:"users",tone:"pink"}
};

export const sectorTopics = {
  terms:"Mesleki kelime ve kalıplar",
  caseReading:"Bilgiyi ve koşulları yorumlama",
  tone:"Profesyonel üslup ve yanıt",
  writing:"İngilizce yazılı iletişim",
  speaking:"İngilizce rol canlandırma"
};

const lesson = (sector,level,title,intro,passage,terms,steps,reading,tone,writing,speaking) =>
  ({id:`sector-${sector}-${level}`,sector,level,title,intro,passage,terms,steps,reading,tone,writing,speaking});

const q = (prompt,answer,wrongA,wrongB,why) => ({prompt,answer,choices:[wrongA,wrongB],why});
const activity = (title,prompt,model) => ({title,prompt,model});

const initialSectorLessons = [
lesson("satis","temel","İhtiyacı anla ve ürünü öner","Mağazada müşterinin bütçesini, kullanım amacını ve önceliğini İngilizce öğren.",[
  "Customer: I need a laptop for university. I’ll carry it every day and my budget is £600.",
  "Adviser: What will you use it for most often? If it’s mainly writing and video calls, the lighter model may be a good fit. It costs £540. The £620 model has more storage, but it’s heavier.",
  "Customer: Can I return the £540 model if I change my mind? Adviser: Yes, within 14 days, provided it’s unopened and you have the receipt."
],[
  ["budget","bütçe","What’s your budget for the laptop?"],
  ["a good fit","ihtiyaca uygun seçenek","This model is a good fit if you travel regularly."],
  ["return policy","iade koşulları","Let me explain our return policy."]
],[
  "Açık uçlu bir soruyla kullanım amacını öğren. How will you use it? sorusu, Do you like it? sorusundan daha çok bilgi verir.",
  "Ürün özelliğini müşteri yararına bağla. Lightweight bir özelliktir. Easier to carry every day, müşterinin elde edeceği yarardır.",
  "İade veya garanti koşulunu provided that, as long as veya within ile kesinleştir."
],[
  q("Which model meets the customer’s budget and portability needs?","The £540 model.","The £620 model.","Neither model.","£540 olan seçenek bütçe içinde ve daha hafif. £620 olan seçenek hem pahalı hem daha ağır."),
  q("What does the customer need for a change-of-mind return?","An unopened laptop and the receipt.","Only the receipt.","A storage upgrade.","14 gün içinde hem ürünün açılmamış olması hem fişin bulunması gerekiyor.")
],[
  q("How would you find out whether the customer needs extra storage?","What files or applications do you need to keep on it?","You need extra storage, don’t you?","You should buy the bigger one.","İlk seçenek müşterinin kullanımını öğrenir. Diğerleri müşteriye cevap dayatır."),
  q("Which recommendation connects a feature to a customer benefit?","This one is lighter, so it will be easier to carry to class.","This has a 14-inch screen, and I like it.","This is our best model for everyone.","Müşterinin her gün taşıma ihtiyacı, hafiflik özelliğinin neden önemli olduğunu açıklar.")
],
activity("Ürün önerisi mesajı",["Write a short message to a customer who needs a lightweight laptop under £600.","Recommend one model, explain why it suits them, and state the return conditions."],["Hi Alex, based on your budget and daily commute, I’d suggest the £540 model. It’s lighter than the other option and should suit your writing and video calls. You can return it within 14 days if it is unopened and you have the receipt. Let me know if you’d like to see it in store."]),
activity("Mağazada ilk görüşme",["A customer says, ‘I’m looking for headphones, but I don’t know where to start.’","Ask two discovery questions, recommend one option conditionally, and suggest a next step."],["Of course. Where will you use the headphones most often, and what’s your budget? If you mainly need them for calls on the train, I’d start with a wireless model that has a built-in microphone. Would you like to try one and see how it fits?"])),
lesson("satis","orta","Fiyat itirazını yönet ve takibi yaz","İtirazın arkasındaki ihtiyacı sor, teklifin kapsamını karşılaştır ve sonraki adımı teyit et.",[
  "Buyer: Your competitor quoted £950 for a similar setup. Your proposal is £1,100, and I can’t go over £1,000 this month.",
  "Adviser: I understand the budget limit. Does their quote include installation? Ours includes installation and a one-hour handover. We also have a £980 option with remote onboarding instead of on-site installation.",
  "Buyer: Send me both options by Thursday morning. I’ll compare them with our operations lead before our Friday meeting."
],[
  ["price objection","fiyat itirazı","Ask a question to understand the price objection."],
  ["quote","fiyat teklifi","Does the quote include installation?"],
  ["onboarding","ilk kurulum ve kullanım desteği","The lower-priced option includes remote onboarding."]
],[
  "Önce bütçe sınırını kabul et, sonra fiyatların aynı kapsamı kapsayıp kapsamadığını sor.",
  "Alternatif sunarken hangi hizmetin çıktığını veya değiştiğini görünür kıl. Included, optional ve instead of ifadelerini kullan.",
  "Takip e-postasında iki seçeneği, kimin karar vereceğini ve beklenen tarihi açıkça yaz."
],[
  q("Why might the proposals be difficult to compare on price alone?","Installation may be included in one proposal but not the other.","The buyer has already approved both.","The competitor charged for a Friday meeting.","Kurulum kapsamı bilinmeden fiyat karşılaştırması yanıltıcı olabilir."),
  q("What should the adviser send, and when?","Both options by Thursday morning.","The £980 option only, on Friday.","A signed agreement before Wednesday.","Müşteri iki seçeneği cuma toplantısından önce, perşembe sabahına kadar istiyor.")
],[
  q("What is the best first response to ‘Your offer is too expensive’?","I understand the limit. What does the other quote include?","Their product cannot be any good.","You should raise your budget immediately.","Yanıt kaygıyı kabul eder ve karşılaştırılabilir kapsamı soru yoluyla öğrenir."),
  q("Which sentence makes the trade-off clear?","At £980, we can offer remote onboarding instead of on-site installation.","It’s £980 and everything is the same.","The cheaper package should probably work for you.","£980’lik seçenekte kurulum yerine uzaktan başlangıç desteği var. Yanıt farkı açıkça belirtir.")
],
activity("Fiyat görüşmesi sonrası e-posta",["Send the buyer a follow-up in English.","Compare both packages, acknowledge the budget, and ask for a decision or a question before Friday."],["Hi Sam, thanks for discussing your budget today. The £1,100 package includes on-site installation and a one-hour handover. To stay within £1,000, the £980 package replaces installation with remote onboarding. I’ve attached both quotes so your operations lead can compare them. Could you let me know before Friday if either option raises a question?"]),
activity("Fiyat itirazı rol canlandırması",["The customer says, ‘The other supplier is cheaper, and I need to decide today.’","Acknowledge the concern, ask a comparison question, and offer a realistic next step."],["I understand the price and timing are important. Could you tell me whether the other offer includes setup and staff training? If those are outside its scope, I can show you a smaller package and explain what changes. I can send a side-by-side summary this afternoon so you can decide today."])),
lesson("satis","ileri","Kurumsal teklif ve pilot müzakeresi","Birden çok karar vericiyle pilotun kapsamını, başarı ölçütünü ve ticari koşulları netleştir.",[
  "Procurement can approve a four-week pilot for one branch. Operations wants to measure average customer wait time, using the same reporting method before and during the pilot.",
  "The sponsor wants a rollout proposal only if average wait time falls by at least 15%. Expansion to the remaining five branches needs separate approval. The supplier will include training if the client appoints a pilot lead by Monday.",
  "The buyer asks for a lower price without reducing scope. The adviser can offer a smaller initial cohort at the same per-user rate, subject to the sponsor’s approval."
],[
  ["success criterion","başarı ölçütü","A 15% reduction is the pilot’s success criterion."],
  ["rollout","aşamalı yaygınlaştırma","The rollout requires separate approval."],
  ["subject to approval","onaya bağlı","The offer is subject to the sponsor’s approval."]
],[
  "İtirazı fiyatın altında yatan ticari hedefle ilişkilendir. İlk nakit çıkışı, toplam kapsam ve birim fiyat farklı konulardır.",
  "Ölçülebilir başarı koşulunu başlangıç verisi ve takip yöntemiyle birlikte açıkla.",
  "Koşullu taahhütlerde kimin ne zaman ne yapacağını belirt. Subject to, provided that ve only if ifadelerini doğru kullan."
],[
  q("What triggers the preparation of a rollout proposal?","At least a 15% fall in average wait time.","The appointment of the pilot lead alone.","Completion of the pilot regardless of its result.","Pilot bitişi tek başına yetmez. Yaygınlaştırma teklifi için en az %15 düşüş şart."),
  q("What is the adviser authorised to offer in response to the price request?","A smaller initial group at the same rate, subject to approval.","A lower per-user price without changing anything.","An approved rollout across six branches.","Birim fiyat sabit kalıyor. İlk grubu küçültmek sponsor onayına bağlı.")
],[
  q("Which response best states the training commitment?","We can include training provided you appoint a pilot lead by Monday.","Training is guaranteed whenever you are ready.","You need to train your own team.","İlk yanıt eğitim taahhüdünü müşterinin aksiyonu ve son tarihle açıkça sınırlar."),
  q("How should the adviser describe the next stage?","If the wait-time target is met, we can prepare a proposal for separate approval.","Once the pilot starts, the other branches are automatically included.","We’ll roll it out if the feedback sounds good.","Öneri, ölçüm sonucuna ve sonraki bağımsız onaya doğru biçimde bağlanır.")
],
activity("Pilot kapsamını yazılı teyit",["Write to procurement and operations after the meeting.","State the pilot scope, success criterion, training condition, and separate approval for rollout."],["Hello team, we propose a four-week pilot in one branch, using the same wait-time reporting method before and during the trial. If the average falls by at least 15%, we’ll prepare a rollout proposal for separate approval. Training is included provided a pilot lead is appointed by Monday. Please confirm the lead and who will validate the baseline."]),
activity("Kapsam ve fiyat müzakeresi",["The buyer requests a lower total but expects the same scope and training.","Explain the trade-off, propose an approval-dependent option, and confirm how success will be measured."],["If the immediate concern is initial spend, we could start with a smaller group at the same per-user rate, subject to sponsor approval. The team would still use the same wait-time measure before and during the pilot. Could we agree on the cohort size and who will check the baseline before I revise the proposal?"])),
lesson("finans","temel","Hesap ücretlerini açıkla","Bir hesap özetinde düzenli ücreti, tek seferlik masrafı ve istisna koşulunu ayır.",[
  "The account has a £4 monthly fee. It is waived for any month in which at least £800 is paid into the account.",
  "Cash withdrawals at partner machines are free. Other operators may charge their own fee. A replacement card after loss costs £6; replacing a card that no longer works is free."
],[
  ["monthly fee","aylık ücret","The account has a monthly fee of £4."],
  ["waive","ücretten muaf tutmak","We waive the fee if the deposit requirement is met."],
  ["replacement card","yenileme kartı","A replacement card can be requested through the branch."]
],[
  "Tek seferlik ücreti düzenli ücretten ayır. Each month ile one-off fee aynı anlama gelmez.",
  "İstisnaları if, unless ve at least ile doğru ifade et. Tam £800 de at least £800 koşulunu karşılar."
],[
  q("What happens in a month when exactly £800 is paid in?","The monthly fee is waived.","The fee doubles.","The £6 card charge becomes monthly.","At least alt sınırı da kapsar. Tam £800 yatırıldığında aylık ücret alınmaz."),
  q("What does it cost to replace a card after losing it?","£6.","£4.","Nothing.","£6 kayıp kart için tek seferlik ücret. Çalışmayan kartın değişimi ise ücretsiz.")
],[
  q("How should you describe non-partner cash machines?","The machine operator may charge a separate fee.","Every machine is free.","You will always pay £6.","May, operatöre bağlı ihtimali ifade eder. Kesin ücret veya tutar söylenmiyor."),
  q("Which answer makes the monthly condition clear?","The £4 fee is waived in each month when you pay in at least £800.","Pay £800 once and the fee is gone forever.","The £4 fee is optional if you ask.","Koşul her ay ayrı uygulanır. İlk ifade dönemi ve alt sınırı birlikte verir.")
],
activity("Bir ücret sorusuna e-posta",["Explain the £4 fee, the £800 threshold and the conditions for free cash withdrawals."],["Hi Morgan, the account costs £4 per month unless you pay in at least £800 during that month. Withdrawing cash is free at our partner machines. Other operators may apply their own charge, so check the amount shown before confirming. Please let me know if you’d like help finding a partner machine."]),
activity("Şubede kısa açıklama",["A customer asks why a lost card costs more to replace than a faulty card. Explain both conditions."],["If your card was lost, a replacement costs £6. If the card simply stopped working, we replace it for free. Could you tell me what happened to the original card so I can point you to the right process?"])),
lesson("finans","orta","Bütçe sapmasını özetle","Bütçe ile gerçekleşeni karşılaştır, zamanlama farkını gerçek maliyet artışından ayır.",[
  "The marketing budget for April was £20,000. Actual spending was £23,000.",
  "Of the £3,000 variance, £2,000 relates to a campaign invoice booked in April instead of May. The remaining £1,000 is a higher design cost. The two-month forecast is therefore £1,000 above budget, assuming no other changes."
],[
  ["actual spending","gerçekleşen harcama","Actual spending was above the April budget."],
  ["variance","bütçe ile gerçekleşen arasındaki fark","The variance includes a timing difference."],
  ["forecast","tahmin","The forecast assumes no other changes."]
],[
  "Önce dönem ve karşılaştırma tabanını söyle. Bu örnekte nisan farkı £3.000, iki aylık tahmin farkı £1.000.",
  "Bir tahmini varsayımıyla birlikte anlat. Assuming no other changes, sonucu koşula bağlar."
],[
  q("What part of the April overspend is a timing difference?","£2,000.","£3,000.","£1,000.","Faturanın nisan yerine mayısta kaydedilmesi bekleniyordu. £2.000 iki aylık toplamı değiştirmiyor."),
  q("How far above budget is the two-month forecast?","£1,000.","£2,000.","£3,000.","İki aya birlikte bakınca zamanlama farkı etkisizleşiyor. Tasarım maliyeti kalıyor.")
],[
  q("Which executive summary accurately reports the issue?","April was £3,000 over budget, including £2,000 due to invoice timing.","April remained on budget because one invoice moved.","Spending will definitely exceed every future budget.","Özet dönemi, tutarı ve en önemli nedeni açıkça belirtir."),
  q("Which phrase correctly communicates the forecast uncertainty?","Assuming no other changes, we expect to be £1,000 over.","We guarantee spending won’t change.","The April variance proves a permanent rise of £3,000.","Assuming ve expect sözcükleri açıklamayı tahmin ve varsayıma bağlar.")
],
activity("Yöneticiye bütçe özeti",["Write a short status update. Give the April variance, separate both causes, and state the forecast assumption."],["April spending was £23,000 against a £20,000 budget. The £3,000 variance includes a £2,000 invoice expected in May and £1,000 in additional design costs. Across April and May, we forecast a £1,000 overspend, assuming there are no further changes. We’ll confirm the forecast after May’s draft figures are available."]),
activity("Toplantıda sapma açıklaması",["A colleague says, ‘The team is £3,000 over budget overall.’ Clarify the reporting period without sounding dismissive."],["That figure is right for April alone. Two thousand pounds reflects an invoice brought forward from May, so it does not increase spending across the two months. The extra design cost is one thousand pounds, which is our current forecast overspend for the combined period."])),
lesson("finans","ileri","Risk senaryosu ve koşullu öneri","Bir yönetim toplantısında baz senaryoyu, aşağı yönlü riski ve harekete geçme koşulunu sun.",[
  "A company’s base case assumes that most invoices are paid within 30 days. Under this assumption, cash stays above its internal minimum.",
  "In a downside scenario, the two largest customers both pay 15 days late, and cash drops below the minimum for one week. This is a sensitivity test, not the most likely outcome.",
  "Treasury proposes confirming access to a short-term facility. It would be drawn only if daily forecasts indicate a shortfall within five working days."
],[
  ["base case","baz senaryo","The base case assumes timely payment."],
  ["downside scenario","olumsuz senaryo","The downside scenario assumes two late payments."],
  ["draw on a facility","kredi limitinden kullanım yapmak","We would draw on the facility only if a shortfall is forecast."]
],[
  "Varsayımları ve sonuçları ayrı cümlelerde açıkla. Olası bir senaryoyu tahmin gibi sunma.",
  "Kredi erişimini hazır bulundurma ile krediyi kullanma kararını ayır. Only if, kullanılacağı eşiği gösterir."
],[
  q("Which assumption causes the minimum to be breached?","Both of the two largest customers pay 15 days late.","Most invoices are paid within 30 days.","Treasury asks whether a facility is available.","Aşağı yönlü senaryoda iki büyük müşteri gecikiyor. Baz senaryoda alt sınır korunuyor."),
  q("When would treasury actually draw on the facility?","If a cash shortfall is projected within five working days.","Whenever a customer pays one day late.","Immediately after access is confirmed.","Erişim teyidi hazırlık. Kullanım için günlük tahmin belirlenmiş koşulu göstermeli.")
],[
  q("Which update separates the stress case from the forecast?","The stress case tests two late payments. Our base case remains above the minimum.","We expect both customers to be late because the scenario shows it.","We know there will be a cash shortfall next week.","Yanıt olasılığı kesinleştirmeden baz ve stres senaryolarını ayırır."),
  q("Which recommendation avoids implying a funding decision has already been made?","I recommend confirming access now and drawing only if the trigger is met.","We have already borrowed the full facility.","There is no need to watch cash balances now.","İlk seçenek hazırlık adımını ve gelecekteki kullanım koşulunu ayırır.")
],
activity("Risk ve aksiyon notu",["Prepare a short note for a finance director. Include the base case, downside scenario, action and trigger."],["The base case remains above our internal cash minimum if most invoices are paid within 30 days. If both major customers pay 15 days late, we could fall below the threshold for one week. I recommend confirming access to a short-term facility now and drawing only if daily forecasts show a shortfall within five working days."]),
activity("Risk komitesi rol canlandırması",["A committee member says, ‘You’re predicting a shortfall.’ Clarify what the scenario shows and explain the recommended contingency."],["A shortfall is possible under the sensitivity test, where both major customers pay late. It is not the base-case forecast. We propose confirming access to the facility so we have an option. We would use it only if the near-term forecast falls below the internal minimum."])),
lesson("teknoloji","temel","Destek talebini netleştir","Kullanıcının sorununu, hata mesajını ve etkilenen sistemi ayırt et.",[
  "A user can sign in on a phone but receives an error on a laptop. The error appeared after a browser update. The support agent asks for the browser version and the exact error message.",
  "The user can keep using the mobile app while the help desk investigates. The agent asks for a cropped screenshot with personal information removed."
],[
  ["error message","hata mesajı","What error message do you see?"],
  ["browser version","tarayıcı sürümü","Could you tell me your browser version?"],
  ["workaround","geçici çözüm","The mobile app is a workaround while we investigate."]
],[
  "Sorunun nerede ortaya çıktığını ve başka cihazda tekrarlanıp tekrarlanmadığını sor.",
  "Geçici çözümün hangi durumda işe yaradığını anlat. İnceleme tamamlanana kadar kullanılabileceğini belirt."
],[
  q("Where can the user still sign in?","On a phone.","Only on the updated laptop.","On neither device.","Bilgisayarda hata var. Telefon uygulamasından giriş yapılabiliyor."),
  q("What should the user remove from the screenshot?","Personal information.","The error message.","The browser name.","Ekran görüntüsü yalnız gerekli hatayı göstermeli. Kişisel bilgi çıkarılmalı.")
],[
  q("Which question collects the information needed for investigation?","Could you share your browser version and the exact error message?","It’s probably your fault. What did you do?","Can you send me your password?","İlk seçenek sorunu incelemek için gerekli iki bilgiyi tarafsız bir dille ister."),
  q("How can the agent describe the workaround accurately?","You can use the mobile app while we look into the laptop issue.","We’ve permanently fixed the laptop.","Please wait until both devices stop working.","Telefon kullanımı geçici çözüm. Bilgisayardaki hatanın giderildiğine dair bilgi yok.")
],
activity("Bir destek talebine cevap",["A user cannot sign in on a laptop. Ask for two diagnostic details and give a workaround."],["Hi Riley, could you share your browser version and the exact error message? A screenshot with personal details cropped out would help. You can continue using the mobile app while we investigate the laptop issue. We’ll update this ticket when we have more information."]),
activity("İlk destek görüşmesi",["Ask when an error started and whether the issue occurs on another device. Suggest a temporary workaround."],["When did the error first appear? Does it happen on your phone as well? If the mobile app still works, please use it for now while we check what changed on the laptop."])),
lesson("teknoloji","orta","Hizmet kesintisi güncellemesi","Mevcut etkiyi, geçici müdahaleyi ve bir sonraki bilgilendirme zamanını yaz.",[
  "Some users cannot export reports to PDF. Viewing reports is unaffected. The team has rolled back yesterday’s change, and new PDF exports are now completing normally.",
  "Requests sent before the rollback may still need to be submitted again. The cause is being investigated. The next update is at 16:00 UTC."
],[
  ["affected","etkilenen","PDF exports were affected."],
  ["roll back","önceki sürüme geri almak","The team rolled back yesterday’s change."],
  ["under investigation","incelemede","The cause is still under investigation."]
],[
  "Etkilenen ve kullanılabilir işlevleri belirt. Some users, bütün kullanıcıların etkilendiği anlamına gelmez.",
  "Sorunun etkisini azaltan aksiyon ile kesin kök neden sonucunu ayrı tut."
],[
  q("Which action remains available throughout the incident?","Viewing reports.","Exporting every past PDF request.","Downloading a confirmed root-cause report.","Rapor görüntüleme etkilenmiyor. Olay PDF dışa aktarmalarıyla sınırlı."),
  q("Who may need to submit an export again?","Users who sent the request before the rollback.","Everyone who viewed a report after 16:00.","All users who already received a PDF.","Yeniden gönderim gerekebilecek talepler, geri alma işleminden önceki talepler.")
],[
  q("Which update is accurate just after the rollback?","New exports are completing. We’re still investigating the cause.","Every old export has completed, and we know the cause.","Our entire service remains unavailable.","Yeni taleplerin çalışması, eski taleplerin veya kök nedenin çözüldüğünü göstermez."),
  q("Which sentence gives the clearest next communication step?","We’ll post the next update at 16:00 UTC.","We’ll probably report back at some point.","Please check constantly; we have no schedule.","Zaman ve saat dilimi, okuyucunun güncellemeyi ne zaman bekleyeceğini söyler.")
],
activity("Kullanıcılara olay güncellemesi",["Write a brief update. Include current impact, what has recovered, the user’s next action and the next update time."],["PDF export has recovered for new requests after we rolled back yesterday’s change. Viewing reports was unaffected. If an export submitted before the rollback did not complete, please submit it again. We’re investigating the cause and will post another update here at 16:00 UTC, even if there is no significant change."]),
activity("Durum toplantısında özet",["A manager asks if the incident is fully resolved. Explain recovery, remaining impact and current uncertainty."],["New exports are working again, so the immediate impact has reduced. Earlier requests may still need to be resubmitted, and we haven’t confirmed the root cause. The next update is scheduled for 16:00 UTC."])),
lesson("teknoloji","ileri","Teknik kararı iş etkisiyle savun","Ürün ekibine iki seçeneğin ödünleşimini ve pilotu durdurma koşulunu açıkla.",[
  "A product team can enable a new search cache for all customers now, or trial it with five accounts first. Internal tests found faster median responses, but they did not include accounts with unusually large catalogues.",
  "Engineering proposes a one-week pilot with three standard accounts and two large accounts. It will compare response times and the frequency of stale results. The team will stop the trial if stale results exceed 1% of searches in either group."
],[
  ["trade-off","bir fayda karşılığında verilen ödün","The trade-off is speed versus freshness."],
  ["stale result","güncelliğini yitirmiş sonuç","A stale result may show a previous price."],
  ["stop criterion","durdurma ölçütü","The stop criterion applies to either group."]
],[
  "Teknik sonucu iş etkisine çevir. Önbellek aramayı hızlandırabilir, ancak güncel olmayan veri müşteri güvenini etkileyebilir.",
  "Mevcut testin kapsamadığı grubu ve yeni pilotta bu açığın nasıl ele alınacağını belirt."
],[
  q("What evidence was missing from internal testing?","Results for accounts with unusually large catalogues.","Any measurement of median response time.","The number of pilot participants.","İç test standart örneklere dayanıyor. Büyük kataloglar için performans belirsiz."),
  q("What happens if only the large-account group exceeds the stale-result threshold?","The trial stops.","The trial continues until both groups exceed it.","All customers receive the cache.","Either group, iki gruptan herhangi birinin eşiği aşmasının yeterli olduğunu gösteriyor.")
],[
  q("Which sentence recommends a pilot and explains the evidence gap?","I recommend a pilot because we haven’t tested accounts with large catalogues.","Roll it out. Faster median speed proves it works for everyone.","We should drop the idea because some catalogues are large.","İlk öneri test açığını, onu kapatacak somut eyleme bağlar."),
  q("Which phrasing states a measurable stop rule?","We’ll stop if more than 1% of searches are stale in either group.","We’ll stop if someone feels the results are old.","We’ll stop if the median timing feels slower.","Eşik sonuç güncelliğini ölçer. Oran ve uygulandığı grup açıkça söylenir.")
],
activity("Pilot karar notu",["Recommend one option to the product lead. Explain the evidence gap, pilot groups and stop criterion."],["I recommend a one-week pilot with three standard accounts and two large ones. Internal tests showed faster median searches but did not represent large catalogues. We’ll measure both speed and result freshness. If the share of stale results exceeds 1% in either group, we’ll stop the trial before considering wider use."]),
activity("Teknik ve ticari ödünleşim",["A product lead wants an immediate launch. Acknowledge the speed improvement and explain the remaining uncertainty."],["The internal speed result is encouraging. The issue is that large catalogues weren’t represented, and customers also need current results. A short pilot across the two account sizes would let us check both outcomes before rolling out to everyone."])),
lesson("turizm","temel","Rezervasyonu doğru teyit et","Tarih, oda tipi, check-in ve kahvaltı koşullarını müşteriye açıkla.",[
  "A guest has booked a twin room for 12–14 June. Check-in starts at 3 p.m. The hotel can store luggage earlier at no charge.",
  "Breakfast is included on both mornings, from 7 to 10. A later checkout is available only if reception confirms it the previous evening."
],[
  ["twin room","iki ayrı yataklı oda","I can confirm a twin room for two nights."],
  ["luggage storage","bagaj muhafazası","Luggage storage is available before check-in."],
  ["subject to availability","müsaitliğe bağlı","Late checkout is subject to availability."]
],[
  "Tarihleri ve oda tipini rezervasyonu teyit ederken tekrar et.",
  "Müşterinin otele gelişi, odanın teslimi ve bagajın bırakılabileceği saat ayrı bilgilerdir."
],[
  q("What can the guest do before 3 p.m.?","Leave luggage with the hotel for free.","Check in to the room automatically.","Have dinner included in the rate.","Odaya giriş 15.00’te başlıyor. Bagaj ücretsiz bırakılabilir."),
  q("When should the guest confirm a late checkout?","The previous evening.","After checking out.","At breakfast on the first morning.","Geç çıkış için resepsiyonun bir önceki akşam teyit vermesi gerekiyor.")
],[
  q("How should you answer an early-arrival question?","Check-in starts at three, but we can store your bags earlier.","You’ll definitely get your room whenever you arrive.","There’s nothing we can do until three.","İlk yanıt kesin saati söyler ve erken gelen misafir için mümkün olan çözümü sunar."),
  q("Which sentence avoids promising late checkout?","Please check with reception the evening before to confirm availability.","You can always check out late.","You can check out any time if breakfast is included.","Misafire teyit için doğru zaman ve birim verilir.")
],
activity("Rezervasyon teyidi",["Confirm the guest’s room and dates. Explain early luggage storage and the breakfast hours."],["Hello, I’m writing to confirm a twin room for 12–14 June. Check-in starts at 3 p.m., but we can store your luggage free of charge if you arrive earlier. Breakfast is included and is served from 7 to 10 a.m. on both mornings."]),
activity("Resepsiyonda erken varış",["A guest arrives at noon and asks for the room. Explain check-in time, offer one option and confirm where to go."],["Welcome. Your room will be available from three. In the meantime, I can store your bags free of charge. Please bring them to the reception desk and we’ll give you a collection ticket."])),
lesson("turizm","orta","Şikâyeti ele al ve çözümü teyit et","Rahatsızlığı kabul et, aynı gün yapılabileceklerle ertesi gün seçeneklerini ilişkilendir.",[
  "A guest says construction noise began at 7 a.m. Reception can offer a room facing the courtyard tonight. That room cannot be accessed before 5 p.m.",
  "A manager can review a refund request tomorrow morning. Staff may offer complimentary breakfast now, irrespective of whether the guest changes rooms."
],[
  ["acknowledge","duyduğunu ve anladığını belirtmek","Acknowledge the disruption before describing the options."],
  ["complimentary","ücretsiz ikram olarak sunulan","We can offer a complimentary breakfast."],
  ["review a request","talebi değerlendirmek","The manager can review your refund request tomorrow."]
],[
  "Özür veya anlayış ifadesini somut rahatsızlığa bağla, ardından gerçek seçeneklerle devam et.",
  "Yapılabilecek teklif, daha sonra incelenecek talep ve kesinleşmiş karar için farklı fiiller seç."
],[
  q("When can the guest enter the courtyard room?","From 5 p.m.","Immediately at reception.","Only the next morning.","Oda akşam için var. 17.00’den önce odaya giriş mümkün değil."),
  q("Which offer does not depend on moving rooms?","Complimentary breakfast.","The room key before 5 p.m.","A guaranteed refund.","Kahvaltı, oda değişikliği yapılsın veya yapılmasın sunulabilir.")
],[
  q("Which response acknowledges the problem and gives a concrete option?","I’m sorry the noise disturbed you. We have a courtyard room available from five.","Construction is normal. You’ll have to put up with it.","A full refund has already been approved.","Rahatsızlığı tanıyor ve gerçekçi, zamanlı bir alternatif sunuyor."),
  q("How should reception discuss the refund?","Our manager can review your request tomorrow morning.","You’ll receive the full refund today.","Nobody can talk to you about a refund.","Değerlendirme zamanı taahhüt edilebilir. Sonuç henüz bilinmiyor.")
],
activity("Misafire yazılı çözüm",["Acknowledge the noise and explain the room change, breakfast offer and refund review timeline."],["I’m sorry the construction noise disturbed you this morning. We can move you to a courtyard room from 5 p.m. We’d also like to offer complimentary breakfast whether or not you move. Our manager can review your refund request tomorrow morning. Please let us know if you would like us to reserve the quieter room."]),
activity("Şikâyet görüşmesi",["A guest wants an immediate refund. Acknowledge the concern and offer what you can arrange now."],["I’m sorry your rest was interrupted. I can reserve a quieter room for you from five and arrange breakfast at no charge. Our manager can review the refund tomorrow morning. Would you like me to note your request now?"])),
lesson("turizm","ileri","Grup rezervasyonunda koşulları müzakere et","Oda blokajı, son isim listesi ve sayı değişikliği şartını organizatöre anlat.",[
  "A conference organiser has a tentative block of 20 rooms. The hotel can hold them until 18 August, after which unconfirmed rooms will be released.",
  "The final rooming list is due on 24 August. Up to two confirmed rooms can be cancelled without charge by that date. Any reduction above that allowance requires a revised written quotation.",
  "The organiser wants to separate guest room charges from the meeting package on the invoice."
],[
  ["room block","grup için ayrılan oda kontenjanı","We’re holding a block of 20 rooms."],
  ["rooming list","oda ve misafir isim listesi","The rooming list is due on 24 August."],
  ["cancellation allowance","cezasız iptal hakkı","The allowance covers up to two confirmed rooms."]
],[
  "Kesinleştirme son tarihi ile isim bildirim tarihini birbirinden ayır.",
  "Cezasız iptal hakkını sayı, tarih ve teyit durumu ile anlat. Fatura talebine ayrı cevap ver."
],[
  q("What happens to unconfirmed rooms after 18 August?","They are released.","They’re held until the event regardless.","They become complimentary.","Geçici kontenjanın süresi dolduğunda teyit edilmeyen odalar serbest kalır."),
  q("What does a reduction of three confirmed rooms require?","A revised written quotation.","No action besides changing the rooming list.","A free cancellation of all three rooms.","İki odalık sınır aşılır. Yeni yazılı teklif gerekir.")
],[
  q("Which response correctly distinguishes the deadlines?","Please confirm rooms by 18 August and send the final rooming list by 24 August.","The room hold and rooming list both expire on 24 August.","You can confirm the rooms on the arrival date.","İlk tarih kontenjan kararını, sonraki tarih isim listesini yönetir."),
  q("How would you state the change in room numbers?","We can cancel up to two confirmed rooms by 24 August at no charge.","You can cancel any number with no charge.","Any reduction automatically cancels the entire booking.","Yanıt hangi odaların, kaç tanesinin ve hangi tarihe kadar ücretsiz iptal edilebileceğini belirtir.")
],
activity("Organizatöre koşul özeti",["Summarise both deadlines, the cancellation allowance and the request for separate invoice lines."],["We can hold 20 rooms until 18 August. Please confirm the number by then and send the final rooming list by 24 August. You can cancel up to two confirmed rooms by that date without charge. A larger reduction requires a revised quote. We can show guest rooms and the meeting package on separate invoice lines."]),
activity("Grup koşulları görüşmesi",["The organiser expects to cancel three rooms free of charge. Explain the policy and offer the next step."],["The allowance covers two confirmed rooms if you cancel by 24 August. A reduction of three needs a revised written quote. If you send the updated room count, I can have the quote prepared and confirm how the change affects the invoice."])),
lesson("lojistik","temel","Teslimat zamanını teyit et","Sipariş numarası, son teslimat saati ve teslim alacak kişiyi belirt.",[
  "Order A714 is scheduled to arrive on Tuesday between 10 a.m. and noon. The driver must use the rear gate and call the warehouse ten minutes before arrival.",
  "The delivery contains twelve cartons. The receiver should check the count and note any missing cartons before signing."
],[
  ["delivery window","teslimat saat aralığı","Our delivery window is 10 a.m. to noon."],
  ["carton","karton koli","We are expecting twelve cartons."],
  ["receiver","teslim alan kişi","The receiver should verify the carton count."]
],[
  "Teslimat günü, saat aralığı ve giriş noktasını tek bir e-postada açıkça teyit et.",
  "Count, note ve sign gibi eylemleri uygulanacak sırada söyle."
],[
  q("Which entrance should the driver use?","The rear gate.","The customer entrance.","Any entrance other than the rear gate.","Sürücü için arka kapı belirlenmiş."),
  q("What should the receiver check before signing?","That twelve cartons are present.","That the driver called after arrival.","That the order has been rescheduled.","İmzadan önce 12 koli sayısı kontrol edilmeli ve eksik varsa kaydedilmeli.")
],[
  q("How would you ask the driver to call at the right time?","Please call the warehouse ten minutes before you arrive.","Please call ten minutes after unloading.","Please call the customer when you leave.","Aramanın muhatabı depo ve zamanı varıştan on dakika önce."),
  q("Which message confirms the appointment precisely?","We’re expecting order A714 on Tuesday between 10 a.m. and noon.","Your order might come at some point next week.","We expect a collection on Tuesday afternoon.","Doğru mesaj sipariş, gün ve teslimat aralığını birlikte verir.")
],
activity("Teslimat talimatı gönder",["Write to the carrier to confirm the order, time window, gate and arrival call."],["Please confirm delivery of order A714 on Tuesday between 10 a.m. and noon. Use the rear gate and call the warehouse ten minutes before arrival. We expect twelve cartons. The receiving team will check the count and record any difference before signing."]),
activity("Depodan teslimat telefonu",["Tell a driver how to reach the warehouse and what the receiving team will check."],["Please use the rear gate and call us ten minutes before you arrive. We are expecting twelve cartons for order A714. Our receiving team will check the count before signing, so please have the delivery note ready."])),
lesson("lojistik","orta","Gecikmede kısmi sevkiyat öner","Kısmi teslimat miktarını, maliyet farkını ve karar için son saati ifade et.",[
  "A supplier promised 200 units on Friday. A vehicle fault means the full order will now arrive on Monday. If approved by 2 p.m. today, a courier can deliver 60 units on Friday for an extra £90.",
  "The warehouse needs 50 units for the weekend. The remaining 140 units can travel on Monday at the original freight rate."
],[
  ["partial shipment","kısmi sevkiyat","We can arrange a partial shipment for Friday."],
  ["freight rate","taşıma ücreti","The remaining units travel at the original freight rate."],
  ["approval deadline","onay için son saat veya tarih","The approval deadline is 2 p.m."],
],[
  "Eksik miktarı toplam siparişle karıştırma. Kısmi sevkiyat müşterinin asgari ihtiyacını karşılamalı.",
  "Müşteriden karar istediğinde miktarı, ek maliyeti ve onay zamanını aynı mesajda belirt."
],[
  q("Which option satisfies the warehouse’s weekend requirement?","Sending 60 units on Friday.","Waiting for all 200 on Monday.","Sending fewer than 50 on Friday.","Hafta sonu için en az 50 birim gerekiyor. Cuma gelen 60 birim ihtiyacı karşılıyor."),
  q("How many units move on Monday if the courier is approved?","140.","200.","50.","Toplam 200 birimden cuma kargolanan 60 çıkarılır.")
],[
  q("Which update lets the warehouse make a decision?","We can send 60 on Friday for £90 extra if you approve by 2 p.m.","The delivery is late. Let us know what you think.","We guarantee all 200 will arrive on Friday.","İlk seçenek miktarı, ek maliyeti ve onay süresini birlikte veriyor."),
  q("How should the supplier report the Monday freight charge?","The remaining 140 units will ship at the original freight rate.","All Monday units will have an extra per-unit charge.","The courier cost replaces the freight rate for every unit.","Ek £90 yalnız cuma kuryesi için. Kalan 140 birim önceki taşıma koşuluyla gidiyor.")
],
activity("Gecikme ve alternatif bildirimi",["Tell the warehouse about the delay. Explain the partial shipment, extra cost and approval deadline."],["The full 200-unit delivery has moved to Monday due to a vehicle fault. If you need stock for the weekend, we can send 60 units by courier on Friday for an extra £90. Please approve that option by 2 p.m. today. The remaining 140 units would travel on Monday at the original freight rate."]),
activity("Sevkiyat önceliği görüşmesi",["A warehouse manager asks whether weekend demand can still be covered. Clarify both options and request an approval decision."],["Yes, the courier can deliver 60 units on Friday, which covers your requirement of 50. It adds £90 and needs approval by two today. Otherwise, all 200 will arrive on Monday. Would you like me to book the courier?"])),
lesson("lojistik","ileri","Tedarik riskini ve karar eşiğini anlat","Stok tamponunu, tüm siparişin gecikmesini ve maliyetli alternatifin ne zaman devreye gireceğini yorumla.",[
  "A supplier expects a delay of three to five days. Current stock covers four days at normal demand, or three days if weekend demand rises.",
  "Air freight would provide two days of stock at additional cost. Operations will approve it only if the revised arrival estimate falls after the projected stockout date.",
  "The supplier will provide a firm arrival estimate tomorrow at 11 a.m. Until then, planning should keep the air option available without booking it."
],[
  ["stockout","stok tükenmesi","A stockout is possible if the delay reaches five days."],
  ["buffer stock","stok tamponu","Current buffer stock covers four days at normal demand."],
  ["firm estimate","teyit edilmiş tahmin","We expect a firm arrival estimate tomorrow."]
],[
  "Tahmini varış ve beklenen stok tükenme tarihini aynı talep varsayımı altında karşılaştır.",
  "Alternatifi hazır tutma ile satın alma kararını, koşullu fiillerle açıkça ayır."
],[
  q("How long does current stock last if weekend demand rises?","Three days.","Four days.","Five days.","Dört günlük kapsama normal talepte geçerli. Artan talepte üç gün yeterli."),
  q("When can operations approve air freight?","If the revised arrival is after the projected stockout date.","As soon as a delay is mentioned.","Only after the original shipment has arrived.","Karar için iki tahmini karşılaştır. Revize varış stok tükenmesinden sonra olmalı.")
],[
  q("Which update distinguishes readiness from action?","Keep the air option available and book it only if the arrival estimate triggers it.","Book air freight immediately because it has been discussed.","Close the air option until stocks are already empty.","İlk yanıt, alternatifin korunmasını ve onay eşiğinde devreye girmesini doğru ayırır."),
  q("What is the clearest way to communicate the next decision point?","We’ll review the revised arrival at 11 a.m. tomorrow against projected stockout.","We’ll decide whenever the warehouse runs low.","We can guarantee no interruption now.","Zaman, kullanılacak bilgi ve kararın referans noktası görünür.")
],
activity("Tedarik risk notu",["Brief operations. Give both demand assumptions and the decision trigger for air freight."],["Stock covers four days at normal demand and three if weekend demand rises. With a possible supplier delay of three to five days, a stockout remains possible. Keep the air-freight option open. Once we receive the revised estimate at 11 a.m. tomorrow, request approval only if arrival would fall after the projected stockout."]),
activity("Planlama görüşmesinde alternatif",["Your manager asks why air freight hasn’t been booked. Explain the decision rule and what information you are waiting for."],["We have kept the option available. At eleven tomorrow we’ll have a revised arrival estimate. If that falls after our projected stockout, we’ll request approval because air freight would provide two days of cover. Until then, the order may still arrive in time."])),
lesson("ik","temel","Mülakat davetini gönder","Adaya zaman, görüşme biçimi ve teyit için son tarihi yaz.",[
  "A candidate is invited to a 30-minute video interview on Tuesday at 2 p.m. UK time. They should confirm by Friday or suggest two other times.",
  "The recruiter sends the video link after confirmation. No presentation is required. The candidate can request adjustments by replying to the invitation."
],[
  ["availability","müsaitlik","Could you confirm your availability?"],
  ["video interview","çevrim içi mülakat","The video interview takes about 30 minutes."],
  ["adjustments","erişilebilirlik için düzenlemeler","Please let us know if you need any adjustments."]
],[
  "Gün, saat ve saat dilimini birlikte yaz.",
  "Adaydan beklenen adımı ve hazırlık gereksinimlerini açıkça belirt."
],[
  q("When will the recruiter send the video link?","After the candidate confirms.","Before sending the invitation.","During the interview.","Bağlantı, adayın saat teyidinden sonra gönderiliyor."),
  q("What should the candidate suggest if Tuesday does not work?","Two alternative times.","A presentation topic.","A different role.","Adaydan iki farklı saat önermesi isteniyor.")
],[
  q("Which message includes the time zone?","We’d like to meet on Tuesday at 2 p.m. UK time.","Let’s speak at two sometime soon.","I’ll send a calendar invitation without a time.","Saat dilimi, farklı ülkelerdeki adaylar için 14.00’ün hangi yerel saati ifade ettiğini belirler."),
  q("How should the recruiter invite accommodation requests?","Please let us know if any adjustments would help you take part.","Tell us exactly why you need help with the interview.","We can only interview candidates who need no changes.","İlk yanıt erişilebilirlik talebine alan açar ve gereksiz kişisel ayrıntı istemez.")
],
activity("Adaya mülakat daveti",["Invite a candidate, include the interview duration and time zone, and ask for a reply by Friday."],["Hello Jamie, we’d like to invite you to a 30-minute video interview on Tuesday at 2 p.m. UK time. Please confirm by Friday or suggest two alternative times. I’ll send the link after confirmation. No presentation is required. Let me know if any adjustments would help."]),
activity("Adayla kısa teyit görüşmesi",["Confirm the interview details and explain what the candidate can do if the time isn’t suitable."],["Your interview is on Tuesday at two, UK time, and it will take about thirty minutes. Could you confirm by Friday? If that time doesn’t work, feel free to suggest two alternatives and I’ll check our availability."])),
lesson("ik","orta","Somut geri bildirim ver","Gözlemi, etkisini ve birlikte kararlaştırılabilecek yeni davranışı açıkça ifade et.",[
  "Two weekly reports arrived after noon on Monday, leaving the team little time to prepare for Tuesday’s meeting.",
  "The employee explains that input from another team usually arrives on Monday morning. The manager proposes sending a provisional summary on Friday, then adding the final figures on Monday."
],[
  ["specific observation","somut gözlem","Start with a specific observation about the reports."],
  ["provisional summary","geçici ön özet","A provisional summary could be sent on Friday."],
  ["agree on a next step","sonraki adımda anlaşmak","Let’s agree on a next step together."]
],[
  "Kişiliği yorumlamadan gözlemlenebilir davranış ve ekip üzerindeki etkisini anlat.",
  "Karşı tarafın girdisini sor ve birlikte denenebilecek bir adım öner."
],[
  q("Why does the employee struggle to submit the final report sooner?","Another team’s input arrives on Monday morning.","The Tuesday meeting has been cancelled.","Friday’s summary is already complete.","Raporun son verileri başka bir takımdan pazartesi geliyor."),
  q("What can be sent before the final figures are available?","A provisional summary.","A final approved report with all figures.","A revised meeting agenda only.","Önerilen ön özet cuma paylaşılabilir. Nihai sayılar sonra eklenecek.")
],[
  q("Which opening is based on an observation and its effect?","The last two reports came in after noon, so our team had less time to prepare.","You are always disorganised.","Everyone thinks your reports are unhelpful.","İlk cümle gözlemlenmiş iki olayı ve etkisini söyler. Kişilik yargısı içermez."),
  q("What is a collaborative way to propose the change?","Could we try a Friday summary and add the final numbers on Monday?","Send a final report on Friday whether the figures exist or not.","Change the process without telling anyone.","Yanıt uygulanabilir öneriyi bir deneme olarak sunar ve karşı tarafa cevap alanı bırakır.")
],
activity("Görüşme sonrası takip notu",["Summarise the impact, the dependency and the new reporting arrangement."],["Thanks for discussing the reporting timeline. The last two Monday reports left little time to prepare for Tuesday’s meeting. As the final figures arrive on Monday morning, let’s trial a provisional Friday summary and add the confirmed numbers on Monday. We can review how this works at the end of the month."]),
activity("Geri bildirim görüşmesi",["Give concise feedback on two late reports. Ask about the cause and suggest one trial change."],["The last two reports arrived after noon on Monday, which reduced preparation time. What usually has to happen before you can send them? If final figures come in on Monday, would a short Friday summary help us prepare while we wait?"])),
lesson("ik","ileri","Politika değişikliğini açıkla","Yeni kuralın kapsamını, geçiş tarihini ve istisna kararını yanlış vaat vermeden anlat.",[
  "From 1 October, office-based teams may work remotely up to two days a week with manager agreement. Existing individual arrangements stay in place until their scheduled review.",
  "Requests for a third regular remote day must be reviewed by HR and the line manager. An occasional change to a scheduled remote day can be agreed with the line manager alone.",
  "Managers should record decisions and explain when any temporary arrangement will be reviewed."
],[
  ["line manager","doğrudan yönetici","Occasional changes can be agreed with your line manager."],
  ["existing arrangement","mevcut düzenleme","The existing arrangement stays in place until review."],
  ["regular exception","düzenli istisna","A regular exception requires an HR review."]
],[
  "Yürürlük tarihini ve politikanın hangi ekiplere uygulandığını ilk cümlede yaz.",
  "Yer değişikliği ile sürekli ek gün talebini ayır. Her durumda karar veren kişiyi belirt."
],[
  q("What happens to existing individual arrangements on 1 October?","They continue until their scheduled review.","They end automatically on 1 October.","They are converted into permanent three-day arrangements.","Yeni politika, mevcut bireysel düzenlemeyi değerlendirme tarihinden önce sonlandırmıyor."),
  q("Who reviews a request for a regular third remote day?","HR and the line manager.","The line manager alone.","The employee’s teammates.","Düzenli üçüncü gün talebi iki tarafın değerlendirmesinden geçer.")
],[
  q("Which response correctly describes an occasional day swap?","Please agree the occasional change directly with your line manager.","Any one-off change requires a full HR review.","You can make permanent changes without telling your manager.","Tek seferlik gün değişikliğinde yöneticiyle anlaşma yeterli."),
  q("How should HR describe a regular third-day request?","HR and your manager will review the request before a decision is made.","Your third remote day is guaranteed once you ask.","Only your colleagues need to sign off.","İnceleme süreci doğru aktarılıyor ve henüz gerçekleşmemiş onay vaat edilmiyor.")
],
activity("Çalışanlara politika duyurusu",["Explain the start date, existing arrangements, and two paths for requesting changes."],["From 1 October, office-based teams may agree up to two remote days per week with their manager. Existing individual arrangements will continue until their scheduled review. Please discuss one-off day changes with your line manager. If you need a regular third remote day, your manager and HR will review the request together."]),
activity("İstisna talebi görüşmesi",["An employee assumes a regular third remote day is already allowed. Explain the review process and distinguish it from an occasional day swap."],["The standard arrangement allows up to two days with your manager’s agreement. A regular third day needs a joint review by HR and your manager. If you just need to move one of your existing days next week, you can agree that directly with your manager."]))
];

const allSectorLessons = [...initialSectorLessons,...apparelLessons];
export const sectorLessons = [...apparelLessons,...initialSectorLessons.filter(item=>item.sector!=="satis")];
export const sectorLessonById = Object.fromEntries(allSectorLessons.map(item => [item.id,item]));

export function sectorLessonPath(id) {
  const item = sectorLessonById[id];
  if (!item) return "#/sektorler";
  const path = `#/sektorler/${item.sector}/${item.level}`;
  return item.sector==="satis" ? path+"/"+(item.slug ?? "arsiv") : path;
}


function multipleChoice(topic,prompt,answer,distractors,why,evidence,seed) {
  const choices = [...distractors];
  choices.splice(seed % 3,0,answer);
  return [topic,prompt,answer,why,evidence,choices];
}

export const sectorSets = allSectorLessons.map((item,index) => {
  const variants = Array.from({length:item.variants ?? 2},(_,i)=>i);
  const questions = variants.flatMap(variant => {
    const [term,meaning,example] = item.terms[variant];
    const alternatives = [1,2].map(offset=>item.terms[(variant+offset)%item.terms.length][0]);
    const read = item.reading[variant];
    const tone = item.tone[variant];
    const offset = index+variant;
    return [
      multipleChoice("terms",`Which term best matches “${meaning}”?`,term,alternatives,
        `Bu bağlamda “${term}”, ${meaning} anlamına gelir.`,example,offset),
      multipleChoice("caseReading",read.prompt,read.answer,read.choices,read.why,"Kaynak: "+item.title+" senaryosu.",offset+1),
      multipleChoice("tone",tone.prompt,tone.answer,tone.choices,tone.why,tone.answer,offset+2)
    ];
  });
  return {...item,skill:"sector",items:questions};
});

const activityRubrics = {
  writing:["İstenen tüm bilgileri verdim","Üslubu muhataba uygun tuttum","Anlaşılır bir sıra ve doğru kelimeler kullandım","Sonraki adımı veya sonucu belirttim"],
  speaking:["Söze doğrudan ve doğal başladım","Koşulları ve nedenleri açık anlattım","Mesleki kalıpları yerinde kullandım","Anlaşılır bir hız ve telaffuzla konuştum"]
};

export const sectorTasks = allSectorLessons.flatMap(item => ["writing","speaking"].map(skill => ({
  ...item[skill],id:`${item.id}-${skill}`,sector:item.sector,level:item.level,lessonId:item.id,skill,topic:skill,
  plan:item.steps,rubric:item[skill].rubric ?? activityRubrics[skill],
  minutes:skill==="writing" ? {temel:5,orta:7,ileri:9}[item.level] : {temel:1,orta:2,ileri:3}[item.level],
  wordTarget:skill==="writing" ? {temel:40,orta:45,ileri:50}[item.level] : null
})));
