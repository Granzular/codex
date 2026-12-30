window.addEventListener("load", registerNavbar);

function set_active_link() {
    const nav_links = document.querySelectorAll(".nav-link");
    const normalizePath = path => path.replace(/\/+$/, "") || "/";
    const currentPath = normalizePath(window.location.pathname);

    for (const link of nav_links) {
        const linkPath = normalizePath(new URL(link.href, window.location.href).pathname);
        const isHomePage =
            (currentPath === "/" || currentPath.endsWith("/index.html")) &&
            (linkPath === "/" || linkPath.endsWith("/index.html"));

        link.classList.toggle("active-link", isHomePage || currentPath === linkPath);
    }
}

function registerNavbar() {
    set_active_link();

    const nav_toggle = document.querySelector("#nav-toggle");
    const nav_icon = document.querySelector(".nav-icon");
    const nav_control = nav_toggle || nav_icon;
    const navbar_ul = document.querySelector("#navbar-ul");

    if (!nav_control || !nav_icon || !navbar_ul) return;

    function setNavbarOpen(open) {
        navbar_ul.style.display = open ? "block" : "none";
        if (nav_toggle) {
            nav_toggle.setAttribute("aria-expanded", String(open));
            nav_toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
        }
        nav_icon.src = open ? "images/close.png" : "images/menuicon01.png";
    }

    nav_control.addEventListener("click", () => {
        setNavbarOpen(navbar_ul.style.display !== "block");
    });

    for (const link of navbar_ul.querySelectorAll("a")) {
        link.addEventListener("click", () => setNavbarOpen(false));
    }

    window.addEventListener("resize", () => {
        if (window.innerWidth > 786) {
            navbar_ul.style.display = "";
            if (nav_toggle) {
                nav_toggle.setAttribute("aria-expanded", "false");
                nav_toggle.setAttribute("aria-label", "Open navigation");
            }
            nav_icon.src = "images/menuicon01.png";
        }
    });
}
