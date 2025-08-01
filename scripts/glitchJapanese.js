const canvas = document.getElementById('text-rain');
  const ctx = canvas.getContext('2d');

  const characters = 'あいうえおアイウエオカキクケコ가나다라마바사아자차카타파하1234567890'.split('');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const fontSize = 16;
  const columns = Math.floor(canvas.width / fontSize);
  const drops = Array(columns).fill(1);

  let intervalId = null;
  let fadeOut = false;
  let fadeAlpha = 0.05;
  let glitchActive = false;
  let glitchStartTime = 0;

  function drawGlitch() {
    // Randomly shift some horizontal lines to create glitch effect
    const lineHeight = fontSize;
    const glitchLines = 5;
    for (let i = 0; i < glitchLines; i++) {
      const y = Math.floor(Math.random() * canvas.height / lineHeight) * lineHeight;
      const shift = (Math.random() * 20) - 10; // shift left or right
      const width = canvas.width;

      // Copy the line and shift it horizontally
      const imageData = ctx.getImageData(0, y, width, lineHeight);
      ctx.clearRect(0, y, width, lineHeight);
      ctx.putImageData(imageData, shift, y);
    }
  }

  function draw() {
    // Stronger fade background during fadeOut phase
    ctx.fillStyle = fadeOut ? `rgba(0, 0, 0, ${fadeAlpha})` : 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0F0';
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = characters[Math.floor(Math.random() * characters.length)];
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }

      drops[i]++;
    }

    if (fadeOut) {
      fadeAlpha += 0.02; // faster fade
      if (!glitchActive && fadeAlpha >= 0.15) {
        glitchActive = true;
        glitchStartTime = Date.now();
      }

      // Glitch effect lasts ~1 second
      if (glitchActive) {
        drawGlitch();

        if (Date.now() - glitchStartTime > 1000) {
          clearInterval(intervalId);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
    }
  }

  setTimeout(() => {
    intervalId = setInterval(draw, 33);

    setTimeout(() => {
      fadeOut = true;
    }, 5000); // fade out after 5 seconds
  }, 90000); // start after 10 seconds