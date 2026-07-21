/**
 * Library home page: renders activity cards and drives live client-side
 * search. Depends on ACTIVITIES from activities-data.js.
 */
(function () {
  "use strict";

  const grid = document.getElementById("activity-grid");
  const input = document.getElementById("search-input");
  const clearBtn = document.getElementById("search-clear");
  const meta = document.getElementById("search-meta");
  const noResults = document.getElementById("no-results");

  const available = ACTIVITIES.filter((a) => a.status === "available");
  const soon = ACTIVITIES.filter((a) => a.status === "soon");

  function searchableText(activity) {
    return [
      activity.name,
      activity.trainingTitle,
      activity.topic,
      activity.learningObjective,
      activity.description,
      activity.mechanic,
      (activity.tags || []).join(" ")
    ]
      .join(" ")
      .toLowerCase();
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function buildActivityCard(activity) {
    const card = document.createElement("a");
    card.className = "activity-card";
    card.href = "activity.html?id=" + encodeURIComponent(activity.id);

    const media = createEl("div", "activity-card__media");
    if (activity.thumbnail) {
      const img = document.createElement("img");
      img.src = activity.thumbnail;
      img.alt = activity.thumbnailAlt || "";
      img.loading = "lazy";
      img.width = 640;
      img.height = 480;
      media.appendChild(img);
    }
    card.appendChild(media);

    const body = createEl("div", "activity-card__body");

    if (activity.mechanic) {
      body.appendChild(createEl("span", "activity-card__format", activity.mechanic));
    }

    body.appendChild(createEl("h3", "activity-card__name", activity.name));
    body.appendChild(createEl("p", "activity-card__training", activity.trainingTitle));
    body.appendChild(createEl("p", "activity-card__desc", activity.description));

    const cta = createEl("span", "activity-card__cta");
    cta.appendChild(document.createTextNode("View activity"));
    cta.insertAdjacentHTML(
      "beforeend",
      '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    );
    body.appendChild(cta);

    card.appendChild(body);
    return card;
  }

  function buildSoonCard() {
    const card = createEl("div", "activity-card activity-card--soon");
    card.setAttribute("aria-hidden", "true");

    const media = createEl("div", "activity-card__media");
    card.appendChild(media);

    const body = createEl("div", "activity-card__body");
    body.appendChild(createEl("span", "activity-card__status", "Coming soon"));
    body.appendChild(createEl("h3", "activity-card__name", "New activity in development"));
    card.appendChild(body);
    return card;
  }

  function render(query) {
    grid.innerHTML = "";
    const q = query.trim().toLowerCase();

    const matches = q
      ? available.filter((a) => searchableText(a).includes(q))
      : available;

    matches.forEach((activity) => {
      const li = document.createElement("li");
      li.appendChild(buildActivityCard(activity));
      grid.appendChild(li);
    });

    // Coming Soon placeholders only appear when the library isn't filtered.
    if (!q) {
      soon.forEach(() => {
        const li = document.createElement("li");
        li.appendChild(buildSoonCard());
        grid.appendChild(li);
      });
    }

    const hasResults = matches.length > 0;
    noResults.classList.toggle("is-visible", q.length > 0 && !hasResults);

    if (q) {
      meta.textContent =
        matches.length === 1
          ? "1 activity found"
          : matches.length + " activities found";
    } else {
      meta.textContent = "";
    }
  }

  input.addEventListener("input", function () {
    clearBtn.classList.toggle("is-visible", input.value.length > 0);
    render(input.value);
  });

  clearBtn.addEventListener("click", function () {
    input.value = "";
    clearBtn.classList.remove("is-visible");
    render("");
    input.focus();
  });

  render("");
})();
