import { useState } from 'react'
import './App.css'

// PENJELASAN DARI APP NYA

// 1) InirendernyaAppsBoard adalah komponen utama yang pertama kali di-render oleh React.
//    Komponen ini mengelola status permainan tic-tac-toe dengan:
//    - state comoponentsquares untuk menyimpan nilai tiap kotak (X, O, atau kosong)
//    - state isTrue untuk menentukan giliran pemain (X atau O)
//    - fungsi handleClick untuk menangani klik, update state, dan memicu render ulang

// 2) hitungPemenang digunakan untuk mengecek apakah sudah ada pemenang.
//    Fungsi ini memeriksa semua kombinasi kemenangan yang mungkin.
//    (Fungsi ini dipanggil saat render untuk menentukan status "pemenang" atau "giliran".)

// 3) IniComponentSquare adalah komponen persegi (tombol) yang di-render di dalam InirendernyaAppsBoard.
//    Komponen ini dirender sebanyak 9 kali untuk membentuk papan 3x3.

// 4) Fungsi IniComponentSquare menampilkan sebuah tombol persegi:
//    - nilainya diambil dari properti value
//    - saat tombol diklik, memanggil fungsi aksiClick dari properti (yang akan menjalankan handleClick di Board)


// ------- ------

// IniComponentSquare adalah komponen persegi yang akan di render di dalam InirendernyaAppsBoard

// FUNGSI IniComponentSquare adalah untuk menampilkan sebuah tombol persegi yang nilainya 
// diambil dari properti value dan ketika tombol tersebut diklik, 
// akan memanggil fungsi aksiClick yang juga diterima sebagai properti.

// FUNGSI InirendernyaAppsBoard adalah komponen utama yang mengelola status permainan tic-tac-toe. 
// Komponen ini menggunakan state comoponentsquares untuk menyimpan nilai-nilai pada setiap persegi (X, O, atau kosong) dan state isTrue untuk menentukan giliran pemain (X atau O). Fungsi handleClick digunakan untuk menangani klik pada persegi, memperbarui status permainan, dan memeriksa apakah ada pemenang setelah setiap langkah. Jika ada pemenang, status akan menampilkan pemenang tersebut; jika tidak, akan menampilkan giliran pemain berikutnya.

// FUNGSI hitungPemenang digunakan untuk memeriksa apakah ada pemenang dalam permainan dengan memeriksa semua kombinasi 
// kemenangan yang mungkin.


// komponen persegi
function IniComponentSquare({value, aksiClick}) {
  return <button className="isinyasquarecss" onClick={aksiClick}>{value}</button>

}

// komponen papan utama
export default function InirendernyaAppsBoard() {
  const [comoponentsquares, setComponentsSquares] = useState(Array(9).fill(''));

  const [isTrue, setTrue] = useState(true);

  function handleClick(i) {
    if (comoponentsquares[i] || hitungPemenang(comoponentsquares)) return;
    const nextSquares = comoponentsquares.slice();
    if (isTrue) {
      nextSquares[i] = 'X';
    }else {
      nextSquares[i] = 'O';
    }


    // nextSquares[i] = 'X';
    setComponentsSquares(nextSquares);
    setTrue(!isTrue);
  }

  const pemenang = hitungPemenang(comoponentsquares);
  let status = '';
  if (pemenang) {
    status = 'Pemenang nya bos :' + pemenang;
  }else{
   if (isTrue ) {
    status = 'Giliran nya X'
   }else {
    status = 'Giliran nya O'
  }
}


  return (
    <>
      <div className='status'>{status}</div>
      <div className='dibungkuskotak'>
        <IniComponentSquare value={comoponentsquares[0]} aksiClick={() => handleClick(0)}/>
        <IniComponentSquare value={comoponentsquares[1]} aksiClick={() => handleClick(1)} />
        <IniComponentSquare value={comoponentsquares[2]} aksiClick={() => handleClick(2)} />
        <IniComponentSquare value={comoponentsquares[3]} aksiClick={() => handleClick(3)} />
        <IniComponentSquare value={comoponentsquares[4]} aksiClick={() => handleClick(4)}/>
        <IniComponentSquare value={comoponentsquares[5]} aksiClick={() => handleClick(5)}/>
        <IniComponentSquare value={comoponentsquares[6]} aksiClick={() => handleClick(6)} />
        <IniComponentSquare value={comoponentsquares[7]} aksiClick={() => handleClick(7)} />
        <IniComponentSquare value={comoponentsquares[8]} aksiClick={() => handleClick(8)} />
      </div>
      </>
  )
}

function hitungPemenang(comoponentsquares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    const a = lines[i][0];
    const b = lines[i][1];
    const c = lines[i][2];

    if (comoponentsquares[a] && comoponentsquares[a] === comoponentsquares[b] && comoponentsquares[a] === comoponentsquares[c]) {
      return comoponentsquares[a];
    }
  }

  return false;
}

