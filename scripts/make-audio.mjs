import {mkdtempSync,readFileSync,rmSync,writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {execFileSync} from "node:child_process";
import {listening} from "../dist/listening.js";
import {apparelLessons} from "../dist/apparel.js";

const apparelDialogues = apparelLessons.filter(item=>item.dialogue).map(item => ({
  ...item,roles:["Daniel","Samantha"],
  transcript:item.passage.map(line=>{
    const split=line.indexOf(": ");
    const speaker=line.slice(0,split);
    return [speaker==="Adviser" || speaker==="Team lead" ? 0 : 1,line.slice(split+2)];
  })
}));
const recordings = process.argv.includes("--apparel") ? apparelDialogues : [...listening,...apparelDialogues];

const work = mkdtempSync(join(tmpdir(),"bandroute-audio-"));
try {
  for (const set of recordings) {
    const audio = [];
    for (const [index,[speaker,line]] of set.transcript.entries()) {
      const input = join(work,`line-${index}.aiff`);
      const output = join(work,`line-${index}.wav`);
      const rate = {temel:"149",orta:"160",ileri:"171"}[set.level];
      execFileSync("say",["-v",set.roles[speaker],"-r",rate,"-o",input,line]);
      execFileSync("afconvert",["-f","WAVE","-d","LEI16@22050","-c","1",input,output]);
      const wav = readFileSync(output);
      let cursor = 12;
      while (wav.toString("ascii",cursor,cursor+4) !== "data") {
        const size = wav.readUInt32LE(cursor+4);
        cursor += 8 + size + size % 2;
        if (cursor + 8 > wav.length) throw new Error("PCM data missing");
      }
      const bytes = wav.readUInt32LE(cursor+4);
      audio.push(wav.subarray(cursor+8,cursor+8+bytes),Buffer.alloc(11024));
    }
    const samples = Buffer.concat(audio);
    const header = Buffer.from("524946460000000057415645666d742010000000010001002256000044ac0000020010006461746100000000","hex");
    header.writeUInt32LE(samples.length+36,4);
    header.writeUInt32LE(samples.length,40);
    const merged = join(work,`${set.id}.wav`);
    writeFileSync(merged,Buffer.concat([header,samples]));
    execFileSync("afconvert",["-f","m4af","-d","aac","-b","48000",merged,`dist/assets/${set.id}.m4a`]);
  }
} finally {
  rmSync(work,{force:true,recursive:true});
}
