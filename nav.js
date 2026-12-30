document.addEventListener("DOMContentLoaded", function () {
  // Auto-fix header spacing & WhatsApp button size across all pages
  const style = document.createElement("style");
  style.textContent = `
    header .nav-wrap {
      max-width: 100% !important;
      padding: 10px 18px !important;
      gap: 10px !important;
    }
    header .nav-links {
      gap: 8px !important;
    }
    header .nav-links a {
      padding: 5px 8px !important;
      font-size: 13px !important;
    }
    header .wa-top-btn {
      padding: 7px 13px !important;
      font-size: 13px !important;
      margin-left: auto !important;
    }
  `;
  document.head.appendChild(style);

  const navContainers = document.querySelectorAll(".nav-links");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const menuItems = [
    { href: "index.html", label: "🏠 Home", match: "index.html" },
    { href: "gst.html", label: "🧾 GST Hub", match: "gst.html" },
    { href: "itr.html", label: "💼 Income Tax (ITR)", match: "itr.html" },
    { href: "tax-calendar.html", label: "📅 Tax Calendar", match: "tax-calendar.html" },
    { href: "tools.html", label: "🛠️ Business Tools", match: "tools.html" },
    { href: "tools-qa.html", label: "📊 Tools &amp; Public Q&amp;A", match: "tools-qa.html" },
    { href: "index.html#client-reviews", label: "⭐ Reviews", match: "" },
    { href: "index.html#experience", label: "Experience", match: "" },
    { href: "index.html#contact", label: "📞 Contact", match: "" }
  ];

  const menuHTML = menuItems
    .map((item) => {
      const isActive = item.match && currentPage === item.match ? ' class="active"' : "";
      return `<a href="${item.href}"${isActive}>${item.label}</a>`;
    })
    .join("");

  navContainers.forEach((nav) => {
    nav.innerHTML = menuHTML;
  });
});
// Auto-inject Favicon Logo & Site Name across all pages
(function() {
  const head = document.head;

  // 1. Standard Favicon
  if (!document.querySelector("link[rel*='icon']")) {
    const favicon = document.createElement("link");
    favicon.rel = "icon";
    favicon.type = "image/png";
    favicon.sizes = "96x96";
    favicon.href = "/favicon.png";
    head.appendChild(favicon);
  }

  // 2. Apple Touch Icon
  if (!document.querySelector("link[rel='apple-touch-icon']")) {
    const appleIcon = document.createElement("link");
    appleIcon.rel = "apple-touch-icon";
    appleIcon.sizes = "180x180";
    appleIcon.href = "/favicon.png";
    head.appendChild(appleIcon);
  }

  // 3. Google Site Name Meta Tag
  if (!document.querySelector("meta[property='og:site_name']")) {
    const siteName = document.createElement("meta");
    siteName.setAttribute("property", "og:site_name");
    siteName.content = "Gaurav Ghosh";
    head.appendChild(siteName);
  }
})();
