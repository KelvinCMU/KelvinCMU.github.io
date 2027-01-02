(() => {
  const main = document.querySelector("main.page-content");
  if (!main) return;

  const content = main.querySelector(".wrapper");
  if (!content) return;

  const headings = Array.from(content.querySelectorAll("h1, h2, h3, h4, h5, h6"));
  if (headings.length < 2) return;

  const nav = document.createElement("nav");
  nav.className = "table-of-contents";
  nav.setAttribute("aria-label", "Table of contents");

  const list = document.createElement("ul");
  list.className = "table-of-contents__list";

  headings.forEach((heading, index) => {
    if (!heading.id) {
      const baseId =
        heading.textContent
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || `section-${index + 1}`;
      let id = baseId;
      let suffix = 2;

      while (document.getElementById(id)) {
        id = `${baseId}-${suffix}`;
        suffix += 1;
      }

      heading.id = id;
    }

    const item = document.createElement("li");
    item.className = "table-of-contents__item";
    item.dataset.level = heading.tagName.slice(1);

    const link = document.createElement("a");
    link.href = `#${heading.id}`;
    link.textContent = heading.textContent.trim();

    item.append(link);
    list.append(item);
  });

  nav.append(list);
  main.classList.add("has-table-of-contents");
  main.insertBefore(nav, content);

  const updateOverscrollPosition = () => {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const overscroll =
      window.scrollY < 0
        ? window.scrollY
        : Math.max(0, window.scrollY - maxScroll);

    nav.style.transform = `translateY(${-overscroll}px)`;
  };

  window.addEventListener("scroll", updateOverscrollPosition, {
    passive: true,
  });
  window.addEventListener("resize", updateOverscrollPosition);
  updateOverscrollPosition();
})();
