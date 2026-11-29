"""Build BandRoute's printable study guide with ReportLab."""
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

FONT_DIR = Path("/System/Library/Fonts/Supplemental")
for family, filename in [("Guide", "Arial.ttf"), ("GuideBold", "Arial Bold.ttf")]:
    pdfmetrics.registerFont(TTFont(family, FONT_DIR / filename))
pdfmetrics.registerFontFamily("Guide", normal="Guide", bold="GuideBold")

INK = colors.HexColor("#221A3D")
MUTED = colors.HexColor("#55516A")
VIOLET = colors.HexColor("#532AC4")
LAVENDER = colors.HexColor("#F1EBFD")
LINE = colors.HexColor("#E4DAF5")
FONT = dict(fontName="Guide", textColor=INK)
STYLES = {
    "kicker": ParagraphStyle("kicker", fontName="GuideBold", textColor=VIOLET, fontSize=10, leading=14, spaceAfter=9),
    "title": ParagraphStyle("title", fontName="GuideBold", textColor=INK, fontSize=32, leading=36, spaceAfter=12),
    "subtitle": ParagraphStyle("subtitle", **FONT, fontSize=13, leading=19, spaceAfter=21),
    "heading": ParagraphStyle("heading", fontName="GuideBold", textColor=INK, fontSize=15, leading=20, spaceBefore=12, spaceAfter=6),
    "body": ParagraphStyle("body", **FONT, fontSize=11, leading=16, spaceAfter=9),
    "box": ParagraphStyle("box", **FONT, fontSize=11, leading=16),
    "table": ParagraphStyle("table", **FONT, fontSize=10, leading=14),
}
OUTPUT = Path(__file__).resolve().parents[1] / "dist/assets/bandroute-calisma-kilavuzu.pdf"
story = []


def p(text, style="body"):
    story.append(Paragraph(text, STYLES[style]))


def title(kicker, heading, subtitle):
    if story:
        story.append(PageBreak())
    p(kicker, "kicker")
    p(heading, "title")
    p(subtitle, "subtitle")


def section(heading, *paragraphs):
    p(heading, "heading")
    for paragraph in paragraphs:
        p(paragraph)


def note(text):
    block = Table([[Paragraph(text, STYLES["box"])]], colWidths=[479])
    block.setStyle(TableStyle([
        ("BACKGROUND",(0,0),(-1,-1),LAVENDER),
        ("BOX",(0,0),(-1,-1),.6,LINE),
        ("LEFTPADDING",(0,0),(-1,-1),12),
        ("RIGHTPADDING",(0,0),(-1,-1),12),
        ("TOPPADDING",(0,0),(-1,-1),10),
        ("BOTTOMPADDING",(0,0),(-1,-1),10),
    ]))
    story.extend([Spacer(1,6),block,Spacer(1,4)])


def table(rows, widths):
    entries = [[Paragraph(cell, STYLES["table"]) for cell in row] for row in rows]
    block = Table(entries,colWidths=widths,repeatRows=1)
    block.setStyle(TableStyle([
        ("BACKGROUND",(0,0),(-1,0),LAVENDER),
        ("LINEBELOW",(0,0),(-1,-1),.5,LINE),
        ("VALIGN",(0,0),(-1,-1),"TOP"),
        ("TOPPADDING",(0,0),(-1,-1),8),
        ("BOTTOMPADDING",(0,0),(-1,-1),8),
    ]))
    story.append(block)


def reference(label, url):
    p(f'<link href="{escape(url)}" color="#532AC4"><u>{escape(label)}</u></link>')


title("BANDROUTE  /  ÇALIŞMA KILAVUZU", "IELTS çalışma rotan", "Academic ve General Training için sınav formatı, beceri stratejileri ve üç seviyeli bir çalışma planı.")
table([
    ["<b>Bölüm</b>", "<b>Format</b>", "<b>Çalışma odağı</b>"],
    ["Listening", "Yaklaşık 30 dk, 40 soru", "Sayı, yazım, geçiş, düzeltme"],
    ["Reading", "60 dk, 40 soru", "Ana fikir, açık kanıt, kapsam"],
    ["Writing", "60 dk, iki görev", "Görev kapsamı ve tutarlı yapı"],
    ["Speaking", "11–14 dk, üç bölüm", "Doğrudan cevap, gelişim, akıcılık"],
], [100,160,219])
section("Sınav türünü seç",
    "Listening ve Speaking iki sınav türünde ortaktır. Academic Reading akademik nitelikte metinleri, General Training Reading gündelik ve iş ortamı metinlerini de kapsar.",
    "Academic Writing Task 1'de bir görselin temel özelliklerini özetlersin. General Training Task 1'de bir durum hakkında mektup yazarsın. Her iki sınavda Task 2 bir yazılı tartışma görevidir.")
note("<b>Çalışma ölçümü:</b> BandRoute mini denemeleri kısa pratik sonuçları verir. Seviyeler çalışma zorluğunu, IELTS band puanı ise sınav performansını ifade eder.")
reference("IELTS aday rehberi", "https://cdn.ielts.org/ielts-guides/ielts-guide-for-test-takers.pdf")

title("ÇALIŞMA PLANI", "Üç seviyeli çalışma", "Her oturumda bir beceriyi hedefle ve bitirmeden önce yanlışının nedenini bir cümleyle yaz.")
table([
    ["<b>Seviye</b>","<b>Çalışma örneği</b>","<b>İlerleme işareti</b>"],
    ["Temel","Bir kısa metin, bir kısa kayıt, bir paragraf planı.","Doğrudan kanıtı bulabiliyor ve sorunun istediği bilgiyi seçebiliyorsun."],
    ["Orta","Süreli karma test, parafraz notu ve bir tam Writing cevabı.","Benzer seçenekleri ayırabiliyor ve görüşünü somut bir örnekle geliştiriyorsun."],
    ["İleri","Yoğun metinler, birden fazla görüş ve süreli prova.","Yazarın kapsamını ve kesinlik derecesini doğru yorumluyorsun."],
], [70,208,201])
section("Örnek haftalık rota",
    "<b>Pazartesi:</b> Reading paragrafı çöz, kanıt cümlelerini incele.<br/><b>Salı:</b> Listening kaydını çöz, sonra dökümle karşılaştır.<br/><b>Çarşamba:</b> Writing görevi yaz ve dört ölçütü işaretle.<br/><b>Perşembe:</b> Speaking pratiği yap, kaydı dinleyip bir gelişim alanı seç.<br/><b>Cuma:</b> Mini deneme yap, bir konu notu ve hedefli tekrar testi seç.")
section("Hata günlüğü",
    "Her hata için soru türünü, seçtiğin cevabı, kanıtı ve bir sonraki soruda uygulayacağın adımı kaydet. Örneğin, <i>all</i> gördüğünde metindeki kapsamı doğrulamayı hatırlat.")
note("<b>Tekrar:</b> Dersi okuduktan sonra aynı türdeki başka soruları çöz. Yeniden testteki hata, farklı bir yanlış varsayımı gösteriyorsa notunu güncelle.")

title("READING", "Kanıtı metinde bul", "Önce soru türünü belirle, sonra sorunun istediği kapsamı aramaya başla.")
section("Detay ve eşleştirme",
    "Tarih, kişi, yer ve sayı gibi ayırt edici öğeleri tara. Aynı anlamın farklı sözcüklerle verilebileceğini düşün. Cevabın bulunduğu satırın çevresini de oku.",
    "Başlık eşleştirmede paragrafın amacını kısa bir ifadeyle özetle. Yalnız bir örneği açıklayan başlıkları yeniden değerlendir.")
section("True / False / Not Given",
    "İfadedeki özne, iddia ve kapsamı ayır. Metin iddiayı destekliyorsa True, çürütüyorsa False, karar vermeye yetecek bilgi sağlamıyorsa Not Given seç.",
    "<b>Örnek:</b> <i>Some workshops are free.</i> / <i>All workshops charge a fee.</i> Sonuç False. Ücretsiz bir atölye bile all iddiasını çürütür.",
    "<b>Örnek:</b> <i>The trial ended in July.</i> / <i>The trial was extended at residents' request.</i> Sonuç Not Given. Bitiş tarihi uzatma veya neden konusunda kanıt sağlamaz.")
section("Boşluk ve çıkarım",
    "Talimatı kontrol et. <i>ONE WORD ONLY</i> ise boşluğa cümlenin zaten verdiği kelimeyi yeniden ekleme. Çıkarımda yazarın kesinlik derecesine dikkat et. <i>May</i> ile <i>will</i> aynı güçte ifade değildir.")
note("<b>Süre yönetimi:</b> Bir soru ilerlemeyi durduruyorsa yanına işaret koy. Bütün bölümün sonunda kalan zamanı bu sorulara ayır.")

title("LISTENING", "Sinyalleri dinle", "Kaydı açmadan önce soruların beklediği bilgi türünü ve cevap sınırını kontrol et.")
section("Sayı ve kısa cevap",
    "Saat, sayı, ücret veya yer arayıp aramadığını önceden belirle. <i>Thirteen</i> ile <i>thirty</i> gibi benzer sesleri not ettikten sonra kaydın çevresindeki bilgiyle doğrula.",
    "Çoğul ekleri, adların yazımını ve kelime sınırını kontrol et. Soruda verilen birim cevapta tekrar gerekmeyebilir.")
section("Düzeltmeler ve parafraz",
    "<b>Örnek:</b> <i>We booked Room 7, but the projector failed, so we moved to Studio B.</i> Şu anki yer Studio B. Room 7 başlangıçtaki plandır.",
    "<b>Örnek:</b> <i>There is no separate charge for tools.</i> Soruda <i>included at no extra cost</i> geçebilir. İki ifade ek ücret alınmadığını anlatır.")
section("Geçişler",
    "<i>First, next, turning to, finally</i> ifadeleri kaydın yapısını işaret eder. Bir cevap kaçarsa sıradaki yönergeye geç ve sonradan geri dön.")
note("<b>Dökümle tekrar:</b> Kaydı önce tek sefer dinle. Sonra cevabı kontrol et, dökümde karar anını bul ve o cümleyi sesli tekrar et.")

title("WRITING VE SPEAKING", "Yanıtını geliştir", "Yazılı ve sözlü görevlerde hedef, okuyucunun veya dinleyicinin fikrini kolayca takip edebilmesi.")
section("Writing Task 1 · En az 150 kelime",
    "<b>Academic:</b> Verilen görseli tanıt, genel eğilimi özetle ve başlıca karşılaştırmaları veriyle destekle. Yüzde puanı ile yüzde değişimini birbirinden ayır.",
    "<b>General Training:</b> Mektubun amacını başta açıkla. Görevdeki üç isteği kapsa ve ilişkiye uygun tonu sürdür.")
section("Writing Task 2 · En az 250 kelime",
    "Talimatı parçala, bir konum al ve her paragrafı bir ana fikir, açıklama ve örnekle geliştir. Sonucu kendi argümanınla tutarlı tut. Task 2’nin Writing puanındaki ağırlığı Task 1’in iki katıdır.")
section("Speaking · Üç bölüm",
    "<b>Part 1:</b> Doğrudan cevap ve bir kişisel ayrıntı. <b>Part 2:</b> Bir dakika hazırlıkta kısa notlar, ardından iki dakikaya kadar anlatım. <b>Part 3:</b> Görüş, gerekçe, örnek ve gerektiğinde istisna.")
note("<b>Öz değerlendirme:</b> Writing yanıtında görev, paragraf akışı, kelime seçimi ve dilbilgisini kontrol et. Speaking kaydında akıcılık, kelime, dilbilgisi ve telaffuzu ayrı dinle.")
reference("IELTS Writing ve Speaking değerlendirme ölçütleri ve örnekleri", "https://ielts.org/organisations/ielts-for-organisations/understanding-ielts-scoring/resources-for-setting-your-ielts-scores")

title("KAYNAKLAR", "Resmî örneklerle çalış", "Açıklamalı özgün pratiklerin yanında IELTS kaynaklarını ve Cambridge sınav kâğıtlarını kendi çalışma planında kullan.")
section("Resmî IELTS örnek görevleri")
reference("IELTS Academic örnek sorular, ses kayıtları ve cevap anahtarları", "https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test")
reference("IELTS General Training örnek sorular, ses kayıtları ve cevap anahtarları", "https://ielts.org/take-a-test/preparation-resources/sample-test-questions/general-training-test")
reference("IELTS resmî band puanlaması", "https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail")
section("Cambridge özgün sınav kâğıtları")
reference("Cambridge IELTS 19 Academic, Test 1 Reading (yayıncı PDF kesiti)", "https://assets.cambridge.org/97810094/54735/excerpt/9781009454735_excerpt.pdf#page=7")
reference("Cambridge IELTS 19 General Training, Test 1 Reading (yayıncı PDF kesiti)", "https://assets.cambridge.org/97810094/54742/excerpt/9781009454742_excerpt.pdf#page=7")
reference("Cambridge IELTS 20 Academic", "https://shop.cambridge.org/english/product/2700250101")
reference("Cambridge IELTS 20 General Training", "https://shop.cambridge.org/english/product/2700250104")
section("Cambridge çalışma modu",
    "IELTS 19 Reading kesitini kaynağında açıp BandRoute’ta numaralı cevap alanlarını kullan. Diğer testler için cevaplarını ve kaynakta verilen anahtarı gir, ardından pekiştirmek istediğin sorulara tür etiketi ekle.",
    "<b>Örnek giriş:</b> <i>1 = A</i> ve <i>2 = 8|eight</i> ayrı satırlarda olabilir. Dikey çizgi kabul edilen alternatifleri belirtir.")
note("BandRoute bağımsız bir çalışma sitesidir. IELTS ve Cambridge sınav içeriklerine yayıncıların kendi kaynaklarından erişebilirsin.")


def decorate(canvas, doc):
    width, height = A4
    canvas.setFillColor(VIOLET)
    canvas.rect(0,height-7,width,7,fill=1,stroke=0)
    canvas.setStrokeColor(LINE)
    canvas.line(54,49,width-54,49)
    canvas.setFont("Guide",9)
    canvas.setFillColor(MUTED)
    canvas.drawString(54,32,"BandRoute  /  IELTS çalışma kılavuzu")
    canvas.drawRightString(width-54,32,str(doc.page))


if __name__ == "__main__":
    doc = SimpleDocTemplate(str(OUTPUT), pagesize=A4, leftMargin=54, rightMargin=54,
                            topMargin=54, bottomMargin=63, title="BandRoute IELTS çalışma kılavuzu",
                            author="BandRoute")
    doc.build(story,onFirstPage=decorate,onLaterPages=decorate)
