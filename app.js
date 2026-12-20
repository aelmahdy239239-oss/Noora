/* =========================================================
   سلمى — gift site
   gate · counter · interactions · games · matrix heart
   ========================================================= */

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const HEART_PATH =
    "M16 29S3 21.2 3 12.9C3 8.6 6.3 5.4 10.3 5.4c2.4 0 4.5 1.2 5.7 3.1 1.2-1.9 3.3-3.1 5.7-3.1 4 0 7.3 3.2 7.3 7.5C29 21.2 16 29 16 29z";

  const heartSVG = (color) =>
    '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="' +
    HEART_PATH +
    '" fill="' +
    color +
    '"/></svg>';

  let roseId = 0;
  const roseSVG = () => {
    const id = "rg" + roseId++;
    return (
      '<svg viewBox="0 0 40 40" aria-hidden="true"><defs><radialGradient id="' +
      id +
      '" cx="0.4" cy="0.34" r="0.72"><stop offset="0" stop-color="#ffc9d4"/><stop offset="0.5" stop-color="#e0243f"/><stop offset="1" stop-color="#6b0718"/></radialGradient></defs>' +
      '<g fill="url(#' +
      id +
      ')"><ellipse cx="20" cy="11" rx="7.4" ry="9.6"/><ellipse cx="20" cy="11" rx="7.4" ry="9.6" transform="rotate(72 20 20)"/><ellipse cx="20" cy="11" rx="7.4" ry="9.6" transform="rotate(144 20 20)"/><ellipse cx="20" cy="11" rx="7.4" ry="9.6" transform="rotate(216 20 20)"/><ellipse cx="20" cy="11" rx="7.4" ry="9.6" transform="rotate(288 20 20)"/></g>' +
      '<circle cx="20" cy="20" r="5.6" fill="#8e0f28"/>' +
      '<path d="M20 16.4a3.6 3.6 0 1 1-3.2 5.2" fill="none" stroke="#ffb3c1" stroke-width="1.1" stroke-linecap="round" opacity="0.75"/>' +
      "</svg>"
    );
  };

  /* ---------------------------------------------------------
     background : hearts, dust, flying roses
     --------------------------------------------------------- */

  (function background() {
    const heartsBox = $("hearts");
    const dustBox = $("dust");
    const rosesBox = $("roses");

    if (heartsBox) {
      const colors = ["#ff4d6d", "#ff8fa3", "#ffd166", "#ffe3e8"];
      for (let i = 0; i < 10; i++) {
        const s = document.createElement("span");
        const size = rand(9, 19);
        s.innerHTML = heartSVG(pick(colors));
        s.style.left = rand(0, 100) + "%";
        s.style.width = size + "px";
        s.style.height = size + "px";
        s.style.animationDuration = rand(12, 26) + "s";
        s.style.animationDelay = rand(-18, 4) + "s";
        s.style.opacity = String(rand(0.18, 0.42));
        heartsBox.appendChild(s);
      }
    }

    if (dustBox) {
      for (let i = 0; i < 18; i++) {
        const d = document.createElement("span");
        d.style.left = rand(0, 100) + "%";
        d.style.animationDuration = rand(14, 30) + "s";
        d.style.animationDelay = rand(-22, 3) + "s";
        d.style.transform = "scale(" + rand(0.6, 1.8) + ")";
        dustBox.appendChild(d);
      }
    }

    if (rosesBox && !reduceMotion) {
      for (let i = 0; i < 5; i++) {
        const r = document.createElement("div");
        r.className = "rose";
        const size = rand(18, 34);
        r.style.width = size + "px";
        r.style.height = size + "px";
        r.style.left = rand(2, 96) + "%";
        r.style.animationDuration = rand(16, 30) + "s";
        r.style.animationDelay = rand(-26, 2) + "s";
        r.style.opacity = String(rand(0.16, 0.38));
        r.innerHTML = roseSVG();
        rosesBox.appendChild(r);
      }
    }
  })();

  /* ---------------------------------------------------------
     touch : ripple + petals on every tap
     --------------------------------------------------------- */

  (function touch() {
    if (reduceMotion) return;
    let last = 0;

    document.addEventListener(
      "pointerdown",
      (e) => {
        const now = Date.now();
        if (now - last < 90) return;
        last = now;

        const ripple = document.createElement("span");
        ripple.className = "ripple";
        ripple.style.left = e.clientX + "px";
        ripple.style.top = e.clientY + "px";
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 800);

        const n = 3;
        for (let i = 0; i < n; i++) {
          const p = document.createElement("span");
          p.className = "tap-petal";
          const size = rand(7, 13);
          p.style.left = e.clientX - size / 2 + "px";
          p.style.top = e.clientY - size / 2 + "px";
          p.style.width = size + "px";
          p.style.height = size + "px";
          p.style.setProperty("--dx", rand(-70, 70) + "px");
          p.style.setProperty("--dy", rand(-90, -30) + "px");
          p.style.setProperty("--rot", rand(-220, 220) + "deg");
          p.innerHTML = roseSVG();
          document.body.appendChild(p);
          setTimeout(() => p.remove(), 1050);
        }
      },
      { passive: true },
    );
  })();

  /* ---------------------------------------------------------
     gate
     --------------------------------------------------------- */

  (function gate() {
    const form = $("gateForm");
    if (!form) return;

    const input = $("password");
    const error = $("error");
    const gateEl = $("gate");
    const hintEl = $("gateHint");
    const card = document.querySelector(".gate-card");
    let tries = 0;

    const KEYS = [
      "2662010",
      "26062010",
      "20100626",
      "2010626",
      "6262010",
      "06262010",
      "20102606",
      "2010266",
    ];

    const normalize = (raw) =>
      String(raw)
        .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
        .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
        .replace(/[０-９]/g, (d) => String("０１２３４５６７８９".indexOf(d)))
        .replace(/[^0-9]/g, "");

    const fail = (msg) => {
      error.textContent = msg;
      error.classList.add("on");
      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");
      tries++;
      if (tries >= 3 && hintEl) {
        hintEl.innerHTML = "المفتاح: <b>26 / 6 / 2010</b>";
      }
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const digits = normalize(input.value);
      if (!digits) return fail("اكتبي التاريخ الأول");

      if (KEYS.indexOf(digits) !== -1) {
        error.classList.remove("on");
        gateEl.classList.add("leaving");
        setTimeout(() => {
          window.location.href = "letter.html";
        }, 620);
      } else {
        fail("مش هي. جربي التاريخ تاني");
      }
    });

    input.addEventListener("input", () => error.classList.remove("on"));
    setTimeout(() => {
      try {
        input.focus({ preventScroll: true });
      } catch (e) {}
    }, 800);
  })();

  /* ---------------------------------------------------------
     counter — calendar accurate, since 26 Jun 2010
     --------------------------------------------------------- */

  (function counter() {
    if (!$("cYears")) return;

    const FROM = new Date(2010, 5, 26, 0, 0, 0);
    const el = {
      years: $("cYears"),
      months: $("cMonths"),
      days: $("cDays"),
      hours: $("cHours"),
      minutes: $("cMinutes"),
      seconds: $("cSeconds"),
    };
    const totalDays = $("cTotalDays");
    const beats = $("cBeats");

    function breakdown(from, to) {
      let s = to.getSeconds() - from.getSeconds();
      let mi = to.getMinutes() - from.getMinutes();
      let h = to.getHours() - from.getHours();
      let d = to.getDate() - from.getDate();
      let m = to.getMonth() - from.getMonth();
      let yr = to.getFullYear() - from.getFullYear();

      if (s < 0) {
        s += 60;
        mi--;
      }
      if (mi < 0) {
        mi += 60;
        h--;
      }
      if (h < 0) {
        h += 24;
        d--;
      }
      if (d < 0) {
        m--;
        d += new Date(to.getFullYear(), to.getMonth(), 0).getDate();
      }
      if (m < 0) {
        m += 12;
        yr--;
      }
      return { yr, m, d, h, mi, s };
    }

    function tick() {
      const now = new Date();
      if (now < FROM) return;
      const t = breakdown(FROM, now);
      el.years.textContent = t.yr;
      el.months.textContent = t.m;
      el.days.textContent = t.d;
      el.hours.textContent = String(t.h).padStart(2, "0");
      el.minutes.textContent = String(t.mi).padStart(2, "0");
      el.seconds.textContent = String(t.s).padStart(2, "0");

      const days = Math.floor((now - FROM) / 86400000);
      if (totalDays) totalDays.textContent = days.toLocaleString("en-US");
      if (beats)
        beats.textContent = Math.floor(((now - FROM) / 60000) * 72).toLocaleString("en-US");
    }

    tick();
    setInterval(tick, 1000);
  })();

  /* ---------------------------------------------------------
     typing animations
     --------------------------------------------------------- */

  function typeInto(el, speed) {
    if (!el || el.dataset.typed === "1") return;
    const full = (el.dataset.full || el.textContent || "").trim();
    if (!full) return;
    el.dataset.typed = "1";
    el.dataset.full = full;
    el.textContent = "";
    const caret = document.createElement("i");
    caret.className = "type-caret";
    el.appendChild(caret);

    let i = 0;
    const step = () => {
      if (i > full.length) {
        caret.remove();
        return;
      }
      el.textContent = full.slice(0, i);
      el.appendChild(caret);
      i++;
      setTimeout(step, speed + Math.random() * 45);
    };
    step();
  }

  (function heroTyping() {
    const el = $("typed");
    if (!el) return;
    const line = "إنتي مش لوحدك،\nولا يوم واحد.";
    const caret = $("caret");
    let i = 0;
    const step = () => {
      if (i <= line.length) {
        el.textContent = line.slice(0, i);
        i++;
        setTimeout(step, 62 + Math.random() * 40);
      } else if (caret) {
        caret.style.animationDuration = "1.2s";
      }
    };
    setTimeout(step, 1300);
  })();

  /* ---------------------------------------------------------
     reveal on scroll + progress + typed paragraphs
     --------------------------------------------------------- */

  (function reveals() {
    const items = $$(".reveal");
    const typed = $$("#heart .section-head p, #messages .section-head p, #game-quiz .section-head p, #vault-section .section-head p");

    const onShow = (el) => {
      el.classList.add("show");
      if (typed.indexOf(el) !== -1) typeInto(el, 34);
    };

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("show"));
      typed.forEach((el) => typeInto(el, 20));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              onShow(en.target);
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
      );
      items.forEach((el) => io.observe(el));
      typed.forEach((el) => {
        if (!el.closest(".reveal")) io.observe(el);
      });
    }

    const bar = $("progress");
    if (bar) {
      const onScroll = () => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  })();

  /* ---------------------------------------------------------
     vault — three letters that unlock as she discovers
     --------------------------------------------------------- */

  const Vault = (function () {
    const map = {
      letters: { env: $("env1"), hint: $("env1Hint"), chip: $("chipLetters") },
      stars: { env: $("env2"), hint: $("env2Hint"), chip: $("chipStars") },
      scratch: { env: $("env3"), hint: $("env3Hint"), chip: $("chipScratch") },
    };
    const found = { letters: false, stars: false, scratch: false };
    const lastNote = $("lastNote");

    function allDone() {
      if (!lastNote) return;
      if (found.letters && found.stars && found.scratch) {
        setTimeout(() => lastNote.classList.add("open"), 700);
      }
    }

    function mark(key) {
      const item = map[key];
      if (!item || !item.env || found[key]) return;
      found[key] = true;
      if (item.chip) item.chip.classList.add("on");
      item.env.classList.remove("locked");
      if (item.hint) item.hint.textContent = "دوسي عشان تفتحيها";
      item.env.style.cursor = "pointer";
      item.env.addEventListener("click", () => item.env.classList.toggle("opened"));
      allDone();
    }

    return { mark, found };
  })();

  /* ---------------------------------------------------------
     message deck
     --------------------------------------------------------- */


  /* لو صورة مش موجودة، الصفحة متتكسرش: بديل هادي مكانها */
  (function imageFallback() {
    const placeholder = (() => {
      let cached = null;
      return () => {
        if (cached) return cached;
        const c = document.createElement("canvas");
        c.width = 300;
        c.height = 400;
        const g = c.getContext("2d");
        const lg = g.createLinearGradient(0, 0, 130, 400);
        lg.addColorStop(0, "#3a0d1b");
        lg.addColorStop(1, "#16040b");
        g.fillStyle = lg;
        g.fillRect(0, 0, 300, 400);
        const rg = g.createRadialGradient(150, 70, 0, 150, 70, 200);
        rg.addColorStop(0, "rgba(255,209,102,0.13)");
        rg.addColorStop(1, "rgba(255,209,102,0)");
        g.fillStyle = rg;
        g.fillRect(0, 0, 300, 400);
        g.strokeStyle = "rgba(255,143,163,0.5)";
        g.lineWidth = 2.6;
        g.lineJoin = "round";
        g.beginPath();
        g.moveTo(150, 246);
        g.bezierCurveTo(112, 220, 84, 196, 84, 168);
        g.bezierCurveTo(84, 148, 100, 134, 120, 134);
        g.bezierCurveTo(136, 134, 146, 142, 150, 154);
        g.bezierCurveTo(154, 142, 164, 134, 180, 134);
        g.bezierCurveTo(200, 134, 216, 148, 216, 168);
        g.bezierCurveTo(216, 196, 188, 220, 150, 246);
        g.closePath();
        g.stroke();
        cached = c.toDataURL("image/png");
        return cached;
      };
    })();
    const soften = (img) => {
      const box = img.closest("figure, .hero-photo-frame, .leaf-face, .book-base");
      if (box) box.classList.add("img-missing");
      if (img.dataset.ph) return;
      img.dataset.ph = "1";
      img.style.objectFit = "contain";
      img.style.objectPosition = "center center";
      img.src = placeholder();
    };
    document.addEventListener(
      "error",
      (e) => {
        const t = e.target;
        if (t && t.tagName === "IMG") soften(t);
      },
      true
    );
    Array.prototype.forEach.call(document.images, (img) => {
      if (img.complete && img.naturalWidth === 0) soften(img);
    });
  })();

  const DECK = [
    ["غزل", "في عينيكي هدوء بيخليني أحس إن الدنيا أهدى."],
    ["غزل", "بحب نظرة عينيكي لما تكوني مبسوطة."],
    ["غزل", "عينيكي فيها كلام كتير حتى وإنتي ساكتة."],
    ["غزل", "كل مرة ببصلك بحس إني محظوظ إني عرفتك."],
    ["غزل", "ابتسامتك بتوصل لعينيكي وبتخلّيها أجمل."],
    ["غزل", "في تفاصيل في عينيكي صعب تتوصف بالكلام."],
    ["غزل", "نظرتك ليا من الذكريات اللي بحب أفتكرها."],
    ["غزل", "عينيكي من الحاجات اللي بتفكرني قد إيه إنتي مميزة."],
    ["حب", "إنتي شخص غالي عندي، ووجودك فارق في أيامي."],
    ["حب", "بحب أسمع تفاصيل يومك حتى لو كانت حاجات بسيطة."],
    ["حب", "وجودك في حياتي من الحاجات اللي بقدّرها."],
    ["حب", "كل ذكرى حلوة معاكي ليها مكان مخصوص عندي."],
    ["حب", "بحب إننا نقدر نتكلم عن أي حاجة ونكون على طبيعتنا."],
    ["حب", "إنتي مش محتاجة تعملي حاجة عشان تثبتي إنك مهمة عندي."],
    ["طمنة", "لو يومك تقيل، خدي وقتك ومتحمليش نفسك فوق طاقتها."],
    ["طمنة", "أنا معاكي، ومش لازم تواجهي كل حاجة لوحدك."],
    ["طمنة", "مش مطلوب منك تكوني قوية طول الوقت."],
    ["طمنة", "لما تحبي تحكي هتلاقيني بسمعك من غير حكم."],
    ["طمنة", "إنتي كفاية زي ما إنتي، حتى في الأيام اللي مش راضية فيها عن نفسك."],
    ["طمنة", "لو النهارده مفيهوش طاقة، عادي. بكرة فرصة جديدة."],
    ["طمنة", "تعبك مفهوم، وراحتك مهمة، ومش هقلل من اللي بتمري بيه."],
    ["حب", "بحب أهتم بتفاصيلك الصغيرة وأفتكر الحاجات اللي بتفرحك."],
    ["حب", "نفسي دايما تحسي إنك متقدرة ومسموعة."],
    ["حب", "تستاهلي كلام حلو ومعاملة فيها احترام واهتمام."],
    ["حب", "بحب طريقتك في الكلام والحاجات اللي بتتحمسي تحكيها."],
    ["حب", "إنتي أجمل من إنك تختصري نفسك في يوم صعب."],
    ["حب", "بحب ضحكتك، وبحب كمان هدوءك وأيامك العادية."],
    ["حب", "أحلى حاجة في الخناقة إنها بتنتهي بصلح وتفاهم."],
    ["حب", "حتى اختلافنا ممكن يبقى فرصة نفهم بعض أكتر."],
    ["حب", "بحب لما نلاقي حاجة بسيطة تضحكنا وسط زحمة اليوم."],
    ["حب", "وجود مساحة للهزار والضحك بيخلّي الأيام ألطف."],
    ["حب", "نفسي دايما نعرف نرجع نتكلم بهدوء ونفهم بعض."],
    ["حب", "كل اللي بينا يستاهل الصبر والاحترام والتفاهم."],
    ["حب", "نفسي أكون سبب في يوم أهدى وأخف عليكي."],
    ["حب", "هفضل أقدّر تعبك ومجهودك حتى لو محدش واخد باله."],
    ["حب", "نفسي أشوفك مطمنة وبتحققي الحاجات اللي بتحلمي بيها."],
    ["حب", "لما تبقي جاهزة للكلام، عندي كلام كتير حلو نفسي أشاركه معاكي."],
    ["حب", "أهم حاجة عندي دلوقتي إنك تبقي بخير ومرتاحة."],
  ];

  (function deck() {
    const card = $("deckCard");
    const tag = $("deckTag");
    const text = $("deckText");
    const next = $("deckNext");
    const count = $("deckCount");
    if (!card || !next) return;

    let pos = 0;
    let busy = false;

    const show = () => {
      tag.textContent = DECK[pos][0];
      text.textContent = DECK[pos][1];
      if (count) count.textContent = pos + 1 + " من " + DECK.length;
    };
    show();

    next.addEventListener("click", () => {
      if (busy) return;
      busy = true;
      card.classList.add("flip");
      setTimeout(() => {
        pos = (pos + 1) % DECK.length;
        show();
        card.classList.remove("flip");
        busy = false;
      }, 300);
    });
  })();

  /* ---------------------------------------------------------
     rose petals
     --------------------------------------------------------- */

  const PETALS = [
    "إنتي أول حاجة بفكر فيها الصبح، وآخر حاجة قبل ما أنام.",
    "ضحكتك أحلى صوت في يومي، وأنا مستعد أسمعها على طول.",
    "لو الحب اختيار، أنا كل يوم بختارك من جديد.",
    "قلبي اتعلم اسمك قبل ما اتعلم أي حاجة تانية.",
    "وجودك جنبي بيخلي أصعب يوم يبقى سهل.",
    "أنا بحبك في تفاصيلك الصغيرة اللي محدش واخد باله منها.",
  ];

  (function petals() {
    const buttons = $$(".petal");
    const box = $("petalMsg");
    if (!buttons.length || !box) return;

    buttons.forEach((p) => {
      p.addEventListener("click", () => {
        const i = Number(p.dataset.i);
        buttons.forEach((x) => x.classList.remove("open"));
        p.classList.add("open");
        box.classList.add("fade");
        setTimeout(() => {
          box.innerHTML = "";
          const el = document.createElement("p");
          el.textContent = PETALS[i] || "";
          box.appendChild(el);
          box.classList.remove("fade");
        }, 200);
      });
    });
  })();

  /* ---------------------------------------------------------
     stars
     --------------------------------------------------------- */

  const STARS = [
    "إنتي كفاية زي ما إنتي.",
    "تعبك مش ضايع، حتى لو محدش شافه.",
    "لو وقعتي، مش هتقعي لوحدك.",
    "ضحكتك أحلى حاجة في اليوم.",
    "الخوف طبيعي، بس مش دليل.",
    "إنتي أذكى مما بتفتكري.",
    "الأيام الوحشة بتخلص.",
    "أنا هنا لو احتجتيني.",
    "اليوم اللي متقدرش تعملي فيه حاجة مش يوم ضايع.",
  ];

  (function stars() {
    const buttons = $$(".star");
    const line = $("skyLine");
    if (!buttons.length || !line) return;

    const found = new Set();

    buttons.forEach((s) => {
      s.addEventListener("click", () => {
        const i = Number(s.dataset.i);
        s.classList.add("done");
        found.add(i);
        line.style.opacity = "0";
        setTimeout(() => {
          line.textContent = STARS[i] || "";
          line.style.opacity = "1";
        }, 170);

        if (found.size === buttons.length) {
          setTimeout(() => {
            line.textContent = "لقيتي كل النجوم. نجمة ناقصة كنتي إنتي.";
            Vault.mark("stars");
          }, 1400);
        }
      });
    });
  })();

  /* ---------------------------------------------------------
     scratch card
     --------------------------------------------------------- */

  (function scratch() {
    const cv = $("scratchCanvas");
    const hint = $("scratchHint");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let painted = false;

    function paint() {
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#c9971f");
      g.addColorStop(0.3, "#ffd166");
      g.addColorStop(0.55, "#b9832f");
      g.addColorStop(0.8, "#ffe6a8");
      g.addColorStop(1, "#a5742a");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.globalAlpha = 0.12;
      for (let i = 0; i < 800; i++) {
        ctx.fillStyle = i % 2 ? "#fff8e6" : "#7a5320";
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.4, 1.4);
      }
      ctx.globalAlpha = 1;

      ctx.fillStyle = "rgba(70,20,30,0.3)";
      ctx.textAlign = "center";
      for (let y = 22; y < h; y += 30) {
        for (let x = 26; x < w; x += 110) {
          ctx.beginPath();
          ctx.arc(x, y, 1.6, 0, 6.2832);
          ctx.fill();
        }
      }
      painted = true;
    }

    function erase(x1, y1, x2, y2) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 40;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x2, y2, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
    }

    function percentClear() {
      try {
        const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
        let clear = 0;
        let total = 0;
        for (let i = 3; i < d.length; i += 4 * 40) {
          total++;
          if (d[i] < 24) clear++;
        }
        return total ? clear / total : 0;
      } catch (e) {
        return 0;
      }
    }

    let drawing = false;
    let last = null;

    const pos = (e) => {
      const r = cv.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    cv.addEventListener("pointerdown", (e) => {
      if (!painted) paint();
      if (cv.setPointerCapture) cv.setPointerCapture(e.pointerId);
      drawing = true;
      last = pos(e);
      erase(last.x, last.y, last.x, last.y);
    });

    cv.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      const p = pos(e);
      if (last) erase(last.x, last.y, p.x, p.y);
      last = p;
    });

    const stop = () => {
      if (!drawing) return;
      drawing = false;
      last = null;
      if (percentClear() > 0.4) {
        cv.classList.add("gone");
        if (hint) hint.classList.add("gone");
        Vault.mark("scratch");
      }
    };

    cv.addEventListener("pointerup", stop);
    cv.addEventListener("pointercancel", stop);
    cv.addEventListener("pointerleave", stop);
    window.addEventListener("resize", () => {
      if (cv.classList.contains("gone")) return;
      paint();
    });
    paint();
  })();

  /* ---------------------------------------------------------
     reasons
     --------------------------------------------------------- */

  const REASONS = [
    ["قلبك", "قلبك طيب أكتر من اللي الناس شايفاه، وده أحلى حاجة فيكي."],
    ["ضحكتك", "ضحكتك بتقلب اليوم الوحش لنهار عادي، وده مش حاجة سهلة."],
    ["طيبتك", "بتساعدي من غير ما تحسبي، وبتنسي إنك عملتي حاجة."],
    ["دماغك", "بتفضلي تسألي وتفهمي، وده اللي بيخليني أفتخر بيكي."],
    ["هدوءك", "جنبك بحس إن الدنيا واقفة على راحتها، ومفيش حاجة مستعجلة."],
    ["إصرارك", "مبتسيبيش حاجة في نص الطريق، حتى لو الطريق طويل."],
  ];

  (function reasons() {
    const grid = $("reasonsGrid");
    if (!grid) return;
    REASONS.forEach((r, i) => {
      const b = document.createElement("button");
      b.className = "reason";
      b.type = "button";
      b.innerHTML =
        '<span class="reason-inner">' +
        '<span class="reason-face reason-front"><i>' +
        "&#10022;" +
        "</i><b>" +
        r[0] +
        "</b></span>" +
        '<span class="reason-face reason-back">' +
        r[1] +
        "</span></span>";
      b.addEventListener("click", () => b.classList.toggle("flipped"));
      b.style.transitionDelay = i * 0.04 + "s";
      grid.appendChild(b);
    });
  })();

  /* ---------------------------------------------------------
     game 1 : collect the letters of her name
     --------------------------------------------------------- */

  (function lettersGame() {
    const grid = $("lettersGrid");
    const status = $("lettersStatus");
    const reward = $("lettersReward");
    if (!grid || !status) return;

    const WORD = "SALMA";
    const TILES = ["H", "A", "B", "I", "B", "A", "S", "M", "L", "R", "N", "Y"];

    for (let i = TILES.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = TILES[i];
      TILES[i] = TILES[j];
      TILES[j] = t;
    }

    let step = 0;
    let done = false;

    const tiles = TILES.map((ch) => {
      const b = document.createElement("button");
      b.className = "letter-tile";
      b.type = "button";
      b.textContent = ch;
      b.addEventListener("click", () => {
        if (done || b.classList.contains("used")) return;

        if (ch === WORD[step]) {
          b.classList.add("hit");
          setTimeout(() => b.classList.add("used"), 280);
          step++;
          if (step === WORD.length) {
            done = true;
            status.textContent = "خلصتيها. الحروف بقت اسمك.";
            if (reward) reward.classList.add("open");
            Vault.mark("letters");
            burst(grid);
          } else {
            status.textContent = step + " من " + WORD.length + " — كمّلي";
          }
        } else {
          b.classList.add("bad");
          setTimeout(() => b.classList.remove("bad"), 430);
          status.textContent = "مش الحرف ده. اللي بعده: " + WORD[step];
        }
      });
      grid.appendChild(b);
      return b;
    });

    function burst(box) {
      if (reduceMotion) return;
      const rect = box.getBoundingClientRect();
      for (let i = 0; i < 22; i++) {
        const p = document.createElement("span");
        p.className = "tap-petal";
        const size = rand(8, 15);
        p.style.left = rect.left + rect.width / 2 + rand(-70, 70) + "px";
        p.style.top = rect.top + rect.height / 2 + "px";
        p.style.width = size + "px";
        p.style.height = size + "px";
        p.style.setProperty("--dx", rand(-120, 120) + "px");
        p.style.setProperty("--dy", rand(-160, -40) + "px");
        p.style.setProperty("--rot", rand(-300, 300) + "deg");
        p.innerHTML = roseSVG();
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 1100);
      }
    }

    void tiles;
  })();

  /* ---------------------------------------------------------
     game 2 : guess his answers
     --------------------------------------------------------- */

  const QUIZ = [
    { q: "إيه أكتر حاجة بتحبيها في وقتنا سوا؟", a: ["الكلام والفضفضة","الضحك والهزار"], r: ["وأنا بحب إنك تحكيلي كل اللي في بالك، حتى أبسط التفاصيل.","ضحكتك من الحاجات اللي بتخلّي أي وقت أحلى."] },
    { q: "لو هقولك كلمة واحدة دلوقتي، تحبي تسمعي إيه؟", a: ["أنا معاكي","إنتي غالية عندي"], r: ["وهفضل جنبك وأسمعك من غير ما أضغط عليكي.","وده حقيقي، ومش محتاجة تعملي أي حاجة عشان تعرفي قيمتك عندي."] },
    { q: "إيه أكتر تصرف بيحسسك بالاهتمام؟", a: ["إني أفتكر تفاصيلك","إني أسأل عليكي"], r: ["تفاصيلك بتفرق معايا، وبحب أفتكر الحاجات اللي بتحبيها.","هفضل أطمن عليكي، وفي نفس الوقت أحترم وقتك ومساحتك."] },
    { q: "لو خرجنا يوم هادي، تختاري نعمل إيه؟", a: ["نتمشى ونتكلم","نقعد في مكان هادي"], r: ["المهم عندي إننا نكون مرتاحين ونحكي براحتنا.","أي مكان يبقى حلو طول ما إحنا مبسوطين ومرتاحين."] },
    { q: "إيه أهم حاجة تحبي تفضل موجودة بينا؟", a: ["الصراحة والثقة","الاهتمام والتفاهم"], r: ["نفسي دايما نكون واضحين مع بعض ونقدر نتكلم من غير خوف.","وأنا كمان، نسمع بعض ونفهم بعض ونراعي مشاعر بعض."] },
  ];

  (function quiz() {
    const qEl = $("quizQ");
    const optsEl = $("quizOpts");
    const reactEl = $("quizReact");
    const dotsEl = $("quizDots");
    if (!qEl || !optsEl) return;

    let idx = 0;
    let locked = false;

    const dots = QUIZ.map(() => {
      const d = document.createElement("i");
      if (dotsEl) dotsEl.appendChild(d);
      return d;
    });

    function render() {
      const item = QUIZ[idx];
      qEl.textContent = item.q;
      reactEl.textContent = "";
      optsEl.innerHTML = "";
      dots.forEach((d, i) => d.classList.toggle("on", i < idx));

      item.a.forEach((label, i) => {
        const b = document.createElement("button");
        b.className = "quiz-opt";
        b.type = "button";
        b.textContent = label;
        b.addEventListener("click", () => {
          if (locked) return;
          locked = true;
          b.classList.add("picked");
          reactEl.textContent = item.r[i];
          dots[idx].classList.add("on");

          setTimeout(() => {
            locked = false;
            idx++;
            if (idx < QUIZ.length) {
              render();
            } else {
              finish();
            }
          }, 1250);
        });
        optsEl.appendChild(b);
      });
    }

    function finish() {
      qEl.textContent = "خلصتي الخمسة. ومفيش إجابة غلط.";
      optsEl.innerHTML = "";
      reactEl.textContent =
        "مبسوطة إني شاركتك الأسئلة دي. أهم حاجة عندي إننا نفضل نسمع بعض ونفهم بعض ونحافظ على الحاجات الحلوة اللي بينا.";
      dots.forEach((d) => d.classList.add("on"));

      const again = document.createElement("button");
      again.className = "btn btn-ghost";
      again.type = "button";
      again.textContent = "العبي تاني";
      again.style.marginTop = "6px";
      again.addEventListener("click", () => {
        idx = 0;
        dots.forEach((d) => d.classList.remove("on"));
        render();
      });
      optsEl.appendChild(again);
      optsEl.style.gridTemplateColumns = "1fr";
    }

    render();
  })();

  /* ---------------------------------------------------------
     wishes
     --------------------------------------------------------- */

  const WISHES = [
    [
      "أتمنى السنة دي تكون أهدى",
      "من غير قلق زيادة، ومن غير حاجات تكسّرك. سنة تمشي على راحتك، وتنامي فيها مرتاحة.",
    ],
    [
      "أتمنى تبدأي الحاجة اللي خايفة منها",
      "الحاجة اللي في دماغك من زمان وبتأجليها. ابدئيها وحشة، ابدئيها غلط، بس ابدئيها. وأنا هشجعك في كل خطوة.",
    ],
    [
      "أتمنى تشوفي نفسك زي ما أنا شايفك",
      "مش مجاملة. أنا شايف فيكي حاجات إنتي مش شايفاها، وهفضل أقولك عليها لحد ما تشوفيها.",
    ],
    [
      "أتمنى أيامنا العادية تفضل كتير",
      "القعدة اللي مفيش فيها حاجة، والكلام اللي مش وراه مصلحة. دي الحاجات اللي بتفضل في الآخر.",
    ],
    [
      "أتمنى متخبيش زعلك",
      "لو زعلانة قوليلي. أنا مش هزعل منك، أنا هحاول أفهم وأصلّح. السكوت بيوجع أكتر.",
    ],
    [
      "أتمنى أشيل عنك حاجة كل يوم",
      "مش لازم تعملي كل حاجة لوحدك. أنا هنا آخد منك اللي أقدر عليه، وأقعد جنبك على الباقي.",
    ],
    [
      "أتمنى تفتكري إني ما سبتكش",
      "مش عايز منك غير ده. إنك في يوم من الأيام تفتكري إن في حد قعد جنبك في الفترة دي وما مشيش.",
    ],
  ];

  (function wishes() {
    const box = $("wishes");
    if (!box) return;
    WISHES.forEach((w) => {
      const d = document.createElement("div");
      d.className = "wish";
      d.innerHTML =
        '<button type="button"><span>' + w[0] + "</span><i>+</i></button><p>" + w[1] + "</p>";
      d.querySelector("button").addEventListener("click", () => d.classList.toggle("open"));
      box.appendChild(d);
    });
  })();

  /* ---------------------------------------------------------
     gift box + confetti
     --------------------------------------------------------- */

  (function gift() {
    const box = $("gift");
    const msg = $("hiddenMessage");
    if (!box || !msg) return;

    const confetti = () => {
      const colors = ["#ff4d6d", "#ffd166", "#fff4ee", "#ff8fa3", "#ffe6a8"];
      for (let i = 0; i < 70; i++) {
        const p = document.createElement("div");
        p.className = "confetti";
        p.style.left = 50 + rand(-6, 6) + "%";
        p.style.top = "46%";
        p.style.background = pick(colors);
        p.style.width = rand(5, 10) + "px";
        p.style.height = rand(6, 13) + "px";
        p.style.borderRadius = Math.random() > 0.6 ? "50%" : "2px";
        document.body.appendChild(p);

        const x = rand(-260, 260);
        const y = rand(-320, 240);
        const rot = rand(-720, 720);

        p.animate(
          [
            { transform: "translate(0,0) rotate(0)", opacity: 1 },
            { transform: "translate(" + x + "px," + y + "px) rotate(" + rot + "deg)", opacity: 0 },
          ],
          { duration: rand(1400, 2400), easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" },
        );
        setTimeout(() => p.remove(), 2600);
      }
    };

    box.addEventListener("click", () => {
      const open = msg.classList.toggle("open");
      box.style.animation = open ? "none" : "";
      box.style.transform = open ? "scale(1.06)" : "";
      if (open) confetti();
    });
  })();


  /* ---------------------------------------------------------
     since we met — 15 Oct 2023, 9:35 PM
     --------------------------------------------------------- */

  (function since() {
    if (!$("sDays")) return;

    const FROM = new Date(2023, 9, 15, 21, 35, 0);
    const dEl = $("sDays");
    const hEl = $("sHours");
    const mEl = $("sMinutes");
    const sEl = $("sSeconds");
    const tEl = $("sTotalMinutes");
    const pad = (n) => String(n).padStart(2, "0");

    function tick() {
      const now = new Date();
      if (now < FROM) return;
      let rest = Math.floor((now - FROM) / 1000);
      const days = Math.floor(rest / 86400);
      rest -= days * 86400;
      const hours = Math.floor(rest / 3600);
      rest -= hours * 3600;
      const mins = Math.floor(rest / 60);
      const secs = rest - mins * 60;

      dEl.textContent = days.toLocaleString("en-US");
      hEl.textContent = pad(hours);
      mEl.textContent = pad(mins);
      sEl.textContent = pad(secs);
      if (tEl) tEl.textContent = Math.floor((now - FROM) / 60000).toLocaleString("en-US");
    }

    tick();
    setInterval(tick, 1000);
  })();

  /* ---------------------------------------------------------
     message of the day
     --------------------------------------------------------- */

  const DAILY = [
    "النهاردة مش لازم تخلصي أي حاجة. خليكي موجودة بس.",
    "لو جسمك تعبان، ده مش معناه إنك ضعيفة. ده معناه إنك بتتحملي حاجة كبيرة.",
    "إنتي مش عبء على حد. إنتي إنسانة بتمر بفترة صعبة، ودي حاجة ممكن تحصل لأي حد.",
    "أنا بحبك في الأيام اللي إنتي فيها تمام، وبحبك أكتر في الأيام اللي مش قادرة فيها.",
    "لو حد قالك كلام وحش، الكلام مش هو إنتي. إنتي أكبر من أي ورقة تحاليل.",
    "مش مطلوب منك تبقى مبسوطة عشان تريحيني. أنا مرتاح إني جنبك.",
    "في يوم من الأيام هتبصي على الفترة دي وتقولي: عدّت. وأنا هكون جنبك ساعتها.",
    "خدي يومك على راحتك. مفيش حاجة مستعجلة.",
    "لو عايزة تعيطي، عيطي. لو عايزة تسكتي، اسكتي. وأنا هقعد جنبك في الحالتين.",
    "إنتي أحلى حاجة حصلت في حياتي، وده مش هيتغير لأنك تعبانة.",
    "أنا مش بحب فكرة حلوة عنك، أنا بحبك إنتي، بكل حاجة إنتي فيها دلوقتي.",
    "قلبي معاكي في كل حتة، حتى لو أنا مش في نفس الأوضة.",
    "النهاردة ممكن تكون وحشة. مش لازم أحسنها. أنا بس مش هسيبك فيها.",
    "تعبك شايفه، وأنا مش هقولك متتعبش. هقولك أنا معاكي.",
  ];

  (function today() {
    const card = $("todayCard");
    const text = $("todayText");
    const tag = $("todayTag");
    const next = $("todayNext");
    const count = $("todayCount");
    if (!card || !text) return;

    const start = () => {
      const n = new Date();
      const seed = n.getFullYear() * 372 + n.getMonth() * 31 + n.getDate();
      return seed % DAILY.length;
    };

    let pos = start();
    let busy = false;

    const show = () => {
      text.textContent = DAILY[pos];
      if (tag) tag.textContent = "النهاردة";
      if (count) count.textContent = pos + 1 + " من " + DAILY.length;
    };
    show();

    if (next) {
      next.addEventListener("click", () => {
        if (busy) return;
        busy = true;
        card.classList.add("flip");
        setTimeout(() => {
          pos = (pos + 1) % DAILY.length;
          show();
          card.classList.remove("flip");
          busy = false;
        }, 300);
      });
    }
  })();

  /* ---------------------------------------------------------
     breathe with me
     --------------------------------------------------------- */

  (function breathe() {
    const btn = $("breatheBtn");
    const label = $("breatheLabel");
    const hint = $("breatheHint");
    if (!btn || !label) return;

    const PHASES = [
      { text: "شهيق", cls: "in", ms: 4000 },
      { text: "امسكي", cls: "hold", ms: 4000 },
      { text: "زفير", cls: "out", ms: 6000 },
    ];

    let running = false;
    let timer = null;
    let i = 0;

    const step = () => {
      const ph = PHASES[i % PHASES.length];
      btn.className = "breathe-circle " + ph.cls;
      label.textContent = ph.text;
      i++;
      timer = setTimeout(step, ph.ms);
    };

    btn.addEventListener("click", () => {
      if (running) {
        running = false;
        clearTimeout(timer);
        btn.className = "breathe-circle";
        label.textContent = "تاني";
        if (hint) hint.textContent = "لو حبيتي، نعملها تاني.";
        return;
      }
      running = true;
      i = 0;
      if (hint) hint.textContent = "متحركيش، خليكي مع النفس بس.";
      step();
    });
  })();

  /* ---------------------------------------------------------
     غزل في العين — جمل من عندي، وأبيات متحققة من مصادرها
     --------------------------------------------------------- */





  /* ---------------------------------------------------------
     ألبوم الصور — كتاب بيتقلب 3D
     --------------------------------------------------------- */

  const BOOK = [
    { src: "hero.jpg", line: "صورة بحب أبدأ بيها الألبوم، وذكرى قريبة لقلبي." },
    { src: "1.jpg", line: "ابتسامتك في الصورة دي من الحاجات اللي بتفرحني." },
    { src: "2.jpg", line: "تفصيلة لطيفة في صورة ليها ذكرى حلوة عندي." },
    { src: "3.jpg", line: "بحب أشوفك على طبيعتك، من غير تكلف." },
    { src: "4.jpg", line: "صورة بسيطة، بس ليها مكانة خاصة عندي." },
    { src: "5.jpg", line: "لحظة حلوة تستاهل تفضل في الألبوم." },
    { src: "6.jpg", line: "في الصورة دي تفاصيل بحب أفتكرها." },
    { src: "7.jpg", line: "ذكرى تانية بتفكرني بأوقات لطيفة معاكي." },
  ];

  (function book() {
    const stage = $("bookStage");
    const base = $("bookBase");
    const leaf = $("leaf");
    const front = $("leafFront");
    const back = $("leafBack");
    const gloss = $("bookGloss");
    const count = $("bookCount");
    const prev = $("bookPrev");
    const next = $("bookNext");
    if (!stage || !leaf || !front || !back) return;

    const lb = $("lightbox");
    const lbImg = $("lightboxImg");
    const lbCap = $("lightboxCap");
    const lbClose = $("lightboxClose");

    const closeLb = () => {
      if (!lb) return;
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
    };
    const openLb = (src, caption) => {
      if (!lb || !lbImg) return;
      lbImg.src = src;
      if (lbCap) lbCap.textContent = caption;
      lb.classList.add("open");
      lb.setAttribute("aria-hidden", "false");
    };

    const pageHTML = (page, i) =>
      '<img alt="" src="' +
      page.src +
      '"><figcaption><span class="book-num">' +
      (i + 1) +
      '</span><span class="book-line">' +
      page.line +
      "</span></figcaption>";

    const fill = (el, page, i) => {
      el.innerHTML = pageHTML(page, i);
      el.onclick = () => openLb(page.src, page.line);
    };

    let idx = 0;
    let busy = false;
    const FLIP = "transform 0.95s cubic-bezier(0.4, 0.05, 0.25, 1)";

    const paint = () => {
      const n = BOOK.length;
      const nextIdx = (idx + 1) % n;
      fill(base, BOOK[idx], idx);
      fill(front, BOOK[idx], idx);
      fill(back, BOOK[nextIdx], nextIdx);
      leaf.style.transition = "none";
      leaf.style.transform = "rotateY(0deg)";
      if (count) count.textContent = idx + 1 + " / " + n;
    };

    const sweep = () => {
      if (!gloss) return;
      gloss.classList.remove("on");
      void gloss.offsetWidth;
      gloss.classList.add("on");
    };

    const flipTo = (target) => {
      const n = BOOK.length;
      const bookEl = stage.closest(".book");
      if (bookEl) bookEl.classList.add("flipping");
      leaf.classList.add("turning");
      // phase 1: the current page lifts up and turns edge-on
      fill(front, BOOK[idx], idx);
      fill(back, BOOK[(idx + 1) % n], (idx + 1) % n);
      leaf.style.transition = "none";
      leaf.style.transform = "rotateY(0deg)";
      void leaf.offsetWidth;
      leaf.style.transition = "transform 0.4s cubic-bezier(0.45, 0.05, 0.55, 0.95)";
      leaf.style.transform = "rotateY(90deg)";
      setTimeout(() => {
        // at the edge-on moment the sheet is invisible, so swap to the new page
        idx = target;
        fill(front, BOOK[idx], idx);
        fill(back, BOOK[(idx + 1) % n], (idx + 1) % n);
        leaf.style.transition = "none";
        leaf.style.transform = "rotateY(90deg)";
        void leaf.offsetWidth;
        // phase 2: the new page swings down and lands flat
        leaf.style.transition = "transform 0.62s cubic-bezier(0.3, 0.12, 0.32, 1)";
        leaf.style.transform = "rotateY(0deg)";
        setTimeout(() => {
          leaf.classList.remove("turning");
          if (bookEl) bookEl.classList.remove("flipping");
          paint();
          if (gloss) gloss.classList.remove("on");
          busy = false;
        }, 640);
      }, 420);
    };

    const goNext = () => {
      if (busy) return;
      busy = true;
      sweep();
      flipTo((idx + 1) % BOOK.length);
    };

    const goPrev = () => {
      if (busy) return;
      busy = true;
      sweep();
      flipTo((idx - 1 + BOOK.length) % BOOK.length);
    };

    paint();
    if (next) next.addEventListener("click", goNext);
    if (prev) prev.addEventListener("click", goPrev);

    let sx = null;
    let sy = null;
    stage.addEventListener(
      "touchstart",
      (e) => {
        const t = e.changedTouches[0];
        sx = t.clientX;
        sy = t.clientY;
      },
      { passive: true },
    );
    stage.addEventListener(
      "touchend",
      (e) => {
        if (sx === null) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - sx;
        const dy = t.clientY - sy;
        sx = null;
        sy = null;
        if (Math.abs(dx) < 46 || Math.abs(dx) < Math.abs(dy)) return;
        if (dx > 0) goNext();
        else goPrev();
      },
      { passive: true },
    );

    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") goNext();
      if (e.key === "ArrowRight") goPrev();
    });

    if (lbClose) lbClose.addEventListener("click", closeLb);
    if (lb) {
      lb.addEventListener("click", (e) => {
        if (e.target === lb) closeLb();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLb();
    });
  })();

  /* ---------------------------------------------------------
     أزازة العطر — سحابة بخار + صوت رشة (Web Audio)
     --------------------------------------------------------- */

  const PERFUME_LINES = [
    "رشة صغيرة، وريحة تفضل في الأوضة بعد ما تمشي.",
    "ده عطر مش من عندي، ده حاجة نفسي أشمها وأنا جنبك.",
    "كل مرة ترشي، افتكري إن في حد بيحب ريحة البيت لما بتكوني فيه.",
    "رشة زيادة، ويومك يبقى أحلى شوية.",
  ];

  (function perfume() {
    const btn = $("perfumeBtn");
    const cv = $("perfumeCanvas");
    const line = $("perfumeLine");
    const hint = $("perfumeHint");
    if (!btn || !cv) return;

    const ctx = cv.getContext("2d");
    let W = 0;
    let H = 0;
    let parts = [];
    let raf = null;

    const size = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    window.addEventListener("resize", size);

    // one lumpy, soft cloud sprite, reused for every puff (cheap and textured)
    const sprite = (() => {
      const S = 128;
      const c = document.createElement("canvas");
      c.width = S;
      c.height = S;
      const g2 = c.getContext("2d");
      for (let i = 0; i < 20; i++) {
        const ang = rand(0, 6.2832);
        const d = Math.pow(Math.random(), 0.5) * S * 0.2;
        const x = S / 2 + Math.cos(ang) * d;
        const y = S / 2 + Math.sin(ang) * d * 0.92;
        const rr = rand(S * 0.1, S * 0.22);
        const grd = g2.createRadialGradient(x, y, 0, x, y, rr);
        grd.addColorStop(0, "rgba(255,240,246,0.55)");
        grd.addColorStop(0.55, "rgba(255,224,236,0.2)");
        grd.addColorStop(1, "rgba(255,208,224,0)");
        g2.fillStyle = grd;
        g2.beginPath();
        g2.arc(x, y, rr, 0, 6.2832);
        g2.fill();
      }
      return c;
    })();

    const loop = () => {
      ctx.clearRect(0, 0, W, H);
      const dt = 0.016;
      let alive = 0;

      ctx.globalCompositeOperation = "source-over";
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        if (p.kind === "burst") continue;
        p.life += dt;
        if (p.life > p.max) continue;
        alive++;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy *= 0.985;
        p.vx = p.vx * 0.99 + Math.sin(p.life * 1.7 + p.seed) * 0.7;
        p.r += p.grow * dt;
        p.rot += p.spin * dt;
        const t = p.life / p.max;
        const a = p.a0 * Math.pow(1 - t, 1.1);
        ctx.globalAlpha = a < 0 ? 0 : a > 1 ? 1 : a;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.drawImage(sprite, -p.r, -p.r * 0.94, p.r * 2, p.r * 1.88);
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        if (p.kind !== "burst") continue;
        p.life += dt;
        if (p.life > p.max) continue;
        alive++;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy *= 0.97;
        p.r += p.grow * dt;
        const t = p.life / p.max;
        const a = p.a0 * Math.pow(1 - t, 1.8);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, "rgba(255,255,255," + a.toFixed(3) + ")");
        g.addColorStop(0.45, "rgba(255,235,242," + (a * 0.45).toFixed(3) + ")");
        g.addColorStop(1, "rgba(255,160,195,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      parts = parts.filter((p) => p.life <= p.max);

      if (alive > 0) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = null;
        ctx.clearRect(0, 0, W, H);
      }
    };

    const emit = (cx, cy, n, opts) => {
      const o = opts || {};
      const spread = o.spread == null ? 1 : o.spread;
      if (parts.length > 420) return;
      for (let i = 0; i < n; i++) {
        const fan = rand(-1, 1);
        if (o.burst) {
          parts.push({
            x: cx + rand(-4, 4),
            y: cy + rand(-3, 3),
            vx: fan * rand(70, 165),
            vy: rand(-170, -80),
            r: rand(1.5, 3.5),
            grow: rand(10, 22),
            life: 0,
            max: rand(0.4, 0.7),
            seed: rand(0, 6.28),
            a0: rand(0.05, 0.11),
            kind: "burst",
          });
          continue;
        }
        parts.push({
          x: cx + rand(-9, 9) * spread,
          y: cy + rand(-7, 7),
          vx: fan * rand(12, 95) * spread,
          vy: rand(-235, -135),
          r: rand(14, 30),
          grow: rand(20, 40),
          life: 0,
          max: rand(2.2, 3.2),
          seed: rand(0, 6.28),
          rot: rand(0, 6.28),
          spin: rand(-0.3, 0.3),
          a0: rand(0.18, 0.34),
          kind: "mist",
        });
      }
    };

    const puff = () => {
      if (!W || !H) size();
      let cx = W / 2;
      let cy = H * 0.2;
      const br = btn.getBoundingClientRect();
      const cr = cv.getBoundingClientRect();
      if (br.height && cr.height) {
        cx = br.left - cr.left + br.width / 2;
        cy = br.top - cr.top + 8;
      }
      emit(cx, cy, 16, { burst: true });
      emit(cx, cy, 26, { spread: 0.7 });
      let bursts = 0;
      const iv = setInterval(() => {
        emit(cx, cy, 8, { spread: 1 });
        bursts++;
        if (bursts >= 30) clearInterval(iv);
      }, 46);
      if (!raf) raf = requestAnimationFrame(loop);
    };

    let actx = null;
    let turn = 0;

    const spraySound = () => {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        if (!actx) actx = new AC();
        if (actx.state === "suspended") actx.resume();

        const dur = 0.8;
        const buf = actx.createBuffer(1, Math.ceil(actx.sampleRate * dur), actx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < data.length; i++) {
          const t = i / data.length;
          const env = Math.min(1, t * 26) * Math.pow(1 - t, 2.4);
          data[i] = (Math.random() * 2 - 1) * env;
        }

        const src = actx.createBufferSource();
        src.buffer = buf;

        const bp = actx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 4800;
        bp.Q.value = 0.7;

        const hp = actx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 1500;

        const gain = actx.createGain();
        gain.gain.value = 0.32;

        src.connect(bp);
        bp.connect(hp);
        hp.connect(gain);
        gain.connect(actx.destination);
        src.start();
      } catch (e) {}
    };

    btn.addEventListener("click", () => {
      spraySound();
      puff();
      btn.classList.remove("sprayed");
      void btn.offsetWidth;
      btn.classList.add("sprayed");
      if (hint) hint.textContent = "رشة تانية؟";
      if (line) {
        line.textContent = PERFUME_LINES[turn % PERFUME_LINES.length];
        turn++;
        line.classList.add("on");
      }
    });
  })();

  /* =========================================================
     MATRIX HEART
     letters fall · gather into SALMA · become a heart
     ========================================================= */

  (function matrixHeart() {
    const shell = $("matrixShell");
    const canvas = $("matrixCanvas");
    if (!shell || !canvas) return;

    const ctx = canvas.getContext("2d");
    const bg = document.createElement("canvas");
    const bgCtx = bg.getContext("2d");

    let W = 0;
    let H = 0;
    let DPR = 1;

    const POOL = "SALMAILOVEYOU";
    const PALETTE = [
      "#fff6ec",
      "#fff6ec",      "#fff6ec",
      "#fff6ec",
      "#ffe6a8",
      "#ffe6a8",
      "#ffd166",
      "#ff8fa3",
    ];

    let columns = [];
    let particles = [];
    let textPts = [];
    let heartPts = [];
    let lastFrame = 0;
    let t0 = 0;
    let running = false;
    let heartAssigned = false;

    const T = { rainEnd: 1.4, textHold: 5.2, innerIn: 7.6 };

    function heartOutline() {
      const pts = [];
      for (let t = 0; t < Math.PI * 2; t += 0.02) {
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        pts.push([x, -y]);
      }
      return pts;
    }

    function buildHeartPoints(count) {
      const outline = heartOutline();
      let minX = 1e9,
        maxX = -1e9,
        minY = 1e9,
        maxY = -1e9;
      outline.forEach((p) => {
        minX = Math.min(minX, p[0]);
        maxX = Math.max(maxX, p[0]);
        minY = Math.min(minY, p[1]);
        maxY = Math.max(maxY, p[1]);
      });

      const s = Math.min((W * 0.84) / (maxX - minX), (H * 0.66) / (maxY - minY));
      const cx = W / 2;
      const cy = H * 0.49;
      const midX = (minX + maxX) / 2;
      const midY = (minY + maxY) / 2;

      const rings = [1, 0.975, 0.95, 0.925, 0.9, 0.875, 0.85];
      const pts = [];
      rings.forEach((ring) => {
        outline.forEach((p) => {
          pts.push([
            cx + (p[0] - midX) * s * ring + rand(-0.8, 0.8),
            cy + (p[1] - midY) * s * ring + rand(-0.8, 0.8),
          ]);
        });
      });

      const out = [];
      const stride = Math.max(1, Math.floor(pts.length / count));
      for (let i = 0; i < pts.length; i += stride) out.push(pts[i]);
      return out;
    }

    function buildTextPoints(str, weight, family, maxW, cy, count) {
      const probe = document.createElement("canvas");
      const pg = probe.getContext("2d");
      let size = Math.round(H * 0.3);
      pg.font = weight + " " + size + "px " + family;
      while (pg.measureText(str).width > maxW && size > 12) {
        size -= 2;
        pg.font = weight + " " + size + "px " + family;
      }

      const c = document.createElement("canvas");
      c.width = Math.ceil(W);
      c.height = Math.ceil(size * 1.7);
      const g = c.getContext("2d");
      g.fillStyle = "#fff";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.font = weight + " " + size + "px " + family;
      g.fillText(str, c.width / 2, c.height / 2);

      const data = g.getImageData(0, 0, c.width, c.height).data;
      const pts = [];
      const step = 3;
      for (let y = 0; y < c.height; y += step) {
        for (let x = 0; x < c.width; x += step) {
          if (data[(y * c.width + x) * 4 + 3] > 120) pts.push([x, y - c.height / 2 + cy]);
        }
      }

      const out = [];
      const stride = Math.max(1, Math.floor(pts.length / count));
      for (let i = 0; i < pts.length; i += stride) out.push(pts[i]);
      return out;
    }

    function resize() {
      const rect = shell.getBoundingClientRect();
      W = Math.max(200, Math.round(rect.width));
      H = Math.max(220, Math.round(rect.height));
      DPR = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      bg.width = canvas.width;
      bg.height = canvas.height;
      bgCtx.setTransform(DPR, 0, 0, DPR, 0, 0);

      const fontSize = W < 380 ? 10 : 12;
      const colW = fontSize + 2;
      columns = [];
      for (let x = colW / 2; x < W; x += colW) {
        columns.push({
          x,
          y: rand(-H, 0),
          speed: rand(34, 110),
          chars: Array.from({ length: 10 }, () => POOL[Math.floor(Math.random() * POOL.length)]),
        });
      }
      bgCtx.fillStyle = "#050208";
      bgCtx.fillRect(0, 0, W, H);

      build();
    }

    function build() {
      const count = W < 400 ? 780 : 1080;
      heartPts = buildHeartPoints(count);
      textPts = buildTextPoints("SALMA", "900", '"Cairo", sans-serif', W * 0.92, H * 0.47, count);

      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: rand(0, W),
          y: rand(-H * 0.4, H),
          vy: rand(30, 95),
          ch: POOL[Math.floor(Math.random() * POOL.length)],
          color: pick(PALETTE),
          size: W < 400 ? rand(7, 10) : rand(8, 11),
          ph: rand(0, 6.28),
          tx: 0,
          ty: 0,
        });
      }
      assign(textPts);
    }

    function assign(points) {
      if (!points.length) return;
      const order = points.slice();
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = order[i];
        order[i] = order[j];
        order[j] = tmp;
      }
      particles.forEach((p, i) => {
        const pt = order[i % order.length];
        const ring = Math.floor(i / order.length);
        p.tx = pt[0] + (ring ? rand(-2.5, 2.5) : 0);
        p.ty = pt[1] + (ring ? rand(-2.5, 2.5) : 0);
      });
    }

    function drawRain(dt) {
      bgCtx.globalCompositeOperation = "source-over";
      bgCtx.fillStyle = "rgba(5,2,8,0.13)";
      bgCtx.fillRect(0, 0, W, H);
      bgCtx.textAlign = "center";
      bgCtx.textBaseline = "middle";
      bgCtx.font = (W < 380 ? 10 : 12) + "px monospace";

      for (let i = 0; i < columns.length; i++) {
        const c = columns[i];
        c.y += c.speed * dt;

        const ch = c.chars[Math.floor(Math.random() * c.chars.length)];
        bgCtx.fillStyle = "rgba(255,240,224,0.3)";
        bgCtx.fillText(ch, c.x, c.y);

        if (c.y > H + 40) {
          c.y = rand(-H * 0.6, -20);
          c.speed = rand(34, 110);
        }
      }
    }

    function drawSpaced(str, cx, cy, size, weight, family, spacing, alpha, color, glow) {
      if (alpha <= 0.001) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = weight + " " + size + "px " + family;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillStyle = color;
      if (glow) {
        ctx.shadowColor = glow;
        ctx.shadowBlur = 24;
      }

      const widths = [];
      let total = 0;
      for (let i = 0; i < str.length; i++) {
        const w = ctx.measureText(str[i]).width;
        widths.push(w);
        total += w + spacing;
      }
      total -= spacing;

      let x = cx - total / 2;
      for (let i = 0; i < str.length; i++) {
        ctx.fillText(str[i], x, cy);
        x += widths[i] + spacing;
      }
      ctx.restore();
    }

    function frame(now) {
      if (!running) return;
      const t = (now - t0) / 1000;
      const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
      lastFrame = now;

      drawRain(dt);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.drawImage(bg, 0, 0, W, H);

      if (t >= T.textHold && !heartAssigned) {
        assign(heartPts);
        heartAssigned = true;
      }

      const converging = t > T.rainEnd;
      const k = t < T.textHold ? 3.6 : 2.4;

      const glowAmt = clamp((t - 6) / 2.4, 0, 1);
      if (glowAmt > 0) {
        const g = ctx.createRadialGradient(W / 2, H * 0.49, 0, W / 2, H * 0.49, W * 0.66);
        g.addColorStop(0, "rgba(255,77,109," + 0.12 * glowAmt + ")");
        g.addColorStop(0.55, "rgba(255,77,109," + 0.05 * glowAmt + ")");
        g.addColorStop(1, "rgba(255,77,109,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      }

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (converging) {
          const ease = clamp(k * dt, 0, 1);
          p.x += (p.tx - p.x) * ease + Math.sin(t * 1.6 + p.ph) * 0.14;
          p.y += (p.ty - p.y) * ease + Math.cos(t * 1.3 + p.ph) * 0.14;
        } else {
          p.y += p.vy * dt;
          p.x += Math.sin(t * 0.8 + p.ph) * 6 * dt;
          if (p.y > H + 12) {
            p.y = -12;
            p.x = rand(0, W);
          }
        }

        const twinkle = 0.6 + 0.4 * Math.sin(t * 2.6 + p.ph * 3);
        ctx.globalAlpha = converging ? clamp(0.3 + twinkle * 0.7, 0, 1) : 0.5;
        ctx.fillStyle = p.color;
        ctx.font = p.size + "px monospace";
        ctx.fillText(p.ch, p.x, p.y);
      }
      ctx.globalAlpha = 1;

      const innerA = clamp((t - T.innerIn) / 1.1, 0, 1);
      if (innerA > 0) {
        const dg = ctx.createRadialGradient(W / 2, H * 0.49, 0, W / 2, H * 0.49, W * 0.42);
        dg.addColorStop(0, "rgba(5,2,8," + 0.72 * innerA + ")");
        dg.addColorStop(1, "rgba(5,2,8,0)");
        ctx.fillStyle = dg;
        ctx.fillRect(0, 0, W, H);

        drawSpaced(
          "I LOVE YOU",
          W / 2,
          H * 0.435,
          Math.round(W * 0.048),
          "700",
          '"Cairo", sans-serif',
          W * 0.013,
          innerA,
          "#fff8f2",
          "rgba(255,77,109,0.95)",
        );
        drawSpaced(
          "SALMA",
          W / 2,
          H * 0.535,
          Math.round(W * 0.09),
          "900",
          '"Cairo", sans-serif',
          W * 0.006,
          innerA,
          "#ffd166",
          "rgba(255,209,102,0.95)",
        );
      }

      requestAnimationFrame(frame);
    }

    function start() {
      lastFrame = 0;
      heartAssigned = false;
      assign(textPts);
      t0 = performance.now();
      running = true;
      requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
    }

    function drawStatic() {
      drawRain(0.016);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.drawImage(bg, 0, 0, W, H);
      particles.forEach((p) => {
        p.x = p.tx;
        p.y = p.ty;
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = p.color;
        ctx.font = p.size + "px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.ch, p.x, p.y);
      });
      ctx.globalAlpha = 1;
      drawSpaced("I LOVE YOU", W / 2, H * 0.435, Math.round(W * 0.048), "700", '"Cairo", sans-serif', W * 0.013, 1, "#fff8f2", "rgba(255,77,109,0.95)");
      drawSpaced("SALMA", W / 2, H * 0.535, Math.round(W * 0.09), "900", '"Cairo", sans-serif', W * 0.006, 1, "#ffd166", "rgba(255,209,102,0.95)");
    }

    let started = false;

    function boot() {
      resize();
      if (reduceMotion) {
        drawStatic();
        return;
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              started = true;
              start();
            } else if (started) {
              stop();
            }
          });
        },
        { threshold: 0.25 },
      );
      io.observe(shell);

      shell.addEventListener("click", () => {
        stop();
        started = true;
        start();
      });

      let rt = null;
      window.addEventListener("resize", () => {
        clearTimeout(rt);
        rt = setTimeout(() => {
          const was = running;
          stop();
          resize();
          if (was) start();
        }, 280);
      });
    }

    const fontsReady =
      document.fonts && document.fonts.load
        ? Promise.all([
            document.fonts.load('900 40px "Cairo"'),
            document.fonts.load('700 20px "Cairo"'),
          ]).catch(() => {})
        : Promise.resolve();

    fontsReady.then(boot);
  })();
})();