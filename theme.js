(function () {
  var storageKey = "0xc4t-theme";
  var root = document.documentElement;
  var mediaQuery = window.matchMedia("(prefers-color-scheme: light)");

  function getStoredTheme() {
    try {
      var stored = window.localStorage.getItem(storageKey);
      return stored === "light" || stored === "dark" ? stored : null;
    } catch (error) {
      return null;
    }
  }

  function setStoredTheme(theme) {
    try {
      window.localStorage.setItem(storageKey, theme);
    } catch (error) {
      return;
    }
  }

  function getPreferredTheme() {
    return getStoredTheme() || (mediaQuery.matches ? "light" : "dark");
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
  }

  function getIcon(theme) {
    if (theme === "light") {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 14.5A8.5 8.5 0 0 1 9.5 3a7 7 0 1 0 11.5 11.5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }

    return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  }

  function updateButton(button, theme) {
    var nextTheme = theme === "light" ? "dark" : "light";
    var label = "Switch to " + nextTheme + " mode";

    button.innerHTML = getIcon(theme);
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
  }

  function initToggle() {
    var nav = document.querySelector("nav");

    if (!nav || document.querySelector(".theme-toggle")) {
      return;
    }

    var button = document.createElement("button");
    var currentTheme = root.getAttribute("data-theme") || getPreferredTheme();

    button.type = "button";
    button.className = "theme-toggle";
    updateButton(button, currentTheme);

    button.addEventListener("click", function () {
      var activeTheme = root.getAttribute("data-theme") || getPreferredTheme();
      var nextTheme = activeTheme === "light" ? "dark" : "light";

      applyTheme(nextTheme);
      setStoredTheme(nextTheme);
      updateButton(button, nextTheme);
    });

    nav.appendChild(button);
  }

  applyTheme(getPreferredTheme());

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initToggle);
  } else {
    initToggle();
  }

  function handlePreferenceChange(event) {
    var button = document.querySelector(".theme-toggle");

    if (getStoredTheme()) {
      return;
    }

    var theme = event.matches ? "light" : "dark";
    applyTheme(theme);

    if (button) {
      updateButton(button, theme);
    }
  }

  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener("change", handlePreferenceChange);
  } else if (mediaQuery.addListener) {
    mediaQuery.addListener(handlePreferenceChange);
  }
})();
