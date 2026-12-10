    var typed = new Typed(".typing-1", {
        strings: [ "Developer",  "Designer", "Freelancer", "Electrical Engineer" , "Programmer", "Web Designer",  "Web Developer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });
    var typed = new Typed(".typing-2", {
        strings: [ "Developer",  "Designer", "Freelancer", "Electrical Engineer" , "Programmer", "Web Designer",  "Web Developer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });
emailjs.init({
    publicKey: "jGkH81oeU6hDvcPi3"
});

const hireForm = document.getElementById("hireForm");

if (hireForm) {

    if (typeof emailjs !== "undefined") {
        emailjs.init({
            publicKey: "jGkH81oeU6hDvcPi3"
        });
    }

    const message = document.getElementById("message");
    const charCount = document.getElementById("charCount");

    const successMessage = document.getElementById("successMessage");
    const submitBtn = document.getElementById("submitBtn");

    // Hide feedback initially
    successMessage.style.display = "none";

    // Green box (from hireme.css) for success, red box for errors
    function showFeedback(html, ok) {
        successMessage.innerHTML = html;
        successMessage.style.background = ok ? "" : "#fdecea";
        successMessage.style.color = ok ? "" : "#b3261e";
        successMessage.style.borderColor = ok ? "" : "#f3b7b2";
        successMessage.style.display = "block";
    }

    // Character counter
    message.addEventListener("input", function () {
        charCount.textContent = message.value.length;
    });

    // Form submission
    hireForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        // Validate form
        if (!hireForm.checkValidity()) {
            hireForm.reportValidity();
            return;
        }

        // Collect form information
        const formData = {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            company: document.getElementById("company").value.trim(),
            city: document.getElementById("city").value.trim(),
            reason: document.getElementById("subject").value,
            message: message.value.trim()
        };

        // Check required fields
        if (!formData.name || !formData.email ||
            !formData.phone || !formData.reason ||
            !formData.message) {

            alert("Please complete all required fields.");
            return;
        }

        // Disable button while sending
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        // Hide previous feedback
        successMessage.style.display = "none";

        try {

            // Send details through EmailJS
            await emailjs.send(
                "service_sbnap5d",
                "template_1jh3ugp",
                formData
            );

            showFeedback("<span>✓</span> Your message has been sent successfully!", true);

            // Reset form and character counter
            hireForm.reset();
            charCount.textContent = "0";

        } catch (error) {

            console.error("EmailJS Error:", error);

            showFeedback("<span>!</span> Sorry, your message could not be sent. Please try again.", false);

        } finally {

            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Submit Your Details <span>→</span>';
        }
    });
}

// 
// 
// 
// Small interactions for the Resume, Experience and Hobby pages (plain JavaScript, no libraries)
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
