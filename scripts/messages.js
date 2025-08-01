const randomMessages2 = [
      "NICE WEBSITE",
      "LOOKING GOOD",

    ];

    function showRandomMessage2() {
      const message = document.createElement('div');
      message.className = 'random-message2';
      message.innerText = randomMessages2[Math.floor(Math.random() * randomMessages2.length)];

      const top = Math.random() * 80 + 10;
      const left = Math.random() * 80 + 10;
      message.style.top = `${top}%`;
      message.style.left = `${left}%`;
      message.style.transform = 'translate(-50%, -50%)';

      document.body.appendChild(message);

      setTimeout(() => {
        message.style.opacity = '0';
        setTimeout(() => message.remove(), 300);
      }, 5000);
    }

    setInterval(showRandomMessage2, 17000);