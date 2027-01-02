(() => {
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("role", "progressbar");
  progress.setAttribute("aria-label", "Page scroll progress");
  progress.setAttribute("aria-valuemin", "0");
  progress.setAttribute("aria-valuemax", "100");

  const fill = document.createElement("span");
  fill.className = "scroll-progress__fill";
  progress.append(fill);
  document.body.append(progress);

  const footer = document.querySelector(".site-footer");

  const updateProgress = () => {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const footerRect = footer?.getBoundingClientRect();
    const footerFill = footerRect
      ? Math.max(0, window.innerHeight - footerRect.bottom)
      : 0;
    const progressBottom =
      footerRect &&
      footerRect.top < window.innerHeight &&
      footerRect.bottom > 0
        ? Math.max(0, window.innerHeight - footerRect.top)
        : 0;
    const percent =
      scrollableHeight > 0
        ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight)) * 100
        : 0;

    document.documentElement.style.setProperty(
      "--footer-overscroll-fill",
      `${footerFill}px`,
    );
    document.documentElement.style.setProperty(
      "--progress-bottom",
      `${progressBottom}px`,
    );
    fill.style.transform = `scaleY(${percent / 100})`;
    progress.setAttribute("aria-valuenow", Math.round(percent).toString());
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  window.addEventListener("load", updateProgress, { once: true });
  window.visualViewport?.addEventListener("scroll", updateProgress);
  window.visualViewport?.addEventListener("resize", updateProgress);
  updateProgress();
})();
