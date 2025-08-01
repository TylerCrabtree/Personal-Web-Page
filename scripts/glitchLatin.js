const canvas3 = document.getElementById('text-rain3');
  const ctx3 = canvas3.getContext('2d');
  // Only use individual characters from the Latin phrases
  const latinChars = 'HOMOIOUSIOSARIANUSHAERETICUSFILIONONAEQUALISSICRUITUNIVERSUSORDOUNUSDEUSTRINITASINUNAESSENTIACREDOINDEUMPATREMOMNIPOTENTEMFILIOSUBAEQUALITATEDEICONSUBSTANTIALISFILIUSET PATRISVERUSDEUSEXVEREODEOFILIUSNONAEQUALISPATRIS'.split('');
  canvas3.width = window.innerWidth;
  canvas3.height = window.innerHeight;

  const fontSize3 = 16;
  const columns3 = Math.floor(canvas3.width / fontSize3);
  const drops3 = Array(columns3).fill(1);

  let intervalId3 = null;
  let fadeOut3 = false;
  let fadeAlpha3 = 0.05;
  let glitchActive3 = false;
  let glitchStartTime3 = 0;

  function draw3() {
    // Fade background to black
    ctx3.fillStyle = fadeOut3 ? `rgba(0, 0, 0, ${fadeAlpha3})` : 'rgba(0, 0, 0, 0.05)';
    ctx3.fillRect(0, 0, canvas3.width, canvas3.height);

    ctx3.fillStyle = '#ff69b4'; // Pink color
    ctx3.font = `${fontSize3}px monospace`;

    for (let i = 0; i < drops3.length; i++) {
      const char = latinChars[Math.floor(Math.random() * latinChars.length)];
      ctx3.fillText(char, i * fontSize3, drops3[i] * fontSize3);

      if (drops3[i] * fontSize3 > canvas3.height && Math.random() > 0.975) {
        drops3[i] = 0;
      }

      drops3[i]++;
    }

    if (fadeOut3) {
      fadeAlpha3 += 0.02;
      if (!glitchActive3 && fadeAlpha3 >= 0.15) {
        glitchActive3 = true;
        glitchStartTime3 = Date.now();
      }

      if (glitchActive3) {
        drawGlitch3();

        if (Date.now() - glitchStartTime3 > 1000) {
          clearInterval(intervalId3);
          ctx3.clearRect(0, 0, canvas3.width, canvas3.height);
        }
      }
    }
  }

  function drawGlitch3() {
    const lineHeight = fontSize3;
    const glitchLines = 5;
    for (let i = 0; i < glitchLines; i++) {
      const y = Math.floor(Math.random() * canvas3.height / lineHeight) * lineHeight;
      const shift = (Math.random() * 20) - 10;
      const width = canvas3.width;
      const imageData = ctx3.getImageData(0, y, width, lineHeight);
      ctx3.clearRect(0, y, width, lineHeight);
      ctx3.putImageData(imageData, shift, y);
    }
  }

  setTimeout(() => {
    intervalId3 = setInterval(draw3, 33);

    setTimeout(() => {
      fadeOut3 = true;
    }, 10000);
  }, 20000);