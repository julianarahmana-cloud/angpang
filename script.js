function hitungCinta() {
  let nama1 = document.getElementById("nama1").value;
  let nama2 = document.getElementById("nama2").value;

  if (nama1 === "" || nama2 === "") {
    alert("Isi kedua nama ya 💕");
    return;
  }

  let nilai = Math.floor(Math.random() * 41) + 60; // 60 - 100

  let pesan = "";
  if (nilai > 85) {
    pesan = "Jodoh sejati 💍💖";
  } else if (nilai > 70) {
    pesan = "Cocok banget 💕";
  } else {
    pesan = "Butuh usaha lagi 💗";
  }

  document.getElementById("hasil").innerHTML =
    `❤️ ${nama1} & ${nama2} ❤️<br>Kecocokan: ${nilai}%<br>${pesan}`;
}
