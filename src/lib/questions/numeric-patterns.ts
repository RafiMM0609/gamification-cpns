import { numeric, randInt, shuffle } from "./generator-utils";
import type { Question } from "./types";

function sequence(name: string, start: number, next: (value: number, step: number) => number, rule: string) {
  const terms = [start];
  for (let step = 1; step <= 5; step++) terms.push(next(terms[step - 1], step));
  const answer = terms.pop()!;
  return numeric(name, "Bilangan berapa yang melanjutkan deret berikut?", answer,
    `${rule} Dari suku terakhir, ${terms[4]}, diperoleh ${answer}.`, terms);
}

export const extraSequences = [
  () => {
    const r = randInt(2,4);
    return sequence("Deret Geometri", randInt(2,8), n => n*r,
      `Rasio dua suku berurutan selalu ${r}. Kalikan suku terakhir dengan ${r}.`);
  },
  () => {
    const start = randInt(1,4);
    return sequence("Deret Selisih Kuadrat", randInt(2,14), (n,i) => n+(start+i-1)**2,
      `Selisihnya kuadrat berurutan dari ${start}² hingga ${start+3}². Tambahkan ${start+4}² = ${(start+4)**2}.`);
  },
  () => {
    const a = randInt(3,9);
    return sequence("Deret Selisih Berselang", randInt(10,30), (n,i) => n+(i%2 ? 1 : -1)*(a+i-1),
      `Besar selisih naik satu dengan tanda bergantian. Setelah −${a+3}, tambahkan ${a+4}.`);
  },
  () => {
    const m = randInt(2,3), c = randInt(1,5);
    return sequence("Deret Kali Tambah", randInt(3,9), n => n*m+c,
      `Tiap suku dikalikan ${m} lalu ditambah ${c}. Kedua operasi berlaku pada setiap langkah.`);
  },
];

export const extraArithmetic = [
  () => {
    const n = randInt(12,38), a = randInt(21,65), d = randInt(3,9);
    return numeric("Faktor Persekutuan", `Hitung ${a+d} × ${n} − ${n} × ${a}.`, n*d,
      `Keluarkan faktor ${n}. Selisih dalam kurung adalah ${a+d} − ${a} = ${d}. Hasilnya ${n} × ${d} = ${n*d}.`);
  },
  () => {
    const a = randInt(2,5), b = a+randInt(1,4), k = randInt(2,5), c = randInt(3,9);
    return numeric("Pembagian Pecahan", `Hitung (${a}/${b} ÷ ${c}/${b*k}) × ${2*c}.`, 2*a*k,
      `Balik pecahan pembagi lalu kalikan. (${a}/${b}) × (${b*k}/${c}) × ${2*c} = ${a} × ${k} × 2 = ${2*a*k}.`);
  },
  () => {
    const a = randInt(2,5), m = randInt(3,7), n = randInt(2,4), power = randInt(3,4);
    return numeric("Sifat Pangkat", `Hitung (${a}^${m} × ${a}^${n}) ÷ ${a}^${m+n-power}.`, a**power,
      `Basisnya sama. Pangkat akhir = ${m} + ${n} − ${m+n-power} = ${power}. Hasilnya ${a}^${power} = ${a**power}.`);
  },
  () => {
    const x = randInt(7,30), m = randInt(2,8), n = randInt(2,9);
    return numeric("Operasi Balik", `Jika ${m} × (x + ${n}) = ${m*(x+n)}, berapa nilai x?`, x,
      `Bagi kedua ruas dengan ${m} untuk memperoleh x + ${n} = ${x+n}. Kurangi ${n} sehingga x = ${x}.`);
  },
];

// Non-overlapping intervals let the learner compare values and their difference.
function compare(title: string, prompt: string, x: number, y: number, explanation: string): Question {
  const gap = randInt(2,6);
  const relation = [
    { text: `X − Y > ${gap}`, correct:x-y>gap },
    { text: `0 < X − Y ≤ ${gap}`, correct:x>y && x-y<=gap },
    { text: "X = Y", correct:x===y },
    { text: `0 < Y − X ≤ ${gap}`, correct:y>x && y-x<=gap },
    { text: `Y − X > ${gap}`, correct:y-x>gap },
  ];
  return {
    id: `tiu-num-compare-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    category:"TIU", subtopic:title, sourceTag:"Latihan numerik", procedural:true,
    prompt: `${prompt} Hubungan mana yang benar?`,
    options:shuffle(relation).map((o,i) => ({...o,id:"abcde"[i]})),
    explanation: `${explanation} Jadi X = ${x} dan Y = ${y}. Selisih mutlaknya ${Math.abs(x-y)}, sehingga ${relation.find(o=>o.correct)!.text}.`,
  };
}

export const extraComparisons = [
  () => {
    const x = randInt(12,30), y = x+randInt(-8,8), a = randInt(2,6), b = randInt(7,10);
    return compare("Laju Produksi", `Mesin A mencetak ${a*x} lembar dalam ${a} menit dan B mencetak ${b*y} lembar dalam ${b} menit. X dan Y adalah rata-rata lembar per menit masing-masing mesin A dan B.`,
      x,y,`Bagi hasil cetak dengan durasinya. X = ${a*x} ÷ ${a}, Y = ${b*y} ÷ ${b}.`);
  },
  () => {
    const a = randInt(6,12), b = randInt(4,9), c = randInt(4,10);
    return compare("Luas Bangun", `X adalah luas persegi panjang berukuran ${a} cm × ${b} cm. Y adalah luas segitiga dengan alas ${2*c} cm dan tinggi ${c} cm. Keduanya dalam cm².`,
      a*b,c*c,`Luas persegi panjang = ${a} × ${b}. Luas segitiga = ½ × ${2*c} × ${c}.`);
  },
  () => {
    const a = randInt(2,8), b = randInt(2,8), c = randInt(2,8), d = randInt(2,8);
    return compare("Bagian dari Jumlah", `X = ${a}/${a+1} dari ${(a+1)*b} dan Y = ${c}/${c+2} dari ${(c+2)*d}.`,
      a*b,c*d,`Bagi dahulu dengan penyebut, lalu kalikan pembilang. X = ${a} × ${b}, Y = ${c} × ${d}.`);
  },
  () => {
    const n = randInt(2,8), a = randInt(1,4)*10, b = randInt(1,4)*10;
    const x = n*(100-a)*(100-b)/100, y = x+randInt(-9,9);
    return compare("Potongan Berturut-turut", `X adalah harga akhir dalam ribuan rupiah dari barang seharga ${100*n} ribu rupiah setelah diskon ${a}% lalu ${b}%. Y adalah harga barang lain sebesar ${y} ribu rupiah dalam satuan yang sama.`,
      x,y,`Sesudah diskon pertama tersisa ${n*(100-a)} ribu. Kalikan harga itu dengan ${100-b}% untuk diskon kedua.`);
  },
  () => {
    const a = randInt(1,4), b = randInt(10,50), y = 60*a+b+randInt(-9,9);
    return compare("Konversi Durasi", `X adalah lama perjalanan ${a} jam ${b} menit dan Y adalah durasi rapat ${60*y} detik. Bandingkan keduanya dalam menit.`,
      60*a+b,y,`X = ${a} × 60 + ${b}. Y = ${60*y} ÷ 60.`);
  },
];

export const extraStories = [
  () => {
    const a = randInt(2,5), b = a+randInt(1,4), n = randInt(12,35), k = randInt(3,n-3);
    return numeric("Dua Tarif", `Sebanyak ${n} paket dikirim dengan tarif reguler ${a} ribu atau ekspres ${b} ribu rupiah per paket. Total ongkir ${a*n+(b-a)*k} ribu rupiah. Berapa paket ekspres?`, k,
      `Jika semua reguler, biayanya ${a*n} ribu. Selisih ${(b-a)*k} ribu berasal dari tambahan ${b-a} ribu per paket ekspres. Banyaknya ${(b-a)*k} ÷ ${b-a} = ${k}.`);
  },
  () => {
    const a = randInt(12,22), b = randInt(10,19), both = randInt(3,9), neither = randInt(2,8);
    return numeric("Himpunan Peserta", `Dari ${a+b-both+neither} pegawai, ${a} mengikuti kelas bahasa, ${b} kelas komputer, dan ${neither} tidak mengikuti kelas apa pun. Berapa yang mengikuti kedua kelas?`, both,
      `Jumlah peserta minimal satu kelas adalah ${a+b-both}. Irisan terhitung dua kali, jadi ${a} + ${b} − ${a+b-both} = ${both}.`);
  },
];
