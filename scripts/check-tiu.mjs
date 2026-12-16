import { checkComparison, checkNumeric2026, checkPicture } from "./validate-patterns.mjs";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Resolve the project's TS aliases in Node 24 without starting Next.js.
registerHooks({
  resolve(name, ctx, next) {
    if (name.startsWith("@/")) name = new URL("../src/" + name.slice(2) + ".ts", import.meta.url).href;
    if (ctx.parentURL?.endsWith(".ts") && name.startsWith("./") && !name.endsWith(".ts")) name += ".ts";
    return next(name, ctx);
  },
});
const dir = mkdtempSync(join(tmpdir(), "oyen-tiu-"));
process.env.TURSO_DATABASE_URL = "file:" + join(dir, "test.db");
delete process.env.TURSO_AUTH_TOKEN;
delete process.env.DATABASE_AUTH_TOKEN;
const bank = await import("../src/lib/questions/index.ts");
const server = await import("../src/lib/server/questions.ts");
const { getDb } = await import("../src/lib/server/db.ts");

function validate(q) {
  assert.equal(q.options.length, 5);
  assert.equal(new Set(q.options.map(o => o.id)).size, 5);
  assert.equal(new Set(q.options.map(o => o.text ?? JSON.stringify(o.figural))).size, 5);
  assert.equal(q.options.filter(o => o.correct).length, 1);
  assert.ok(q.explanation && q.prompt);
  const key = q.options.find(o => o.correct);
  if (q.figuralPrompt) {
    assert.ok(["matrix","series","analogy"].includes(q.figuralPrompt.kind));
    assert.ok(q.options.every(o => o.figural));
    const f = q.figuralPrompt, t = key.figural;
    if (checkPicture(q,t)) return;
    if (f.kind === "matrix") {
      const cells = [...f.cells,t];
      if (f.cols === 2) {
        const [a,b,c] = cells;
        assert.equal(t.fill,b.fill);
        assert.equal(t.shape,c.shape);
        assert.equal(t.dots,b.dots);
        assert.equal((t.angle-c.angle+360)%360,(b.angle-a.angle+360)%360);
      } else {
        for (let i=0;i<3;i++) {
          const row = cells.slice(i*3,i*3+3);
          const col = [cells[i],cells[i+3],cells[i+6]];
          if (t.dots) {
            assert.equal(row[2].dots,row[0].dots+row[1].dots);
            assert.equal(new Set(row.map(c=>c.shape)).size,1);
          } else {
            for (const line of [row,col]) for (const prop of ["shape","fill"])
              assert.equal(new Set(line.map(c=>c[prop])).size,3);
          }
        }
      }
    } else if (f.kind === "series") {
      const [a,b,c] = f.steps;
      assert.equal(t.fill,b.fill);
      assert.equal((t.angle-c.angle+360)%360,(b.angle-a.angle+360)%360);
      for (const prop of ["sides","dots"]) if (a[prop]) assert.equal(t[prop],2*c[prop]-b[prop]);
      if (a.cornerDot !== undefined) assert.equal(t.cornerDot,(2*c.cornerDot-b.cornerDot+4)%4);
    } else {
      const {a,b,c} = f;
      assert.equal(t.shape,c.shape);
      assert.equal(t.fill,b.fill);
      assert.equal((t.angle-c.angle+360)%360,(b.angle-a.angle+360)%360);
      for (const prop of ["flipX","flipY"]) assert.equal(t[prop],b[prop]);
      for (const prop of ["sides","dots"]) if (a[prop]) assert.equal(t[prop],c[prop]+b[prop]-a[prop]);
      if (a.cornerDot !== undefined) assert.equal(t.cornerDot,(c.cornerDot+b.cornerDot-a.cornerDot+4)%4);
    }
  }
  if (q.procedural && !q.figuralPrompt && !q.sequence && (checkNumeric2026(q) || checkComparison(q))) return;
  if (q.subtopic === "Perbandingan Kuantitatif") {
    const [pct, base, ...rest] = q.prompt.match(/\d+/g).map(Number);
    const x = pct * base / 100;
    const y = q.prompt.includes("√") ? Math.sqrt(rest[0]) : q.prompt.includes("½") ? rest[0]/2 : rest[0]-4;
    const rules = {"X > 2Y":x>2*y, "Y < X ≤ 2Y":y<x && x<=2*y, "X = Y":x===y,
      "X < Y ≤ 2X":x<y && y<=2*x, "Y > 2X":y>2*x};
    for (const o of q.options) assert.equal(o.correct, rules[o.text]);
  }
  if (q.subtopic === "Perbandingan Tiga Besaran") {
    const [a,b,c] = q.prompt.match(/\d+(?:,\d+)?/g).slice(1).map(n=>Number(n.replace(",",".")));
    const values = {X:a/4,Y:2*b/3,Z:Math.sqrt(c)};
    assert.equal(key.text, Object.keys(values).sort((i,j)=>values[i]-values[j]).join(" < "));
  }
  if (q.procedural && !q.figuralPrompt && !q.sequence && !q.subtopic.startsWith("Perbandingan K") && !q.subtopic.startsWith("Perbandingan T")) {
    const [a,b,c,d,e] = q.prompt.replaceAll(".","").match(/\d+/g).map(Number);
    const fraction = {"¼":1/4,"¾":3/4,"⅖":2/5,"⅗":3/5}[q.prompt.match(/[¼¾⅖⅗]/)?.[0]];
    const result = {
      "Berhitung Cepat": fraction*a+b*c/100,
      "Operasi Campuran": Math.sqrt(a)+b/c*3,
      "Rata-rata Gabungan": (a+1)*c-a*b,
      "Kerja Bersama": a*b/(a+b),
      "Jarak & Kecepatan": a*(b+(c??0)/60),
      "Persentase & Diskon": a*(100-b)/100,
      "Perbandingan Berbalik Nilai": a*b/c,
      "Berhitung Aljabar": a*a-b*b,
      "Soal Cerita Rasio": c*b/(a+b),
      "Faktor Persekutuan": a*b-c*d, "Pembagian Pecahan": a*d*e/(b*c),
      "Sifat Pangkat": a**(b+d-Number(q.prompt.split("^").at(-1).replace(".",""))),
      "Operasi Balik": c/a-b, "Dua Tarif": (d-a*b)/(c-b), "Himpunan Peserta": b+c+d-a,
    }[q.subtopic];
    assert.equal(Number(key.text.replace(/\D/g,"")),result,q.prompt);
  }
  if (q.sequence) {
    const [a,b,c,d,e] = q.sequence;
    const expected = {"Deret Bertingkat": e+(e-d)+(e-d)-(d-c), "Deret Lompat": 2*d-b,
      "Deret Rekursif": d+e, "Deret Operasi Bergantian": e*b/a,
      "Deret Geometri":e*e/d, "Deret Selisih Kuadrat":e+(Math.sqrt(e-d)+1)**2,
      "Deret Selisih Berselang":e+Math.abs(e-d)+1, "Deret Kali Tambah":e+(e-d)*(c-b)/(b-a)};
    assert.equal(Number(key.text),expected[q.subtopic]);
  }
}

try {
  const all = bank.getAllStaticQuestions();
  assert.equal(new Set(all.map(q => q.id)).size, all.length);
  for (const [category, count, topics] of [["TWK",300,5],["TKP",300,6]]) {
    const qs = all.filter(q => q.category === category);
    assert.equal(qs.length,count);
    assert.equal(new Set(qs.map(q => q.prompt)).size,count);
    assert.equal(new Set(qs.map(q => q.subtopic)).size,topics);
    for (const topic of new Set(qs.map(q=>q.subtopic))) {
      assert.equal(qs.filter(q=>q.subtopic===topic).length,count/topics,topic);
    }
    const stored = await server.queryByIds(qs.map(q => q.id));
    assert.equal(stored.length,count);
    for (const q of stored) {
      assert.ok(q.prompt && q.explanation);
      assert.doesNotMatch(q.explanation,/\b(opsi|pilihan|jawaban) [A-E]\b/i);
      assert.equal(new Set(q.options.map(o => o.text.trim())).size,5);
      assert.equal(new Set(q.options.map(o => o.id)).size,5);
      assert.equal(bank.scoreAnswer(q,"").points,0);
      const points = q.options.map(o => bank.scoreAnswer(q,o.id).points).sort();
      assert.deepEqual(points,category === "TKP" ? [1,2,3,4,5] : [0,0,0,0,5]);
      if (category === "TKP") assert.deepEqual(q.options.map(o=>o.score).sort(),points);
    }
    const mode = category.toLowerCase();
    for (const drill of [bank.getDrillQuestions,server.getDrillQuestionsFromDb]) {
      const batch = await drill(mode);
      assert.equal(batch.length,5);
      assert.equal(new Set(batch.map(q=>q.subtopic)).size,5);
      const ids = batch.map(q=>q.id);
      const fresh = await server.getDrillQuestionsFromDb(mode,[],ids);
      assert.ok(fresh.every(q=>!ids.includes(q.id)));
    }
  }
  for (const generate of [bank.generateMiniTryout,server.generateMiniTryoutFromDb]) {
    for (let n=0; n<25; n++) {
      const qs = await generate();
      assert.equal(new Set(qs.map(q=>q.id)).size,22);
      const twk = qs.filter(q=>q.category==="TWK"), tkp = qs.filter(q=>q.category==="TKP");
      assert.equal(twk.length,6);
      assert.equal(tkp.length,9);
      assert.equal(new Set(twk.map(q=>q.subtopic)).size,5);
      assert.equal(new Set(tkp.map(q=>q.subtopic)).size,6);
      const empty = bank.evaluateTryout(qs,{});
      assert.equal(empty.totalScore,0);
      assert.deepEqual(empty.subtests.map(t=>t.passingGrade),[15,20,34]);
      const picks = Object.fromEntries(qs.map(q=>[q.id,q.options.find(o=>o.correct || o.score===5).id]));
      assert.equal(bank.evaluateTryout(qs,picks).totalScore,110);
    }
  }
  console.log("OK: 300 TWK, 300 TKP, 50 mini tryouts");
  const verbal = bank.getAllStaticQuestions().filter(q => q.category === "TIU" && q.subtopic !== "Analogi");
  assert.equal(verbal.length,200);
  verbal.forEach(validate);
  assert.deepEqual(Object.values(Object.groupBy(verbal,q=>q.subtopic)).map(qs=>qs.length).sort(),[66,67,67]);
  for (let i=0;i<1000;i++) {
    const nums = bank.numericSet(33), figs = bank.figuralSet(30);
    assert.equal(new Set(nums.map(q=>q.subtopic)).size,33);
    assert.equal(new Set(figs.map(q=>q.pattern)).size,30);
    assert.equal(new Set(figs.slice(0,3).map(q=>q.figuralPrompt.kind)).size,3);
    [...nums,...figs].forEach(validate);
  }
  for (const drill of [bank.getDrillQuestions,server.getDrillQuestionsFromDb]) {
    for (const [mode,size] of Object.entries({"tiu-verbal":5,"tiu-figural":5,"tiu-numerik":5,campuran:5,sprint:26})) {
      const qs = await drill(mode);
      assert.equal(qs.length,size);
      assert.equal(new Set(qs.map(q=>q.id)).size,size);
      const tiu = qs.filter(q=>q.category==="TIU");
      assert.ok(tiu.every(q=>q.subtopic!=="Analogi"));
      tiu.forEach(validate);
      if (mode==="tiu-verbal") assert.equal(new Set(qs.map(q=>q.subtopic)).size,3);
      if (mode==="tiu-figural") assert.equal(new Set(qs.map(q=>q.figuralPrompt.kind)).size,3);
    }
  }
  for (const generate of [bank.generateMiniTryout,server.generateMiniTryoutFromDb]) {
    const qs = await generate();
    assert.equal(qs.length,22);
    const tiu = qs.filter(q=>q.category==="TIU");
    assert.equal(tiu.length,7);
    assert.equal(new Set(tiu.filter(q=>q.figuralPrompt).map(q=>q.figuralPrompt.kind)).size,2);
    tiu.forEach(validate);
  }
  const old = await server.queryByIds(["tiu-verb-02"]);
  assert.equal(old[0].subtopic,"Analogi");
  const first = (await server.getDrillQuestionsFromDb("tiu-verbal")).map(q=>q.id);
  const second = await server.getDrillQuestionsFromDb("tiu-verbal",[],first);
  assert.ok(second.every(q=>!first.includes(q.id)));
  console.log("OK: 200 verbal, 63,000 generated questions, drills, tryout, Vault, exclusions");
} finally {
  getDb().close();
  rmSync(dir,{recursive:true,force:true});
}
