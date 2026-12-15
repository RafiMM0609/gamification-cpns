import { randInt, shuffle } from "./generator-utils";
import type { FiguralFill, FiguralPrompt, FiguralSpec, Question } from "./types";

const positions = [0,1,2,3,4,5,6,7,8];
const ring = [0,1,2,5,8,7,6,3];
const all = 511;
const bit = (i:number) => 1 << i;
const mask = (...indices:number[]) => indices.reduce((v,i) => v | bit(i),0);
const grid = (mask:number):FiguralSpec => ({shape:"grid",angle:0,mask});
const orbit = (i:number) => ring[(i+80)%8];
const fills: FiguralFill[] = ["empty","solid","striped"];

function puzzle(pattern:string, f:FiguralPrompt, target:FiguralSpec, others:FiguralSpec[], explanation:string, instruction?:string):Question {
  const [subtopic,prompt] = f.kind === "series" ? ["Serial Figural","Pilih gambar berikutnya dalam deret."]
    : f.kind === "analogy" ? ["Analogi Figural","Terapkan hubungan pasangan pertama pada gambar ketiga."]
    : ["Matriks 3×3","Lengkapi sel kosong dengan mengikuti pola setiap baris."];
  return {
    id:`tiu-fig-${pattern}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    category:"TIU", procedural:true, pattern, subtopic, prompt:instruction ?? prompt, sourceTag:"Latihan figural",
    figuralPrompt:f, explanation,
    options:shuffle([target,...others]).map((figural,i)=>({id:"abcde"[i],figural,correct:figural===target})),
  };
}

function tiles(name:string, f:FiguralPrompt, answer:number, alternatives:number[], why:string) {
  const distractors = new Set<number>();
  const black = positions.filter(i => answer & bit(i));
  const white = positions.filter(i => !(answer & bit(i)));
  // Move one filled tile to preserve density, then allow a single insertion/deletion.
  const moves = black.flatMap(i => white.map(j => answer ^ bit(i) ^ bit(j)));
  for (const v of [...shuffle(alternatives), ...shuffle(moves), ...shuffle(positions).map(i=>answer^bit(i))]) {
    if (v !== answer && v > 0 && v < all) distractors.add(v);
    if (distractors.size === 4) break;
  }
  const shape = f.kind === "series" ? "dial" : f.kind === "matrix" && name !== "row-turn" ? "wheel" : "grid";
  const draw = (mask:number): FiguralSpec => ({shape,angle:0,mask});
  if (f.kind === "series") f.steps = f.steps.map(s => draw(s.mask!));
  if (f.kind === "matrix") f.cells = f.cells.map(s => draw(s.mask!));
  return puzzle(name,f,draw(answer),[...distractors].map(draw),why);
}

function trail(name:string, draw:(i:number)=>number, why:string) {
  return tiles(name,{kind:"series",steps:[0,1,2,3].map(i=>grid(draw(i)))},
    draw(4),[draw(3),draw(5)],why);
}

function path() {
  const start = randInt(0,7), direction = Math.random()<0.5 ? 1 : -1;
  return (i:number) => orbit(start+i*direction);
}

export const extraSeries = [
  () => {
    const at = path();
    return trail("accelerate",i=>bit(at(i*(i+1)/2)),
      "Titik gelap berpindah menyusuri tepi, mula-mula satu langkah, lalu dua, lalu tiga. Lanjutkan empat langkah dalam arah yang sama.");
  },
  () => {
    const at = path();
    return trail("growth",i=>mask(...positions.slice(0,i+1).map(at)),
      "Setiap gambar mempertahankan semua titik terisi dan menambah satu di ujung lintasan. Gambar kelima memuat lima titik berurutan di tepi.");
  },
  () => {
    const at = path();
    return trail("window",i=>mask(at(i),at(i+1),at(i+2)),
      "Tiga titik gelap bergerak bersama satu langkah di tepi. Hapus ekor rangkaian dan isi satu titik baru di depannya.");
  },
  () => {
    const at = path();
    return trail("counter",i=>mask(at(i),at(4-i)),
      "Dua titik gelap menempuh tepi dalam arah berlawanan. Keduanya bertumpuk pada gambar ketiga lalu kembali menjauh satu langkah per gambar.");
  },
  () => {
    const at = path();
    return trail("pulse",i=>mask(at(i),at(i+4)) | (i%2 ? bit(4) : 0),
      "Dua titik yang berseberangan bergeser satu langkah mengikuti tepi. Pusat terisi hanya pada langkah genap, jadi pada gambar kelima pusat kosong.");
  },
  () => {
    const at = path();
    return trail("leap",i=>mask(at(i+Math.floor(i/2)),4),
      "Pusat tetap terisi. Titik luar melangkah satu, dua, lalu satu lagi di sepanjang tepi. Gerakkan dua langkah dalam arah yang sama.");
  },
  () => {
    const at = path();
    return trail("erase",i=>all ^ mask(...positions.slice(0,i+1).map(k=>at(k*3))),
      "Satu titik baru dikosongkan setiap kali. Dari titik yang terakhir dikosongkan, maju tiga langkah di tepi mengikuti arah yang sudah terlihat.");
  },
];

// Map each source index to its destination. Only use asymmetric examples so
// rotations, reflections and translations can be distinguished from the pair.
type Transform = (v:number)=>number;
const move = (dest:(i:number)=>number):Transform => v =>
  mask(...positions.filter(i=>v&bit(i)).map(dest));
const transforms = {
  quarter:move(i=>i%3*3+2-Math.floor(i/3)),
  transpose:move(i=>i%3*3+Math.floor(i/3)),
  roll:move(i=>i%3===2 ? i-2 : i+1),
  negative:(v:number)=>v^all,
  horizontal:move(i=>i%3+6-3*Math.floor(i/3)),
  vertical:move(i=>i+2-2*(i%3)),
  half:move(i=>8-i),
  identity:(v:number)=>v,
};
const transformsList = Object.values(transforms);
const asymmetric = Array.from({length:510},(_,i)=>i+1).filter(v=>
  new Set(transformsList.map(fn=>fn(v))).size === transformsList.length);

function mapPair(name:keyof typeof transforms, why:string) {
  const [a,c] = shuffle(asymmetric);
  const change = transforms[name];
  return tiles(name,{kind:"analogy",a:grid(a),b:grid(change(a)),c:grid(c)},
    change(c),transformsList.map(fn=>fn(c)),why);
}

export const extraAnalogies = [
  () => mapPair("quarter","Putar seluruh kisi 90° searah jarum jam. Baris paling atas menjadi kolom kanan dengan urutan dari atas ke bawah."),
  () => mapPair("transpose","Cerminkan petak terhadap diagonal kiri atas ke kanan bawah. Nomor baris dan kolom saling bertukar, petak diagonal tetap."),
  () => mapPair("roll","Geser setiap baris satu petak ke kanan. Petak paling kanan berpindah ke ujung kiri baris yang sama."),
  () => mapPair("negative","Tukar setiap petak gelap dengan terang dan sebaliknya. Posisi kisi tidak bergeser."),
  () => {
    const [x,y,z,w] = shuffle([3,4,5,6]);
    const a:FiguralSpec = {shape:"polygon",angle:0,sides:x,dots:y-2};
    const c:FiguralSpec = {shape:"polygon",angle:0,sides:z,dots:w-2};
    const swap = (s:FiguralSpec):FiguralSpec => ({...s,sides:s.dots!+2,dots:s.sides!-2});
    const t=swap(c);
    return puzzle("exchange",{kind:"analogy",a,b:swap(a),c},t,
      [c,{...t,dots:c.dots},{...t,sides:c.sides},{...t,fill:"solid"}],
      `Tukar jumlah sisi dan titik dengan selisih dua. Sisi baru = titik lama + 2, titik baru = sisi lama − 2. Hasilnya ${t.sides} sisi dan ${t.dots} titik.`, "Jumlah sisi baru berasal dari jumlah titik lama dan sebaliknya. Gunakan selisih yang sama seperti pasangan pertama.");
  },
  () => {
    const [first,second,other] = shuffle(fills);
    const [x,y] = shuffle([1,2,3,4]);
    const a:FiguralSpec = {shape:"circle",angle:0,dots:x,fill:first};
    const c:FiguralSpec = {shape:"square",angle:0,dots:y,fill:first};
    const change = (s:FiguralSpec) => ({...s, dots:5-s.dots!,fill:second});
    const t = change(c);
    return puzzle("complement",{kind:"analogy",a,b:change(a),c},t,
      [{...t,fill:first},{...t,fill:other},{...t,dots:y},{...t,dots:y,fill:other}],
      `Isian mengikuti contoh kedua. Jumlah titik kedua gambar dalam satu pasangan adalah lima, jadi gambar terakhir memerlukan 5 − ${y} = ${5-y} titik.`, "Jumlah titik dalam setiap pasangan tetap. Terapkan juga perubahan isian yang sama.");
  },
  () => {
    const [i,j] = shuffle([0,1,2,3] as const);
    const a:FiguralSpec = {shape:"arrow",angle:0,cornerDot:i};
    const c:FiguralSpec = {shape:"arrow",angle:0,cornerDot:j};
    const point = (s:FiguralSpec) => ({...s,angle:45+90*s.cornerDot!});
    const t=point(c);
    return puzzle("pointer",{kind:"analogy",a,b:point(a),c},t,
      [c,...[90,180,270].map(step=>({...t,angle:(t.angle+step)%360}))],
      "Panah diarahkan ke sudut berikutnya searah jarum jam dari titik penanda. Titik tidak berpindah.", "Arah akhir panah mengikuti letak titik. Pilih hubungan yang sama pada pasangan kedua.");
  },
];

const overlays = {
  union:(a:number,b:number)=>a|b,
  overlap:(a:number,b:number)=>a&b,
  exclusive:(a:number,b:number)=>a^b,
  remove:(a:number,b:number)=>a&~b,
};

function overlay(name:keyof typeof overlays, why:string) {
  const cells:FiguralSpec[] = [];
  let alternatives:number[] = [];
  for(let r=0;r<3;r++) {
    // Always include common, exclusive and unfilled cells. Every operator has a distinct result.
    const ids = shuffle(positions);
    const common = mask(...ids.slice(0,randInt(1,2)));
    const a = common | mask(...ids.slice(2,randInt(3,5)));
    const b = common | mask(...ids.slice(5,randInt(6,8)));
    cells.push(grid(a),grid(b),grid(overlays[name](a,b)));
    alternatives = [a,b,b&~a,...Object.values(overlays).map(fn=>fn(a,b))];
  }
  const t=cells.pop()!;
  return tiles(name,{kind:"matrix",cols:3,cells},t.mask!,alternatives,why);
}

export const extraMatrices = [
  () => overlay("union","Gabungkan dua roda di kiri. Setiap posisi yang terisi di salah satu atau kedua kisi tetap terisi di hasil."),
  () => overlay("overlap","Pertahankan hanya posisi yang sama-sama terisi pada dua roda pertama di setiap baris."),
  () => overlay("exclusive","Tumpangkan dua roda pertama. Posisi yang hanya terisi sekali tetap gelap, posisi yang terisi dua kali menjadi terang."),
  () => overlay("remove","Mulai dari roda kiri. Hapus semua bagian yang posisinya terisi juga di roda tengah. Bagian baru dari tengah tidak ikut ditambahkan."),
  () => {
    const cells=shuffle(asymmetric).slice(0,3).flatMap(v=>[v,transforms.quarter(v),transforms.half(v)].map(grid));
    const t=cells.pop()!;
    return tiles("row-turn",{kind:"matrix",cols:3,cells},t.mask!,
      transformsList.map(fn=>fn(cells[7].mask!)),
      "Dalam tiap baris, putar kisi 90° searah jarum jam untuk setiap langkah ke kanan. Kisi terakhir merupakan putaran 180° dari kisi kiri bawah.");
  },
  () => {
    const cells:FiguralSpec[] = [];
    for (let i=0;i<3;i++) {
      const order=shuffle(positions);
      const split=randInt(2,4);
      cells.push(grid(mask(...order.slice(0,split))),grid(mask(...order.slice(split,6))),grid(mask(...order.slice(6))));
    }
    const t=cells.pop()!;
    return tiles("partition",{kind:"matrix",cols:3,cells},t.mask!,[],
      "Di tiap baris, kesembilan posisi terisi tepat sekali jika tiga roda ditumpuk. Lengkapi posisi yang masih kosong setelah menggabungkan kedua roda di kiri.");
  },
];
