const conditions = {
  'A': (n) => n >= 91,
  'B+': (n) => n >= 80,
  'B': (n) => n >= 70,
  'C+': (n) => n >= 60,
  'C': (n) => n >= 50,
  'D': (n) => n < 50,
}

const nilai = 90.5;
const nama = 'Hanif Dwy Putra S';

const matched = Object.entries(conditions).find(([, fn]) => fn(nilai));
const [grade] = matched;

console.log(`Nama: ${nama}\nNilai: ${nilai}\nGrade: ${grade}`);
