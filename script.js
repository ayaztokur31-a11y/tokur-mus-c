
const songs = [
["I Deserve This","Yabancı"],
["I'm So Crazy for You","Yabancı"],
["All I Want Is You","Yabancı"],
["Eastcy","Yabancı"],
["Daddy Dreaming","Yabancı"],
["Ritual","Yabancı"],
["Out of Place","Yabancı"],

["Kuzu Kuzu","Tarkan"],
["Dudu","Tarkan"],
["Yolla","Tarkan"],
["Şımarık","Tarkan"],
["Gül Döktüm Yollarına","Tarkan"],
["Aşk","Sezen Aksu"],
["Geri Dön","Sezen Aksu"],
["İhanetten Geri Kalan","Sezen Aksu"],
["Sen Ağlama","Sezen Aksu"],
["Manifesto","Sezen Aksu"],
["Antidepresan","Mert Demir, Mabel Matiz"],
["A Canım","Mabel Matiz"],
["Gel","Mabel Matiz"],
["Sarmaşık","Mabel Matiz"],
["Aşk Yok Olmaktır","Mabel Matiz"],
["Çok Çok","Edis"],
["Martılar","Edis"],
["Yalancı","Edis"],
["Benim Ol","Edis"],
["Arıyorum","Edis"],
["İstersen","Buray"],
["Aşk Mı Lazım","Buray"],
["Sen Sevda mısın","Buray"],
["Tac Mahal","Buray"],
["Kurşun","Buray"],
["Bangır Bangır","Gülşen"],
["Dan Dan","Gülşen"],
["Of Of","Gülşen"],
["Yatcaz Kalkcaz Ordayım","Gülşen"],
["Sıfır Tolerans","Hadise"],
["Düm Tek Tek","Hadise"],
["Prenses","Hadise"],
["Sen Olsan Bari","Aleyna Tilki"],
["Yalnız Çiçek","Aleyna Tilki"],
["Cevapsız Çınlama","Aleyna Tilki"],
["Başıma Belasın","Simge"],
["Yankı","Simge"],
["Üzülmedin mi?","Simge"],
["Vaziyetler","Sıla"],
["Yan Benimle","Sıla"],
["İnşallah","Sıla"],
["Yalan","Sefo"],
["Bilmem Mi?","Sefo"],
["Tutsak","Merve Özbey"],
["Yaramızda Kalsın","Merve Özbey"],
["Geliyorum Yanına","Merve Özbey"],
["İki Aşık","Ersay Üner"],
["Nokta","Ersay Üner"],
["Affet","Müslüm Gürses"],
["Nilüfer","Müslüm Gürses"],
["Hangimiz Sevmedik","Müslüm Gürses"],
["Paramparça","Teoman"],
["Renkli Rüyalar Oteli","Teoman"],
["İstanbul'da Sonbahar","Teoman"],
["Senden Daha Güzel","Duman"],
["Seni Kendime Sakladım","Duman"],
["Her Şeyi Yak","Duman"],
["Belki Alışman Lazım","Duman"],
["Bir Derdim Var","mor ve ötesi"],
["Cambaz","mor ve ötesi"],
["Oyunbozan","mor ve ötesi"],
["Dünyanın Sonuna Doğmuşum","maNga"],
["Bir Kadın Çizeceksin","maNga"],
["Beni Benimle Bırak","maNga"],
["Yıldızların Altında","Kargo"],
["Son Defa","Kargo"],
["Hoşçakal","Şebnem Ferah"],
["Sil Baştan","Şebnem Ferah"],
["Mayın Tarlası","Şebnem Ferah"],
["Afili Yalnızlık","Emre Aydın"],
["Belki Bir Gün Özlersin","Emre Aydın"],
["Bu Yağmurlar","Emre Aydın"],
["Gelsin Hayat Bildiği Gibi","Ceza, Sezen Aksu"],
["Suspus","Ceza"],
["Neyim Var Ki","Ceza, Sagopa Kajmer"],
["Vasiyet","Sagopa Kajmer"],
["Bir Pesimistin Gözyaşları","Sagopa Kajmer"],
["Sarıl Bana","Ece Mumay"],
["Peri","Ece Mumay"],
["Bal","Gülşen"],
["Aşkım Benim","Mustafa Ceceli"],
["Aya Benzer","Mustafa Sandal"],
["Araba","Mustafa Sandal"],
["Pazara Kadar","Mustafa Sandal"],
["İsyankar","Mustafa Sandal"],
["Beni Çok Sev","Tarkan"],
["Firuze","Tarkan"],
["Kır Zincirlerini","Tarkan"],
["Hadi Bakalım","Sezen Aksu"],
["Keskin Bıçak","Sezen Aksu"],
["Yalnızlık Senfonisi","Model"],
["Pembe Mezarlık","Model"],
["Değmesin Ellerimiz","Model"],

["Keçe Kurdan","Aynur Doğan"],
["Dar Hejiroke","Aynur Doğan"],
["Ahmedo","Aynur Doğan"],
["Wey Dilo","Aynur Doğan"],
["Lo Şivano","Şivan Perwer"],
["Canê Canê","Şivan Perwer"],
["Lê Dîlberê","Şivan Perwer"],
["Kîne Em","Şivan Perwer"],
["Leyla","Ciwan Haco"],
["Dîlê Min","Ciwan Haco"],
["Gula Sor","Ciwan Haco"],
["Xezal","Ciwan Haco"],
["Ez Kevokim","Rojda"],
["Lo Şivano","Rojda"],
["Dayê","Rojda"],
["Heyran Jî","Hozan Beşir"],
["Dilo Dilo","Hozan Beşir"],
["Were Were","Koma Amed"],
["Çavreşa Min","Koma Amed"],
["Şerîna Min","Hozan Şerîf"]
];

const audio = document.getElementById("audio");
const list = document.getElementById("songList");
const title = document.getElementById("songTitle");
const artist = document.getElementById("songArtist");
const playButton = document.getElementById("playButton");
const progress = document.getElementById("progress");

let current = -1;

// Her şarkıya kendi yasal ses dosyasının adresini ekleyebilirsin.
const audioFiles = {};
audioFiles[0] = "muzikler/01.mp3";
audioFiles[1] = "muzikler/02.mp3";
audioFiles[2] = "muzikler/03.mp3";

function showSongs(filter = "") {
  list.innerHTML = "";

  songs.forEach((song, index) => {
    if (!(song[0] + song[1]).toLowerCase().includes(filter.toLowerCase())) return;

    const item = document.createElement("div");
    item.className = "song" + (index === current ? " active" : "");

    const name = document.createElement("span");
    name.textContent = (index + 1) + ". " + song[0];

    const singer = document.createElement("small");
    singer.textContent = song[1];

    item.append(name, singer);
    item.onclick = () => selectSong(index);

    list.appendChild(item);
  });
}

function selectSong(index) {
  current = index;
  title.textContent = songs[index][0];
  artist.textContent = songs[index][1];

  const file = audioFiles[index];

  if (file) {
    audio.src = file;
    audio.play().then(() => {
      playButton.textContent = "Ⅱ";
    }).catch(() => {
      playButton.textContent = "▶";
      alert("Şarkı başlatılamadı. Ses dosyasını kontrol et.");
    });
  } else {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    playButton.textContent = "▶";
    alert("Bu şarkının ses bağlantısı henüz eklenmedi.");
  }

  showSongs(document.getElementById("search").value);
}

function togglePlay() {
  if (current === -1) {
    selectSong(0);
    return;
  }

  if (audio.paused) {
    if (!audio.src) {
      alert("Önce bu şarkıya ses dosyası bağlantısı eklenmeli.");
      return;
    }

    audio.play();
    playButton.textContent = "Ⅱ";
  } else {
    audio.pause();
    playButton.textContent = "▶";
  }
}

function nextSong() {
  selectSong((current + 1) % songs.length);
}

function previousSong() {
  selectSong(current <= 0 ? songs.length - 1 : current - 1);
}

audio.addEventListener("ended", nextSong);

audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
    document.getElementById("currentTime").textContent =
      formatTime(audio.currentTime);
  }
});

audio.addEventListener("loadedmetadata", () => {
  document.getElementById("duration").textContent =
    formatTime(audio.duration);
});

progress.addEventListener("input", () => {
  if (audio.duration) {
    audio.currentTime = (progress.value / 100) * audio.duration;
  }
});

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return min + ":" + String(sec).padStart(2, "0");
}

document.getElementById("search").addEventListener("input", e => {
  showSongs(e.target.value);
});

showSongs();
