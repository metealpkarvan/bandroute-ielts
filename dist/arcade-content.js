export const arcadeGames = {
  kosu:{
    title:"Kelime Koşusu",icon:"bolt",tone:"violet",unit:"geçit",
    description:"Roketi şeritler arasında sür. Anlamı yakala, kalkanını koru ve seriyi hızlandır.",
    controls:"← → tuşları veya şeride dokun"
  },
  hafiza:{
    title:"Parafraz Hafızası",icon:"layers",tone:"mint",unit:"eş",
    description:"Kartları çevir, eş anlamlıları hatırla. Daha az hamleyle bütün tahtayı temizle.",
    controls:"Kartlara dokun veya klavyeyle seç"
  },
  "magaza-telasi":{
    title:"Mağaza Telaşı",icon:"hanger",tone:"peach",unit:"sipariş",
    description:"İngilizce sipariş fişini oku, raftan doğru ürünü hazırla ve kasaya gönder.",
    controls:"Ürün, renk ve beden seç"
  }
};

export const arcadeLevels = {
  temel:{gates:7,gateTime:6800,pairs:4,orders:5,orderTime:18500,shields:3},
  orta:{gates:8,gateTime:5600,pairs:5,orders:6,orderTime:15300,shields:3},
  ileri:{gates:9,gateTime:4600,pairs:6,orders:7,orderTime:12900,shields:3}
};

// Each row has the term, its closest match, and the meaning shown after play.
export const arcadeWords = {
  temel:[
    ["begin","start","başlamak"],["quick","fast","hızlı"],["close","near","yakın"],
    ["buy","purchase","satın almak"],["fix","repair","onarmak"],["aid","help","yardım"],
    ["choose","select","seçmek"],["gift","present","hediye"],["finish","complete","tamamlamak"],
    ["fee","charge","ücret"],["carry","transport","taşımak"],["leave","depart","ayrılmak"],
    ["try","attempt","denemek"],["reply","answer","yanıt vermek"],["find","locate","yerini bulmak"],
    ["ask for","request","talep etmek"]
  ],
  orta:[
    ["decline","decrease","azalmak"],["reveal","uncover","ortaya çıkarmak"],["ease","reduce strain","yükü hafifletmek"],
    ["roughly","approximately","yaklaşık"],["require","make necessary","zorunlu kılmak"],["postpone","put off","ertelemek"],
    ["distribute","hand out","dağıtmak"],["exclude","leave out","dışarıda bırakmak"],["assess","evaluate","değerlendirmek"],
    ["preserve","protect","korumak"],["widespread","common in many places","yaygın"],["retain","keep","elinde tutmak"],
    ["consecutive","in a row","art arda"],["gradual","happening slowly","aşamalı"],["rule out","eliminate from consideration","olasılıklar arasından çıkarmak"],
    ["level off","become stable","sabitlenmek"]
  ],
  ileri:[
    ["negligible","too small to matter","ihmal edilebilir"],["contingent on","dependent on","bir koşula bağlı"],
    ["exacerbate","make worse","kötüleştirmek"],["substantiate","support with evidence","kanıtla desteklemek"],
    ["plausible","believable","akla yatkın"],["mitigate","lessen harm","zararı azaltmak"],
    ["ambiguous","open to interpretation","belirsiz veya birden çok anlama açık"],["scrutinise","examine closely","ayrıntılı incelemek"],
    ["comparable","similar enough to compare","kıyaslanabilir"],["unprecedented","never seen before","emsalsiz"],
    ["detrimental","harmful","zararlı"],["foreseeable","reasonably predictable","öngörülebilir"],
    ["constrain","restrict","sınırlamak"],["discrepancy","inconsistency","uyuşmazlık"],
    ["subsequent","occurring later","daha sonra gerçekleşen"],["impede","hinder progress","ilerlemeyi engellemek"]
  ]
};

export const shopProducts = {
  tee:{en:"T-shirt",tr:"Tişört"},
  shirt:{en:"shirt",tr:"Gömlek"},
  jacket:{en:"jacket",tr:"Ceket"},
  hoodie:{en:"hoodie",tr:"Kapüşonlu"},
  skirt:{en:"skirt",tr:"Etek"}
};
export const shopColors = {
  cream:{en:"cream",tr:"Krem",swatch:"#f5dfa8"},
  navy:{en:"navy",tr:"Lacivert",swatch:"#647cce"},
  rose:{en:"rose",tr:"Gül kurusu",swatch:"#ed8aa7"},
  olive:{en:"olive",tr:"Zeytin yeşili",swatch:"#94ac60"},
  charcoal:{en:"charcoal",tr:"Antrasit",swatch:"#798197"}
};
export const shopSizes = {
  XS:{en:"extra small"},S:{en:"small"},M:{en:"medium"},L:{en:"large"},XL:{en:"extra large"}
};

export const shopGroups = [
  {key:"product",label:"Ürün",options:shopProducts},
  {key:"color",label:"Renk",options:shopColors},
  {key:"size",label:"Beden",options:shopSizes}
];
