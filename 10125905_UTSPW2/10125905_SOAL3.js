let kalimat = [
    'JavaScript',
    'Sedang',
    'Belajar',
];

console.log('Kalimat sebelum disort:', kalimat);
kalimat = kalimat.sort(); // no 1 - Urutkan kalimat dan tampilkan hasilnya
console.log('1. Hasil sort:', kalimat);

const removedLast = kalimat.pop(); // no 2 - Hilangkan isi array paling akhir, perlihatkan array yang dihapus dan tampilkan hasilnya
console.log('2. Array setelah dihapus:', kalimat);
console.log('2. Kata yang dihapus:', removedLast);

kalimat.unshift('HANIF DWY PUTRA S'); // no 3 - Tambahkan nama pertama kalian di awal array
console.log('3. Hasil penambahan nama di awal array:', kalimat);
kalimat.push('di UNIKOM'); // no 4 - Tambahkan "di UNIKOM" pada akhir array
console.log('4. Hasil penambahan "di UNIKOM" di akhir array:', kalimat);

console.log('5. Hasil array jadi string:', kalimat.join(' ')); // no 5 - Ubah array yang dibuat menjadi string dan mengganti koma menjadi spasi, tampilkan hasilnya
