  // Floating petals
      const petals = ['🌸', '🌺', '✿', '❀', '💮', '🌷'];
      for (let i = 0; i < 18; i++) {
        const el = document.createElement('div');
        el.className = 'petal';
        el.textContent = petals[Math.floor(Math.random() * petals.length)];
        el.style.left = Math.random() * 100 + 'vw';
        el.style.fontSize = (0.7 + Math.random() * 1.2) + 'rem';
        el.style.animationDuration = (8 + Math.random() * 12) + 's';
        el.style.animationDelay = (Math.random() * 12) + 's';
        document.body.appendChild(el);
      }

      // Sparkles
      for (let i = 0; i < 30; i++) {
        const sp = document.createElement('div');
        sp.className = 'sparkle';
        sp.style.left = Math.random() * 100 + 'vw';
        sp.style.top = Math.random() * 100 + 'vh';
        sp.style.animationDuration = (2 + Math.random() * 4) + 's';
        sp.style.animationDelay = (Math.random() * 5) + 's';
        sp.style.width = sp.style.height = (2 + Math.random() * 3) + 'px';
        document.body.appendChild(sp);
      }

      // No button escape
      const noBtn = document.getElementById('noButton');
      // Initial placement near the yes button area
      noBtn.style.left = '55%';
      noBtn.style.top = '72%';

      function moveButton() {
        const pad = 80;
        const x = pad + Math.random() * (window.innerWidth - pad * 2 - noBtn.offsetWidth);
        const y = pad + Math.random() * (window.innerHeight - pad * 2 - noBtn.offsetHeight);
        noBtn.style.left = x + 'px';
        noBtn.style.top = y + 'px';
      }

      // Yes button — burst particles then redirect
      function handleYes(e) {
        const emojis = ['💕','💖','🌹','✨','💝','🎉','🌸','💗'];
        for (let i = 0; i < 20; i++) {
          const burst = document.createElement('div');
          burst.className = 'burst';
          burst.textContent = emojis[Math.floor(Math.random() * emojis.length)];
          burst.style.left = e.clientX + 'px';
          burst.style.top = e.clientY + 'px';
          const angle = Math.random() * 360;
          const dist = 80 + Math.random() * 120;
          burst.style.setProperty('--tx', Math.cos(angle * Math.PI / 180) * dist + 'px');
          burst.style.setProperty('--ty', Math.sin(angle * Math.PI / 180) * dist + 'px');
          burst.style.setProperty('--rot', (Math.random() * 360) + 'deg');
          document.body.appendChild(burst);
          setTimeout(() => burst.remove(), 900);
        }
        setTimeout(() => window.location.href = 'yes.html', 700);
      }