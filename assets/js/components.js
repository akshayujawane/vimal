// assets/js/components.js
const FALLBACK_HEADER = `<a class="skip-link" href="#content">Skip to main content</a>
<header class="header site-header main-header" id="header" role="banner">
  <div class="mainbar-wrap container1180">
    <div class="mainbar-row">
      <div class="navbar-header">
        <a class="navbar-brand" href="index.html" rel="home" aria-label="Vimal Industries Home">
          <img src="assets/images/VIMAL-FINAL-logo.png" alt="Vimal Industries Logo" width="125" height="94" />
        </a>
      </div>

      <button type="button" class="nav-trigger" id="navTrigger" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="primary-nav">
        <span class="bar" aria-hidden="true"></span>
        <span class="bar" aria-hidden="true"></span>
        <span class="bar" aria-hidden="true"></span>
      </button>

      <nav aria-label="Primary Navigation">
        <ul id="primary-nav" class="main-nav">
          <li><a href="index.html"><span class="link-txt">Home</span></a></li>
          <li><a href="about-us.html"><span class="link-txt">About Us</span></a></li>
          <li class="menu-item-has-children">
            <a href="products-we-offer.html" aria-haspopup="true" aria-expanded="false" id="productsMenuLink">
              <span class="link-txt">Products <i class="fa fa-angle-down" aria-hidden="true"></i></span>
            </a>
            <ul class="nav-item-children" aria-label="Products Submenu">
              <li><a href="carboxymethyl-tamarind-thickener.html">Carboxymethyl Tamarind Thickener</a></li>
              <li><a href="guar-gum-derivatives.html">Guar Gum Derivatives</a></li>
              <li><a href="liquid-reactive-printing-thickener.html">Liquid Reactive Printing Thickener</a></li>
              <li><a href="textile-auxiliaries.html">Textile Auxiliaries</a></li>
              <li><a href="tamarind-kernel-powder.html">Tamarind Kernel Powder</a></li>
              <li><a href="sodium-alginate.html">Sodium Alginate</a></li>
              <li><a href="sehusked-samarind-seed.html">Dehusked Tamarind Seed</a></li>
              <li><a href="tamarind-seed-husk-2.html">Tamarind Seed Husk</a></li>
              <li><a href="disperse-dyes.html">Disperse Dyes</a></li>
            </ul>
          </li>
          <li><a href="careers.html"><span class="link-txt">Careers</span></a></li>
          <li><a href="contact-us.html"><span class="link-txt">Contact</span></a></li>
        </ul>
      </nav>
    </div>
  </div>
</header>
`;
const FALLBACK_FOOTER = `<footer class="main-footer site-footer footer" id="footer" role="contentinfo">
  <section class="footer-top" aria-label="Footer Information">
    <div class="container1180">
      <div class="footer-grid">
        <div>
          <h2 class="footer-heading">Products We Offer</h2>
          <ul class="lqd-custom-menu">
            <li><a href="carboxymethyl-tamarind-thickener.html">Carboxymethyl Tamarind Thickener</a></li>
            <li><a href="disperse-dyes.html">Disperse Dyes</a></li>
            <li><a href="liquid-reactive-printing-thickener.html">Liquid Reactive Printing Thickener</a></li>
            <li><a href="textile-auxiliaries.html">Textile Auxiliaries</a></li>
            <li><a href="tamarind-kernel-powder.html">Tamarind Kernel Powder</a></li>
          </ul>
        </div>

        <div>
          <h2 class="footer-heading">Products We Offer</h2>
          <ul class="lqd-custom-menu">
            <li><a href="sodium-alginate.html">Sodium Alginate</a></li>
            <li><a href="guar-gum-derivatives.html">Guar Gum Derivatives</a></li>
            <li><a href="sehusked-samarind-seed.html">Dehusked Tamarind Seed</a></li>
            <li><a href="tamarind-seed-husk-2.html">Tamarind Seed Husk</a></li>
          </ul>
        </div>

        <div>
          <div class="footer-contact-box">
            <div class="footer-contact-icon" aria-hidden="true"><i class="fas fa-phone-alt"></i></div>
            <div>
              <h3>Call Us</h3>
              <p>
                <a href="tel:+919820201286">+91 9820 201 286</a>,<br>
                <a href="tel:+919820437933">+91 9820 437 933</a>,<br>
                <a href="tel:+919833137933">+91 9833 137 933</a>
              </p>
            </div>
          </div>

          <div class="footer-contact-box">
            <div class="footer-contact-icon" aria-hidden="true"><i class="far fa-envelope"></i></div>
            <div>
              <h3>Email Us</h3>
              <p><a href="mailto:info@vimal.ind.in">info@vimal.ind.in</a></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="footer-bottom">
    <div class="footer-bottom-inner">
      <p class="copyright-txt">&copy; Vimal Industries. All Rights Reserved</p>
      <nav aria-label="Office Locations">
        <ul class="inline-nav">
          <li><a href="contact-us.html">Mumbai</a></li>
          <li><a href="contact-us.html">Umbergaon</a></li>
          <li><a href="contact-us.html">Silvassa</a></li>
        </ul>
      </nav>
    </div>
  </section>
</footer>

<a href="assets/images/VIMAL-INDUSTRIES-2026.pdf" target="_blank" rel="noopener" class="btn downloadb" aria-label="Download Product Brochure PDF (opens in new tab)">
  <span class="btn-txt">Brochure</span>
  <span class="btn-icon" aria-hidden="true"><i class="fas fa-download"></i></span>
</a>

<a href="https://web.whatsapp.com/send?phone=919820201286" target="_blank" rel="noopener" class="qlwapp-bubble" aria-label="Chat with Vimal Industries on WhatsApp (opens in new tab)">
  <i class="fab fa-whatsapp" aria-hidden="true"></i>
</a>
`;

async function loadComponent(targetId, filePath, fallbackHtml) {
  const el = document.getElementById(targetId);
  if (!el) return;
  try {
    if (window.location.protocol === 'file:') {
      el.innerHTML = fallbackHtml;
    } else {
      const res = await fetch(filePath);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      el.innerHTML = await res.text();
    }
  } catch (err) {
    el.innerHTML = fallbackHtml;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadComponent("header-component", "components/header.html", FALLBACK_HEADER);
  await loadComponent("footer-component", "components/footer.html", FALLBACK_FOOTER);

  // Highlight active menu link with aria-current="page"
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  const productPages = [
    "products-we-offer.html",
    "carboxymethyl-tamarind-thickener.html",
    "guar-gum-derivatives.html",
    "liquid-reactive-printing-thickener.html",
    "textile-auxiliaries.html",
    "tamarind-kernel-powder.html",
    "sodium-alginate.html",
    "sehusked-samarind-seed.html",
    "tamarind-seed-husk-2.html",
    "disperse-dyes.html"
  ];

  document.querySelectorAll("#primary-nav > li").forEach(li => {
    const a = li.querySelector("a");
    if (!a) return;
    const href = a.getAttribute("href");
    if (href === currentFile) {
      li.classList.add("current-menu-item");
      a.setAttribute("aria-current", "page");
    }
    if (href === "products-we-offer.html" && productPages.includes(currentFile)) {
      li.classList.add("current-menu-item");
    }
  });

  document.querySelectorAll(".nav-item-children a").forEach(subLink => {
    if (subLink.getAttribute("href") === currentFile) {
      subLink.style.color = "#2e6b27";
      subLink.style.fontWeight = "700";
      subLink.setAttribute("aria-current", "page");
    }
  });

  // Mobile Menu Trigger ARIA support
  const navTrigger = document.getElementById("navTrigger");
  const primaryNav = document.getElementById("primary-nav");
  if (navTrigger && primaryNav) {
    navTrigger.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navTrigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // Accessible Keyboard & Mobile Dropdown Support
  const productsParent = document.querySelector(".menu-item-has-children");
  const productsLink = document.getElementById("productsMenuLink");
  if (productsParent && productsLink) {
    productsLink.addEventListener("click", (e) => {
      if (window.innerWidth <= 1199) {
        e.preventDefault();
        const isSubOpen = productsParent.classList.toggle("sub-open");
        productsLink.setAttribute("aria-expanded", isSubOpen ? "true" : "false");
      }
    });

    productsParent.addEventListener("mouseenter", () => productsLink.setAttribute("aria-expanded", "true"));
    productsParent.addEventListener("mouseleave", () => productsLink.setAttribute("aria-expanded", "false"));
    productsParent.addEventListener("focusin", () => {
      productsParent.classList.add("focus-within");
      productsLink.setAttribute("aria-expanded", "true");
    });
    productsParent.addEventListener("focusout", (e) => {
      if (!productsParent.contains(e.relatedTarget)) {
        productsParent.classList.remove("focus-within");
        productsLink.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        productsParent.classList.remove("focus-within", "sub-open");
        productsLink.setAttribute("aria-expanded", "false");
        if (primaryNav && primaryNav.classList.contains("open")) {
          primaryNav.classList.remove("open");
          if (navTrigger) navTrigger.setAttribute("aria-expanded", "false");
        }
      }
    });
  }

  // Sticky shadow on scroll
  window.addEventListener("scroll", () => {
    const header = document.getElementById("header");
    if (header) {
      header.classList.toggle("is-stuck", window.scrollY > 20);
    }
  });
});
