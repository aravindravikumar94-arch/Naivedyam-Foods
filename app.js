const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  asset = (id) => "assets/retouched/0J4A" + id + ".webp";
const photos = [
  [2764, "Naivedyam campus", "hospitality"],
  [2766, "Industrial kitchen entrance", "kitchen"],
  [2747, "Inside the industrial kitchen", "kitchen"],
  [2748, "Steam boiler, tandoor & grill", "kitchen"],
  [2749, "Rice cooking vessels", "kitchen"],
  [2751, "Vegetable preparation station", "kitchen"],
  [2758, "Signature food truck", "truck"],
  [2761, "Traditional home artwork", "truck"],
  [2762, "Naivedyam truck identity", "truck"],
  [2776, "Rear truck design", "truck"],
  [2770, "Alangar wedding launch showcase", "hospitality"],
  [2731, "Amutha Vilas dining hall", "hospitality"],
  [2835, "Opening ceremony", "opening"],
  [2883, "Grand opening ribbon cutting", "opening"],
  [2951, "Kitchen inauguration ritual", "opening"],
  [2952, "Traditional blessing in the kitchen", "opening"],
];
$("#galleryGrid").innerHTML = photos
  .map(
    (p, i) =>
      '<button class="gallery-item" data-cat="' +
      p[2] +
      '" data-photo="' +
      i +
      '" aria-label="View ' +
      p[1] +
      '"><img loading="lazy" src="assets/small/0J4A' +
      p[0] +
      '.webp" alt="' +
      p[1] +
      '"><span>' +
      p[1] +
      "</span></button>",
  )
  .join("");
$$("[data-filter]").forEach(
  (b) =>
    (b.onclick = () => {
      $$("[data-filter]").forEach((f) =>
        f.setAttribute("aria-pressed", f === b),
      );
      $$(".gallery-item").forEach(
        (item) =>
          (item.hidden =
            b.dataset.filter !== "all" &&
            item.dataset.cat !== b.dataset.filter),
      );
    }),
);
const lb = $("#lightbox");
let currentPhoto = 0,
  lastFocus = null,
  showOriginal = false;
const originalToggle = $("#originalToggle");
function renderLight(i) {
  showOriginal = false;
  originalToggle.textContent = "Show original";
  originalToggle.setAttribute("aria-pressed", "false");
  currentPhoto = (i + photos.length) % photos.length;
  let p = photos[currentPhoto];
  $("#lightImage").src = asset(p[0]);
  $("#lightImage").alt = p[1];
  $("#lightTitle").textContent = p[1];
  $("#lightCount").textContent =
    currentPhoto + 1 + " of " + photos.length + " · AI-retouched photograph";
}
function openLight(i) {
  lastFocus = document.activeElement;
  renderLight(i);
  if (!lb.open) lb.showModal();
  $("#closeLight").focus();
  document.body.style.overflow = "hidden";
}
$$("[data-photo]").forEach(
  (b) => (b.onclick = () => openLight(+b.dataset.photo)),
);
$$("[data-open-photo]").forEach(
  (b) => (b.onclick = () => openLight(+b.dataset.openPhoto)),
);
$("#closeLight").onclick = () => lb.close();
$("#prevLight").onclick = () => renderLight(currentPhoto - 1);
$("#nextLight").onclick = () => renderLight(currentPhoto + 1);
lb.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    renderLight(currentPhoto + (e.key === "ArrowRight" ? 1 : -1));
  }
});
lb.addEventListener("click", (e) => {
  if (e.target === lb) lb.close();
});
lb.addEventListener("close", () => {
  document.body.style.overflow = "";
  lastFocus?.focus();
});
originalToggle.addEventListener("click", () => {
  showOriginal = !showOriginal;
  let p = photos[currentPhoto];
  $("#lightImage").src = showOriginal
    ? "assets/0J4A" + p[0] + ".webp"
    : asset(p[0]);
  originalToggle.textContent = showOriginal
    ? "Show retouched"
    : "Show original";
  originalToggle.setAttribute("aria-pressed", String(showOriginal));
  $("#lightCount").textContent =
    currentPhoto +
    1 +
    " of " +
    photos.length +
    (showOriginal ? " · Original photograph" : " · AI-retouched photograph");
});
const motion = !matchMedia("(prefers-reduced-motion:reduce)").matches;
const toggle = $("#toggle");
function collapse() {
  toggle.setAttribute("aria-expanded", "false");
  $("#links").classList.remove("open");
}
toggle.onclick = () =>
  toggle.setAttribute("aria-expanded", $("#links").classList.toggle("open"));
$("#links").onclick = collapse;
const services = [
  [
    "Industrial catering",
    "Daily meals planned around factory shifts and headcounts.",
  ],
  ["Corporate catering", "Office lunches, meetings and team gatherings."],
  [
    "Institutional catering",
    "Meal programmes for schools, colleges and hospitals.",
  ],
  [
    "Bulk food order",
    "Large orders for canteens, functions and food service teams.",
  ],
  [
    "Event catering",
    "Vegetarian and non-vegetarian menus for weddings and family occasions.",
  ],
];
$(".services").innerHTML = services
  .map(
    ([n, d]) =>
      '<button data-q="' +
      n +
      '"><b>' +
      n +
      "</b><span>" +
      d +
      "</span><u>Request a quote</u></button>",
  )
  .join("");
const steps = [
  [
    "Ingredient selection",
    2747,
    "A meal plan starts with the guest count, dietary needs and ingredients for each dish.",
  ],
  [
    "Preparation",
    2751,
    "The vegetable station handles cutting and preparation before ingredients reach the cooking line.",
  ],
  [
    "Batch cooking",
    2749,
    "Steam vessels cook rice in batches. The tandoor and grill handle dishes that need direct heat.",
  ],
  [
    "Quality & hygiene",
    2748,
    "Separate work areas keep raw preparation away from cooked food. Tell us about any site-specific hygiene requirements.",
  ],
  [
    "Packing",
    2751,
    "Choose individual portions or bulk service. We plan containers and quantities around each meal break.",
  ],
  [
    "Transport",
    2764,
    "Share the delivery gate, shift timings and receiving contact so we can plan the handover.",
  ],
  [
    "Service",
    2731,
    "From a dining hall to a factory floor, the final plan covers serving times, space and the people at each sitting.",
  ],
];
$(".steps").innerHTML = steps
  .map(([n, , d]) => "<button><b>" + n + "</b><span>" + d + "</span></button>")
  .join("");
let current = -1;
function step(i) {
  if (current === i) return;
  current = i;
  let [n, id, d] = steps[i];
  $("#process").src =
    innerWidth <= 850 ? "assets/small/0J4A" + id + ".webp" : asset(id);
  $("#process").alt = photos.find((p) => p[0] === id)[1];
  $("#stepText").textContent = n;
  $$(".steps button").forEach((b, j) =>
    b.setAttribute("aria-pressed", i === j),
  );
  if (motion)
    $("#process").animate(
      [
        { opacity: 0.62, scale: 1.055 },
        { opacity: 1, scale: 1 },
      ],
      { duration: 600 },
    );
}
$$(".steps button").forEach(
  (b, i) =>
    (b.onclick = () => {
      step(i);
      if (innerWidth > 850 && motion)
        b.scrollIntoView({ block: "center", behavior: "smooth" });
    }),
);
step(0);
const food = {
  lunch: [
    [
      "Veg Meals",
      90,
      "Steamed Rice · Sambar · Kara Kuzhambu · Rasam · Kootu · Poriyal · Curd · Pickle · Appalam",
    ],
    [
      "Non-Veg Meals",
      120,
      "Steamed Rice · Mutton Thanni Kuzhambu · Chicken Thanni Kuzhambu · Fish Curry · Nandu Kuzhambu",
    ],
    ["Special starters"],
    ["Fish Fry", 90],
    ["Chicken Chinthamani", 100],
    ["Chicken Pepper Fry", 100],
    ["Nattukozhi Pichu Pottathu", 200],
    ["Mutton Brain Roast", 150],
    ["Mutton Liver Fry", 150],
    ["Mutton Sukka", 180],
    ["Mutton Kola Urundai", "40/pc"],
    ["Extra"],
    ["Curd", 20],
  ],
  dinner: [
    ["Idly & Dosa"],
    ["Idly", 10],
    ["Dosa", 20],
    ["Uthukuli Vennai Dosa", 50],
    ["Onion Dosa", 40],
    ["Chinna Vengayam Dosa", 50],
    ["Podi Dosa", 40],
    ["Poondu Dosa", 40],
    ["Thakkali Dosa", 40],
    ["Ghee Roast", 100],
    ["Ghee Podi Roast", 100],
    ["Egg Roast", 100],
    ["Egg Dosa", 40],
    ["Mutton Kari Dosa", 120],
    ["Chicken Kari Dosa", 100],
    ["Parotta"],
    ["Parotta", 20],
    ["Uthukuli Butter Parotta", 40],
    ["Egg Parotta", 80],
    ["Chicken Kothu Parotta", 100],
    ["Mutton Kothu Parotta", 120],
    ["Veechu Parotta", 30],
    ["Egg Veechu Parotta", 50],
    ["Egg Lappa", 100],
    ["Chapathi"],
    ["Chapathi", 20],
    ["Uthukuli Butter Chapathi", 40],
  ],
  feast: [
    "Chicken Soup",
    "Mutton Kuzhambu",
    "Nattukozhi Kuzhambu",
    "Meen Kuzhambu",
    "Nandu Kuzhambu",
    "Mutton Chukka",
    "Chicken Chinthamani",
    "Chilli Chicken",
    "Fish Fry",
    "Chicken Pepper Fry",
    "Mutton Kola Urundai",
    "Boiled Egg",
    "Seeraga Samba Chicken Biryani",
    "Steamed White Rice",
    "Onion Raita",
    "Rasam",
    "Buttermilk",
    "Thuvaiyal",
    "Bread Halwa",
    "Ice Cream",
  ],
};
function menu(i) {
  let title = ["Lunch", "Dinner", "Sunday Feast"][i];
  $$("#tabs button").forEach((b, j) => b.setAttribute("aria-pressed", i === j));
  $("#dishes").innerHTML =
    i === 2
      ? "<h3>Christmas &amp; New Year Kongu Feast</h3><b>₹399 · 20-item non-veg meal</b><ol>" +
        food.feast.map((n) => "<li>" + n + "</li>").join("") +
        '</ol><a class="link" href="assets/feast.webp" target="_blank">Original festive menu</a><p>Seasonal offer. Please confirm your Sunday date and availability.</p>'
      : food[i ? "dinner" : "lunch"]
          .map(([n, p, d]) =>
            p
              ? '<div class="dish"><span>' +
                n +
                "</span><strong>₹" +
                p +
                "</strong></div>" +
                (d ? "<p>" + d + "</p>" : "")
              : "<h4>" + n + "</h4>",
          )
          .join("") + "<p>Parcel extra ₹10</p>";
  $(".meal img").src = i === 2 ? "assets/feast.webp" : asset(2731);
  $(".meal img").alt =
    i === 2 ? "Festive Kongu Feast menu" : "Amutha Vilas dining hall";
  $("#askMenu").textContent = "Enquire about " + title;
  $("#askMenu").onclick = () => ask("Amutha Vilas", title);
  if (motion)
    $("#dishes").animate(
      [
        { opacity: 0.35, transform: "translateY(6px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 300 },
    );
}
$$("#tabs button").forEach((b, i) => (b.onclick = () => menu(i)));
menu(0);
$(".storyline").innerHTML = [12, 13, 14]
  .map(
    (i) =>
      '<button aria-label="View ' +
      photos[i][1] +
      '"><img loading="lazy" src="assets/small/0J4A' +
      photos[i][0] +
      '.webp" alt="' +
      photos[i][1] +
      '"></button>',
  )
  .join("");
$$(".storyline button").forEach(
  (b, i) => (b.onclick = () => openLight(12 + i)),
);
const events = [
    "Wedding package",
    "Wedding decoration",
    "Stage decoration",
    "Corporate event",
    "Event management",
  ],
  choices = [
    ...services.map((x) => x[0]),
    "Food truck partnership",
    "Amutha Vilas",
    "General food enquiry",
    ...events,
  ];
const form = $("#enquiry"),
  sel = $("#interest"),
  dialog = $("#quote");
sel.innerHTML = choices.map((n) => "<option>" + n + "</option>").join("");
function field(n, kind = "text", required = false) {
  let attrs = ' name="' + n + '" ' + (required ? "required " : "");
  return (
    "<label>" +
    n +
    (required ? " *" : "") +
    (Array.isArray(kind)
      ? "<select" +
        attrs +
        ">" +
        kind.map((v) => "<option>" + v + "</option>").join("") +
        "</select>"
      : kind === "area"
        ? '<textarea maxlength="450" ' + attrs + "></textarea>"
        : "<input " +
          attrs +
          ' type="' +
          kind +
          '" ' +
          (kind === "date"
            ? 'min="' +
              new Date(Date.now() + 19800000).toISOString().slice(0, 10) +
              '"'
            : kind === "number"
              ? 'min="1" max="999999"'
              : kind === "tel"
                ? 'autocomplete="tel" maxlength="20"'
                : 'maxlength="95"') +
          ">") +
    "</label>"
  );
}
function configure(tab) {
  let s = sel.value,
    event = events.includes(s),
    restaurant = s === "Amutha Vilas",
    partner = s === "Food truck partnership",
    general = s === "General food enquiry";
  let dest = event ? "919566583414" : "918012103566";
  form.dataset.dest = dest;
  $("#owner").textContent = event
    ? "Alankar Events & Decor"
    : "Naivedyam Foods";
  $("#qtitle").textContent = partner
    ? "Partnership enquiry"
    : restaurant
      ? "Restaurant enquiry"
      : general
        ? "Get in touch"
        : "Request a quote";
  let prev = new FormData(form);
  $("#fields").innerHTML =
    field("Customer name", "text", true) +
    field("Contact number", "tel", true) +
    (restaurant ? "" : field("Company / organisation")) +
    (restaurant
      ? field("Menu", ["Lunch", "Dinner", "Sunday Feast"])
      : field(
          partner ? "Proposed operating area" : "Location",
          "text",
          !general,
        )) +
    (partner
      ? field("Preferred start date", "date")
      : general
        ? ""
        : field(
            event || s === "Event catering"
              ? "Event date"
              : restaurant
                ? "Visit date"
                : "Start date",
            "date",
          ) +
          field(
            restaurant || event || s === "Event catering"
              ? "Number of guests"
              : "Meals per service",
            "number",
            !restaurant && !event,
          )) +
    (event
      ? field("Design or event brief", "area")
      : partner || general
        ? ""
        : field("Meal preference", [
            "To discuss",
            "Vegetarian",
            "Non-vegetarian",
            "Both",
          ]) + field("Menu requirements", "area")) +
    (!restaurant && !partner && !general ? field("Estimated budget") : "") +
    field("Additional requirements", "area", general);
  for (let n of [
    "Customer name",
    "Contact number",
    "Company / organisation",
    "Location",
  ])
    if (form.elements[n]) form.elements[n].value = prev.get(n) || "";
  if (tab && restaurant) form.elements.Menu.value = tab;
  $("#recipient").textContent =
    "Opens WhatsApp at " +
    (event ? "+91 95665 83414" : "+91 80121 03566") +
    ". Review your message and tap Send. * Required fields.";
  $("#manual").replaceChildren();
}
function ask(s, t) {
  collapse();
  sel.value = s;
  configure(t);
  dialog.showModal();
  dialog.scrollTop = 0;
}
sel.onchange = () => configure();
$(".dismiss").onclick = () => dialog.close();
$$("[data-q]").forEach((b) => (b.onclick = () => ask(b.dataset.q)));
form.oninput = (e) => {
  e.target.setCustomValidity("");
  $("#manual").replaceChildren();
};
form.onsubmit = (e) => {
  e.preventDefault();
  const entries = [...new FormData(form)].map(([k, v]) => [k, v.trim()]);
  for (let [k, v] of entries) {
    let el = form.elements[k];
    if (
      (el.required && !v) ||
      (el.type === "tel" &&
        (!/^[+() 0-9-]+$/.test(v) ||
          !/^([6-9]\d{9}|91[6-9]\d{9})$/.test(v.replace(/\D/g, ""))))
    ) {
      el.setCustomValidity(
        el.type === "tel"
          ? "Enter a 10-digit Indian mobile number, optionally with +91."
          : "Enter a value.",
      );
      el.reportValidity();
      return;
    }
  }
  let message =
    "*" +
    $("#owner").textContent.toUpperCase() +
    "*\n*New " +
    sel.value.replace(/ enquiry$/i, "") +
    " enquiry*\n\n" +
    entries
      .filter((x) => x[1])
      .map(([k, v]) => k + ": " + v)
      .join("\n") +
    "\n\nSource: Naivedyam Website\nKindly share your availability and quotation.";
  let url =
    "https://wa.me/" +
    form.dataset.dest +
    "?text=" +
    encodeURIComponent(message);
  let link = document.createElement("a");
  link.href = url;
  link.textContent = "Reopen WhatsApp";
  link.target = "_blank";
  link.rel = "noopener";
  $("#manual").replaceChildren(link);
  window.open(url, "_blank", "noopener,noreferrer");
};
let scheduled = false;
function scrollFrame() {
  scheduled = false;
  if (!motion) return;
  const h = innerHeight,
    clamp = (x) => Math.max(0, Math.min(1, x));
  if (innerWidth > 850) {
    let r = $(".steps").getBoundingClientRect();
    if (r.top < h && r.bottom > 0)
      step(Math.min(6, Math.floor(7 * clamp((0.5 * h - r.top) / r.height))));
  }
}
addEventListener(
  "scroll",
  () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(scrollFrame);
    }
  },
  { passive: true },
);
scrollFrame();

if (motion) {
  const reveals = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.animate(
            [
              {
                transform: "translateY(22px)",
                opacity: 0.2,
                clipPath: "inset(0 0 22% 0)",
              },
              {
                transform: "translateY(0)",
                opacity: 1,
                clipPath: "inset(0 0 0 0)",
              },
            ],
            { duration: 740, easing: "cubic-bezier(.16,1,.3,1)" },
          );
          reveals.unobserve(e.target);
        }
    },
    { threshold: 0.12 },
  );
  $$(".wrap h2,.storyline,.vehicle .side,#events img").forEach((x) =>
    reveals.observe(x),
  );
}

const stations = [
  [
    "The dosa tawa",
    "Watch the batter spread into a thin circle. A little ghee crisps the edges before the dosa comes off the hot plate.",
  ],
  [
    "Fresh sides",
    "Coconut chutney, tomato chutney and sambar travel from our kitchen to the counter, ready to serve alongside your tiffin.",
  ],
  [
    "At the window",
    "Pick up soft idlis or a crisp dosa on a banana leaf, with your sides served in small bowls.",
  ],
];
let station = 0;
const pins = $$(".service button");
function focusStation(i) {
  station = i;
  pins.forEach((p, n) => {
    p.setAttribute("aria-pressed", n === i);
    p.textContent = n === i ? "✓" : "+";
  });
  $(".station h3").textContent = stations[i][0];
  $(".station p").textContent = stations[i][1];
  $(".service img").style.transformOrigin = ["31% 53%", "50% 79%", "75% 55%"][
    i
  ];
  $(".service img").style.transform = "scale(1.04)";
}
pins.forEach((p, i) => (p.onclick = () => focusStation(i)));
$(".station button").onclick = () => focusStation((station + 1) % 3);
focusStation(0);
const studio = $("#studio"),
  ace = $("#ace"),
  angles = $$(".picker button");
const views = [
  ["ace", ace.alt],
  ["profile", "Side view of the food truck with chef, visualisation"],
  ["service", "Dosa and idli service at the truck, visualisation"],
];
let currentView = 0;
function switchView(i) {
  currentView = (i + 3) % 3;
  angles.forEach((a, n) => a.setAttribute("aria-pressed", currentView === n));
  studio.dataset.view = currentView;
  ace.alt = views[currentView][1];
  ace.src = "assets/" + views[currentView][0] + ".webp";
  if (motion)
    studio.animate(
      [
        { opacity: 0.35, transform: "scale(.96)" },
        { opacity: 1, transform: "scale(1)" },
      ],
      { duration: 420, easing: "ease-out" },
    );
}
angles.forEach((b, i) => (b.onclick = () => switchView(i)));
let startX;
studio.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), {
  passive: true,
});
studio.addEventListener(
  "touchend",
  (e) => {
    let s = startX - e.changedTouches[0].clientX;
    if (Math.abs(s) > 55) switchView(currentView + Math.sign(s));
  },
  { passive: true },
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") collapse();
});
