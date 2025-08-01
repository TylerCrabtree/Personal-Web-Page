// Kipling poem
  const kiplingPoem = `<p> I wish I could have saved <span>her</span>;
  she was alive a few hours ago;
  but I <span>failed</span>;
  through failure I found <span>struggle</span>
  and through my struggle I found <span>Hitler</span>;
  <span> Lying mouths will be shut</span>;
  They took <span>her</span> from me, while <span>blaming</span>
</p>`;

  function insertPoemIntoDivs() {
    const textDivs = document.querySelectorAll(".text");
    textDivs.forEach((div) => {
      div.innerHTML = kiplingPoem;
    });
  }

  function flipCard() {
    document.getElementById('flip-container').classList.toggle('flip');
  }

  const videos = [
  "https://www.youtube.com/embed/2ZvYSXuBLms?si=VB6mGbuymBWo-kbU",
  "https://www.youtube.com/embed/dQ1ie_ZUZ7k?si=Pd7jSNbZ8narKAvL",
  "https://www.youtube.com/embed/Vr4vIyNaSjk?si=kcq4mJRY5KmbGqUA"
  ];

  function getRandomVideo() {
    const randomIndex = Math.floor(Math.random() * videos.length);
    return videos[randomIndex];
  }

  document.addEventListener("DOMContentLoaded", () => {
    insertPoemIntoDivs();
    document.getElementById('random-video').src = getRandomVideo();
  });