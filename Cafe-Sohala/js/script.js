/* ===================================
   CAFÉ SOHALA
   CINEMATIC OPENING ANIMATION
=================================== */

async function startIntro() {

    const intro = document.getElementById("intro");
    const logo = document.querySelector(".intro-logo");
    const navbarLogo = document.querySelector(".navbar-logo");
    const goldLine = document.querySelector(".gold-line");
    const hero = document.querySelector(".hero-section");

    if (!intro) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !logo || !navbarLogo || !hero) {
        intro.remove();
        return;
    }

    document.body.style.overflowY = "hidden";

    // Disable previous animation

    logo.style.animation = "none";
    logo.style.opacity = "0";

    goldLine.style.animation = "none";
    goldLine.style.opacity = "0";

    navbarLogo.style.visibility = "hidden";

    try {

        await Promise.allSettled([
            logo.decode(),
            navbarLogo.decode()
        ]);

        // Luxury logo appearance

        const reveal = logo.animate([

            {
                opacity: 0,
                transform: "scale(0.78)",
                filter: "blur(12px)"
            },

            {
                opacity: 1,
                transform: "scale(1.03)",
                filter: "blur(0px) drop-shadow(0 0 22px rgba(197,164,119,0.45))",
                offset: 0.75
            },

            {
                opacity: 1,
                transform: "scale(1)",
                filter: "blur(0px) drop-shadow(0 0 8px rgba(197,164,119,0.2))"
            }

        ], {
            duration: 1500,
            delay: 500,
            easing: "ease-out",
            fill: "forwards"
        });


        // Golden line animation

        goldLine.animate([

            {
                opacity: 0,
                transform: "scaleX(0)"
            },

            {
                opacity: 1,
                transform: "scaleX(1)",
                offset: 0.65
            },

            {
                opacity: 0,
                transform: "scaleX(0)"
            }

        ], {
            duration: 1200,
            delay: 1100,
            easing: "ease-in-out",
            fill: "forwards"
        });


        await reveal.finished;

        // Small cinematic pause

        await new Promise(resolve =>
            setTimeout(resolve, 350)
        );


        // Detect navbar logo position

        const start = logo.getBoundingClientRect();

        const end = navbarLogo.getBoundingClientRect();

        const moveX =
            (end.left + end.width / 2) -
            (start.left + start.width / 2);

        const moveY =
            (end.top + end.height / 2) -
            (start.top + start.height / 2);

        const scale = end.width / start.width;


        // Logo smoothly moves into navbar

        const moveLogo = logo.animate([

            {
                transform: "translate(0, 0) scale(1)",
                opacity: 1
            },

            {
                transform:
                    `translate(${moveX}px, ${moveY}px)
                     scale(${scale})`,
                opacity: 1,
                filter: "none"
            }

        ], {
            duration: 1400,
            easing: "cubic-bezier(0.76, 0, 0.24, 1)",
            fill: "forwards"
        });

        await moveLogo.finished;


        // Reveal permanent logo

        navbarLogo.style.visibility = "visible";


        // Homepage curtain opening effect

        hero.animate([

            {
                clipPath: "inset(0 50% 0 50%)"
            },

            {
                clipPath: "inset(0 0% 0 0%)"
            }

        ], {
            duration: 1400,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)"
        });


        // Navigation icons and menu reveal

        document.querySelectorAll(
            ".contact-icons, .navbar-toggler, #navbarMenu"
        ).forEach(element => {

            element.animate([

                {
                    opacity: 0
                },

                {
                    opacity: 1
                }

            ], {
                duration: 900,
                easing: "ease-out"
            });

        });

    } finally {

        navbarLogo.style.visibility = "visible";

        intro.remove();

        document.body.style.overflowY = "";

    }
}

startIntro();

/* ===================================
   AUTOMATIC MOBILE MENU CLOSE
=================================== */

(() => {

    const menu = document.getElementById("navbarMenu");

    const toggle = document.querySelector(".navbar-toggler");

    if (!menu || !toggle) return;

    function closeMenu() {

        if (toggle.getAttribute("aria-expanded") !== "true") {
            return;
        }

        const hideMenu = () => {
            bootstrap.Collapse.getInstance(menu)?.hide();
        };

        if (menu.classList.contains("collapsing")) {

            menu.addEventListener(
                "shown.bs.collapse",
                hideMenu,
                { once: true }
            );

        } else {
            hideMenu();
        }

    }

    // Close when clicking outside

    document.addEventListener("click", function(event) {

        if (
            !menu.contains(event.target) &&
            !toggle.contains(event.target)
        ) {
            closeMenu();
        }

    });

    // Close using Escape key

    document.addEventListener("keydown", function(event) {

        if (
            event.key === "Escape" &&
            toggle.getAttribute("aria-expanded") === "true"
        ) {
            closeMenu();
            toggle.focus();
        }

    });

})();

/* CAFÉ ELEGANT FADE-IN ANIMATION */

document.addEventListener("DOMContentLoaded", function () {

    const cafePhoto = document.querySelector(
        "#cafe .cafe-image-wrapper"
    );

    if (!cafePhoto) return;

    if (!("IntersectionObserver" in window)) return;

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    cafePhoto.style.opacity = "0";
    cafePhoto.style.transform = "translateY(16px)";

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.intersectionRatio >= 0.15) {

                    cafePhoto.style.transition =
                        "opacity 1.2s ease, transform 1.2s ease";

                    cafePhoto.style.opacity = "1";

                    cafePhoto.style.transform =
                        "translateY(0)";

                    observer.unobserve(cafePhoto);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    observer.observe(cafePhoto);

});

/* Café Sohala | Flipbook for the existing Bootstrap menu */
;(() => {
  function startBook() {
    const modal = document.getElementById('cafeMenuModal');
    if (!modal || modal.classList.contains('sohala-book')) return;
    const book = modal.querySelector('#menuBook');
    const body = modal.querySelector('.modal-body');
    const controls = modal.querySelector('#menuControls');
    const prev = modal.querySelector('#prevPage');
    const next = modal.querySelector('#nextPage');
    const count = modal.querySelector('#pageNumber');
    const close = modal.querySelector('.modal-header .btn-close');
    if (!book || !body || !controls || !prev || !next || !count || !close) return;

    const photos = Array.from(book.querySelectorAll('.menu-page'));
    if (!photos.length) return;

    const style = document.createElement('style');
    style.textContent = `
      #cafeMenuModal.sohala-book .modal-dialog {
        width: min(calc(100% - 24px), var(--book-width, 740px));
        height: calc(100% - 24px); height: calc(100dvh - 24px);
        min-height: 0; max-width: none; margin: 12px auto;
        display: flex; align-items: center; box-sizing: border-box;
      }
      #cafeMenuModal.sohala-book .menu-content {
        width: 100%; height: auto; max-height: 100%; overflow: hidden;
        background: #fffaf0; border: none; border-radius: 7px;
        box-shadow: 0 16px 60px #29180540; color: #274634;
      }
      #cafeMenuModal.sohala-book .modal-header {
        display: flex; padding: 5px 12px 5px 16px; height: 54px;
        justify-content: flex-start; gap: 4px; flex: none;
        background: #fffaf0; border-bottom: 1px solid #decaaa;
      }
      #cafeMenuModal.sohala-book #menuTitle {
        font-family: 'Playfair', Georgia, serif; line-height: 1.15;
        font-size: clamp(16px, 5.5vw, 23px) !important;
        font-weight: 400; letter-spacing: -.3px; color: #294631;
        margin: 0 auto 0 0; text-align: left;
      }
      #cafeMenuModal.sohala-book .btn-close,
      #cafeMenuModal.sohala-book .book-zoom {
        width: 40px; height: 40px; padding: 0; margin: 0;
        flex: none; display: grid; place-items: center;
        border: 0; background-color: transparent; color: #284f3e;
        border-radius: 50%; box-sizing: border-box; cursor: pointer;
      }
      #cafeMenuModal.sohala-book .btn-close { background-size: 15px; }
      #cafeMenuModal.sohala-book .book-zoom svg { pointer-events: none; }
      #cafeMenuModal.sohala-book .book-zoom[aria-pressed="true"] { background: #eae8d6; }
      #cafeMenuModal.sohala-book .modal-body {
        display: block; flex: 0 1 auto; min-height: 0; padding: 0;
        overflow: auto; overscroll-behavior: contain; background: #fffaf0;
      }
      #cafeMenuModal.sohala-book #menuBook {
        position: relative; display: block; padding: 0; margin: 0;
        width: 100%; max-width: none; aspect-ratio: 9 / 14;
        background: #fffaf0; overflow: hidden; isolation: isolate;
        scroll-snap-type: none; scroll-behavior: auto;
        touch-action: pan-y pinch-zoom; user-select: none; cursor: grab;
        -webkit-user-select: none; -webkit-tap-highlight-color: transparent;
      }
      #cafeMenuModal.sohala-book #menuBook.two-pages { aspect-ratio: 9 / 7; }
      #cafeMenuModal.sohala-book #menuBook.zoomed {
        width: 185%; cursor: auto; touch-action: auto;
      }
      #cafeMenuModal.sohala-book #menuBook .menu-page {
        position: absolute; top: 0; width: 100%; height: 100%; max-width: none;
        object-fit: contain; display: block; pointer-events: none;
        border: none; margin: 0; padding: 0; background: #fffaf0;
      }
      #cafeMenuModal.sohala-book #menuBook.two-pages .menu-page { width: 50%; }
      #cafeMenuModal.sohala-book #menuBook [hidden] { display: none !important; }
      #cafeMenuModal.sohala-book #menuBook.two-pages::after {
        content: ""; position: absolute; inset: 0; pointer-events: none;
        background: linear-gradient(90deg, transparent 46%, #67461b0b 48.5%,
          #5133153b 49.95%, #fff7db9c 50.1%, #6e3c1320 50.3%, transparent 54%);
      }
      #cafeMenuModal.sohala-book #menuBook canvas {
        position: absolute; inset: 0; width: 100%; height: 100%;
        pointer-events: none; padding: 0; z-index: 2;
      }
      #cafeMenuModal.sohala-book #menuControls:not([hidden]) {
        display: flex; align-items: center; justify-content: center;
        gap: 14px; height: 60px; flex: none; border-top: 1px solid #decaaa;
        background: #fffaf0; font-family: 'DM Sans', system-ui, sans-serif;
      }
      #cafeMenuModal.sohala-book #menuControls button {
        width: 42px; height: 42px; font: 23px/1 system-ui; padding: 0 0 4px;
        border-radius: 50%; border: 1px solid #526b55; cursor: pointer;
        background: #526b55; color: #fffaf0; touch-action: manipulation;
      }
      #cafeMenuModal.sohala-book #menuControls button:disabled {
        background: transparent; color: #a59b86; border-color: #d9cbae;
        cursor: default;
      }
      #cafeMenuModal.sohala-book #pageNumber {
        min-width: 72px; font-size: 15px; letter-spacing: 1px; text-align: center;
        font-variant-numeric: tabular-nums;
      }
      #cafeMenuModal.sohala-book button:focus-visible {
        outline: 2px solid #ad6d29; outline-offset: 2px;
      }
      @media (max-width: 575.98px) {
        #cafeMenuModal.sohala-book .modal-dialog {
          width: 100%; margin: 0 auto; height: 100%; height: 100dvh;
          max-width: max(290px, calc((100dvh - 115px) * 9 / 14));
        }
        #cafeMenuModal.sohala-book .menu-content { border-radius: 0; }
      }
    `;
    document.head.append(style);
    modal.classList.add('sohala-book');
    const zoom = document.createElement('button');
    zoom.type = 'button';
    zoom.className = 'book-zoom';
    close.before(zoom);
    controls.hidden = false;
    count.setAttribute('aria-live', 'polite');
    count.setAttribute('aria-atomic','true');
    prev.setAttribute('aria-label','Previous page');
    next.setAttribute('aria-label','Next page');
    prev.type = next.type = 'button';
    const canvas = document.createElement('canvas');
    canvas.hidden = true;
    canvas.setAttribute('aria-hidden','true');
    book.append(canvas);

    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let index = 0, columns = 1, enlarged = false;
    let drag = null, turning = null, frame = 0, progress = 0;
    const clamp = x => Math.max(0,Math.min(1,x));
    const valid = i => i >= 0 && i < photos.length;

    function setZoom(on) {
      enlarged = on;
      body.style.height = on ? body.clientHeight + 'px' : '';
      zoom.setAttribute('aria-pressed', String(on));
      zoom.setAttribute('aria-label', on ? 'Zoom out' : 'Zoom in');
      zoom.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6' + (on ? '' : 'M10 7v6') + '"/></svg>';
      book.classList.toggle('zoomed',on);
      body.scrollLeft = on ? (body.scrollWidth - body.clientWidth) / 2 : 0;
      body.scrollTop = on ? (body.scrollHeight - body.clientHeight) / 2 : 0;
    }

    function show(i) {
      index = i;
      photos.forEach((img,k) => {
        img.hidden = k < i || k >= i + columns;
        img.style.left = k === i ? '0%' : '50%';
      });
      const end = Math.min(i + columns, photos.length);
      count.textContent = (end === i + 1 ? String(end) : (i+1)+'–'+end) + ' / ' + photos.length;
      const focused = document.activeElement;
      prev.disabled = !valid(i-columns);
      next.disabled = !valid(i+columns);
      if ((focused === next || focused === prev) && focused.disabled) modal.focus({preventScroll: true});
      canvas.hidden = true;
      turning = null;
      progress = 0;
      frame = 0;
    }

    function layout(reset = false) {
      cancelAnimationFrame(frame);
      drag = null;
      columns = window.innerWidth >= 992 && photos.length > 1 ? 2 : 1;
      const room = (window.visualViewport?.height || window.innerHeight) - 144;
      const leaf = Math.min(500, Math.max(292, Math.floor(room * 9 / 14)));
      modal.style.setProperty('--book-width', (leaf * columns) + 'px');
      book.classList.toggle('two-pages', columns === 2);
      setZoom(false);
      show(reset ? 0 : index - (index % columns));
      book.scrollLeft = 0;
    }

    // Keep the two resting pages still. Only the sheet in hand turns.
    function begin(direction) {
      const dest = index + direction * columns;
      if (!valid(dest)) return false;
      if (enlarged) setZoom(false);
      const low = Math.min(index,dest);
      const high = low + columns;
      const hasImages = photos.slice(low, high + columns)
          .every(photo => photo.complete && photo.naturalWidth > 0);
      if (!ctx || reduce.matches || !hasImages) {
        turning = {direction, dest, instant:true};
        return true;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(book.clientWidth * dpr / columns));
      const h = Math.max(1, Math.round(book.clientHeight * dpr));
      canvas.width = w * columns;
      canvas.height = h;
      const base = document.createElement('canvas');
      base.width = canvas.width;
      base.height = h;
      const bg = base.getContext('2d');
      bg.fillStyle='#fffaf0';
      bg.fillRect(0,0,base.width,h);
      if (columns === 2) {
        bg.drawImage(photos[low],0,0,w,h);
        if (photos[high+1]) bg.drawImage(photos[high+1],w,0,w,h);
        const seam = bg.createLinearGradient(w*.92,0,w*1.08,0);
        seam.addColorStop(0,'rgba(60,39,10,0)');
        seam.addColorStop(.5,'rgba(60,39,10,.16)');
        seam.addColorStop(1,'rgba(60,39,10,0)');
        bg.fillStyle=seam;
        bg.fillRect(w*.92,0,w*.16,h);
      } else bg.drawImage(photos[high],0,0,w,h);
      function texture(photo) {
        const sheet = document.createElement('canvas');
        sheet.width=w; sheet.height=h;
        sheet.getContext('2d').drawImage(photo,0,0,w,h);
        return sheet;
      }
      turning = {direction,dest,w,h,base,front:texture(photos[high-1]),
        back:columns===2 ? texture(photos[high]) : base};
      progress = 0;
      return true;
    }

    // Project a gently curved sheet in narrow strips, showing the reverse side after the fold.
    function paint(value) {
      progress = value;
      if (!turning || turning.instant) return;
      const {direction,w,h,base,front,back} = turning;
      const t = direction > 0 ? value : 1-value;
      const spread = columns === 2;
      const spine = spread ? w : 0;
      const angle = Math.acos(1 - t * (spread ? 2 : 1));
      const lift = Math.sin(t * Math.PI);
      const bend = lift * (spread ? .52 : .27);
      const steps = Math.ceil(w/4);
      const strip = w/steps;
      let x=0, z=0, oldX=spine, oldScale=1, min=spine, max=spine;
      const parts = [];
      for (let s=0; s<steps; s++) {
        const a=angle+bend*((s+.5)*2/steps-1);
        x+=Math.cos(a)*strip;
        z+=Math.sin(a)*strip;
        const scale=1+.125*z/w;
        const tip=spine+x;
        min=Math.min(min,tip);
        max=Math.max(max,tip);
        parts.push([oldX,tip,(oldScale+scale)*.5,a]);
        oldX=tip;
        oldScale=scale;
      }
      ctx.drawImage(base,0,0);
      const shade=w*(.045+.14*lift);
      const shadow=(left,right) => {
        const g=ctx.createLinearGradient(left,0,right,0);
        g.addColorStop(0,'rgba(40,22,4,'+(.30*lift)+')');
        g.addColorStop(1,'rgba(40,22,4,0)');
        ctx.fillStyle=g;
        ctx.fillRect(left,0,right-left,h);
      };
      shadow(max,max+shade);
      if (spread) shadow(min,min-shade);
      for (let s=0; s<steps; s++) {
        const [u,v,scale,a]=parts[s];
        const isBack=v<u;
        const source=isBack?back:front;
        const from=isBack?steps-s-1:s;
        const sw=source.width/steps;
        const dx=Math.floor(Math.min(u,v));
        const dw=Math.ceil(Math.max(u,v))-dx;
        if (dw<1 || (!spread && isBack)) continue;
        ctx.drawImage(source,from*sw,0,sw,source.height,
                      dx,h*(1-scale)*.5,dw,h*scale);
        const dark=lift*(.09+.22*Math.pow(Math.sin(a),2));
        ctx.fillStyle='rgba(55,36,12,'+dark+')';
        ctx.fillRect(dx,0,dw,h);
      }
      canvas.hidden = false;
    }

    function finish(commit) {
      if (!turning) return;
      const target=commit ? turning.dest : index;
      if (turning.instant) return show(target);
      const from=progress, to=commit ? 1 : 0;
      const start=performance.now();
      const duration=Math.max(120, (columns===2?640:490)*Math.abs(to-from));
      function tick(now) {
        const t=clamp((now-start)/duration);
        if (t>=1) return show(target);
        const ease=t*t*(3-2*t);
        paint(from+(to-from)*ease);
        frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    }

    function go(dir) {
      if (!turning && !drag && begin(dir)) finish(true);
    }
    // A tap immediately after swiping can arrive without a synthetic mouse click.
    function onPress(button, action) {
      let start = null, lastTap = -1000;
      button.style.touchAction='manipulation';
      button.addEventListener('pointerdown', e => {
        start = e.isPrimary && e.pointerType==='touch' ? e : null;
      });
      button.addEventListener('pointercancel', () => { start=null; });
      button.addEventListener('pointerup', e => {
        if (!start || e.pointerId!==start.pointerId) return;
        const moved=Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY);
        start=null;
        if (moved>12 || button.disabled) return;
        lastTap=performance.now();
        action();
      });
      button.addEventListener('click', e => {
        if (e.detail && performance.now()-lastTap<550) return;
        action();
      });
    }
    onPress(prev,()=>go(-1));
    onPress(next,()=>go(1));
    onPress(zoom,()=>{ if(!turning && !drag) setZoom(!enlarged); });

    book.addEventListener('pointerdown',e=>{
      if (enlarged || turning || drag || !e.isPrimary || e.button!==0) return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY};
      book.setPointerCapture(e.pointerId);
    });
    book.addEventListener('pointermove',e=>{
      if (!drag || e.pointerId!==drag.id) return;
      const dx=drag.x-e.clientX, dy=drag.y-e.clientY;
      if (!turning) {
        if (Math.abs(dx)<8 || Math.abs(dx)<Math.abs(dy)) return;
        if (!begin(Math.sign(dx))) return;
      }
      paint(clamp(dx*turning.direction*columns/book.clientWidth));
    });
    book.addEventListener('pointerup',e=>{
      if (!drag || e.pointerId!==drag.id) return;
      const dx=drag.x-e.clientX, dy=drag.y-e.clientY;
      drag=null;
      if (turning) return finish(dx*turning.direction > Math.min(52,book.clientWidth*.15/columns));
      if (Math.abs(dx)>36 && Math.abs(dx)>Math.abs(dy)) return go(Math.sign(dx));
      if (Math.abs(dx)>8 || Math.abs(dy)>8) return;
      const side=(e.clientX-book.getBoundingClientRect().left)/book.clientWidth;
      if (side<.3) go(-1);
      else if (side>.7) go(1);
    });
    function cancelDrag(e) {
      if (!drag || e.pointerId!==drag.id) return;
      drag=null;
      if (turning) finish(false);
    }
    book.addEventListener('pointercancel',cancelDrag);
    book.addEventListener('lostpointercapture',cancelDrag);
    modal.addEventListener('keydown',e=>{
      if (enlarged || e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key==='ArrowLeft'||e.key==='ArrowRight') {
        e.preventDefault();
        go(e.key==='ArrowRight'?1:-1);
      }
    });
    modal.addEventListener('show.bs.modal',()=>layout(true));
    modal.addEventListener('hidden.bs.modal',()=>layout(true));
    window.addEventListener('resize',()=>{if(modal.classList.contains('show')) layout();});
    layout(true);
  }
  if (document.readyState==='loading') {
    document.addEventListener('DOMContentLoaded',startBook,{once:true});
  } else startBook();
})();

/* Café Sohala — Celebrations & Events. Two-second slider. Replaces the previous events block. */
;(() => {
  function startEvents() {
    const section = document.getElementById('events');
    const track = document.getElementById('eventsTrack');
    const nav = document.getElementById('eventsNavigation');
    const prev = document.getElementById('eventPrev');
    const next = document.getElementById('eventNext');
    if (!section || !track || !nav || !prev || !next || track.dataset.sliderReady) return;

    const original = Array.from(track.querySelectorAll('details.event-card'));
    if (!original.length || original.some(card => !card.querySelector('.event-image')
        || !card.querySelector('.event-name') || !card.querySelector('.event-info'))) return;
    track.dataset.sliderReady = 'true';

    // Replace the disclosure controls with regular cards using your own photos and text.
    const cards = original.map(item => {
      const card = document.createElement('article');
      card.className = item.className + ' text-center';
      const title = document.createElement('h3');
      title.className = 'event-name';
      title.textContent = item.querySelector('.event-name').textContent.trim();
      card.append(item.querySelector('.event-image'), title, item.querySelector('.event-info'));
      item.replaceWith(card);
      return card;
    });

    const style = document.createElement('style');
    style.textContent = `
      #eventsTrack {
        position: relative;
        scroll-behavior: auto;
        overflow-anchor: none;
        scrollbar-width: none;
        scroll-snap-type: x mandatory;
        overscroll-behavior-x: contain;
        padding-bottom: 10px;
      }
      #eventsTrack::-webkit-scrollbar { display: none; }
      #eventsTrack .event-name::after { display: none; content: none; }
      #eventsTrack .event-name { display: block; margin: 22px 0 0; }
      #eventsTrack .event-info {
        display: block; margin: 10px auto 0; padding-inline: 10px;
        line-height: 1.65; color: #594e42;
      }
      #events .events-slider { position: relative; }
      #eventsTrack .event-image { cursor: pointer; }
      #eventsTrack:focus-visible { outline: 2px solid #526b55; outline-offset: 2px; }
      #eventsNavigation:not([hidden]) {
        position: absolute; z-index: 2;
        top: var(--photo-middle, 36%);
        left: var(--photo-inset, 8px); right: var(--photo-inset, 8px);
        display: flex; justify-content: space-between; align-items: center;
        transform: translateY(-50%); margin: 0; padding: 0;
        pointer-events: none;
      }
      #eventsNavigation button {
        cursor: pointer; position: relative; display: grid; place-items: center;
        width: 46px; height: 64px; margin: 0; padding: 0; border: 0;
        border-radius: 0; color: #fffdf5; background: transparent;
        box-shadow: none; pointer-events: auto; touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      #eventsNavigation button::before {
        content: ''; position: absolute; inset: -28px -10px -28px 0;
        background: radial-gradient(ellipse 100% 50% at left center,
                    rgba(16,23,15,.52), rgba(25,30,18,.23) 47%, transparent 100%);
        pointer-events: none;
      }
      #eventsNavigation #eventNext::before {
        inset: -28px 0 -28px -10px; transform: scaleX(-1);
      }
      #eventsNavigation svg {
        width: 28px; height: 28px; position: relative; pointer-events: none;
        filter: drop-shadow(0 1px 2px rgba(0,0,0,.65));
        transition: transform .18s ease;
      }
      #eventsNavigation button:focus-visible {
        outline: 2px solid #fffdf5; outline-offset: -5px;
      }
      @media (hover:hover) {
        #eventsNavigation #eventPrev:hover svg { transform: translateX(-3px); }
        #eventsNavigation #eventNext:hover svg { transform: translateX(3px); }
      }
      @media (prefers-reduced-motion: reduce) {
        #eventsNavigation svg { transition: none; }
      }
    `;
    document.head.append(style);
    const total = cards.length;
    if (total < 2) return;

    // Copies on both ends make the transition between the last and first event continuous.
    function copyCard(card) {
      const copy = card.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
      return copy;
    }
    track.prepend(...cards.map(copyCard));
    track.append(...cards.map(copyCard));
    track.setAttribute('role', 'region');
    track.setAttribute('aria-label', 'Celebrations and events');
    track.tabIndex = 0;

    // Keep the existing two controls. Only the unframed chevrons are visible.
    [prev, next].forEach((button,i) => {
      const shape = i === 0 ? 'M15.5 4.5 8 12l7.5 7.5' : 'M8.5 4.5 16 12l-7.5 7.5';
      button.type = 'button';
      button.setAttribute('aria-controls', 'eventsTrack');
      button.setAttribute('aria-label', i === 0 ? 'Previous event' : 'Next event');
      button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+shape+'"/></svg>';
    });
    nav.hidden = false;
    const delay = 2000;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let paused = reduced.matches;
    let visible = !('IntersectionObserver' in window);
    let touching = false, finger = null, dragged = false;
    let timer, settleTimer;
    let index = 0, oldWidth = -1;
    const photos = Array.from(track.querySelectorAll('.event-image'));
    track.setAttribute('aria-keyshortcuts','Space ArrowLeft ArrowRight');

    function updatePlayback() {
      const action = paused ? 'resume' : 'pause';
      track.setAttribute('aria-label','Celebrations and events. Press Space to ' + action +
        ' the slideshow. Use the left and right arrow keys to change events.');
      photos.forEach(photo => { photo.title = 'Tap to ' + action + ' slideshow'; });
    }
    function togglePlayback() {
      paused = !paused;
      updatePlayback();
      schedule();
    }
    function schedule() {
      clearTimeout(timer);
      if (!visible || paused || touching || document.hidden || nav.hidden) return;
      timer = setTimeout(() => move(1), delay);
    }
    function alignArrows() {
      const area = track.parentElement.getBoundingClientRect();
      const picture = photos[0].getBoundingClientRect();
      const inset = Math.max(0, (step() - picture.width) / 2);
      nav.style.setProperty('--photo-middle', picture.top - area.top + picture.height / 2 + 'px');
      nav.style.setProperty('--photo-inset', inset + 'px');
    }
    function step() {
      return cards[0].getBoundingClientRect().width;
    }
    function place() {
      const width = step();
      if (!width) return;
      nav.hidden = total * width <= track.clientWidth + 1;
      alignArrows();
      track.scrollLeft = (total + index) * width;
      schedule();
    }
    function settle() {
      const width = step();
      if (!width || touching) return;
      const slot = Math.round(track.scrollLeft / width);
      index = ((slot % total) + total) % total;
      // Jump only between identical cards after scrolling finishes.
      if (slot < total || slot >= 2 * total) {
        track.scrollLeft = (total + index) * width;
      }
    }
    function afterScroll() {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 160);
    }
    function move(direction) {
      const width = step();
      if (!width || nav.hidden) return;
      const slot = Math.round(track.scrollLeft / width);
      track.scrollTo({
        left: (slot + direction) * width,
        behavior: reduced.matches ? 'auto' : 'smooth'
      });
      afterScroll();
      // Count from the start of each slide, independent of scroll animation time.
      schedule();
    }

    prev.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    track.addEventListener('keydown', e => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!e.repeat) togglePlayback();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        move(e.key === 'ArrowRight' ? 1 : -1);
      }
    });
    track.addEventListener('scroll', afterScroll, {passive:true});
    track.addEventListener('wheel', schedule, {passive:true});
    track.addEventListener('pointerdown', e => {
      if (e.isPrimary === false) { dragged = true; return; }
      touching = true; dragged = false;
      finger = {id:e.pointerId, x:e.clientX, y:e.clientY, left:track.scrollLeft};
      clearTimeout(timer);
      clearTimeout(settleTimer);
    }, {passive:true});
    function detectMovement(e) {
      if (!finger || e.pointerId !== finger.id) return;
      if (Math.hypot(e.clientX-finger.x, e.clientY-finger.y) > 8 ||
          Math.abs(track.scrollLeft-finger.left) > 8) dragged = true;
    }
    track.addEventListener('pointermove', detectMovement, {passive:true});
    function release(e) {
      if (!finger || e.pointerId !== finger.id) return;
      detectMovement(e);
      if (e.type === 'pointercancel') dragged = true;
      touching = false; finger = null;
      afterScroll();
      schedule();
    }
    window.addEventListener('pointerup', release, {passive:true});
    window.addEventListener('pointercancel', release, {passive:true});
    track.addEventListener('click', e => {
      if (!dragged && e.target.closest('.event-image')) togglePlayback();
    });
    document.addEventListener('visibilitychange', schedule);
    function updateMotion() {
      if (reduced.matches) { paused = true; updatePlayback(); schedule(); }
    }
    if (reduced.addEventListener) reduced.addEventListener('change', updateMotion);
    else if (reduced.addListener) reduced.addListener(updateMotion);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        schedule();
      }, {threshold: [0, 0.25]}).observe(track);
    }
    function resize() {
      if (track.clientWidth === oldWidth) return;
      oldWidth = track.clientWidth;
      clearTimeout(settleTimer);
      place();
    }
    updatePlayback();
    resize();
    if ('ResizeObserver' in window) {
      new ResizeObserver(resize).observe(track);
      new ResizeObserver(alignArrows).observe(photos[0]);
    }
    window.addEventListener('resize', resize);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startEvents, {once: true});
  } else startEvents();
})();

