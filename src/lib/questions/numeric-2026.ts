import { randInt, shuffle } from "./generator-utils";
import type { Question } from "./types";

function fmt(n: number): string {
  return n.toLocaleString("id-ID");
}

function makeQuestion(
  subtopic: string,
  prompt: string,
  options: Array<{ text: string; correct: boolean }>,
  explanation: string
): Question {
  return {
    id: `tiu-num-2026-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    category: "TIU",
    subtopic,
    sourceTag: "Model TIU SKD 2026",
    procedural: true,
    prompt,
    options: shuffle(options).map((o, i) => ({ ...o, id: "abcde"[i] })),
    explanation,
  };
}

/**
 * 1. Kesetaraan Perkalian Kontekstual (a × b sama dengan c × d)
 *    Persis model soal pengemasan telur SKD 2026:
 *    - 2–3 distraktor gagal di angka satuan (bisa dicoret <5 detik)
 *    - 1–2 distraktor satuannya sama tetapi hasil berbeda (melatih faktorisasi)
 */
function kesetaraanPerkalian(): Question {
  const contexts = [
    {
      intro:
        "Sebuah koperasi menyiapkan beberapa pilihan pengemasan telur. Setiap pilihan ditentukan oleh jumlah wadah dan jumlah telur dalam setiap wadah.",
      ask: "Pasangan pengemasan yang menghasilkan jumlah telur sama adalah …",
    },
    {
      intro:
        "Bagian logistik menyusun beberapa skema penyimpanan arsip berdasarkan jumlah rak dan jumlah map pada tiap rak.",
      ask: "Pasangan skema yang menghasilkan total map sama adalah …",
    },
    {
      intro:
        "Panitia seminar menyiapkan pilihan tata letak kursi aula berdasarkan jumlah baris dan jumlah kursi di setiap baris.",
      ask: "Pasangan tata letak yang menghasilkan jumlah kursi sama adalah …",
    },
    {
      intro:
        "Unit percetakan mengevaluasi pilihan pengepakan modul pelatihan menurut jumlah kardus dan isi modul per kardus.",
      ask: "Pasangan pengepakan yang menghasilkan total modul sama adalah …",
    },
  ];
  const ctx = contexts[randInt(0, contexts.length - 1)];

  // Build exact equal pair: (p*m) × (q*n) === (p*n) × (q*m)
  const rawCombos: Array<[number, number, number, number]> = [
    [18, 42, 27, 28],
    [16, 45, 24, 30],
    [15, 48, 20, 36],
    [14, 54, 21, 36],
    [24, 35, 28, 30],
    [18, 56, 24, 42],
    [15, 52, 26, 30],
    [21, 44, 28, 33],
    [16, 54, 24, 36],
    [22, 45, 30, 33],
    [18, 35, 21, 30],
    [25, 36, 30, 30],
    [14, 45, 18, 35],
    [24, 49, 28, 42],
    [16, 63, 28, 36],
    [27, 32, 24, 36],
    [15, 56, 28, 30],
  ];
  const combos = rawCombos.filter(([a, b, c, d]) => a * b === c * d && a !== c && a !== d);

  const [a, b, c, d] = combos[randInt(0, combos.length - 1)];
  const total = a * b;
  const correctText = `${a} × ${b} sama dengan ${c} × ${d}`;

  const used = new Set<string>([correctText]);
  const distractors: Array<{ text: string; correct: boolean }> = [];

  // 1 distractor with same last digit (forces factorization check, not just last digit)
  for (let tries = 0; tries < 60 && distractors.length < 1; tries++) {
    const x = randInt(14, 32);
    const y = randInt(24, 48);
    const u = randInt(16, 34);
    const v = randInt(22, 46);
    if (
      x * y !== u * v &&
      Math.abs(x * y - u * v) <= 90 &&
      (x * y) % 10 === (u * v) % 10 &&
      x !== u &&
      y !== v
    ) {
      const txt = `${x} × ${y} sama dengan ${u} × ${v}`;
      if (!used.has(txt)) {
        used.add(txt);
        distractors.push({ text: txt, correct: false });
      }
    }
  }

  // Remaining distractors with near products and differing last digits (fast last-digit elimination)
  for (let tries = 0; tries < 200 && distractors.length < 4; tries++) {
    const x = randInt(14, 32);
    const y = randInt(24, 52);
    const u = randInt(16, 34);
    const baseV = Math.round((x * y) / u);
    const v = baseV + randInt(-2, 2);
    if (v < 18 || v > 56 || x === u || y === v) continue;
    if (x * y === u * v) continue;
    if (Math.abs(x * y - u * v) > 120) continue;
    const txt = `${x} × ${y} sama dengan ${u} × ${v}`;
    if (!used.has(txt)) {
      used.add(txt);
      distractors.push({ text: txt, correct: false });
    }
  }

  const lastDigit = total % 10;
  return makeQuestion(
    "Kesetaraan Perkalian",
    `${ctx.intro} ${ctx.ask}`,
    [{ text: correctText, correct: true }, ...distractors],
    `Trik cepat: coret dulu pasangan yang angka satuannya berbeda. Pada pasangan benar, keduanya berakhir di digit ${lastDigit} dan setara lewat rasio/faktorisasi: ${a} × ${b} = ${fmt(total)} dan ${c} × ${d} = ${fmt(total)}.`
  );
}

/**
 * 2. Kesetaraan Pembagian / Rata-rata Alokasi (A ÷ B sama dengan C ÷ D)
 *    Persis model soal distribusi perkebunan kopi SKD 2026:
 *    - Sisi kiri semua opsi bulat (k)
 *    - 4 distraktor sisi kanan meleset tipis (+0,25 / +0,4 / +0,5 atau tak habis dibagi)
 *      sehingga bisa dicoret cepat pakai aturan keterbagian (genap/ganjil, 4, 5, 8)
 */
function kesetaraanPembagian(): Question {
  const contexts = [
    {
      intro:
        "Sebuah perkebunan kopi skala besar mengevaluasi beberapa skema distribusi hasil panen (dalam kilogram) ke sejumlah koperasi mitra.",
      ask: "Kombinasi skema manakah yang menghasilkan rata-rata alokasi berat kopi per koperasi yang persis sama?",
      unit: "kg",
      target: "koperasi",
    },
    {
      intro:
        "Gudang pangan daerah membandingkan beberapa skema penyaluran beras (dalam kilogram) ke sejumlah kelurahan penerima.",
      ask: "Kombinasi skema manakah yang menghasilkan rata-rata kiriman beras per kelurahan yang persis sama?",
      unit: "kg",
      target: "kelurahan",
    },
    {
      intro:
        "Dinas pertanian menyiapkan beberapa skema pembagian paket bibit ke sejumlah kelompok tani binaan.",
      ask: "Kombinasi skema manakah yang menghasilkan rata-rata jumlah bibit per kelompok yang persis sama?",
      unit: "bibit",
      target: "kelompok",
    },
  ];
  const ctx = contexts[randInt(0, contexts.length - 1)];

  // Pick exact integer rate k and two distinct divisors d1, d2
  const k = randInt(44, 92);
  const divisorPool = [24, 25, 28, 32, 35, 36, 38, 42, 44, 45, 48, 52, 55, 56];
  const pickedDivs = shuffle(divisorPool);
  const d1 = pickedDivs[0];
  const d2 = pickedDivs[1];
  const leftVal = k * d1;
  const rightVal = k * d2;
  const correctText = `${fmt(leftVal)} ${ctx.unit} ÷ ${d1} ${ctx.target} sama dengan ${fmt(rightVal)} ${ctx.unit} ÷ ${d2} ${ctx.target}`;

  // Build 4 smart distractors where left is exact integer km, right is km * dm2 + small non-zero delta
  const used = new Set<string>([correctText]);
  const distractors: Array<{ text: string; correct: boolean }> = [];
  const offDivPairs: Array<[number, number, number]> = shuffle([
    [36, 44, 22], // +0.5 (44*0.5=22, not div by 4)
    [45, 48, 12], // +0.25 (48*0.25=12, not div by 8)
    [32, 38, 19], // +0.5 (odd ÷ even!)
    [25, 35, 14], // +0.4 (not ending in 0/5 ÷ 35!)
    [28, 42, 21], // +0.5 (odd ÷ even!)
    [24, 36, 18], // +0.5
    [30, 45, 18], // +0.4
    [34, 52, 26], // +0.5
  ]);

  let pairIdx = 0;
  while (distractors.length < 4 && pairIdx < offDivPairs.length) {
    const [dm1, dm2, rem] = offDivPairs[pairIdx++];
    const km = randInt(46, 94);
    const l = km * dm1;
    const r = km * dm2 + rem;
    if (l * dm2 === r * dm1) continue; // safety guard
    const txt = `${fmt(l)} ${ctx.unit} ÷ ${dm1} ${ctx.target} sama dengan ${fmt(r)} ${ctx.unit} ÷ ${dm2} ${ctx.target}`;
    if (!used.has(txt)) {
      used.add(txt);
      distractors.push({ text: txt, correct: false });
    }
  }

  return makeQuestion(
    "Kesetaraan Pembagian",
    `${ctx.intro} ${ctx.ask}`,
    [{ text: correctText, correct: true }, ...distractors],
    `Trik cepat: gunakan aturan keterbagian (ganjil ÷ genap pasti berkoma, tidak berujung 0/5 ÷ kelipatan 5 pasti berkoma, atau tak habis dibagi 4/8) untuk langsung mencoret 4 pasangan salah. Pasangan benar menghasilkan bilangan bulat sama: ${fmt(leftVal)} ÷ ${d1} = ${k} dan ${fmt(rightVal)} ÷ ${d2} = ${k} ${ctx.unit}/${ctx.target}.`
  );
}

/**
 * 3. Kesetaraan Persentase / Diskon (p1% × H1 sama dengan p2% × H2)
 */
function kesetaraanPersentase(): Question {
  const contexts = [
    "Sebuah koperasi pegawai menawarkan beberapa pasangan promo potongan harga untuk paket sembako.",
    "Panitia pengadaan membandingkan beberapa pasangan skema diskon pembelian perlengkapan kantor.",
    "Sebuah toko buku menyajikan beberapa pasangan potongan harga untuk pembelian paket buku persiapan ujian.",
  ];
  const intro = contexts[randInt(0, contexts.length - 1)];

  const exactPairs: Array<[number, number, number, number]> = [
    [15, 400, 20, 300],
    [25, 480, 30, 400],
    [12, 500, 15, 400],
    [20, 450, 25, 360],
    [18, 500, 30, 300],
    [24, 350, 28, 300],
    [15, 640, 24, 400],
    [20, 650, 26, 500],
    [16, 450, 18, 400],
    [35, 240, 28, 300],
    [12, 750, 18, 500],
    [25, 560, 35, 400],
  ];
  const [p1, h1, p2, h2] = exactPairs[randInt(0, exactPairs.length - 1)];
  const nominal = (p1 * h1 * 1000) / 100;
  const correctText = `${p1}% × Rp${fmt(h1 * 1000)} sama dengan ${p2}% × Rp${fmt(h2 * 1000)}`;

  const used = new Set<string>([correctText]);
  const distractors: Array<{ text: string; correct: boolean }> = [];
  const pctPool = [12, 15, 16, 18, 20, 24, 25, 28, 30, 35];
  const pricePool = [240, 280, 300, 320, 360, 400, 420, 450, 480, 500, 560, 600];

  for (let tries = 0; tries < 200 && distractors.length < 4; tries++) {
    const a = pctPool[randInt(0, pctPool.length - 1)];
    const b = pricePool[randInt(0, pricePool.length - 1)];
    const c = pctPool[randInt(0, pctPool.length - 1)];
    const d = pricePool[randInt(0, pricePool.length - 1)];
    if (a === c || b === d) continue;
    if (a * b === c * d) continue;
    if (Math.abs(a * b - c * d) > 1800) continue;
    const txt = `${a}% × Rp${fmt(b * 1000)} sama dengan ${c}% × Rp${fmt(d * 1000)}`;
    if (!used.has(txt)) {
      used.add(txt);
      distractors.push({ text: txt, correct: false });
    }
  }

  return makeQuestion(
    "Kesetaraan Persentase",
    `${intro} Pasangan promo manakah yang menghasilkan nominal potongan harga persis sama?`,
    [{ text: correctText, correct: true }, ...distractors],
    `Trik cepat: abaikan tanda % dan ribuan, cukup bandingkan hasil kali p × H (dan rasio silangnya). ${p1} × ${h1} = ${p1 * h1} dan ${p2} × ${h2} = ${p2 * h2}, keduanya memberi potongan Rp${fmt(nominal)}.`
  );
}

/**
 * 4. Kesetaraan Pecahan / Alokasi Proporsi (n1/d1 × M1 sama dengan n2/d2 × M2)
 */
function kesetaraanPecahan(): Question {
  const contexts = [
    "Sebuah instansi membandingkan skema alokasi kuota peserta pelatihan dari total pendaftar tiap gelombang.",
    "Tim teknis mengevaluasi pasangan porsi bahan baku yang diambil dari dua tangki penyimpanan berbeda.",
    "Panitia membandingkan skema pembagian kuota penerima bantuan dari total daftar usulan tiap wilayah.",
  ];
  const intro = contexts[randInt(0, contexts.length - 1)];

  const fracPool: Array<[number, number]> = [
    [2, 3],
    [3, 4],
    [2, 5],
    [3, 5],
    [4, 5],
    [5, 6],
    [3, 8],
    [5, 8],
  ];

  // Pick two distinct fractions and find exact integer target divisible by both numerators
  const [f1, f2] = shuffle(fracPool);
  const [n1, d1] = f1;
  const [n2, d2] = f2;
  const unitVal = n1 * n2 * randInt(4, 10); // divisible by n1 and n2
  const m1 = (unitVal / n1) * d1;
  const m2 = (unitVal / n2) * d2;
  const correctText = `${n1}/${d1} × ${fmt(m1)} sama dengan ${n2}/${d2} × ${fmt(m2)}`;

  const used = new Set<string>([correctText]);
  const distractors: Array<{ text: string; correct: boolean }> = [];

  for (let tries = 0; tries < 200 && distractors.length < 4; tries++) {
    const [a, b] = fracPool[randInt(0, fracPool.length - 1)];
    const [c, d] = fracPool[randInt(0, fracPool.length - 1)];
    if (a === c && b === d) continue;
    const base = a * c * randInt(4, 10);
    const x1 = (base / a) * b;
    const shift = randInt(1, 3) * (Math.random() > 0.5 ? 1 : -1);
    const x2 = ((base / c) + shift) * d;
    if (x2 <= 0) continue;
    if (a * x1 * d === c * x2 * b) continue;
    const txt = `${a}/${b} × ${fmt(x1)} sama dengan ${c}/${d} × ${fmt(x2)}`;
    if (!used.has(txt)) {
      used.add(txt);
      distractors.push({ text: txt, correct: false });
    }
  }

  return makeQuestion(
    "Kesetaraan Pecahan",
    `${intro} Pasangan skema manakah yang menghasilkan jumlah bagian persis sama?`,
    [{ text: correctText, correct: true }, ...distractors],
    `Trik cepat: bagi total dengan penyebut dulu baru kalikan pembilang. ${fmt(m1)} ÷ ${d1} × ${n1} = ${fmt(unitVal)}, sama persis dengan ${fmt(m2)} ÷ ${d2} × ${n2} = ${fmt(unitVal)}.`
  );
}

/**
 * 5. Kesetaraan Selisih / Sisa Anggaran (A − B sama dengan C − D)
 */
function kesetaraanSelisih(): Question {
  const contexts = [
    "Bagian keuangan membandingkan beberapa pasangan realisasi anggaran kegiatan (dalam ribuan rupiah).",
    "Pengelola gudang membandingkan beberapa pasangan catatan stok masuk dan stok keluar (dalam unit).",
    "Unit operasional mengevaluasi pasangan kuota awal dan kuota terpakai pada beberapa gelombang.",
  ];
  const intro = contexts[randInt(0, contexts.length - 1)];

  const diff = randInt(1250, 2850);
  const b = randInt(645, 1485);
  const a = b + diff;
  const shift = randInt(125, 475) * (Math.random() > 0.5 ? 1 : -1);
  const c = a + shift;
  const d = b + shift;
  const correctText = `${fmt(a)} − ${fmt(b)} sama dengan ${fmt(c)} − ${fmt(d)}`;

  const used = new Set<string>([correctText]);
  const distractors: Array<{ text: string; correct: boolean }> = [];
  const deltas = shuffle([10, -10, 20, -20, 4, -6, 12, -8]);

  for (const delta of deltas) {
    if (distractors.length >= 4) break;
    const db = randInt(620, 1490);
    const da = db + randInt(1200, 2800);
    const sh = randInt(115, 420) * (Math.random() > 0.5 ? 1 : -1);
    const dc = da + sh;
    const dd = db + sh + delta;
    if (dd <= 0 || da - db === dc - dd) continue;
    const txt = `${fmt(da)} − ${fmt(db)} sama dengan ${fmt(dc)} − ${fmt(dd)}`;
    if (!used.has(txt)) {
      used.add(txt);
      distractors.push({ text: txt, correct: false });
    }
  }

  return makeQuestion(
    "Kesetaraan Selisih",
    `${intro} Pasangan manakah yang menghasilkan sisa/selisih persis sama?`,
    [{ text: correctText, correct: true }, ...distractors],
    `Trik cepat: cek angka satuan dan puluhan (kompensasi pergeseran). ${fmt(a)} − ${fmt(b)} = ${fmt(diff)}, dan kedua bilangan pada ruas kanan bergeser sama besar (${shift > 0 ? `+${shift}` : shift}) sehingga ${fmt(c)} − ${fmt(d)} = ${fmt(diff)}.`
  );
}

/**
 * 6. Evaluasi Hasil Terbesar / Terkecil (5 Skema Perkalian Berdekatan)
 */
function evaluasiHasilEkstrem(): Question {
  const findMax = Math.random() > 0.5;
  const contexts = [
    { item: "paket bantuan", unitA: "truk", unitB: "paket" },
    { item: "modul ujian", unitA: "kardus", unitB: "modul" },
    { item: "bibit pohon", unitA: "petak", unitB: "bibit" },
  ];
  const ctx = contexts[randInt(0, contexts.length - 1)];

  const target = randInt(680, 960);
  const candidates: Array<{ a: number; b: number; prod: number }> = [];
  const usedProds = new Set<number>();
  const usedA = new Set<number>();

  for (let tries = 0; tries < 400 && candidates.length < 5; tries++) {
    const a = randInt(14, 34);
    if (usedA.has(a)) continue;
    const b = Math.round(target / a) + randInt(-2, 2);
    if (b < 20 || b > 58) continue;
    const prod = a * b;
    if (Math.abs(prod - target) > 65 || usedProds.has(prod)) continue;
    usedProds.add(prod);
    usedA.add(a);
    candidates.push({ a, b, prod });
  }

  const best = candidates.reduce((acc, cur) =>
    findMax ? (cur.prod > acc.prod ? cur : acc) : cur.prod < acc.prod ? cur : acc
  );

  const options = candidates.map((c) => ({
    text: `${c.a} ${ctx.unitA} × ${c.b} ${ctx.unitB}`,
    correct: c.prod === best.prod,
  }));

  const sortedDesc = [...candidates].sort((x, y) => y.prod - x.prod);
  const runner = findMax ? sortedDesc[1] : sortedDesc[sortedDesc.length - 2];

  return makeQuestion(
    "Evaluasi Hasil Perkalian",
    `Sebuah unit layanan menimbang lima skema distribusi ${ctx.item}. Skema manakah yang menghasilkan total ${ctx.item} paling ${findMax ? "besar" : "kecil"}?`,
    options,
    `Bandingkan hasil kalinya dengan pembulatan cepat: ${best.a} × ${best.b} = ${fmt(best.prod)} menjadi yang paling ${findMax ? "besar" : "kecil"} (selisih ${Math.abs(best.prod - runner.prod)} dari pesaing terdekat ${runner.a} × ${runner.b} = ${fmt(runner.prod)}).`
  );
}

/**
 * 7. Evaluasi Harga Satuan Termurah (5 Penawaran Paket Pengadaan)
 */
function evaluasiHargaSatuan(): Question {
  const items = [
    { name: "kertas HVS", unit: "rim" },
    { name: "beras medium", unit: "kg" },
    { name: "paket alat tulis", unit: "set" },
    { name: "botol air mineral", unit: "dus" },
  ];
  const item = items[randInt(0, items.length - 1)];

  const baseRate = randInt(18, 42) * 500; // Rp9.000..Rp21.000 per unit
  const rateOffsets = shuffle([0, 500, 1000, 1500, 2000]);
  const qtyPool = shuffle([12, 15, 16, 18, 20, 24, 25, 28, 30, 32]);

  const offers = rateOffsets.map((off, idx) => {
    const rate = baseRate + off;
    const qty = qtyPool[idx];
    const total = rate * qty;
    return { qty, rate, total };
  });

  const best = offers.reduce((acc, cur) => (cur.rate < acc.rate ? cur : acc));
  const options = offers.map((o) => ({
    text: `Rp${fmt(o.total)} untuk ${o.qty} ${item.unit}`,
    correct: o.rate === best.rate,
  }));

  return makeQuestion(
    "Evaluasi Harga Satuan",
    `Panitia pengadaan menerima lima penawaran pembelian ${item.name}. Penawaran manakah yang memiliki harga per ${item.unit} paling rendah?`,
    options,
    `Trik cepat: hitung harga per ${item.unit} (total ÷ jumlah). Penawaran termurah adalah Rp${fmt(best.total)} ÷ ${best.qty} = Rp${fmt(best.rate)}/${item.unit}, lebih hemat dibanding seluruh penawaran lainnya.`
  );
}

export const arithmetic2026 = [
  kesetaraanPerkalian,
  kesetaraanPembagian,
  kesetaraanPersentase,
  kesetaraanPecahan,
  kesetaraanSelisih,
  evaluasiHasilEkstrem,
  evaluasiHargaSatuan,
];
