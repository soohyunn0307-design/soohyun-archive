/* =========================================================
   Lee Soohyun — Web Archive
   각 페이지는 <body data-page="..."> 값에 따라 필요한 기능만 실행합니다.
   ========================================================= */

const A = window.ARCHIVE;
const $ = (sel, root = document) => root.querySelector(sel);
const params = new URLSearchParams(location.search);

/* ---------- 작은 도우미 ---------- */
const escapeHtml = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// "Pantheon, 2023, 장지에 채색, 72.7 × 116.8 cm" (제목, 연도, 재료, 크기) — 비어 있는 값은 건너뜀
const workCaption = (w) => [w.title, w.year, w.medium, w.size].filter(Boolean).join(", ");

const stars = (n) => "★".repeat(n);

const photoTitle = (p) => [p.date, p.place].filter(Boolean).join(" ") || "—";

/* =========================================================
   1. 잔상 효과 — 장노출 궤적 (Works · Drawings · Journal 그리드)
   커서가 지나간 길을 따라 이미지가 끌리듯 번지고, 멈추면 약 1초에 걸쳐 원래대로 돌아옴.
   (afterimage-lab 의 B-1 설정)
   ========================================================= */
const TRAIL = {
    restore: 0.045,   // 원본이 다시 덮이는 속도 — 작을수록 번진 자국이 오래 남음
    decay: 0.88,      // 흔들림이 줄어드는 속도 — 1에 가까울수록 멈춘 뒤에도 오래 흔들림
    hold: 4,          // 최대 몇 초 동안 효과를 이어 갈지
};

function afterimageTile({ href, src, alt, caption, ratio, posY }) {
    const a = document.createElement("a");
    a.className = "tile";
    a.href = href;
    a.innerHTML = `
        <div class="ai"${ratio ? ` style="--ratio:${ratio}"` : ""}${posY != null ? ` data-pos-y="${posY}"` : ""}>
            <img class="ai-main" src="${src}" alt="${escapeHtml(alt)}" loading="lazy"${posY != null ? ` style="object-position: 50% ${posY}%"` : ""}>
            <canvas class="ai-trail" aria-hidden="true"></canvas>
        </div>
        ${caption ? `<p class="cap">${escapeHtml(caption)}</p>` : ""}`;
    attachTrail(a.querySelector(".ai"));
    return a;
}

function attachTrail(box) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const img = box.querySelector("img");
    const canvas = box.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    let vx = 0, vy = 0, running = false, quietFor = 0, last = 0, W = 0, H = 0, dpr = 1;
    let buf, bctx;

    // 이미지를 object-fit: cover (+ object-position 세로 위치) 와 똑같이 그림
    const posY = box.dataset.posY != null ? Number(box.dataset.posY) / 100 : 0.5;
    const cover = (c, ox = 0, oy = 0) => {
        const s = Math.max(W / img.naturalWidth, H / img.naturalHeight);
        const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
        c.drawImage(img, (W - dw) / 2 + ox, (H - dh) * posY + oy, dw, dh);
    };

    // 처음 움직일 때 캔버스를 이미지 크기에 맞춰 준비
    const prepare = () => {
        dpr = Math.min(2, devicePixelRatio || 1);
        const r = box.getBoundingClientRect();
        W = canvas.width = Math.round(r.width * dpr);
        H = canvas.height = Math.round(r.height * dpr);
        buf = document.createElement("canvas");
        buf.width = W; buf.height = H;
        bctx = buf.getContext("2d");
    };

    // 원래 위치 → 끌린 위치 사이에 여러 장을 촘촘히 겹쳐 평균을 냄
    // (한 장만 옮겨 그리면 윤곽선이 두 겹으로 보이지만, 이렇게 하면 모션 블러처럼 끊김 없이 번짐)
    const smear = (dx, dy) => {
        const dist = Math.hypot(dx, dy);
        const n = Math.max(4, Math.min(16, Math.ceil(dist / (2 * dpr))));
        bctx.clearRect(0, 0, W, H);
        for (let i = 0; i < n; i++) {
            const t = i / (n - 1);
            bctx.globalAlpha = 1 / (i + 1);   // 누적 평균: 모든 장이 같은 비중
            cover(bctx, dx * t, dy * t);
        }
        bctx.globalAlpha = 1;
    };

    const loop = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000) || 1 / 60;
        last = now;
        const f = dt * 60;   // 화면 주사율(60/120Hz)과 상관없이 같은 시간이 걸리도록

        // 원본을 옅게 계속 덮어서 번진 자국이 천천히 지워지게
        ctx.filter = "none";
        ctx.globalAlpha = 1 - Math.pow(1 - TRAIL.restore, f);
        cover(ctx);

        // 움직이는 동안 지나간 방향으로 길게 번진 상을 덧그림
        const speed = Math.hypot(vx, vy);
        if (speed > 0.15) {
            smear(-vx * 3.5 * dpr, -vy * 3.5 * dpr);
            ctx.globalAlpha = Math.min(0.35, 0.22 * f);
            ctx.filter = `blur(${Math.min(3, speed * 0.15) * dpr}px)`;
            ctx.drawImage(buf, 0, 0);
        }
        const k = Math.pow(TRAIL.decay, f);
        vx *= k; vy *= k;

        quietFor = speed > 0.15 ? 0 : quietFor + dt;
        if (quietFor < TRAIL.hold) {
            requestAnimationFrame(loop);
        } else {
            running = false;
            box.classList.remove("is-trailing");   // 다시 선명한 원본 이미지가 보이게
        }
    };

    box.addEventListener("pointermove", (e) => {
        if (!img.complete || !img.naturalWidth) return;
        vx = vx * 0.6 + e.movementX * 0.4;
        vy = vy * 0.6 + e.movementY * 0.4;
        quietFor = 0;
        if (running) return;

        prepare();
        ctx.globalAlpha = 1;
        ctx.filter = "none";
        cover(ctx);
        box.classList.add("is-trailing");
        running = true;
        last = performance.now();
        requestAnimationFrame(loop);
    });
}

/* =========================================================
   2. 떠다니는 흐릿한 이미지 (메인, Artist's notes 배경)
   ========================================================= */
// 떠다니는 조각 묶음 하나를 무작위로 고름 — 직전에 본 묶음은 되도록 피함
function pickFragmentSet() {
    const sets = A.fragmentSets || [A.fragments];
    let last = -1;
    try { last = Number(localStorage.getItem("fragSet") ?? -1); } catch (e) {}
    // 미리보기: index.html?set=2 처럼 묶음 번호를 직접 지정할 수 있음
    const forced = Number(new URLSearchParams(location.search).get("set"));
    if (forced >= 1 && forced <= sets.length) return sets[forced - 1];
    let i = Math.floor(Math.random() * sets.length);
    if (sets.length > 1 && i === last) i = (i + 1 + Math.floor(Math.random() * (sets.length - 1))) % sets.length;
    try { localStorage.setItem("fragSet", i); } catch (e) {}
    return sets[i];
}

function startDrift(stage, { interactive = true } = {}) {
    const rnd = (a, b) => a + Math.random() * (b - a);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const caption = $(".frag-caption");
    const items = [];

    // 배경용(Artist's notes)일 때는 몇 장만, 작고 옅게
    const frags = pickFragmentSet();
    const list = interactive ? frags : frags.filter((_, i) => i % 2 === 0);

    list.forEach((f) => {
        const el = document.createElement(interactive ? "a" : "div");
        el.className = "frag";
        if (interactive) el.href = `work.html?id=${f.work}`;
        el.style.left = f.x + "%";
        el.style.top = f.y + "%";
        el.style.width = (interactive ? f.w : Math.min(f.w * 0.6, 12)) + "vw";
        // 흐림 정도 · 투명도 · 속도를 컷마다 다르게
        el.style.setProperty("--b1", rnd(0.5, 2.5).toFixed(1) + "px");
        el.style.setProperty("--b2", rnd(4, 9).toFixed(1) + "px");
        el.style.setProperty("--o1", (interactive ? rnd(0.8, 0.95) : rnd(0.3, 0.4)).toFixed(2));
        el.style.setProperty("--o2", (interactive ? rnd(0.45, 0.7) : rnd(0.1, 0.2)).toFixed(2));
        el.style.setProperty("--dur", rnd(7, 15).toFixed(1) + "s");
        el.style.setProperty("--delay", -rnd(0, 15).toFixed(1) + "s");
        el.innerHTML = `<img src="${f.src}" alt="">`;
        stage.appendChild(el);

        items.push({
            el,
            ax: rnd(2, 6),  ay: rnd(2, 5),          // 떠도는 범위 (vw / vh)
            sx: rnd(0.04, 0.11), sy: rnd(0.03, 0.09), // 떠도는 속도
            px: rnd(0, Math.PI * 2), py: rnd(0, Math.PI * 2),
            paused: false, t: 0,
        });

        if (interactive) {
            const work = A.works.find((w) => w.id === f.work);
            el.setAttribute("aria-label", work ? workCaption(work) : "작품 보기");
            el.addEventListener("pointerenter", () => {
                items.find((i) => i.el === el).paused = true;
                stage.classList.add("has-focus");
                if (caption && work) {
                    caption.textContent = workCaption(work);
                    caption.classList.add("is-on");
                }
            });
            el.addEventListener("pointerleave", () => {
                items.find((i) => i.el === el).paused = false;
                stage.classList.remove("has-focus");
                caption && caption.classList.remove("is-on");
            });
        }
    });

    if (reduce) return;

    // 각 컷이 제자리 주변을 천천히 떠돌아다님 (마우스를 올린 컷은 멈춤)
    let last = performance.now();
    const vw = () => innerWidth / 100, vh = () => innerHeight / 100;
    const frame = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        items.forEach((it) => {
            if (!it.paused) it.t += dt;
            const x = Math.sin(it.t * it.sx * Math.PI * 2 + it.px) * it.ax * vw()
                    + Math.sin(it.t * it.sx * 0.37 * Math.PI * 2) * it.ax * 0.6 * vw();
            const y = Math.cos(it.t * it.sy * Math.PI * 2 + it.py) * it.ay * vh();
            it.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        });
        requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
}

/* ---------- 메인: 선명해졌다 흐려지는 호흡 ----------
   평소엔 모든 조각이 아주 흐리게 깔려 있고, 약 4초마다 한 조각씩 천천히 떠올랐다 가라앉음.
   마우스를 올리거나 터치하면 그 조각이 완전히 선명해짐 */
function driftBreath(stage) {
    const frags = [...stage.querySelectorAll(".frag")];
    if (!frags.length) return;
    let prev = -1;
    const next = () => {
        let i;
        do { i = Math.floor(Math.random() * frags.length); } while (i === prev && frags.length > 1);
        prev = i;
        const el = frags[i];
        el.classList.add("is-lit");
        setTimeout(() => el.classList.remove("is-lit"), 5000);
    };
    next();
    setInterval(next, 4200);
}

/* ---------- Journal 사진 별점 (방문자) ----------
   별 1~3개를 고르고 "제출"을 누르면 제출된 모습으로 바뀜.
   별점은 어디로 보내지지 않고, 그 방문자의 브라우저에만 기억됨 (다시 와도 제출됨으로 보임). */
function photoRating(id, form) {
    const key = `rated:${id}`;
    const btns = [...form.querySelectorAll(".rate-stars button")];
    const submit = form.querySelector(".rate-submit");
    const result = form.querySelector(".rate-result");
    let picked = 0;

    const paint = (n) => btns.forEach((b) => b.classList.toggle("is-on", Number(b.dataset.n) <= n));
    const lock = (n) => {
        paint(n);
        btns.forEach((b) => (b.disabled = true));
        submit.disabled = true;
        submit.textContent = "제출됨";
        form.classList.add("is-done");
    };

    btns.forEach((b) => {
        const n = Number(b.dataset.n);
        b.addEventListener("mouseenter", () => !form.classList.contains("is-done") && paint(n));
        b.addEventListener("mouseleave", () => !form.classList.contains("is-done") && paint(picked));
        b.addEventListener("click", () => {
            picked = n;
            paint(n);
            btns.forEach((x) => x.setAttribute("aria-checked", String(x === b)));
            submit.disabled = false;
        });
    });

    const already = Number(localStorage.getItem(key));
    if (already) {
        lock(already);
        result.textContent = "별점을 남겨 주셨어요.";
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!picked) return;
        localStorage.setItem(key, String(picked));
        lock(picked);
        result.textContent = "기록되었어요. 고마워요!";
    });
}

/* =========================================================
   3. 페이지별 기능
   ========================================================= */
const pages = {

    home() {
        // 이 브라우저의 스크롤바 폭을 재서 메뉴 위치를 다른 페이지와 맞춤 (화면 위에 겹치는 스크롤바면 0)
        const probe = document.createElement("div");
        probe.style.cssText = "position:absolute;top:-999px;width:100px;height:100px;overflow:scroll";
        document.body.append(probe);
        document.documentElement.style.setProperty("--sbw", `${probe.offsetWidth - probe.clientWidth}px`);
        probe.remove();
        const stage = $("#drift");
        document.body.classList.add("drift-breath");
        startDrift(stage);
        driftBreath(stage);
    },

    notes() {
        startDrift($("#drift"), { interactive: false });
    },

    /* ----- Works / Drawings 목록 ----- */
    works() { renderList("works"); },
    drawings() { renderList("drawings"); },

    /* ----- 작품 상세 ----- */
    work() {
        const list = [...A.works, ...A.drawings];
        const i = list.findIndex((w) => w.id === params.get("id"));
        const w = list[i];
        const root = $("#detail");
        if (!w) {
            root.innerHTML = `<p class="empty">작품을 찾을 수 없어요. <a href="works.html">Works로 돌아가기</a></p>`;
            return;
        }
        document.title = `${w.title} — Lee Soohyun`;
        const isDrawing = A.drawings.includes(w);
        const back = isDrawing ? "drawings.html" : "works.html";
        // 메뉴에서 Works 또는 Drawings를 굵게 표시
        document.querySelectorAll(".site-nav a").forEach((a) => {
            if (a.getAttribute("href") === back) a.setAttribute("aria-current", "page");
        });
        const next = list[(i + 1) % list.length];

        root.innerHTML = `
            <div class="detail detail--work${w.small ? " detail--small" : ""}">
                <div class="detail-media"><img src="${w.image}" alt="${escapeHtml(w.title)}"${typeof w.small === "number" ? ` style="width: min(${w.small}px, 100%)"` : ""}></div>
                <div class="detail-info work-caption">
                    <h1>${escapeHtml(w.title)}</h1>
                    <!-- 캡션: 제목 / 연도 / 재료 / 크기 — 한 줄에 하나씩 -->
                    ${[w.year, w.medium, w.size].filter(Boolean).map((v) => `<p>${escapeHtml(v)}</p>`).join("")}
                </div>
            </div>
            ${w.details && w.details.length ? `
            <div class="detail-cuts${w.pairDetails ? " detail-cuts--pair" : ""}">
                ${w.details.map((d) => `<img src="${d}" alt="${escapeHtml(w.title)} 디테일" loading="lazy">`).join("")}
            </div>` : ""}
            ${w.detailsLarge && w.detailsLarge.length ? `
            <div class="detail-cuts detail-cuts--large">
                ${w.detailsLarge.map((d) => `<img src="${d}" alt="${escapeHtml(w.title)} 디테일" loading="lazy">`).join("")}
            </div>` : ""}
            ${w.installs && w.installs.length ? `
            <div class="installs">
                ${w.installs.map((x) => `
                <figure>
                    <img src="${x.src}" alt="${escapeHtml(x.caption || "전시 전경")}" loading="lazy">
                    ${x.caption ? `<figcaption>${escapeHtml(x.caption)}</figcaption>` : ""}
                </figure>`).join("")}
            </div>` : ""}
            <nav class="detail-nav">
                <a href="${back}">← ${isDrawing ? "Drawings" : "Works"}</a>
                <a href="work.html?id=${next.id}">${escapeHtml(next.title)} →</a>
            </nav>`;
    },

    /* ----- Journal 목록: 따로 열리는 페이지 (journal.html = All, ?stars=1 / 2 / 3) ----- */
    journal() {
        const n = ["1", "2", "3"].includes(params.get("stars")) ? params.get("stars") : "all";
        document.querySelectorAll(".star-tabs a").forEach((a) => {
            const on = a.dataset.stars === n;
            a.classList.toggle("is-active", on);
            if (on) a.setAttribute("aria-current", "page");
        });
        document.title = `Journal ${n === "all" ? "All" : stars(Number(n))} — Lee Soohyun`;
        const items = n === "all" ? A.journal : A.journal.filter((p) => p.stars === Number(n));
        const grid = $("#grid");
        if (!items.length) {
            grid.outerHTML = `<p class="empty">아직 사진이 없어요.</p>`;
            return;
        }
        grid.replaceChildren(...items.map((p) => afterimageTile({
            href: `photo.html?id=${p.id}`,
            src: p.src,
            alt: photoTitle(p),
            ratio: "3 / 2",
        })));
    },

    /* ----- 사진 상세 ----- */
    photo() {
        const p = A.journal.find((x) => x.id === params.get("id"));
        const root = $("#detail");
        if (!p) {
            root.innerHTML = `<p class="empty">사진을 찾을 수 없어요. <a href="journal.html">Journal로 돌아가기</a></p>`;
            return;
        }
        // 위쪽 별 탭은 이 사진의 별점을 표시 (누르면 해당 별점 페이지로)
        document.querySelectorAll(".star-tabs a").forEach((a) =>
            a.classList.toggle("is-active", a.dataset.stars === String(p.stars)));

        // 비슷한 사진: 같은 장소 → 같은 별점 → 나머지 순서로 3장
        const others = A.journal.filter((x) => x.id !== p.id);
        const score = (x) => (p.place && x.place === p.place ? 2 : 0) + (x.stars === p.stars ? 1 : 0);
        const similar = others.sort((a, b) => score(b) - score(a)).slice(0, 3);

        // 비어 있는 정보는 표시하지 않음
        const title = [p.date, p.place].filter(Boolean).join(" ");
        root.innerHTML = `
            <div class="detail">
                <div class="detail-media"><img src="${p.src}" alt="${escapeHtml(title || "Journal 사진")}"></div>
                <div class="detail-info">
                    ${title ? `<h1>${escapeHtml(title)}</h1>` : ""}
                    ${p.info ? `<p class="meta">${escapeHtml(p.info)}</p>` : ""}
                    ${p.comment ? `<p class="comment">${escapeHtml(p.comment)}</p>` : ""}
                    <form class="rate" id="rate">
                        <p class="rate-label">이 사진에 별점을 남겨 주세요</p>
                        <div class="rate-stars" role="radiogroup" aria-label="별점">
                            ${[1, 2, 3].map((n) => `<button type="button" role="radio" aria-checked="false" aria-label="별 ${n}개" data-n="${n}">★</button>`).join("")}
                        </div>
                        <button type="submit" class="rate-submit" disabled>제출</button>
                        <p class="rate-result" aria-live="polite"></p>
                    </form>
                </div>
            </div>
            <p class="section-label">비슷한 사진</p>
            <div class="grid grid--three" id="similar"></div>
            <nav class="detail-nav"><a href="journal.html?stars=${p.stars}">← Journal ${stars(p.stars)}</a></nav>`;

        $("#similar").append(...similar.map((x) =>
            afterimageTile({ href: `photo.html?id=${x.id}`, src: x.src, alt: photoTitle(x), ratio: "3 / 2" })));

        photoRating(p.id, $("#rate"));
    },
};

/* Works · Drawings 목록 (Latest / Earliest 정렬) */
function renderList(kind) {
    const grid = $("#grid");
    const items = A[kind];
    if (!items.length) {
        grid.outerHTML = `<p class="empty">드로잉 작업을 준비 중입니다.</p>`;
        $(".sort") && $(".sort").remove();
        return;
    }
    const buttons = document.querySelectorAll(".sort button");
    const show = (order) => {
        buttons.forEach((b) => b.classList.toggle("is-active", b.dataset.order === order));
        // 연도가 없는 작품은 항상 맨 뒤로
        const sorted = [...items].sort((a, b) => {
            if (a.year == null) return 1;
            if (b.year == null) return -1;
            return order === "latest" ? b.year - a.year : a.year - b.year;
        });
        grid.replaceChildren(...sorted.map((w) => afterimageTile({
            href: `work.html?id=${w.id}`,
            src: w.image,
            alt: w.title,
            caption: workCaption(w),
            posY: w.thumbPosY,
        })));
    };
    buttons.forEach((b) => b.addEventListener("click", () => show(b.dataset.order)));
    show("latest");
}

/* 실행 */
const page = document.body.dataset.page;
if (pages[page]) pages[page]();
