
      // typing effect for hero console
      const line = "design(marca) + código(produto) === experiência";
      const el = document.getElementById("typed-line");
      const cur = document.getElementById("cur");
      const qed = document.getElementById("qed");
      let i = 0;
      function type() {
        if (i <= line.length) {
          el.textContent = line.slice(0, i);
          i++;
          setTimeout(type, 34);
        } else {
          cur.style.display = "none";
          setTimeout(() => qed.classList.add("show"), 350);
        }
      }
      setTimeout(type, 500);

      // scroll reveal
      const revealEls = document.querySelectorAll(".reveal");
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
            }
          });
        },
        { threshold: 0.15 },
      );
      revealEls.forEach((el) => io.observe(el));

      // proof chain connector fill + active nodes on scroll
      const chain = document.querySelector(".proof-chain");
      const fill = document.getElementById("connector-fill");
      const steps = document.querySelectorAll(".proof-step");
      let triggered = false;
      const io2 = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting && !triggered) {
              triggered = true;
              fill.style.width = "100%";
              steps.forEach((s, idx) => {
                setTimeout(() => s.classList.add("active"), idx * 420 + 200);
              });
            }
          });
        },
        { threshold: 0.4 },
      );
      if (chain) io2.observe(chain);


