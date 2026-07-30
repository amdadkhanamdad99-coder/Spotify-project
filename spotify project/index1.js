let plus = document.querySelector(".plus");
let dropdown = document.querySelector(".dropdown");
let plusicon = document.querySelector(".plusicon");

plus.addEventListener("click", function (e) {
  e.stopPropagation();
  dropdown.classList.toggle("show");
  plusicon.classList.toggle("rotate");
});

window.addEventListener("click", function () {
  dropdown.classList.remove("show");

  plusicon.classList.remove("rotate");
});

// new lise

let currentSong = new Audio(); // akdom opera dici jatea global variable hisebe use kora jai
let songs;
let currfolder;
async function getsongs(folder) {
  currfolder = folder;
  console.log("Loading:", folder);
  let a = await fetch(`http://127.0.0.1:5500/spotify%20project/${folder}/`);
  let response = await a.text();
  let div = document.createElement("div");
  div.innerHTML = response;
  let as = div.getElementsByTagName("a");
  songs = [];

  let allsong = document.querySelector(".songlist");
  let songul = allsong.getElementsByTagName("ul")[0];
  songul.innerHTML = ""; // আগের গান মুছে নতুন গান আনবে

  // ১. সব গান আগে Array-তে পুশ করুন
  for (let index = 0; index < as.length; index++) {
    const element = as[index];
    if (element.href.endsWith(".mp3")) {
      songs.push(element.href.split("/").pop());
    }
  }

  // ২. এবার UI-তে গানগুলো দেখান
  for (const song of songs) {
    songul.innerHTML += `<li>
        <div class="song1">
            <img class="invert" src="musicicon.svg" alt="">
            <div class="info">
                <div>${decodeURIComponent(song)}</div>
                <div>AmDaD</div>
            </div>
            <span class="playnow">Play Now</span>
            <div class="play2">
                <img src="play.svg" alt="play" class="play2">
            </div>
        </div>
    </li>`;
  }
  

  // ৩. প্লেলিস্টের গানে ক্লিক করলে প্লে/পজ টগল করার লজিক
  Array.from(songul.getElementsByTagName("li")).forEach((e) => {
    e.addEventListener("click", () => {
      let songName = e.querySelector(".info").firstElementChild.innerHTML.trim();

      if (decodeURIComponent(currentSong.src).includes(songName)) {
        currentSong.paused ? currentSong.play() : currentSong.pause();
      } else {
        PlayMusic(songName);
      }
    });
  });
  return songs;
}

function PlayMusic(track, pause = false) {
  const play = document.querySelector(".play");

  currentSong.src = `./${currfolder}/` + track;

  if (!pause) {
    currentSong.play();
    play.src = "./pause.svg";
  }

  document.querySelector(".songinfo").textContent = decodeURIComponent(track);

  document.querySelector(".songtime").textContent = "00:00 / 00:00";
}




async function displayAlbum() {
  let songContainer = document.querySelector("#songContainer");
  let artistContainer = document.querySelector("#artistContainer");
   let song2Container = document.querySelector("#song2Container");

  // শুরুতেই কন্টেইনার খালি করে রাখা
  if (songContainer) songContainer.innerHTML = "";
  if (artistContainer) artistContainer.innerHTML = "";

  let catagories = ["SONG", "ARTIST","SONG2"];
  for (let catagory of catagories) {
    try {
      let a = await fetch(
        `http://127.0.0.1:5500/spotify%20project/songs/${catagory}/`
      );
      let response = await a.text();
      let div = document.createElement("div");
      div.innerHTML = response;
      let anchors = Array.from(div.getElementsByTagName("a"));

      // ✅ ক্যাটাগরি অনুযায়ী টার্গেট কন্টেইনার বেছে নেওয়া
      let targetContainer = catagory === "SONG" ? songContainer: catagory === "ARTIST"? artistContainer: song2Container;

      // forEach তুলে দিয়ে for...of ব্যবহার করা হয়েছে যেন সিরিয়াল বজায় থাকে
      for (let e of anchors) {
        let parts = e.href.split("/").filter((x) => x !== "");
        let folder = parts[parts.length - 1];

        // রুট ফোল্ডার ও অপ্রয়োজনীয় লিংক বাদ দেওয়ার ফিল্টার  
        let decodedFolder = decodeURIComponent(folder);

        if (
          folder &&
          decodedFolder !== catagory &&
          decodedFolder !== "songs" &&
          decodedFolder !== "spotify project" &&
          !folder.includes(".")
        ) {
          try {
            let infoFetch = await fetch(
              `http://127.0.0.1:5500/spotify%20project/songs/${catagory}/${folder}/info.json`
            );

            if (infoFetch.ok) {
              let response = await infoFetch.json();
              let cardDesc =
                response.description || response.discription || "";

              if (targetContainer) {
                targetContainer.innerHTML += `
                <div data-category="${catagory}" data-folder="${folder}" class="cards">
                    <img src="/spotify project/songs/${catagory}/${folder}/cover.jpg" alt="${response.title}">
                    <button id="butt1"><i class="fa-solid fa-play"></i></button>
                    <h3><span>${response.title}</span></h3>
                    <p><span>${cardDesc}</span></p>
                </div>`;
              }
            }
          } catch (err) {
            console.log(
              `Error loading info.json from ${catagory}/${folder}:`,
              err
            );
          }
        }
      }
    } catch (err) {
      console.log(`Error fetching category ${catagory}:`, err);
    }
  }
}



async function main() {
  // get the list of all songs
  await getsongs("songs/SONG/ncs");
  PlayMusic(songs[0], true); // first song play korbe

  // call display album for change ar load card
  await displayAlbum();


  // ✅ গান Play হলে: সক্রিয় কার্ডে 'active' ক্লাস যোগ হবে
  currentSong.addEventListener("play", () => {
    document.querySelector(".play").src = "./pause.svg";

    // প্লেলিস্ট সিঙ্ক
    document.querySelectorAll(".songlist .play2 img").forEach((img) => (img.src = "play.svg"));
    let activeSong = Array.from(document.querySelectorAll(".songlist li")).find((li) =>
      decodeURIComponent(currentSong.src).includes(li.querySelector(".info div").innerText.trim())
    );
    if (activeSong) activeSong.querySelector(".play2 img").src = "pause.svg";

    // 🌟 কার্ড সিঙ্ক এবং Active ক্লাস যুক্ত করা
    document.querySelectorAll(".cards").forEach((card) => {
      card.classList.remove("active"); // আগের সব active সরিয়ে দেওয়া
      card.querySelector("#butt1 i").className = "fa-solid fa-play";
    });

    let activeCard = document.querySelector(`.cards[data-folder="${currfolder.split('/').pop()}"]`);
    if (activeCard) {
      activeCard.classList.add("active"); // যে কার্ড বাজছে সেটায় active ক্লাস যোগ
      activeCard.querySelector("#butt1 i").className = "fa-solid fa-pause";
    }
  });

  // ✅ গান Pause হলে: active ক্লাস থাকবে (যাতে বাটন শো থাকে) কিন্তু আইকন Play হবে
  currentSong.addEventListener("pause", () => {
    document.querySelector(".play").src = "./play.svg";
    document.querySelectorAll(".songlist .play2 img").forEach((img) => (img.src = "play.svg"));
    
    // কার্ডের আইকন Pause থেকে Play বানানো
    document.querySelectorAll(".cards #butt1 i").forEach((i) => (i.className = "fa-solid fa-play"));
  });

  //Attach an event listener to the play button in the playbar next, previous, playpause
  let play = document.querySelector(".play");
  play.addEventListener("click", function () {
    if (currentSong.paused) {
      currentSong.play();
      play.src = "./pause.svg";
    } else {
      currentSong.pause();
      play.src = "./play.svg";
    }
  });

  // listen to the timeupdate event of the audio element
  function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
      return "00:00";
    }
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(remainingSeconds).padStart(2, "0");

    return `${formattedMinutes}:${formattedSeconds}`;
  }

  currentSong.addEventListener("timeupdate", () => {
    console.log(currentSong.currentTime, currentSong.duration);

    document.querySelector(".songtime").innerHTML =
      `${secondsToMinutesSeconds(currentSong.currentTime)}  
             /${secondsToMinutesSeconds(currentSong.duration)}`;
  });

  let songtime = document.querySelector(".songtime");
  let circle = document.querySelector(".circle");

  //listen for time update event of the audio element and update the seekbar accordingly
  currentSong.addEventListener("timeupdate", () => {
    console.log(currentSong.currentTime, currentSong.duration);

    songtime.innerHTML = `${secondsToMinutesSeconds(currentSong.currentTime)} /
                                ${secondsToMinutesSeconds(currentSong.duration)}`;
    circle.style.left =
      (currentSong.currentTime / currentSong.duration) * 100 + "%";
  });

  //add a click seekbar will be run anywhere
  let seekbar = document.querySelector(".seekbar");
  seekbar.addEventListener("click", (e) => {
    let parcent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
    // akanea e.offsetX manea x axis ata kea / korbo e.target.jeta
    // getboundingClientRect() ata akta function
    // .width rakea  * 100 dia gon korbo
    circle.style.left = parcent + "%";

    currentSong.currentTime = (currentSong.duration * parcent) / 100;
    // akanea cuurentsong.currentTime manea current song er time kea set korbo * korea parcent / 100 dia divide korbo
  });

  // add eventlistener for hambargur

  let hambag = document.querySelector(".hambergur");
  let left = document.querySelector(".left");
  hambag.addEventListener("click", () => {
    left.style.left = "0";
  });
  // add eventlistener for closed
  let closed = document.querySelector(".closed");

  closed.addEventListener("click", () => {
    left.style.left = "-120%";
  });

  // add eventlistener to prev & next
  let prev = document.querySelector(".previous");
  let next = document.querySelector(".next");
  let volume = document.querySelector(".volume");

  prev.addEventListener("click", () => {
    let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
    if (index - 1 >= 0) {
      PlayMusic(songs[index - 1]);
    }
  });

  // add eventlistener to prev & next
  next.addEventListener("click", () => {
   let currentTrackName = decodeURIComponent(currentSong.src.split("/").slice(-1)[0]);
let index = songs.indexOf(currentTrackName);
    // akanea songs gola kea indexof a currentsong manea all song.src gola
    // split manea koto toko katea play korbea url .slice manea katea \(-1) korbo last past naor jonno and [0] and last a 0 korea dibo
    if (index + 1 < songs.length) {
      PlayMusic(songs[index + 1]);
    }
  });
  // add volume
  let range = document.querySelector(".range");
  let process = range.getElementsByTagName("input")[0];
  process.addEventListener("change", (e) => {
    currentSong.volume = parseInt(e.target.value) / 100;
  });

  // load playlist add card list

 // ✅ কার্ডে ক্লিক করলে একই অ্যালবামে Play/Pause টগল হবে, নতুন অ্যালবাম হলে ১ম গান বাজবে
  document.querySelectorAll(".cardcontainer").forEach((container) => {
    container.addEventListener("click", async (e) => {
      let card = e.target.closest(".cards");
      if (!card) return;

      let folder = card.dataset.folder;
      let category = card.dataset.category;
      let folderPath = `songs/${category}/${folder}`;

      if (currfolder === folderPath) {
        currentSong.paused ? currentSong.play() : currentSong.pause();
      } else {
        songs = await getsongs(folderPath);
        if (songs && songs.length > 0) PlayMusic(songs[0]);
      }
    });
  });

//     // ✅ সব কার্ড কন্টেইনারে ক্লিক ইভেন্ট যুক্ত করুন
// document.querySelectorAll(".cardcontainer").forEach((container) => {
//   container.addEventListener("click", async (e) => {
//     let card = e.target.closest(".cards");
//     if (card) {
//       let folder = card.dataset.folder;
//       let category = card.dataset.category;
//       songs = await getsongs(`songs/${category}/${folder}`);
//       if (songs && songs.length > 0) {
//         PlayMusic(songs[0]);
//       }
//     }
//   });
// });

  // add volume svg and mute

  let volimg = document.querySelector(".volume>img");
  volimg.addEventListener("click", (e) => {
    if (e.target.src.includes("volume.svg")) {
      e.target.src = e.target.src.replace("volume.svg", "mute.svg");
      currentSong.volume = 0;
      let process = (range.getElementsByTagName("input")[0].value = 0);
    } else {
      e.target.src = e.target.src.replace("mute.svg", "volume.svg");
      currentSong.volume = 0.1;
      let process = (range.getElementsByTagName("input")[0].value = 10);
    }
  });

  // work for left right image scroll btn
  const container = document.querySelector(".cardcontainer");
  const btnLeft = document.getElementById("slideLeft");
  const btnRight = document.getElementById("slideRight");
  btnLeft.addEventListener("click", () => {
    container.scrollBy({ left: -500, behavior: "smooth" });
  });

  btnRight.addEventListener("click", () => {
    container.scrollBy({ left: 400, behavior: "smooth" });
    btnLeft.style.display = "flex";
  });

  //akanea left button soro tea hide takbea
  container.addEventListener("scroll", () => {
    if (container.scrollLeft <= 0) {
      btnLeft.style.display = "none";
    } else {
      btnLeft.style.display = "flex";
    }
    // right hide hibea jokon card takbea na
    let maxscroll = container.scrollWidth - container.clientWidth;
    // Akanea maxscroll=সর্বোচ্চ কতটুকু ডানে স্ক্রোল করা সম্ভব। container.scrollWidth: ভেতরে সব কার্ড নিয়ে কন্টেইনারের মোট দৈর্ঘ্য।
    // container.clientWidth: স্ক্রিনে কন্টেইনারটির যতটুকু অংশ দেখা যাচ্ছে।
    if (container.scrollLeft >= maxscroll - 5) {
      // (এখানে ১ বা ২ পিক্সেল মার্জিন অফসেটের জন্য -5 ধরা ভালো)
      btnRight.style.display = "none";
    } else {
      btnRight.style.display = "flex";
    }
  });
}



main();
