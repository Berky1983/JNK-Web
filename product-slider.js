const products = [
  {
    model: "S510",
    page: "s510.html",
    use: "Jednoduché stroje: dveře, čerpadla, dopravníky, parkovací závory.",
    power: "0,4-3,7 kW",
    supply: "1F 230V / 3F 400V",
    control: "V/f řízení",
    enclosure: "IP20, book style",
    key: "Kompaktní základní řada se STO pro jednoduché pohony.",
    detail: "Podrobnosti S510",
  },
  {
    model: "L510s",
    page: "l510s.html",
    use: "Menší stroje: čerpadla, dopravníky, balení, potravinářství.",
    power: "0,2-11 kW",
    supply: "1F 110/230V / 3F 400V",
    control: "V/f řízení / Vektorové řízení",
    enclosure: "IP20",
    key: "Kompaktní měnič s vektorovým řízením, PID a funkcí řízení více čerpadel.",
    detail: "Podrobnosti L510s",
  },
  {
    model: "E510",
    page: "e510.html",
    use: "Univerzální stroje: dopravníky, mixéry, ventilátory, odstředivky / separátory.",
    power: "0,4-18,5 kW",
    supply: "1F 230V / 3F 400V",
    control: "V/f řízení / Vektorové řízení",
    enclosure: "IP20 / IP66 NEMA 4X",
    key: "Střední řada s PLC, požárním režimem a variantou IP66.",
    detail: "Podrobnosti E510",
  },
  {
    model: "E510s",
    page: "e510s.html",
    use: "Náročnější stroje: balení, manipulace, mixéry, pily, odstředivky / separátory.",
    power: "0,4-75 kW",
    supply: "1F 230V / 3F 400V",
    control: "V/f řízení / Vektorové řízení a PM",
    enclosure: "IP20 / IP66 NEMA 4X",
    key: "STO, PM motory, PLC, BACnet a širší výkonový rozsah.",
    detail: "Podrobnosti E510s",
  },
  {
    model: "F510",
    page: "f510.html",
    use: "HVAC: ventilátory, čerpadla, dmychadla, vodárenství, BMS/MaR.",
    power: "0,75-600 kW",
    supply: "1F 230V / 3F 400V",
    control: "V/f řízení / Vektorové řízení a PM",
    enclosure: "IP55 / NEMA 12 verze",
    key: "Měnič pro ventilátory a čerpadla pro řízení tlaku, průtoku, více čerpadel a úspory energie.",
    detail: "Podrobnosti F510",
  },
  {
    model: "A510s",
    page: "a510s.html",
    use: "Vyspělé pohony: kompresory, jeřáby, výtahy, drtiče, navíjení.",
    power: "0,75-315 kW",
    supply: "1F 230V / 3F 400V",
    control: "V/f řízení / Vektorové řízení se zpětnou vazbou a PM",
    enclosure: "IP20",
    key: "Top řada pro vektorové řízení se zpětnou vazbou, STO a náročné aplikace.",
    detail: "Podrobnosti A510s",
  },
  {
    model: "E710",
    page: "e710.html",
    use: "Kompaktní vyšší třída: dopravníky, balení, manipulace, mixéry.",
    power: "0,4-7,5 kW",
    supply: "1F 230V / 3F 400V",
    control: "V/f řízení / Vektorové řízení se zpětnou vazbou a PM",
    enclosure: "IP20",
    key: "Kompaktní řada s PLC, STO, PM motory a rychlými I/O.",
    detail: "Podrobnosti E710",
  },
];

const rows = [
  ["use", "Kdy použít"],
  ["power", "Výkon"],
  ["supply", "Napájení"],
  ["control", "Řízení motoru"],
  ["enclosure", "Krytí"],
  ["key", "Hlavní důvod volby"],
  ["detail", "Podrobnosti"],
];

let sliderStart = 0;
const visibleCount = 4;
const lockedSlots = Array(visibleCount).fill(null);
let currentVisibleIndexes = [];

function getVisibleIndexes(start) {
  const lockedProducts = new Set(lockedSlots.filter(index => index !== null));
  const visibleIndexes = [];
  let candidate = start;

  for (let slot = 0; slot < visibleCount; slot += 1) {
    if (lockedSlots[slot] !== null) {
      visibleIndexes[slot] = lockedSlots[slot];
      continue;
    }

    let attempts = 0;
    while (
      (lockedProducts.has(candidate) || visibleIndexes.includes(candidate)) &&
      attempts < products.length
    ) {
      candidate = (candidate + 1) % products.length;
      attempts += 1;
    }

    visibleIndexes[slot] = candidate;
    candidate = (candidate + 1) % products.length;
  }

  return visibleIndexes;
}

function renderProductSlider() {
  const heads = document.querySelectorAll("[data-product-head]");
  const body = document.getElementById("productSliderBody");
  const state = document.getElementById("sliderState");
  if (!heads.length || !body || !state) return;

  currentVisibleIndexes = getVisibleIndexes(sliderStart);
  const visible = currentVisibleIndexes.map(index => products[index]);

  heads.forEach((head, index) => {
    const product = visible[index];
    head.innerHTML = product ? `<a href="${product.page}">${product.model}</a>` : "";
  });

  document.querySelectorAll("[data-lock-slot]").forEach(button => {
    const slot = Number(button.dataset.lockSlot);
    const isLocked = lockedSlots[slot] !== null;
    button.classList.toggle("is-locked", isLocked);
    button.setAttribute("aria-pressed", String(isLocked));
    button.textContent = isLocked ? "Zmrazeno" : "Porovnat";
  });

  body.innerHTML = rows.map(([key, label]) => {
    const cells = visible.map(product => {
      const value = key === "detail"
        ? `<a class="detail-link" href="${product.page}">${product.detail}</a>`
        : product[key];
      return `<td>${value}</td>`;
    }).join("");
    return `<tr><td class="stable-col">${label}</td>${cells}</tr>`;
  }).join("");

  state.textContent = `${sliderStart + 1} / ${products.length}`;
  document.querySelector('[data-slide="prev"]').disabled = false;
  document.querySelector('[data-slide="next"]').disabled = false;
}

document.querySelectorAll("[data-slide]").forEach(button => {
  button.addEventListener("click", () => {
    const direction = button.dataset.slide === "next" ? 1 : -1;
    const allLocked = lockedSlots.every(index => index !== null);
    let attempts = 0;

    if (!allLocked) {
      do {
        sliderStart = (sliderStart + direction + products.length) % products.length;
        attempts += 1;
      } while (
        attempts < products.length &&
        getVisibleIndexes(sliderStart).every((productIndex, slot) => {
          return lockedSlots[slot] !== null || productIndex === currentVisibleIndexes[slot];
        })
      );
    }

    renderProductSlider();
  });
});

document.querySelectorAll("[data-lock-slot]").forEach(button => {
  button.addEventListener("click", () => {
    const slot = Number(button.dataset.lockSlot);
    lockedSlots[slot] = lockedSlots[slot] === null ? currentVisibleIndexes[slot] : null;
    renderProductSlider();
  });
});

renderProductSlider();
