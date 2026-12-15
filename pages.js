(function () {
    const all = (sel) => document.querySelectorAll(sel);

    // Mobile menu (hamburger button)
    const burger = document.querySelector(".navbar .max-width > .menu-btn");
    const menu = document.querySelector(".navbar .menu");
    if (burger && menu) {
        const icon = burger.querySelector("i");
        burger.addEventListener("click", function () {
            menu.classList.toggle("active");
            icon.classList.toggle("fa-times");
        });
        menu.addEventListener("click", function (e) {
            if (e.target.tagName === "A") {
                menu.classList.remove("active");
                icon.classList.remove("fa-times");
            }
        });
    }

    // Reveal on scroll: adding .in starts the CSS animation
    const reveal = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
            if (en.isIntersecting) {
                en.target.classList.add("in");
                reveal.unobserve(en.target);
            }
        });
    }, { threshold: 0.15 });
    all(".rv").forEach(function (el, i) {
        el.style.animationDelay = (i % 4) * 0.12 + "s";
        reveal.observe(el);
    });

    // Resume: filter the snapshot cards
    const filterBtns = all(".filters button");
    filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            filterBtns.forEach(function (b) { b.classList.toggle("on", b === btn); });
            all(".rcard").forEach(function (card) {
                card.hidden = btn.dataset.f !== "all" && card.dataset.c !== btn.dataset.f;
            });
        });
    });

    // Experience: open / close a job
    all(".tl-head").forEach(function (head) {
        head.addEventListener("click", function () {
            head.setAttribute("aria-expanded", head.parentElement.classList.toggle("open"));
        });
    });

    // Hobby: like button
    all(".like").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const liked = btn.classList.toggle("on");
            const count = btn.querySelector("span");
            count.textContent = Number(count.textContent) + (liked ? 1 : -1);
            btn.querySelector("i").className = liked ? "fas fa-heart" : "far fa-heart";
        });
    });
})();


 