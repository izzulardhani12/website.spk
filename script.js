// =========================
// KONVERSI GAP KE BOBOT
// =========================

function bobotGap(gap){

const tabel = {
0:5,
1:4.5,
"-1":4,
2:3.5,
"-2":3,
3:2.5,
"-3":2,
4:1.5,
"-4":1
};

return tabel[gap] || 1;

}

// =========================
// TAMBAH BARIS
// =========================

function tambahBaris(){

const tbody =
document.getElementById("dataTable");

tbody.innerHTML += `

<tr>

<td>
<input placeholder="Nama Alternatif">
</td>

<td><input value="0"></td>
<td><input value="0"></td>
<td><input value="0"></td>
<td><input value="0"></td>
<td><input value="0"></td>

</tr>

`;

}

// =========================
// HITUNG PROFILE MATCHING
// =========================

function hitung(){

const t1 =
Number(document.getElementById("t1").value);

const t2 =
Number(document.getElementById("t2").value);

const t3 =
Number(document.getElementById("t3").value);

const t4 =
Number(document.getElementById("t4").value);

const t5 =
Number(document.getElementById("t5").value);

let rows =
document.querySelectorAll("#dataTable tr");

let data = [];

let html = "";

// ======================================
// STEP 1 GAP
// ======================================

html += `
<div class="glass-card">

<h2>1. Menentukan GAP</h2>

<table>

<tr>
<th>Nama</th>
<th>C1</th>
<th>C2</th>
<th>C3</th>
<th>C4</th>
<th>C5</th>
</tr>
`;

rows.forEach(row=>{

let input =
row.querySelectorAll("input");

let nama =
input[0].value;

let c1 =
Number(input[1].value);

let c2 =
Number(input[2].value);

let c3 =
Number(input[3].value);

let c4 =
Number(input[4].value);

let c5 =
Number(input[5].value);

let g1 = c1 - t1;
let g2 = c2 - t2;
let g3 = c3 - t3;
let g4 = c4 - t4;
let g5 = c5 - t5;

data.push({
nama,
gap:[g1,g2,g3,g4,g5]
});

html += `
<tr>

<td>${nama}</td>

<td>${g1}</td>
<td>${g2}</td>
<td>${g3}</td>
<td>${g4}</td>
<td>${g5}</td>

</tr>
`;

});

html += `
</table>
</div>
<br>
`;

// ======================================
// STEP 2 BOBOT GAP
// ======================================

html += `
<div class="glass-card">

<h2>2. Konversi GAP Menjadi Bobot</h2>

<table>

<tr>
<th>Nama</th>
<th>C1</th>
<th>C2</th>
<th>C3</th>
<th>C4</th>
<th>C5</th>
</tr>
`;

data.forEach(item=>{

let b1 =
bobotGap(item.gap[0]);

let b2 =
bobotGap(item.gap[1]);

let b3 =
bobotGap(item.gap[2]);

let b4 =
bobotGap(item.gap[3]);

let b5 =
bobotGap(item.gap[4]);

item.bobot = [
b1,b2,b3,b4,b5
];

html += `
<tr>

<td>${item.nama}</td>

<td>${b1}</td>
<td>${b2}</td>
<td>${b3}</td>
<td>${b4}</td>
<td>${b5}</td>

</tr>
`;

});

html += `
</table>
</div>
<br>
`;

// ======================================
// STEP 3 NCF
// ======================================

html += `
<div class="glass-card">

<h2>3. Menghitung Nilai Core Factor (NCF)</h2>

<table>

<tr>
<th>Nama</th>
<th>Perhitungan</th>
<th>NCF</th>
</tr>
`;

data.forEach(item=>{

let ncf =
(
item.bobot[0]
+
item.bobot[1]
+
item.bobot[4]
)/3;

item.ncf = ncf;

html += `
<tr>

<td>${item.nama}</td>

<td>
(
${item.bobot[0]}
+
${item.bobot[1]}
+
${item.bobot[4]}
) / 3
</td>

<td>
${ncf.toFixed(2)}
</td>

</tr>
`;

});

html += `
</table>
</div>
<br>
`;

// ======================================
// STEP 4 NSF
// ======================================

html += `
<div class="glass-card">

<h2>4. Menghitung Nilai Secondary Factor (NSF)</h2>

<table>

<tr>
<th>Nama</th>
<th>Perhitungan</th>
<th>NSF</th>
</tr>
`;

data.forEach(item=>{

let nsf =
(
item.bobot[2]
+
item.bobot[3]
)/2;

item.nsf = nsf;

html += `
<tr>

<td>${item.nama}</td>

<td>
(
${item.bobot[2]}
+
${item.bobot[3]}
) / 2
</td>

<td>
${nsf.toFixed(2)}
</td>

</tr>
`;

});

html += `
</table>
</div>
<br>
`;

// ======================================
// STEP 5 NILAI AKHIR
// ======================================

html += `
<div class="glass-card">

<h2>5. Menghitung Nilai Akhir</h2>

<table>

<tr>
<th>Nama</th>
<th>NCF</th>
<th>NSF</th>
<th>Nilai Akhir</th>
</tr>
`;

data.forEach(item=>{

let akhir =
(
0.6 * item.ncf
)
+
(
0.4 * item.nsf
);

item.akhir = akhir;

html += `
<tr>

<td>${item.nama}</td>

<td>${item.ncf.toFixed(2)}</td>

<td>${item.nsf.toFixed(2)}</td>

<td>
<b>${akhir.toFixed(2)}</b>
</td>

</tr>
`;

});

html += `
</table>
</div>
<br>
`;

// ======================================
// STEP 6 RANKING
// ======================================

data.sort(
(a,b)=>b.akhir-a.akhir
);

html += `
<div class="glass-card">

<h2>6. Perankingan</h2>

<table>

<tr>

<th>Ranking</th>
<th>Nama</th>
<th>Nilai Akhir</th>

</tr>
`;

data.forEach((item,index)=>{

let medal = "";

if(index===0){
medal="🥇";
}
else if(index===1){
medal="🥈";
}
else if(index===2){
medal="🥉";
}
else{
medal="🏅";
}

html += `
<tr>

<td>
${medal}
${index+1}
</td>

<td>
${item.nama}
</td>

<td>
<b>
${item.akhir.toFixed(2)}
</b>
</td>

</tr>
`;

});

html += `
</table>

<br>

<div style="
text-align:center;
padding:25px;
border-radius:20px;
background:rgba(59,130,246,.08);
border:1px solid rgba(59,130,246,.2);
">

<h2>
🏆 Alternatif Terbaik
</h2>

<h1 style="
margin-top:15px;
font-size:40px;
">

${data[0].nama}

</h1>

<p>

Nilai Akhir :
<b>${data[0].akhir.toFixed(2)}</b>

</p>

</div>

</div>
`;

document.getElementById("hasil")
.innerHTML = html;

// scroll otomatis ke hasil

document
.getElementById("hasil")
.scrollIntoView({
behavior:"smooth"
});

}