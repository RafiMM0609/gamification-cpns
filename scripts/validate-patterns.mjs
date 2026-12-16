import assert from "node:assert/strict";

// Reconstruct the answer from the rendered inputs rather than importing generator rules.
const ring = [0,1,2,5,8,7,6,3];
const indices = v => Array.from({length:9},(_,i)=>i).filter(i=>v & (1<<i));
const bits = list => list.reduce((n,i)=>n | (1<<i),0);
const asRows = v => Array.from({length:3},(_,r)=>[0,1,2].map(c=>Number(Boolean(v & (1<<(3*r+c))))));
const matrix = (v,fn) => bits(fn(asRows(v)).flat().flatMap((x,i)=>x?[i]:[]));
const transpose = rows => rows[0].map((_,c)=>rows.map(row=>row[c]));
const clockwise = v=>matrix(v,rows=>transpose(rows.reverse()));

export function checkPicture(q,t) {
  const f = q.figuralPrompt;
  const examples = f.steps ?? f.cells ?? [f.a,f.b,f.c];
  for (const s of [...examples,...q.options.map(o=>o.figural)]) {
    if (["grid","dial","wheel"].includes(s.shape)) assert.ok(Number.isInteger(s.mask) && s.mask>0 && s.mask<511);
    if (s.dots !== undefined) assert.ok(s.dots >=1 && s.dots <=4,q.explanation);
    if (s.shape === "polygon") assert.ok(s.sides >=3 && s.sides<=6);
  }
  if (!t.mask && !["exchange","complement","pointer"].includes(q.pattern)) return false;
  const n = q.pattern;
  if (f.kind==="series") {
    const seq = [...f.steps,t].map(s=>s.mask);
    const step = {accelerate:[0,1,3,6,10],leap:[0,1,3,4,6]};
    const fits = [];
    for (const direction of [-1,1]) for(let start=0;start<8;start++) {
      const at = k => ring[(start+direction*k+40)%8];
      const expected = seq.map((_,i)=>{
        if (n==="pulse") return bits([at(i),at(i+4),...(i%2?[4]:[])]);
        if (n==="counter") return bits([at(i),at(4-i)]);
        if (n==="growth") return bits(Array.from({length:i+1},(_,k)=>at(k)));
        if (n==="window") return bits([at(i),at(i+1),at(i+2)]);
        if (n==="erase") return 511-bits(Array.from({length:i+1},(_,k)=>at(3*k)));
        if (n==="leap") return bits([4,at(step[n][i])]);
        return bits([at(step[n][i])]);
      });
      if (expected.slice(0,4).every((x,i)=>x===seq[i])) fits.push(expected[4]);
    }
    assert.deepEqual([...new Set(fits)],[t.mask],n);
  } else if (f.kind==="analogy") {
    for(const [a,b] of [[f.a,f.b],[f.c,t]]) {
      switch(n) {
        case "exchange": assert.equal(a.sides,b.dots+2); assert.equal(a.dots+2,b.sides); break;
        case "complement": assert.equal(a.dots+b.dots,5); assert.equal(b.fill,f.b.fill); break;
        case "pointer": assert.equal(b.angle,[45,135,225,315][a.cornerDot]); assert.equal(b.cornerDot,a.cornerDot); break;
        case "quarter": assert.equal(b.mask,clockwise(a.mask)); break;
        case "roll": assert.equal(b.mask,matrix(a.mask,rows=>rows.map(([x,y,z])=>[z,x,y]))); break;
        case "transpose": assert.equal(b.mask,matrix(a.mask,transpose)); break;
        case "negative": assert.equal(b.mask,511-a.mask); break;
        default: assert.fail(n);
      }
    }
  } else {
    const cells=[...f.cells,t].map(s=>s.mask);
    for(let i=0;i<9;i+=3) {
      const [a,b,c]=cells.slice(i,i+3);
      if (n==="row-turn") {
        assert.equal(clockwise(a),b); assert.equal(clockwise(b),c);
      } else {
        const aSet=new Set(indices(a)), bSet=new Set(indices(b));
        const valid = {
          union:aSet.union(bSet), overlap:aSet.intersection(bSet),
          exclusive:aSet.symmetricDifference(bSet), remove:aSet.difference(bSet),
          partition:new Set(indices(511)).difference(aSet.union(bSet)),
        }[n];
        assert.equal(c,bits([...valid]),n);
      }
    }
  }
  return true;
}


export function checkComparison(q) {
  const [a,b,c,d,e,f] = q.prompt.match(/\d+/g).map(Number);
  const values = {
    "Laju Produksi":[a/b,c/d], "Luas Bangun":[a*b,c*d/2],
    "Bagian dari Jumlah":[a*c/b,d*f/e], "Potongan Berturut-turut":[a*(100-b)*(100-c)/10000,d],
    "Konversi Durasi":[60*a+b,c/60],
  }[q.subtopic];
  if (!values) return false;
  const [x,y] = values;
  for (const opt of q.options) {
    const gap=Number(opt.text.split(" ").at(-1));
    const diff=opt.text.includes("X − Y")?x-y:y-x;
    assert.equal(opt.correct,opt.text==="X = Y"?x===y:
      opt.text.includes("≤")?diff>0 && diff<=gap:diff>gap,q.prompt);
  }
  return true;
}

export function checkNumeric2026(q) {
  const nums = (s) => s.replaceAll(".", "").match(/\d+/g)?.map(Number) ?? [];
  switch (q.subtopic) {
    case "Kesetaraan Perkalian": {
      for (const opt of q.options) {
        const [a, b, c, d] = nums(opt.text);
        assert.equal(opt.correct, a * b === c * d, opt.text);
      }
      return true;
    }
    case "Kesetaraan Pembagian": {
      for (const opt of q.options) {
        const [a, b, c, d] = nums(opt.text);
        assert.equal(opt.correct, a * d === c * b, opt.text);
      }
      return true;
    }
    case "Kesetaraan Persentase": {
      for (const opt of q.options) {
        const [p1, h1, p2, h2] = nums(opt.text);
        assert.equal(opt.correct, p1 * h1 === p2 * h2, opt.text);
      }
      return true;
    }
    case "Kesetaraan Pecahan": {
      for (const opt of q.options) {
        const [n1, d1, m1, n2, d2, m2] = nums(opt.text);
        assert.equal(opt.correct, n1 * m1 * d2 === n2 * m2 * d1, opt.text);
      }
      return true;
    }
    case "Kesetaraan Selisih": {
      for (const opt of q.options) {
        const [a, b, c, d] = nums(opt.text);
        assert.equal(opt.correct, a - b === c - d, opt.text);
      }
      return true;
    }
    case "Evaluasi Hasil Perkalian": {
      const findMax = q.prompt.includes("paling besar");
      const vals = q.options.map((opt) => {
        const [a, b] = nums(opt.text);
        return { opt, val: a * b };
      });
      const target = findMax
        ? Math.max(...vals.map((v) => v.val))
        : Math.min(...vals.map((v) => v.val));
      assert.equal(vals.filter((v) => v.val === target).length, 1, q.prompt);
      for (const v of vals) assert.equal(v.opt.correct, v.val === target, v.opt.text);
      return true;
    }
    case "Evaluasi Harga Satuan": {
      const vals = q.options.map((opt) => {
        const [total, qty] = nums(opt.text);
        return { opt, total, qty };
      });
      let best = vals[0];
      for (const v of vals.slice(1)) {
        if (v.total * best.qty < best.total * v.qty) best = v;
      }
      const ties = vals.filter((v) => v.total * best.qty === best.total * v.qty);
      assert.equal(ties.length, 1, q.prompt);
      for (const v of vals) assert.equal(v.opt.correct, v === best, v.opt.text);
      return true;
    }
    default:
      return false;
  }
}

