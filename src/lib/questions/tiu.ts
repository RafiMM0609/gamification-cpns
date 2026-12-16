import type {
  FiguralFill,
  FiguralShape,
  FiguralSpec,
  Question,
} from "./types";

import { extraSeries, extraAnalogies, extraMatrices } from "./figural-patterns";
import { numeric, randInt, shuffle } from "./generator-utils";
import { arithmetic2026 } from "./numeric-2026";
import { extraArithmetic, extraComparisons, extraSequences, extraStories } from "./numeric-patterns";

/**
 * 1. Procedural TIU Numerik: 2-level arithmetic sequence (Deret Bertingkat)
 */
export function generateDeretQuestion(seedIdx = 0): Question {
  const start = randInt(3, 14);
  const d0 = randInt(2, 6);
  const step = randInt(2, 4);
  const seq = [start];
  const diffs: number[] = [];

  for (let i = 0; i < 5; i++) {
    const d = d0 + i * step;
    diffs.push(d);
    seq.push(seq[seq.length - 1] + d);
  }

  const shown = seq.slice(0, 5);
  const answer = seq[5];

  const cands = new Set<number>([answer]);
  for (const off of [-step, step, -2, 2, -1, 1, step * 2, -step - 1]) {
    if (cands.size >= 5) break;
    if (answer + off > shown[4]) cands.add(answer + off);
  }
  while (cands.size < 5) cands.add(answer + cands.size + 3);

  return {
    id: `tiu-num-deret-${Date.now()}-${seedIdx}-${Math.random().toString(36).slice(2, 6)}`,
    category: "TIU",
    subtopic: "Deret Bertingkat",
    sourceTag: "Generator Numerik",
    procedural: true,
    prompt: "Tentukan angka yang tepat untuk melengkapi pola deret bertingkat berikut:",
    sequence: shown,
    options: shuffle(Array.from(cands)).map((val, i) => ({
      id: String.fromCharCode(97 + i),
      text: String(val),
      correct: val === answer,
    })),
    explanation: `Pola selisih bertingkat: +${diffs[0]}, +${diffs[1]}, +${diffs[2]}, +${diffs[3]} (selisih selalu bertambah +${step}). Maka selisih berikutnya +${diffs[4]}, sehingga ${shown[4]} + ${diffs[4]} = ${answer}.`,
  };
}

/**
 * 2. Procedural TIU Numerik: Alternating 2-series (Deret Lompat)
 */
export function generateDeretLompatQuestion(seedIdx = 0): Question {
  const a0 = randInt(4, 15);
  const da = randInt(3, 7);
  const b0 = randInt(20, 40);
  const db = randInt(2, 6);
  // Pattern: a0, b0, a0+da, b0-db, a0+2da, ? -> b0-2db
  const shown = [a0, b0, a0 + da, b0 - db, a0 + 2 * da];
  const answer = b0 - 2 * db;

  const cands = new Set<number>([answer]);
  for (const off of [-db, db, -2, 2, -1, 1, 3, -3]) {
    if (cands.size >= 5) break;
    if (answer + off > 0) cands.add(answer + off);
  }
  while (cands.size < 5) cands.add(answer + cands.size + 4);

  return {
    id: `tiu-num-lompat-${Date.now()}-${seedIdx}-${Math.random().toString(36).slice(2, 6)}`,
    category: "TIU",
    subtopic: "Deret Lompat",
    sourceTag: "Generator Numerik",
    procedural: true,
    prompt: "Perhatikan pola deret dua larik berikut, lalu tentukan angka selanjutnya:",
    sequence: shown,
    options: shuffle(Array.from(cands)).map((val, i) => ({
      id: String.fromCharCode(97 + i),
      text: String(val),
      correct: val === answer,
    })),
    explanation: `Pola lompat 1 angka: larik ganjil selalu +${da} (${a0}, ${a0 + da}, ${a0 + 2 * da}), sedangkan larik genap selalu -${db} (${b0}, ${b0 - db}, maka berikutnya ${b0 - db} - ${db} = ${answer}).`,
  };
}

/**
 * 3. Procedural TIU Numerik: Speed / Distance / Time
 */
export function generateHitungCepatQuestion(seedIdx = 0): Question {
  const speed = randInt(4, 9) * 10;
  const hours = randInt(2, 4);
  const half = Math.random() > 0.5 ? 0.5 : 0;
  const totalTime = hours + half;
  const distance = speed * totalTime;

  const cands = new Set<number>([distance]);
  for (const off of [-20, 20, -10, 10, 30, -30, 15]) {
    if (cands.size >= 5) break;
    if (distance + off > 0) cands.add(distance + off);
  }

  const timeLabel = half === 0.5 ? `${hours} jam 30 menit` : `${hours} jam`;

  return {
    id: `tiu-num-jarak-${Date.now()}-${seedIdx}-${Math.random().toString(36).slice(2, 6)}`,
    category: "TIU",
    subtopic: "Jarak & Kecepatan",
    sourceTag: "Generator Numerik",
    procedural: true,
    prompt: `Sebuah kendaraan dinas melaju dengan kecepatan rata-rata ${speed} km/jam selama ${timeLabel} tanpa berhenti. Berapa total jarak yang ditempuh?`,
    options: shuffle(Array.from(cands)).map((v, i) => ({
      id: String.fromCharCode(97 + i),
      text: `${v} km`,
      correct: v === distance,
    })),
    explanation: `Rumus jarak = kecepatan × waktu. ${speed} km/jam × ${totalTime} jam = ${distance} km.`,
  };
}

/**
 * 4. Procedural TIU Numerik: Percentage & Discount (Persentase)
 */
export function generatePersentaseQuestion(seedIdx = 0): Question {
  const basePrice = randInt(4, 12) * 50000; // 200.000 .. 600.000
  const discPct = [10, 15, 20, 25][randInt(0, 3)];
  const discount = (basePrice * discPct) / 100;
  const finalPrice = basePrice - discount;

  const cands = new Set<number>([finalPrice]);
  for (const off of [-25000, 25000, -50000, 50000, -10000, 10000]) {
    if (cands.size >= 5) break;
    if (finalPrice + off > 0 && finalPrice + off < basePrice) {
      cands.add(finalPrice + off);
    }
  }
  while (cands.size < 5) cands.add(finalPrice + cands.size * 15000);

  const fmt = (n: number) => `Rp${n.toLocaleString("id-ID")}`;

  return {
    id: `tiu-num-persen-${Date.now()}-${seedIdx}-${Math.random().toString(36).slice(2, 6)}`,
    category: "TIU",
    subtopic: "Persentase & Diskon",
    sourceTag: "Generator Numerik",
    procedural: true,
    prompt: `Sebuah paket buku persiapan CPNS seharga ${fmt(basePrice)} mendapat potongan diskon ${discPct}%. Berapa harga yang harus dibayar?`,
    options: shuffle(Array.from(cands)).map((v, i) => ({
      id: String.fromCharCode(97 + i),
      text: fmt(v),
      correct: v === finalPrice,
    })),
    explanation: `Besar diskon = ${discPct}% × ${fmt(basePrice)} = ${fmt(discount)}. Harga bayar = ${fmt(basePrice)} − ${fmt(discount)} = ${fmt(finalPrice)}.`,
  };
}

/**
 * 5. Procedural TIU Numerik: Inverse Proportion (Perbandingan Berbalik Nilai)
 */
export function generatePerbandinganQuestion(seedIdx = 0): Question {
  // Choose clean integer triples: workers1 * days1 = workers2 * days2
  const triples: [number, number, number, number][] = [
    [6, 12, 9, 8],
    [8, 15, 10, 12],
    [10, 18, 15, 12],
    [12, 10, 15, 8],
    [9, 16, 12, 12],
    [6, 20, 10, 12],
  ];
  const [w1, d1, w2, d2] = triples[randInt(0, triples.length - 1)];

  const cands = new Set<number>([d2]);
  for (const off of [-2, 2, -1, 1, 3, -3, 4]) {
    if (cands.size >= 5) break;
    if (d2 + off > 0) cands.add(d2 + off);
  }

  return {
    id: `tiu-num-banding-${Date.now()}-${seedIdx}-${Math.random().toString(36).slice(2, 6)}`,
    category: "TIU",
    subtopic: "Perbandingan Berbalik Nilai",
    sourceTag: "Generator Numerik",
    procedural: true,
    prompt: `Sebuah proyek arsip digital dapat diselesaikan oleh ${w1} orang pegawai dalam waktu ${d1} hari. Jika dikerjakan oleh ${w2} orang dengan kecepatan kerja yang sama, berapa hari proyek tersebut selesai?`,
    options: shuffle(Array.from(cands)).map((v, i) => ({
      id: String.fromCharCode(97 + i),
      text: `${v} hari`,
      correct: v === d2,
    })),
    explanation: `Ini perbandingan berbalik nilai (makin banyak orang, makin cepat selesai): ${w1} × ${d1} = ${w2} × t → t = ${w1 * d1} / ${w2} = ${d2} hari.`,
  };
}

/**
 * 6. Procedural TIU Numerik: Perbandingan Kuantitatif (X vs Y)
 */
export function generateKuantitatifQuestion(seedIdx = 0): Question {
  const mode = randInt(0, 2); // 0: X > Y, 1: X < Y, 2: X = Y
  const base = randInt(2, 6) * 10; // 20..60
  const pct = [20, 25, 40, 50][randInt(0, 3)];
  const xVal = (pct / 100) * (base * 2); // clean integer

  let yVal = xVal;
  if (mode === 0) {
    const diff = randInt(2, 8);
    yVal = Math.max(2, xVal - diff);
  } else if (mode === 1) {
    const diff = randInt(2, xVal + 5);
    yVal = xVal + diff;
  }

  const yExpr = shuffle([`${yVal + 4} − 4`, `½ × ${yVal * 2}`, `√${yVal*yVal}`])[0];
  const answers = ["X > 2Y", "Y < X ≤ 2Y", "X = Y", "X < Y ≤ 2X", "Y > 2X"];
  const relation = answers[xVal > 2*yVal ? 0 : xVal > yVal ? 1 : xVal === yVal ? 2 : yVal <= 2*xVal ? 3 : 4];

  return {
    id: `tiu-num-kuant-${Date.now()}-${seedIdx}-${Math.random().toString(36).slice(2, 6)}`,
    category: "TIU",
    subtopic: "Perbandingan Kuantitatif",
    sourceTag: "Generator Numerik",
    procedural: true,
    prompt: `Diketahui X = ${pct}% dari ${base * 2}, dan Y = ${yExpr}. Hubungan yang tepat antara X dan Y adalah...`,
    options: shuffle(answers).map((text, i) => ({
      id: String.fromCharCode(97 + i),
      text,
      correct: text === relation,
    })),
    explanation: `Hitung masing-masing: X = ${pct}% × ${base * 2} = ${xVal}, sedangkan Y = ${yVal}. Dengan 2X = ${2*xVal} dan 2Y = ${2*yVal}, diperoleh ${relation}.`,
  };
}

/**
 * 7. Procedural TIU Numerik: Berhitung Cepat (Pecahan + Persentase)
 */
export function generateBerhitungCepatQuestion(seedIdx = 0): Question {
  const fracOpts: [string, number, number][] = [
    ["¼", 1, 4],
    ["¾", 3, 4],
    ["⅖", 2, 5],
    ["⅗", 3, 5],
  ];
  const [label, num, den] = fracOpts[randInt(0, fracOpts.length - 1)];
  const mult = randInt(3, 9) * den * 2; // guarantees clean integer
  const part1 = (num * mult) / den;

  const pct = [10, 20, 25, 50][randInt(0, 3)];
  const m2 = randInt(2, 6) * 20;
  const part2 = (pct * m2) / 100;
  const ans = part1 + part2;

  const cands = new Set<number>([ans]);
  for (const off of [-4, 4, -2, 2, -6, 6, 8, -8]) {
    if (cands.size >= 5) break;
    if (ans + off > 0) cands.add(ans + off);
  }
  while (cands.size < 5) cands.add(ans + cands.size * 3);

  return {
    id: `tiu-num-hitung-${Date.now()}-${seedIdx}-${Math.random().toString(36).slice(2, 6)}`,
    category: "TIU",
    subtopic: "Berhitung Cepat",
    sourceTag: "Generator Numerik",
    procedural: true,
    prompt: `Hasil dari (${label} × ${mult}) + (${pct}% × ${m2}) adalah...`,
    options: shuffle(Array.from(cands)).map((v, i) => ({
      id: String.fromCharCode(97 + i),
      text: String(v),
      correct: v === ans,
    })),
    explanation: `Hitung tiap bagian: ${label} × ${mult} = ${part1}, dan ${pct}% × ${m2} = ${part2}. Jumlahkan: ${part1} + ${part2} = ${ans}.`,
  };
}

/**
 * 8. Procedural TIU Numerik: Trik Aljabar Cepat (a² - b²) — classic CPNS!
 */
export function generateAljabarKuadratQuestion(seedIdx = 0): Question {
  const sum = randInt(4, 10) * 10; // 40..100 (even)
  const diff = [2, 4, 6, 8][randInt(0, 3)]; // even
  const a = (sum + diff) / 2;
  const b = (sum - diff) / 2;
  const ans = a * a - b * b; // = sum * diff

  const cands = new Set<number>([ans]);
  for (const off of [-20, 20, -10, 10, -40, 40, -diff, diff]) {
    if (cands.size >= 5) break;
    if (ans + off > 0) cands.add(ans + off);
  }
  while (cands.size < 5) cands.add(ans + cands.size * 12);

  return {
    id: `tiu-num-kuadrat-${Date.now()}-${seedIdx}-${Math.random().toString(36).slice(2, 6)}`,
    category: "TIU",
    subtopic: "Berhitung Aljabar",
    sourceTag: "Generator Numerik",
    procedural: true,
    prompt: `Nilai dari ${a}² − ${b}² adalah...`,
    options: shuffle(Array.from(cands)).map((v, i) => ({
      id: String.fromCharCode(97 + i),
      text: String(v),
      correct: v === ans,
    })),
    explanation: `Gunakan trik selisih kuadrat a² − b² = (a + b)(a − b). Maka (${a} + ${b}) × (${a} − ${b}) = ${sum} × ${diff} = ${ans}.`,
  };
}

/**
 * 9. Procedural TIU Numerik: Soal Cerita Rasio Umur (A : B = m : n)
 */
export function generateRasioUmurQuestion(seedIdx = 0): Question {
  const ratios: [number, number][] = [
    [2, 3],
    [3, 4],
    [3, 5],
    [2, 5],
    [4, 5],
  ];
  const [m, n] = ratios[randInt(0, ratios.length - 1)];
  const k = randInt(4, 9);
  const total = (m + n) * k;
  const ans = n * k; // umur Doni

  const cands = new Set<number>([ans]);
  for (const off of [-k, k, -2, 2, -4, 4, 6, -6]) {
    if (cands.size >= 5) break;
    if (ans + off > 0 && ans + off < total) cands.add(ans + off);
  }
  while (cands.size < 5) cands.add(ans + cands.size * 3);

  return {
    id: `tiu-num-rasio-${Date.now()}-${seedIdx}-${Math.random().toString(36).slice(2, 6)}`,
    category: "TIU",
    subtopic: "Soal Cerita Rasio",
    sourceTag: "Generator Numerik",
    procedural: true,
    prompt: `Perbandingan usia Rina dan Doni adalah ${m} : ${n}. Jika jumlah usia mereka berdua adalah ${total} tahun, berapakah usia Doni?`,
    options: shuffle(Array.from(cands)).map((v, i) => ({
      id: String.fromCharCode(97 + i),
      text: `${v} tahun`,
      correct: v === ans,
    })),
    explanation: `Total bagian rasio = ${m} + ${n} = ${m + n}. Usia Doni = (${n} / ${m + n}) × ${total} = ${ans} tahun.`,
  };
}

function mixedSequence(): Question {
  const factor = randInt(2, 3);
  const add = randInt(1, 5);
  const seq = [randInt(4, 10)];
  for (let i = 0; i < 5; i++) seq.push(i % 2 ? seq[i] + add : seq[i] * factor);
  return numeric("Deret Operasi Bergantian", "Lengkapi deret berikut.", seq[5],
    `Operasi bergantian ×${factor} dan +${add}. Setelah penjumlahan, hitung ${seq[4]} × ${factor} = ${seq[5]}.`, seq.slice(0, 5));
}

function sumSequence(): Question {
  const seq = [randInt(2, 6), randInt(7, 12)];
  for (let i = 2; i <= 5; i++) seq.push(seq[i-1] + seq[i-2]);
  return numeric("Deret Rekursif", "Lengkapi deret berikut.", seq[5],
    `Sejak suku ketiga, jumlahkan dua suku sebelumnya. Jadi ${seq[3]} + ${seq[4]} = ${seq[5]}.`, seq.slice(0, 5));
}

function average(): Question {
  const count = randInt(4, 9), mean = randInt(60, 78), rise = randInt(1, 2);
  const answer = mean + (count + 1) * rise;
  return numeric("Rata-rata Gabungan",
    `Rata-rata nilai ${count} peserta adalah ${mean}. Setelah nilai satu peserta lagi dimasukkan, rata-ratanya menjadi ${mean + rise}. Berapa nilai peserta tambahan itu?`,
    answer, `Kurangi jumlah nilai baru dengan jumlah lama. (${count+1} × ${mean+rise}) − (${count} × ${mean}) = ${answer}.`);
}

function jointWork(): Question {
  const k = randInt(3, 9);
  return numeric("Kerja Bersama",
    `Untuk mendigitalkan satu koleksi, mesin A perlu ${3*k} jam dan mesin B perlu ${6*k} jam jika bekerja sendiri. Keduanya bekerja serentak dengan laju tetap pada bagian terpisah. Berapa jam hingga selesai?`,
    2*k, `Dalam satu jam keduanya menyelesaikan 1/${3*k} + 1/${6*k} = 3/${6*k} koleksi. Waktu yang diperlukan ${6*k} ÷ 3 = ${2*k} jam.`);
}

function operations(): Question {
  const a = randInt(6, 16), b = randInt(3, 9), c = randInt(2, 6);
  return numeric("Operasi Campuran", `Hitung √${a*a} + ${b*c} ÷ ${c} × 3.`, a + b*3,
    `Akar kuadratnya ${a}. Kerjakan pembagian dan perkalian dari kiri ke kanan, lalu jumlahkan. ${a} + ${b} × 3 = ${a+b*3}.`);
}

function compareThree(): Question {
  const n = randInt(10, 35);
  const [x,y,z] = shuffle([n, n+1, n+randInt(2, 5)]);
  const labels = ["X","Y","Z"].sort((a,b) => [x,y,z]["XYZ".indexOf(a)] - [x,y,z]["XYZ".indexOf(b)]);
  const answer = labels.join(" < ");
  const wrong = shuffle(["XYZ","XZY","YXZ","YZX","ZXY","ZYX"].map(s => s.split("").join(" < ")).filter(s => s !== answer));
  return {
    id: `tiu-num-three-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    category: "TIU", sourceTag: "Latihan numerik", procedural: true,
    subtopic: "Perbandingan Tiga Besaran",
    prompt: `X = 25% dari ${4*x}, Y = ⅔ × ${(3*y/2).toLocaleString("id-ID")}, dan Z = √${z*z}. Urutan yang benar adalah …`,
    explanation: `X = ${x}, Y = ${y}, Z = ${z}. Dari kecil ke besar diperoleh ${answer}.`,
    options: shuffle([answer, ...wrong.slice(0,4)]).map((text,i) => ({id:"abcde"[i], text, correct:text === answer})),
  };
}

type Generator = (index: number) => Question;

// One different template per slot. First round covers distinct competencies.
function sample(groups: Generator[][], count: number): Question[] {
  const pools = groups.map(group => shuffle(group));
  const result: Question[] = [];
  while (result.length < count) {
    const available = pools.filter(pool => pool.length);
    if (!available.length) throw new RangeError("Jumlah soal melebihi variasi yang tersedia");
    for (const pool of shuffle(available)) {
      result.push(pool.pop()!(result.length));
      if (result.length === count) break;
    }
  }
  return result;
}

export function numericSet(count: number): Question[] {
  return sample([
    [generateDeretQuestion, generateDeretLompatQuestion, mixedSequence, sumSequence, ...extraSequences],
    // Berhitung rebalanced: 70% SKD 2026 5-option evaluation style (7) + 30% classic direct compute (3)
    [...arithmetic2026, generateBerhitungCepatQuestion, generateAljabarKuadratQuestion, extraArithmetic[0]],
    [generateKuantitatifQuestion, compareThree, ...extraComparisons],
    [generateHitungCepatQuestion, generatePersentaseQuestion, generatePerbandinganQuestion,
      generateRasioUmurQuestion, average, jointWork, ...extraStories],
  ], count);
}

export function generateRandomNumerikQuestion(_seedIdx = 0): Question {
  return numericSet(1)[0];
}

/**
 * 6A. Procedural TIU Figural: Multi-Rule Series (Rotasi + Orbit Titik + Inversi Isi)
 */
export function generateFiguralSeriesQuestion(seedIdx = 0): Question {
  const cw = Math.random() > 0.5;
  const rotStep = cw ? 90 : -90;
  const startAngle = [0, 90, 180, 270][randInt(0, 3)];
  const startFill: FiguralFill = Math.random() > 0.5 ? "solid" : "empty";
  const altFill: FiguralFill = startFill === "solid" ? "empty" : "solid";
  const startCorner = randInt(0, 3);
  const shape: FiguralShape = Math.random() > 0.5 ? "flag" : "arrow";

  const cornerAt = (step: number): 0 | 1 | 2 | 3 =>
    (((startCorner + (cw ? step : -step)) % 4) + 4) % 4 as 0 | 1 | 2 | 3;

  const steps: FiguralSpec[] = [0, 1, 2].map((i) => ({
    shape,
    angle: (((startAngle + i * rotStep) % 360) + 360) % 360,
    fill: i % 2 === 0 ? startFill : altFill,
    cornerDot: cornerAt(i),
  }));

  const target: FiguralSpec = {
    shape,
    angle: (((startAngle + 3 * rotStep) % 360) + 360) % 360,
    fill: altFill,
    cornerDot: cornerAt(3),
  };

  const rawOptions = [
    { figural: target, correct: true },
    { figural: { ...target, angle: (target.angle + 90) % 360 }, correct: false },
    { figural: { ...target, angle: (target.angle + 180) % 360 }, correct: false },
    { figural: { ...target, cornerDot: cornerAt(2) }, correct: false },
    { figural: { ...target, fill: startFill }, correct: false },
  ];

  return {
    id: `tiu-fig-ser-${Date.now()}-${seedIdx}-${Math.random().toString(36).slice(2, 6)}`,
    category: "TIU",
    subtopic: "Serial Figural",
    sourceTag: "Generator Figural SVG",
    procedural: true,
    prompt: "Pilih gambar yang tepat untuk melanjutkan pola serial berikut:",
    pattern: "orbit",
    figuralPrompt: { kind: "series", steps },
    options: shuffle(rawOptions).map((opt, i) => ({
      id: String.fromCharCode(97 + i),
      figural: opt.figural,
      correct: opt.correct,
    })),
    explanation: `Ada 3 pola bersamaan: (1) Bentuk berputar 90° ${cw ? "searah" : "berlawanan arah"} jarum jam; (2) Titik sudut oranye mengorbit 1 sudut ${cw ? "searah" : "berlawanan arah"} jarum jam; (3) Isian bergantian ${startFill === "solid" ? "terisi → kosong → terisi → kosong" : "kosong → terisi → kosong → terisi"}.`,
  };
}

/**
 * 6B. Procedural TIU Figural: Analogy (A -> B :: C -> ?)
 */
export function generateFiguralAnalogyQuestion(seedIdx = 0): Question {
  const s1 = randInt(3, 4); // 3->4 or 4->5
  const s2 = s1 === 3 ? 5 : 3; // 5->6 or 3->4
  const fillStart: FiguralFill = Math.random() > 0.5 ? "empty" : "solid";
  const fillEnd: FiguralFill = fillStart === "empty" ? "solid" : "empty";
  const c1 = randInt(0, 3) as 0 | 1 | 2 | 3;
  const c2 = ((c1 + 2) % 4) as 0 | 1 | 2 | 3;

  const a: FiguralSpec = { shape: "polygon", sides: s1, angle: 0, fill: fillStart, cornerDot: c1 };
  const b: FiguralSpec = { shape: "polygon", sides: s1 + 1, angle: 0, fill: fillEnd, cornerDot: ((c1 + 1) % 4) as 0 | 1 | 2 | 3 };
  const c: FiguralSpec = { shape: "polygon", sides: s2, angle: 0, fill: fillStart, cornerDot: c2 };
  const target: FiguralSpec = { shape: "polygon", sides: s2 + 1, angle: 0, fill: fillEnd, cornerDot: ((c2 + 1) % 4) as 0 | 1 | 2 | 3 };

  const rawOptions = [
    { figural: target, correct: true },
    { figural: { ...target, sides: s2 }, correct: false },
    { figural: { ...target, fill: fillStart }, correct: false },
    { figural: { ...target, fill: "striped" as FiguralFill }, correct: false },
    { figural: { ...target, cornerDot: ((c2 + 2) % 4) as 0 | 1 | 2 | 3 }, correct: false },
  ];

  return {
    id: `tiu-fig-ana-${Date.now()}-${seedIdx}-${Math.random().toString(36).slice(2, 6)}`,
    category: "TIU",
    subtopic: "Analogi Figural",
    sourceTag: "Generator Figural SVG",
    procedural: true,
    prompt: "Tentukan gambar yang memiliki hubungan logis yang sama dengan pasangan pertama:",
    pattern: "sides",
    figuralPrompt: { kind: "analogy", a, b, c },
    options: shuffle(rawOptions).map((opt, i) => ({
      id: String.fromCharCode(97 + i),
      figural: opt.figural,
      correct: opt.correct,
    })),
    explanation: `Hubungan A → B adalah: (1) Jumlah sisi bangun bertambah +1 (${s1} → ${s1 + 1}, maka ${s2} → ${s2 + 1}); (2) Warna isian dibalik (${fillStart === "empty" ? "kosong → terisi" : "terisi → kosong"}); (3) Titik sudut bergeser 1 langkah searah jarum jam.`,
  };
}

/**
 * 6D. Procedural TIU Figural: 3x3 Raven Matrix (Latin Square Shape x Fill)
 */
export function generateFiguralMatrixQuestion(seedIdx = 0): Question {
  const shapes = shuffle<FiguralShape>(["circle", "triangle", "square"]);
  const fills = shuffle<FiguralFill>(["empty", "striped", "solid"]);

  const cells: FiguralSpec[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (r === 2 && c === 2) continue;
      cells.push({
        shape: shapes[(r + c) % 3],
        fill: fills[(r + 2 * c) % 3],
        angle: 0,
      });
    }
  }

  const target: FiguralSpec = {
    shape: shapes[(2 + 2) % 3],
    fill: fills[(2 + 4) % 3],
    angle: 0,
  };

  const allCombos: FiguralSpec[] = [];
  for (const s of shapes) {
    for (const f of fills) {
      if (s === target.shape && f === target.fill) continue;
      allCombos.push({ shape: s, fill: f, angle: 0 });
    }
  }

  const distractors = shuffle(allCombos).slice(0, 4);
  const rawOptions = [
    { figural: target, correct: true },
    ...distractors.map((d) => ({ figural: d, correct: false })),
  ];

  const shapeLabel: Record<string, string> = {
    circle: "lingkaran",
    triangle: "segitiga",
    square: "persegi",
  };
  const fillLabel: Record<string, string> = {
    empty: "kosong",
    striped: "arsir garis",
    solid: "terisi penuh",
  };

  return {
    id: `tiu-fig-mat-${Date.now()}-${seedIdx}-${Math.random().toString(36).slice(2, 6)}`,
    category: "TIU",
    subtopic: "Matriks 3×3",
    sourceTag: "Generator Figural SVG",
    procedural: true,
    prompt: "Lengkapi sel kosong (?) pada matriks 3×3 berdasarkan pola baris dan kolom:",
    pattern: "latin",
    figuralPrompt: { kind: "matrix", cells },
    options: shuffle(rawOptions).map((opt, i) => ({
      id: String.fromCharCode(97 + i),
      figural: opt.figural,
      correct: opt.correct,
    })),
    explanation: `Setiap baris dan setiap kolom selalu memuat tepat 1 lingkaran, 1 segitiga, dan 1 persegi, serta tepat 1 isian kosong, 1 arsir, dan 1 terisi penuh. Maka sel pojok kanan bawah yang hilang adalah ${shapeLabel[target.shape]} (${fillLabel[target.fill ?? "empty"]}).`,
  };
}

/**
 * 6D-2. Procedural TIU Figural: 2x2 Matrix (Rotation + Fill Inversion across rows/cols)
 */
export function generateFiguralMatrix2x2Question(seedIdx = 0): Question {
  const shape: FiguralShape = Math.random() > 0.5 ? "flag" : "arrow";
  const f1: FiguralFill = Math.random() > 0.5 ? "empty" : "solid";
  const f2: FiguralFill = f1 === "empty" ? "solid" : "empty";
  const startAngle = [0, 90][randInt(0, 1)];

  // Row 0: (angle, f1) -> (angle+90, f2)
  // Row 1: (angle+180, f1) -> (angle+270, f2)
  const cells: FiguralSpec[] = [
    { shape, angle: startAngle, fill: f1 },
    { shape, angle: (startAngle + 90) % 360, fill: f2 },
    { shape, angle: (startAngle + 180) % 360, fill: f1 },
  ];
  const target: FiguralSpec = {
    shape,
    angle: (startAngle + 270) % 360,
    fill: f2,
  };

  const rawOptions = [
    { figural: target, correct: true },
    { figural: { shape, angle: (startAngle + 270) % 360, fill: f1 }, correct: false },
    { figural: { shape, angle: (startAngle + 90) % 360, fill: f2 }, correct: false },
    { figural: { shape, angle: startAngle, fill: f2 }, correct: false },
    { figural: { shape, angle: (startAngle + 270) % 360, fill: "striped" as FiguralFill }, correct: false },
  ];

  return {
    id: `tiu-fig-mat2-${Date.now()}-${seedIdx}-${Math.random().toString(36).slice(2, 6)}`,
    category: "TIU",
    subtopic: "Matriks 2×2",
    sourceTag: "Generator Figural SVG",
    procedural: true,
    prompt: "Lengkapi sel kosong (?) pada matriks 2×2 berikut:",
    pattern: "turn-fill",
    figuralPrompt: { kind: "matrix", cells, cols: 2 },
    options: shuffle(rawOptions).map((opt, i) => ({
      id: String.fromCharCode(97 + i),
      figural: opt.figural,
      correct: opt.correct,
    })),
    explanation: `Pada setiap baris, dari kolom kiri ke kanan bentuk berputar +90° searah jarum jam dan warna isiannya dibalik (${f1 === "empty" ? "kosong → terisi" : "terisi → kosong"}).`,
  };
}

function visual(pattern: string, prompt: NonNullable<Question["figuralPrompt"]>, target: FiguralSpec,
  changes: Partial<FiguralSpec>[], explanation: string): Question {
  const [subtopic, instruction] = prompt.kind === "series"
    ? ["Serial Figural", "Gambar mana yang melanjutkan deret?"]
    : prompt.kind === "analogy"
      ? ["Analogi Figural", "Terapkan perubahan pasangan pertama pada gambar ketiga."]
      : [prompt.kind === "matrix" && prompt.cols === 2 ? "Matriks 2×2" : "Matriks 3×3",
        "Lengkapi sel kosong berdasarkan pola baris dan kolom."];
  return {
    id: `tiu-fig-var-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    category: "TIU", sourceTag: "Latihan figural", procedural: true,
    pattern, subtopic, prompt: instruction, figuralPrompt: prompt, explanation,
    options: shuffle([target, ...changes.map(change => ({...target, ...change}))])
      .map((figural, i) => ({id:"abcde"[i], figural, correct:figural === target})),
  };
}

function countSeries(): Question {
  const shape = shuffle<FiguralShape>(["flag", "lshape", "triangle"])[0];
  const up = Math.random() < 0.5;
  const start = randInt(0,3)*90;
  const at = (i: number): FiguralSpec => ({
    shape, angle: (start + 180*i) % 360, dots: up ? i+1 : 4-i,
  });
  const target = at(3);
  return visual("count-turn", {kind:"series", steps:[at(0),at(1),at(2)]}, target,
    [{angle:start}, {dots:at(2).dots}, {dots:at(1).dots}, {angle:start, dots:at(2).dots}],
    `Bentuk berputar setengah putaran tiap langkah. Jumlah titik ${up ? "bertambah" : "berkurang"} satu, sehingga gambar berikutnya searah gambar kedua dengan ${target.dots} titik.`);
}

function polygonSeries(): Question {
  const up = Math.random() < 0.5;
  const fills = shuffle<FiguralFill>(["empty","solid","striped"]);
  const at = (i:number): FiguralSpec => ({
    shape:"polygon", angle:0, sides:up ? i+3 : 6-i, fill:fills[i%2],
  });
  return visual("polygon", {kind:"series", steps:[at(0),at(1),at(2)]}, at(3),
    [{fill:fills[0]}, {sides:at(2).sides}, {sides:at(1).sides}, {fill:fills[2]}],
    `Jumlah sisi ${up ? "naik" : "turun"} satu setiap langkah hingga ${at(3).sides}. Isian berselang-seling sehingga sama dengan gambar kedua.`);
}

function mirrorAnalogy(): Question {
  const flipX = Math.random() < 0.5;
  const reflection = {flipX, flipY:!flipX};
  const [first,second] = shuffle<FiguralShape>(["flag","lshape"]);
  const fill = shuffle<FiguralFill>(["empty","solid","striped"])[0];
  const a = {shape:first,angle:0,fill};
  const c = {shape:second,angle:0,fill};
  return visual("mirror", {kind:"analogy",a,b:{...a,...reflection},c}, {...c,...reflection},
    [{flipX:!flipX,flipY:flipX}, ...[90,180,270].map(angle => ({angle,flipX:false,flipY:false}))],
    `Pasangan pertama dicerminkan terhadap garis ${flipX ? "vertikal sehingga kiri dan kanan bertukar" : "horizontal sehingga atas dan bawah bertukar"}. Cerminkan gambar ketiga dengan cara yang sama. Ikuti tanda oranye pada bentuk.`);
}

function turnAnalogy(): Question {
  const angle = randInt(0,3)*90;
  const turn = Math.random() < 0.5 ? 90 : 270;
  const dots = randInt(1,2);
  const a: FiguralSpec = {shape:"flag",angle,dots};
  const c: FiguralSpec = {shape:"lshape",angle:(angle+90)%360,dots:dots+1};
  const change = (s:FiguralSpec) => ({...s,angle:(s.angle+turn)%360,dots:s.dots!+1});
  return visual("turn-dots", {kind:"analogy",a,b:change(a),c}, change(c),
    [{dots:c.dots},{angle:c.angle},{angle:(c.angle+360-turn)%360},{dots}],
    `Bentuk berputar 90° ${turn === 90 ? "searah" : "berlawanan arah"} jarum jam. Tambahkan satu titik di bawah bentuk sehingga menjadi ${dots+2} titik.`);
}

function countMatrix(): Question {
  const x = randInt(1,2), y = randInt(1,2);
  const [a,b] = x+y === 3 ? [x,x] : [1,2];
  const shapes = shuffle<FiguralShape>(["circle","square","triangle"]);
  // Each row has an addition rule. All counters stay within the four SVG slots.
  const p = randInt(1,2), q = randInt(1,2);
  const cells = [[x,y,x+y],[a,b,a+b],[p,q,p+q]].flatMap((row,r) =>
    row.map(dots => ({shape:shapes[r],angle:0,dots})));
  const target = cells.pop()!;
  const wrong = [1,2,3,4].filter(n => n !== target.dots);
  return visual("sum", {kind:"matrix",cols:3,cells}, target,
    [{dots:wrong[0]}, {dots:wrong[1]}, {shape:shapes[0]}, {shape:shapes[1]}],
    `Bentuk tetap dalam satu baris. Titik pada sel kanan adalah jumlah titik dua sel di sebelah kirinya. Baris terakhir memberi ${p} + ${q} = ${p+q} titik.`);
}

function crossMatrix(): Question {
  const [first,second] = shuffle<FiguralShape>(["triangle","square","circle","diamond"]);
  const [left,right] = shuffle<FiguralFill>(["solid","striped","empty"]);
  const dots = randInt(1,3);
  const cells = [
    {shape:first,angle:0,fill:left,dots},
    {shape:first,angle:0,fill:right,dots:dots+1},
    {shape:second,angle:0,fill:left,dots},
  ];
  return visual("cross", {kind:"matrix",cols:2,cells}, {...cells[1],shape:second},
    [{dots},{fill:left},{shape:first},{fill:left,dots}],
    `Bentuk tetap sepanjang baris. Isian mengikuti kolom dan jumlah titik bertambah satu ke kanan. Gunakan bentuk kiri bawah dengan isian dan ${dots+1} titik seperti kanan atas.`);
}

export function figuralSet(count: number): Question[] {
  return sample([
    [generateFiguralSeriesQuestion, countSeries, polygonSeries, ...extraSeries],
    [generateFiguralAnalogyQuestion, mirrorAnalogy, turnAnalogy, ...extraAnalogies],
    [generateFiguralMatrixQuestion, generateFiguralMatrix2x2Question, countMatrix, crossMatrix, ...extraMatrices],
  ], count);
}

export function generateFiguralQuestion(_seedIdx = -1): Question {
  return figuralSet(1)[0];
}

/**
 * Curated TIU Verbal (Silogisme, Analogi, Logika Analitis)
 */
export const TIU_VERBAL_BANK: Question[] = [
  {
    id: "tiu-verb-01",
    category: "TIU",
    subtopic: "Silogisme",
    sourceTag: "Logika Deduktif",
    prompt:
      "Semua peserta yang lolos SKD wajib mengikuti SKB. Sebagian peserta yang lolos SKD berasal dari formasi cumlaude. Kesimpulan yang paling tepat adalah...",
    options: [
      { id: "a", text: "Semua peserta formasi cumlaude pasti lolos SKD.", correct: false },
      { id: "b", text: "Sebagian peserta formasi cumlaude wajib mengikuti SKB.", correct: true },
      { id: "c", text: "Tidak ada peserta formasi cumlaude yang mengikuti SKB.", correct: false },
      { id: "d", text: "Semua yang mengikuti SKB berasal dari formasi cumlaude.", correct: false },
      { id: "e", text: "Sebagian peserta yang lolos SKD tidak perlu mengikuti SKB.", correct: false },
    ],
    explanation:
      "Karena sebagian peserta lolos SKD berasal dari formasi cumlaude dan semua yang lolos SKD wajib ikut SKB, maka sebagian peserta formasi cumlaude pasti wajib mengikuti SKB.",
  },
  {
    id: "tiu-verb-02",
    category: "TIU",
    subtopic: "Analogi",
    sourceTag: "Padanan Hubungan",
    prompt: "ARSIP : PERPUSTAKAAN = ... : ...",
    options: [
      { id: "a", text: "DOKTER : STETOSKOP", correct: false },
      { id: "b", text: "ARTEFAK : MUSEUM", correct: true },
      { id: "c", text: "HAKIM : PALU", correct: false },
      { id: "d", text: "PENSIL : KERTAS", correct: false },
      { id: "e", text: "AIR : GELAS", correct: false },
    ],
    explanation:
      "Hubungannya adalah benda koleksi yang disimpan/dikelola secara sistematis di lembaga/tempatnya: arsip di perpustakaan, artefak di museum.",
  },
  {
    id: "tiu-verb-03",
    category: "TIU",
    subtopic: "Silogisme",
    sourceTag: "Logika Deduktif",
    prompt:
      "Jika hujan turun deras, maka upacara bendera dipindahkan ke aula. Hari ini upacara bendera tidak dipindahkan ke aula. Kesimpulan yang sah adalah...",
    options: [
      { id: "a", text: "Hari ini hujan turun rintik-rintik.", correct: false },
      { id: "b", text: "Hari ini tidak hujan deras.", correct: true },
      { id: "c", text: "Aula sedang dipakai rapat lain.", correct: false },
      { id: "d", text: "Upacara bendera dibatalkan.", correct: false },
      { id: "e", text: "Cuaca hari ini pasti cerah terik.", correct: false },
    ],
    explanation:
      "Kaidah Modus Tollens: P → Q, diketahui ~Q (upacara tidak dipindah ke aula), maka kesimpulan sah adalah ~P (hari ini tidak hujan deras).",
  },
  {
    id: "tiu-verb-04",
    category: "TIU",
    subtopic: "Analogi",
    sourceTag: "Padanan Hubungan",
    prompt: "VAKSIN : IMUNITAS = ... : ...",
    options: [
      { id: "a", text: "LATIHAN : KETERAMPILAN", correct: true },
      { id: "b", text: "DEMAM : OBAT", correct: false },
      { id: "c", text: "HUJAN : PAYUNG", correct: false },
      { id: "d", text: "API : ASAP", correct: false },
      { id: "e", text: "LAPAR : MAKANAN", correct: false },
    ],
    explanation:
      "Vaksin diberikan secara terencana untuk membangun imunitas, sebagaimana latihan dilakukan untuk membangun keterampilan.",
  },
  {
    id: "tiu-verb-05",
    category: "TIU",
    subtopic: "Logika Analitis",
    sourceTag: "Urutan Peringkat",
    prompt:
      "Dalam hasil tryout SKD, skor Dita lebih tinggi dari Bima tetapi lebih rendah dari Citra. Skor Eko lebih tinggi dari Citra, sedangkan skor Andi lebih rendah dari Bima. Siapa yang memperoleh skor tertinggi kedua?",
    options: [
      { id: "a", text: "Eko", correct: false },
      { id: "b", text: "Citra", correct: true },
      { id: "c", text: "Dita", correct: false },
      { id: "d", text: "Bima", correct: false },
      { id: "e", text: "Andi", correct: false },
    ],
    explanation:
      "Urutan dari tertinggi ke terendah: Eko > Citra > Dita > Bima > Andi. Maka peringkat tertinggi kedua adalah Citra.",
  },
  {
    id: "tiu-verb-06",
    category: "TIU",
    subtopic: "Silogisme",
    sourceTag: "Logika Deduktif",
    prompt:
      "Tidak ada pegawai yang terlambat diperbolehkan menandatangani daftar hadir tepat waktu. Raka adalah pegawai yang diperbolehkan menandatangani daftar hadir tepat waktu. Kesimpulannya adalah...",
    options: [
      { id: "a", text: "Raka adalah pegawai yang tidak terlambat.", correct: true },
      { id: "b", text: "Raka datang paling awal di kantor.", correct: false },
      { id: "c", text: "Sebagian pegawai terlambat tetap menandatangani daftar hadir.", correct: false },
      { id: "d", text: "Raka bukan pegawai tetap di kantor tersebut.", correct: false },
      { id: "e", text: "Tidak dapat ditarik kesimpulan.", correct: false },
    ],
    explanation:
      "Karena tidak ada pegawai terlambat yang boleh menandatangani tepat waktu, dan Raka diizinkan menandatangani tepat waktu, maka Raka pasti tidak terlambat.",
  },
  {
    id: "tiu-verb-07",
    category: "TIU",
    subtopic: "Analogi",
    sourceTag: "Padanan Hubungan",
    prompt: "KOMPAS : ARAH = TERMOMETER : ...",
    options: [
      { id: "a", text: "PANAS", correct: false },
      { id: "b", text: "SUHU", correct: true },
      { id: "c", text: "DEMAM", correct: false },
      { id: "d", text: "CUACA", correct: false },
      { id: "e", text: "AIR RAKSA", correct: false },
    ],
    explanation:
      "Hubungan alat dan besaran/fungsi yang ditunjukkan: kompas menunjukkan arah, termometer mengukur suhu.",
  },
  {
    id: "tiu-verb-08",
    category: "TIU",
    subtopic: "Logika Analitis",
    sourceTag: "Penjadwalan",
    prompt:
      "Lima rapat A sampai E dijadwalkan masing-masing sekali, satu rapat per hari dari Senin sampai Jumat. Rapat A dilaksanakan tepat sebelum rapat B. Rapat C dilaksanakan pada hari Kamis. Jika rapat D dilaksanakan tepat setelah rapat C dan rapat E di hari Senin, pada hari apakah rapat B dilaksanakan?",
    options: [
      { id: "a", text: "Senin", correct: false },
      { id: "b", text: "Selasa", correct: false },
      { id: "c", text: "Rabu", correct: true },
      { id: "d", text: "Kamis", correct: false },
      { id: "e", text: "Jumat", correct: false },
    ],
    explanation:
      "Senin = E, Kamis = C, Jumat = D (tepat setelah C). Tersisa Selasa & Rabu untuk A tepat sebelum B → Selasa = A, Rabu = B.",
  },
];

export const verbalTopics = ["Silogisme", "Penalaran Induktif", "Logika Analitis"];

export function verbalSet(bank: Question[], count: number, excludeIds: string[] = []): Question[] {
  const seen = new Map(excludeIds.map((id,i) => [id,i+1]));
  const groups = verbalTopics.map(topic =>
    shuffle(bank.filter(q => q.subtopic === topic))
      .sort((a,b) => (seen.get(b.id) ?? 0) - (seen.get(a.id) ?? 0))
  );
  const picked: Question[] = [];
  while (picked.length < count) {
    const available = shuffle(groups.filter(group => group.length));
    if (!available.length) break;
    for (const group of available) {
      const q = group.pop()!;
      picked.push({...q, options:shuffle(q.options)});
      if (picked.length === count) break;
    }
  }
  return picked;
}
