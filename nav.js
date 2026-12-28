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
