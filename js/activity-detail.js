/**
 * Activity detail page. Reads ?id= from the URL, finds the matching record
 * in ACTIVITIES, and renders it. Any resource that is missing from the data
 * (empty string / undefined) is simply not rendered — no broken links.
 */
(function () {
  "use strict";

  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function showNotFound() {
    document.getElementById("detail-root").hidden = true;
    document.getElementById("not-found").hidden = false;
    document.title = "Activity not found — Skills Bank Activity Library";
  }

  function renderMeta(activity) {
    const list = document.getElementById("meta-list");
    const items = [
      ["Participation", activity.mode],
      ["Duration", activity.duration],
      ["Language", activity.language],
      ["Format", activity.mechanic]
    ];
    items.forEach(([label, value]) => {
      if (!value) return;
      const item = createEl("div", "meta-list__item");
      const dt = createEl("dt", null, label);
      const dd = createEl("dd", null, value);
      item.appendChild(dt);
      item.appendChild(dd);
      list.appendChild(item);
    });
  }

  function iconSvg(path) {
    return (
      '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
      '<path d="' + path + '" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      "</svg>"
    );
  }

  function renderResources(activity) {
    const list = document.getElementById("resource-list");
    const panel = document.getElementById("resources-panel");
    let count = 0;

    function addLink(href, label, hint, iconPath, download) {
      if (!href) return;
      count++;
      const a = document.createElement("a");
      a.className = "resource-link";
      a.href = href;
      if (download) {
        a.setAttribute("download", download);
      } else {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.insertAdjacentHTML("afterbegin", iconSvg(iconPath));
      const labelSpan = createEl("span", "resource-link__label", label);
      a.appendChild(labelSpan);
      if (hint) a.appendChild(createEl("span", "resource-link__hint", hint));
      list.appendChild(a);
    }

    addLink(
      activity.facilitatorGuideUrl,
      "Download Facilitator Guide",
      "DOCX",
      "M10 3v10m0 0 3.5-3.5M10 13l-3.5-3.5M4 15v1a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-1",
      activity.facilitatorGuideFilename
    );
    addLink(
      activity.sourceFileUrl,
      "Download Source HTML",
      "HTML",
      "M10 3v10m0 0 3.5-3.5M10 13l-3.5-3.5M4 15v1a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-1",
      activity.sourceFileFilename
    );
    addLink(
      activity.githubUrl,
      "View on GitHub",
      null,
      "M7 3 4 6l3 3M13 3l3 3-3 3M11 3l-2 12"
    );

    if (count === 0) panel.hidden = true;
  }

  function renderQr(activity) {
    const panel = document.getElementById("qr-panel");
    if (!activity.qrCode) {
      panel.hidden = true;
      return;
    }
    const img = document.getElementById("qr-image");
    img.src = activity.qrCode;
    img.alt =
      "QR code linking to the " + activity.name + " participant activity";
  }

  function render(activity) {
    document.title = activity.name + " — Skills Bank Activity Library";

    document.getElementById("detail-training").textContent = activity.trainingTitle;
    document.getElementById("detail-name").textContent = activity.name;
    document.getElementById("detail-desc").textContent = activity.description;

    const launch = document.getElementById("launch-btn");
    launch.href = activity.playUrl;

    const dashboard = document.getElementById("dashboard-btn");
    if (activity.trainerDashboardUrl) {
      dashboard.href = activity.trainerDashboardUrl;
    } else {
      dashboard.remove();
    }

    const media = document.getElementById("detail-media");
    if (activity.thumbnail) {
      const img = document.createElement("img");
      img.src = activity.thumbnail;
      img.alt = activity.thumbnailAlt || "";
      img.width = 800;
      img.height = 600;
      media.appendChild(img);
    } else {
      media.hidden = true;
    }

    document.getElementById("objective-text").textContent = activity.learningObjective;

    renderMeta(activity);
    renderResources(activity);
    renderQr(activity);
  }

  const id = getParam("id");
  const activity = ACTIVITIES.find(
    (a) => a.id === id && a.status === "available"
  );

  if (!activity) {
    showNotFound();
  } else {
    render(activity);
  }
})();
