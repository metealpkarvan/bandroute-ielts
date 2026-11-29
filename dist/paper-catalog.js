export const engnovate = {
  terms:"https://engnovate.com/terms-and-conditions/",
  academic:"https://engnovate.com/ielts-reading-tests/?category_type=cambridge-academic",
  general:"https://engnovate.com/ielts-reading-tests/?category_type=cambridge-general",
  listening:"https://engnovate.com/ielts-listening-tests/?category_type=cambridge-academic"
};

export const paperEditions = ["21","20","19","18"];
export const paperGroups = {
  all:"Tüm bölümler",
  academic:"Academic Reading",
  general:"General Training Reading",
  listening:"Listening"
};

export const sourcePapers = paperEditions.flatMap(book=>Object.keys(paperGroups).filter(group=>group!=="all").flatMap(group=>
  [1,2,3,4].map(test=>{
    const skill = group==="listening" ? "listening" : "reading";
    const track = group==="listening" ? "all" : group;
    const editionName = group==="general" ? "General Training" : "Academic";
    const skillName = skill==="reading" ? "Reading" : "Listening";
    const editionSlug = group==="general" ? "general-training" : "academic";
    return {
      id:`eng-${book}-${group}-${test}`,book,group,test,skill,track,count:40,
      minutes:skill==="reading" ? 60 : 30,
      title:`Cambridge IELTS ${book} · ${group==="listening" ? "Listening" : editionName+" Reading"} · Test ${test}`,
      url:`https://engnovate.com/ielts-${skill}-tests/cambridge-ielts-${book}-${editionSlug}-${skill}-test-${test}/`,
      index:engnovate[group]
    };
  })
));

export const paperById = Object.fromEntries(sourcePapers.map(paper=>[paper.id,paper]));
