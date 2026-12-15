import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

registerHooks({
  resolve(name, ctx, next) {
    if (name.startsWith("@/")) name = new URL("../src/" + name.slice(2) + ".ts", import.meta.url).href;
    if (ctx.parentURL?.endsWith(".ts") && name.startsWith("./") && !name.endsWith(".ts")) name += ".ts";
    return next(name, ctx);
  },
});
const dir = mkdtempSync(join(tmpdir(), "oyen-bank-"));
process.env.TURSO_DATABASE_URL = "file:" + join(dir, "test.db");
delete process.env.TURSO_AUTH_TOKEN;
delete process.env.DATABASE_AUTH_TOKEN;
const bank = await import("../src/lib/questions/index.ts");
const { ensureDbReady, seedQuestionsIfNeeded, getDb } = await import("../src/lib/server/db.ts");
const { encodeHistory, readHistory } = await import("../src/lib/questions/history.ts");
const { sanitizeProgressPayload } = await import("../src/lib/server/security.ts");
const server = await import("../src/lib/server/questions.ts");
const key = text => text.normalize("NFKC").replace(/\s+/g," ").trim().toLowerCase();

try {
  const db = await ensureDbReady();
  const seed = bank.getAllStaticQuestions();
  const live = seed.filter(q => q.category !== "TIU" || q.subtopic !== "Analogi");
  assert.equal(new Set(seed.map(q=>q.id)).size,seed.length);
  assert.equal(new Set(live.map(q=>key(q.prompt))).size,live.length);
  const stats = await server.getDbStats();
  assert.equal(stats.total,live.length);
  assert.deepEqual(stats.byCategory,{TWK:300,TIU:200,TKP:300});
  assert.equal(seed.length,809);
  const ids = live.map(q=>q.id);
  assert.deepEqual(sanitizeProgressPayload({seenIds:ids}).seenIds,ids);
  const seen = new URLSearchParams({seen:encodeHistory(ids)});
  assert.deepEqual(readHistory(seen),ids);
  assert.ok(seen.toString().length<4500);
  assert.deepEqual(readHistory(new URLSearchParams("excludeIds=twk-01,tkp-02")),["twk-01","tkp-02"]);
  console.log("Bank",stats, "static bytes", Buffer.byteLength(JSON.stringify(seed)), "history URL bytes",seen.toString().length);
  for(const cat of ["TWK","TKP","TIU"]) {
    const items = live.filter(q=>q.category===cat);
    const tally = {};
    const lengthRanks = [0,0,0,0,0];
    const optionGroups = new Set();
    for(const q of items) {
      tally[q.subtopic]=(tally[q.subtopic]??0)+1;
      const choices=q.options.map(o=>key(o.text));
      assert.equal(new Set(choices).size,5,q.id);
      assert.ok(choices.every(s=>s.length>0) && q.explanation.trim().length>10,q.id);
      optionGroups.add(choices.sort().join("|"));
      const answer=q.options.find(o=>o.correct||o.score===5);
      lengthRanks[q.options.filter(o=>o.text.length>answer.text.length).length]++;
    }
    if (cat==="TKP") {
      assert.equal(optionGroups.size,items.length);
      const longest = items.filter(q=>{
        const best=q.options.find(o=>o.score===5);
        return q.options.every(o=>o===best || o.text.length<best.text.length);
      });
      console.log("Strictly longest TKP option earns 5:", longest.length, "/",items.length);
    }
    console.log(cat,tally,"distinct option groups",optionGroups.size,"key rank by length",lengthRanks);
    const recent = await server.queryByCategory(cat,5,ids);
    assert.ok(recent.every(q=>!ids.slice(-5).includes(q.id)));
    for (const sample of [server.getDrillQuestionsFromDb,bank.getDrillQuestions]) {
      const history=[];
      for(let i=0;i<10;i++) {
        const batch=await sample(cat==="TIU"?"tiu-verbal":cat.toLowerCase(),[],history);
        if(items.length>=100) assert.ok(batch.every(q=>!history.includes(q.id)));
        history.push(...batch.map(q=>q.id));
      }
    }
  }
  // A later bad row must also roll back earlier chunks and the seed marker.
  const changed = seed.slice(0,101).map(q=>({...q,prompt:"invalid revision"}));
  changed[100].category="INVALID";
  await assert.rejects(seedQuestionsIfNeeded(db,changed,"bad_seed"));
  const [original] = await server.queryByIds([changed[0].id]);
  assert.equal(original.prompt,seed[0].prompt);
  assert.equal((await db.execute("SELECT * FROM migrations WHERE name='bad_seed'")).rows.length,0);
  await db.execute("UPDATE questions SET active=0 WHERE id='twk-01'");
  await seedQuestionsIfNeeded(db);
  assert.equal((await server.queryByIds(["twk-01"])).length,0);
  console.log("OK: history, sampling, rollback, reseed preserves inactive rows");
} finally {
  getDb().close();
  rmSync(dir,{recursive:true,force:true});
}
