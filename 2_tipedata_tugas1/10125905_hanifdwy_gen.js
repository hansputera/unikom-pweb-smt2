const conditions = {
  'Pre Boomer': (n) => n < 1944,
  'Baby Boomer': (n) => n >= 1944 && n <= 1964,
  'Generasi X': (n) => n >= 1965 && n <= 1979,
  'Generasi Y (Millenials)': (n) => n >= 1980 && n <= 1994,
  'Generasi Z': (n) => n >= 1995 && n <= 2014,
  'Generasi Alpha': (n) => n >= 2015 && n <= 2024,
  'Generasi Beta': (n) => n >= 2025 && n <= 2039,
};

const tahun = 1990;
const nama = 'Hanif Dwy Putra S';

const matched = Object.entries(conditions).find(([, genFn]) => genFn(tahun));

if (matched) {
  const [generation] = matched;
  console.log(`${nama} dengan tahun lahir ${tahun} merupakan ${generation}`);
} else {
  console.log(`${nama} dengan tahun lahir ${tahun} tidak termasuk dalam generasi yang diketahui.`);
}
