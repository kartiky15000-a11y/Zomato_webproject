// footer.js: one shared footer for every page.
//
// To use it on a new page, add these two lines:
//   in <head>:         <link rel="stylesheet" href="../css/footer.css">
//   before </body>:    <script src="../js/footer.js"></script>
//
// To change the footer links, edit FOOTER_COLUMNS below.
// Replace each "#" with the real page, for example "about.html".

const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: [{ label: "About Us", href: "about.html" }]
  },
  {
    title: "For Restaurants",
    links: [{ label: "Partner With Us", href: "partner.html" }]
  },
  {
    title: "Support",
    links: [
      { label: "Help & Contact", href: "help.html" },
      { label: "Privacy Policy", href: "privacy.html" },
      { label: "Terms of Service", href: "terms.html" }
    ]
  }
];

// Works from both the root folder (index.html) and the html folder
const FOOTER_SCRIPT_URL = document.currentScript?.src;
const MAIN_PAGE_URL = FOOTER_SCRIPT_URL ? new URL("../html/main.html", FOOTER_SCRIPT_URL).href : "main.html";

// Footer pages live in the html folder, so resolve their links from there
const pageUrl = (href) => (href === "#" || !FOOTER_SCRIPT_URL ? href : new URL(href, MAIN_PAGE_URL).href);

function renderFooter() {
  document.querySelector(".site-footer")?.remove();

  const columns = FOOTER_COLUMNS.map((column) => `
    <nav aria-label="${column.title}">
      <h3>${column.title}</h3>
      <ul>
        ${column.links.map((link) => `<li><a href="${pageUrl(link.href)}">${link.label}</a></li>`).join("")}
      </ul>
    </nav>`).join("");

  document.body.insertAdjacentHTML("beforeend", `
    <footer class="site-footer">
      <div class="container">
        <a href="${MAIN_PAGE_URL}" class="footer-logo">zomato clone</a>
        <div class="footer-columns">${columns}</div>
        <p class="footer-note">
          College web project. Not affiliated with Zomato. © ${new Date().getFullYear()} Zomato Clone.
        </p>
      </div>
    </footer>`);
}

renderFooter();
