document.addEventListener("DOMContentLoaded", function () {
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

