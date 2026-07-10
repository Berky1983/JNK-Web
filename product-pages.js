const productPages = {
  s510: {
    model: "S510",
    title: "TECO S510",
    subtitle: "Book style frekvenční měnič pro jednoduché aplikace se STO, V/f řízením a kompaktní montáží.",
    image: "assets/s510-thumb.jpg",
    catalog: "assets/catalogs/S510.pdf",
    navLabel: "S510",
    specs: [
      ["Výkonový rozsah", "0,4-3,7 kW"],
      ["Napájení", "1F 230V / 3F 400V"],
      ["Řízení motoru", "V/f"],
      ["Konstrukce", "Book style, IP20"],
      ["Komunikace", "RS485 Modbus, RJ45 pro PC a kopírovací jednotku"],
      ["Bezpečnost", "Vstup pro bezpečné vypnutí točivého momentu, SIL2"],
    ],
    lead: "S510 je vhodný pro jednoduché stroje a instalace, kde zákazník potřebuje kompaktní měnič, základní řízení rychlosti, STO a rychlé uvedení do provozu.",
    apps: ["Průmyslové dveře", "Čerpadla", "Dopravníky", "Parkovací závory", "Jednoduché OEM stroje", "Pomocné pohony"],
    arguments: [
      "Kompaktní book style provedení šetří místo v rozvaděči.",
      "Vestavěný EMC filtr s možností snadného odpojení.",
      "Lakované desky pro náročnější prostředí.",
      "DriveLink, RJ45 a kopírovací jednotka zrychlují servis i opakované instalace.",
    ],
    benefits: [
      ["Jednoduché aplikace", "V/f řízení pro základní pohony, dveře, čerpadla, dopravníky a závory."],
      ["STO SIL2", "Vstup pro bezpečné vypnutí točivého momentu pro bezpečnostní požadavky strojů."],
      ["I/O výbava", "Multifunkční I/O 4DI-1RO/1AI-1AO a PTC vstup pro tepelnou ochranu motoru."],
      ["EMC a prostředí", "Vestavěný EMC filtr a ochrana konformním nátěrem."],
      ["Programování", "RJ45 pro PC programování, kopírovací jednotku a DriveLink."],
      ["Regulace", "PID funkce a maximální výstupní frekvence 599 Hz."],
    ],
    matrix: [
      ["Napájení", "1F 230V / 3F 400V", "Napětí sítě a motoru"],
      ["Výkon", "0,4-3,7 kW", "Výkon a jmenovitý proud motoru"],
      ["Řízení", "V/f", "Charakter zátěže a požadovaná regulace"],
      ["Bezpečnost", "STO SIL2", "Požadavek na bezpečné vypnutí momentu"],
      ["I/O", "4DI-1RO/1AI-1AO", "Počet signálů a typ vazby na řídicí systém"],
      ["Servis", "RJ45, kopírovací jednotka, DriveLink", "Způsob programování a kopírování parametrů"],
    ],
  },
  l510s: {
    model: "L510s",
    title: "TECO L510s",
    subtitle: "Kompaktní měnič s V/f řízením / Vektorovým řízením pro menší stroje, čerpadla, dopravníky a OEM aplikace.",
    image: "assets/l510s-thumb.jpg",
    catalog: "assets/catalogs/L510S.pdf",
    navLabel: "L510s",
    specs: [
      ["Výkonový rozsah", "0,2-11 kW"],
      ["Napájení", "1F 110/230V / 3F 400V"],
      ["Řízení motoru", "V/f řízení / Vektorové řízení"],
      ["Ovládání", "5místná klávesnice s potenciometrem"],
      ["Komunikace", "RS485 Modbus, RJ45 pro PC a kopírovací jednotku"],
      ["Funkce", "Řízení více čerpadel, PID, PTC, DriveLink"],
    ],
    lead: "L510s dává smysl tam, kde je potřeba cenově dostupný kompaktní měnič s vektorovým řízením a jednoduchým ovládáním přímo na čelním panelu.",
    apps: ["Čerpadla", "Dopravníky", "Balení", "Potravinářství", "Automatické dveře", "Menší OEM stroje"],
    arguments: [
      "Vektorové řízení v kompaktní základní řadě.",
      "Vestavěný EMC filtr s možností snadného odpojení.",
      "Funkce řízení více čerpadel a PID pro jednodušší čerpací aplikace.",
      "Externí keypad jako volitelné příslušenství.",
    ],
    benefits: [
      ["Kompaktní stroje", "Vhodné pro menší pohony, dopravníky, čerpadla, balicí a potravinářské stroje."],
      ["Řízení motoru", "Kombinace V/f řízení a Vektorového řízení pro širší rozsah aplikací."],
      ["Řízení více čerpadel", "Funkce řízení více čerpadel a PID pro čerpací aplikace."],
      ["Ovládání", "5místná klávesnice s potenciometrem a volitelný externí keypad."],
      ["I/O výbava", "Multifunkční I/O 5DI-1RO/2AI-1AO a PTC vstup pro ochranu motoru."],
      ["Programování", "RJ45 pro PC programování, kopírovací jednotku a DriveLink."],
    ],
    matrix: [
      ["Napájení", "1F 110/230V / 3F 400V", "Napájecí soustava a napětí motoru"],
      ["Výkon", "0,2-11 kW", "Výkon a proud motoru"],
      ["Řízení", "V/f řízení / Vektorové řízení", "Požadavek na regulaci a typ zátěže"],
      ["Ovládání", "5místná klávesnice, potenciometr, externí keypad", "Způsob lokální obsluhy"],
      ["Komunikace", "RS485 Modbus, RJ45", "Napojení na řídicí systém a servisní přístup"],
      ["I/O", "5DI-1RO/2AI-1AO", "Počet signálů a požadované vstupy/výstupy"],
    ],
  },
  e510: {
    model: "E510",
    title: "TECO E510",
    subtitle: "Univerzální měnič střední řady s PLC funkcí, IP20/IP66 variantami a snadnou integrací do strojů.",
    image: "assets/e510-thumb.jpg",
    catalog: "assets/catalogs/E510.pdf",
    navLabel: "E510",
    specs: [
      ["Výkonový rozsah", "0,4-18,5 kW"],
      ["Napájení", "1F 230V / 3F 400V"],
      ["Řízení motoru", "V/f řízení / Vektorové řízení"],
      ["Krytí", "IP20 / IP66 NEMA 4X"],
      ["Komunikace", "RS485 Modbus, RJ45 pro PC a kopírovací jednotku"],
      ["Funkce", "PLC, požární režim, PID, DriveLink"],
    ],
    lead: "E510 je vhodný pro obecné stroje, dopravníky, ventilátory a aplikace, kde zákazník potřebuje robustnější provedení, PLC funkci a jednoduchou integraci.",
    apps: ["Průmyslové dveře", "Dopravníky", "Mixéry", "Ventilátory", "Mýtné závory", "Odstředivky / separátory"],
    arguments: [
      "IP66/NEMA 4X varianta je vhodná pro vlhko, prach a náročnější okolí.",
      "PLC funkce a požární režim rozšiřují použití v technologiích a budovách.",
      "Odnímatelná klávesnice s potenciometrem usnadňuje lokální ovládání.",
      "Vestavěný EMC filtr a lakované desky podporují spolehlivost instalace.",
    ],
    benefits: [
      ["Univerzální použití", "Dobrá volba pro dopravníky, mixéry, ventilátory a obecné OEM aplikace."],
      ["IP66 varianta", "IP66/NEMA 4X pro náročnější prostředí, vlhkost a prach."],
      ["PLC a požární režim", "PLC funkce, požární režim a PID pro samostatnější řízení aplikace."],
      ["Ovládání", "Odnímatelná klávesnice s potenciometrem pro lokální obsluhu."],
      ["I/O výbava", "Multifunkční I/O 7DI-2RO/2AI-1AO."],
      ["Servis", "RS485 Modbus, RJ45, kopírovací jednotka a DriveLink."],
    ],
    matrix: [
      ["Napájení", "1F 230V / 3F 400V", "Napájení stroje a motoru"],
      ["Výkon", "0,4-18,5 kW", "Výkon a jmenovitý proud motoru"],
      ["Řízení", "V/f řízení / Vektorové řízení", "Typ zátěže a požadovaná regulace"],
      ["Krytí", "IP20 / IP66 NEMA 4X", "Prostředí instalace"],
      ["Funkce", "PLC, požární režim, PID", "Požadavek na lokální logiku a provozní režimy"],
      ["I/O", "7DI-2RO/2AI-1AO", "Počet signálů a vazba na řízení stroje"],
    ],
  },
  e510s: {
    model: "E510s",
    title: "TECO E510s",
    subtitle: "Střední řada s PLC, STO, PM motory, BACnet komunikací a variantou IP66 pro náročnější stroje.",
    image: "assets/e510s-thumb.jpg",
    catalog: "assets/catalogs/E510s.pdf",
    navLabel: "E510s",
    specs: [
      ["Výkonový rozsah", "0,4-75 kW"],
      ["Napájení", "1F 230V / 3F 400V"],
      ["Řízení motoru", "V/f řízení / Vektorové řízení a PM"],
      ["Krytí", "IP20 / IP66 NEMA 4X"],
      ["Komunikace", "RS485 Modbus, BACnet; volitelné komunikační karty"],
      ["Bezpečnost", "Vstup pro bezpečné vypnutí točivého momentu, SIL2"],
    ],
    lead: "E510s je vhodný pro náročnější stroje, kde je potřeba STO, PM motor, PLC funkce, BACnet a širší výkonový rozsah.",
    apps: ["Dopravníky", "Balení", "Manipulace", "Mixéry", "Pily", "Odstředivky / separátory"],
    arguments: [
      "Dvojité jmenovité zatížení: normální / těžký provoz u výkonů nad 18,5 kW.",
      "RS485 Modbus a BACnet vestavěně, další komunikační karty volitelně.",
      "LCD klávesnice jako volba a odnímatelná klávesnice s potenciometrem.",
      "IP66/NEMA 4X varianta potvrzená v datasheetech do 18,5 kW.",
    ],
    benefits: [
      ["STO a PM", "Vstup pro bezpečné vypnutí točivého momentu, PM motor a pokročilé řízení."],
      ["Dual rating", "Normal Duty a Heavy Duty pro odlišné zatěžovací profily."],
      ["Komunikace", "RS485 Modbus, BACnet a volitelné Profibus, Ethernet TCP/IP, DeviceNet, CANopen, EtherNet/IP."],
      ["PLC a PID", "PLC funkce a PID pro samostatnější řízení stroje."],
      ["I/O výbava", "Multifunkční I/O 7DI-2RO/2AI-1AO."],
      ["Servis", "DriveLink, RJ45, PC programování a kopírovací jednotka."],
    ],
    matrix: [
      ["Napájení", "1F 230V / 3F 400V", "Napětí sítě a motoru"],
      ["Výkon", "0,4-75 kW", "Výkon, proud a zatěžovací režim"],
      ["Řízení", "V/f řízení / Vektorové řízení a PM", "Typ motoru a požadovaná regulace"],
      ["Krytí", "IP20 / IP66 NEMA 4X", "Prostředí instalace; IP66 varianty do 18,5 kW"],
      ["Komunikace", "RS485 Modbus, BACnet; volitelné karty", "BMS/MaR nebo průmyslová síť"],
      ["I/O", "7DI-2RO/2AI-1AO", "Počet vstupů/výstupů a vazba na stroj"],
    ],
  },
  a510s: {
    model: "A510s",
    title: "TECO A510s",
    subtitle: "Top řada pro náročné aplikace s vektorovým řízením se zpětnou vazbou, PM motory, STO, PLC a širokou komunikační výbavou.",
    image: "assets/a510s-thumb.jpg",
    catalog: "assets/catalogs/A510S.pdf",
    navLabel: "A510s",
    specs: [
      ["Výkonový rozsah", "0,75-315 kW"],
      ["Napájení", "1F 230V / 3F 400V"],
      ["Řízení motoru", "V/f řízení / Vektorové řízení se zpětnou vazbou a PM"],
      ["Bezpečnost", "Vstup pro bezpečné vypnutí točivého momentu, SIL2"],
      ["Komunikace", "RS485 Modbus; volitelně Profibus, EtherCAT, CANopen, Ethernet TCP/IP"],
      ["I/O", "8DI-2RO-1TO/2AI-2AO, pulzní I/O 32 kHz"],
    ],
    lead: "A510s je správná volba pro technologicky náročné pohony, kde zákazník řeší přesné řízení, zpětnou vazbu, vysoké zatížení a bezpečnost.",
    apps: ["Kompresory", "Jeřáby", "Mixéry", "Výtahy", "Drtiče", "Navíjení"],
    arguments: [
      "Vektorové řízení se zpětnou vazbou a PM motor pro pokročilé aplikace.",
      "Dvojité jmenovité zatížení: normální / těžký provoz.",
      "Vestavěný EMC filtr do 55 kW a ochrana konformním nátěrem.",
      "Volitelné komunikační karty pro průmyslové sítě.",
    ],
    benefits: [
      ["Náročné pohony", "Vhodné pro jeřáby, výtahy, drtiče, extrudery, navíjení a podobné aplikace."],
      ["Vektorové řízení se zpětnou vazbou", "V/f řízení / Vektorové řízení se zpětnou vazbou a PM motor."],
      ["STO SIL2", "Vstup pro bezpečné vypnutí točivého momentu pro bezpečnostní požadavky."],
      ["I/O a pulzy", "8DI-2RO-1TO/2AI-2AO a vysokorychlostní pulzní I/O 32 kHz."],
      ["Komunikace", "RS485 Modbus a volitelné Profibus, EtherCAT, CANopen, Ethernet TCP/IP."],
      ["Servis", "LCD klávesnice jako volba, RJ45, kopírovací jednotka a DriveLink."],
    ],
    matrix: [
      ["Napájení", "1F 230V / 3F 400V", "Napájení stroje a motoru"],
      ["Výkon", "0,75-315 kW", "Výkon, proud a zatěžovací režim"],
      ["Řízení", "V/f řízení / Vektorové řízení se zpětnou vazbou a PM", "Zpětná vazba, enkodér a požadovaná přesnost"],
      ["Bezpečnost", "STO SIL2", "Bezpečnostní požadavky stroje"],
      ["EMC a prostředí", "EMC filtr do 55 kW, ochrana konformním nátěrem", "EMC a náročnost prostředí"],
      ["I/O", "8DI-2RO-1TO/2AI-2AO, pulzní I/O 32 kHz", "Počet signálů a rychlé impulzní vazby"],
    ],
  },
  e710: {
    model: "E710",
    title: "TECO E710",
    subtitle: "Řada 710 pro kompaktní pokročilé aplikace s PLC, vektorovým řízením se zpětnou vazbou, STO, PM motory a rychlými pulzními I/O.",
    image: "assets/e710-thumb.jpg",
    catalog: "assets/catalogs/F710.pdf",
    navLabel: "E710",
    specs: [
      ["Výkonový rozsah", "0,4-7,5 kW"],
      ["Napájení", "1F 230V / 3F 400V"],
      ["Řízení motoru", "V/f řízení / Vektorové řízení se zpětnou vazbou a PM"],
      ["Bezpečnost", "Vstup pro bezpečné vypnutí točivého momentu, SIL2"],
      ["Komunikace", "RS485 Modbus; volitelně Profibus, EtherCAT, CANopen, Ethernet TCP/IP"],
      ["I/O", "7DI-1RO-2TO/2AI-2AO, pulzní I/O 32 kHz"],
    ],
    lead: "E710 je vhodný tam, kde je potřeba kompaktní vyšší třída s vektorovým řízením se zpětnou vazbou, PLC, STO a širokou komunikační výbavou.",
    apps: ["Dopravníky", "Balení", "Manipulace", "Mixéry", "Pily", "Odstředivky / separátory"],
    arguments: [
      "Dvojité jmenovité zatížení: normální / těžký provoz.",
      "Vektorové řízení se zpětnou vazbou a PM motor v kompaktním rozsahu výkonů.",
      "Vestavěný EMC filtr a ochrana konformním nátěrem.",
      "Volitelné komunikační karty pro průmyslové sítě.",
    ],
    benefits: [
      ["Kompaktní vyšší třída", "Vhodné pro balení, manipulaci, dopravníky, mixéry, pily a odstředivky / separátory."],
      ["Vektorové řízení se zpětnou vazbou", "V/f řízení / Vektorové řízení se zpětnou vazbou a PM motor."],
      ["STO SIL2", "Vstup pro bezpečné vypnutí točivého momentu pro bezpečnostní požadavky."],
      ["PLC a PID", "PLC funkce a PID pro samostatnější řízení technologie."],
      ["I/O a pulzy", "7DI-1RO-2TO/2AI-2AO a vysokorychlostní pulzní I/O 32 kHz."],
      ["Komunikace", "RS485 Modbus a volitelné Profibus, EtherCAT, CANopen, Ethernet TCP/IP."],
    ],
    matrix: [
      ["Napájení", "1F 230V / 3F 400V", "Napájení stroje a motoru"],
      ["Výkon", "0,4-7,5 kW", "Výkon a proud motoru"],
      ["Řízení", "V/f řízení / Vektorové řízení se zpětnou vazbou a PM", "Zpětná vazba a požadovaná přesnost regulace"],
      ["Bezpečnost", "STO SIL2", "Požadavek na bezpečné vypnutí momentu"],
      ["Komunikace", "RS485 Modbus; volitelné průmyslové sítě", "Nadřazený systém a protokol"],
      ["I/O", "7DI-1RO-2TO/2AI-2AO, pulzní I/O 32 kHz", "Počet signálů a rychlé impulzní vazby"],
    ],
  },
};

const matrixExtensions = {
  s510: [
    ["EMC a prostředí", "Vestavěný EMC filtr se snadným odpojením, ochrana konformním nátěrem, fanless frame 1", "EMC požadavky instalace, teplota okolí a prašnost rozvaděče"],
    ["Ovládání", "Volitelná klávesnice, základní parametrická skupina", "Způsob lokální obsluhy a potřeba externího ovládacího panelu"],
    ["Ochrana motoru", "PTC vstup, PID funkce, výstupní frekvence do 599 Hz", "Tepelná ochrana motoru, požadovaný rozsah rychlosti a regulace"],
    ["Aplikace", "Průmyslové dveře, čerpadla, dopravníky, parkovací závory", "Typ zátěže, počet startů, požadavek na rampy a brzdění"],
  ],
  l510s: [
    ["EMC a prostředí", "Vestavěný EMC filtr, ochrana konformním nátěrem, fanless frame 1", "EMC požadavky, chlazení a umístění v rozvaděči"],
    ["Funkce", "Řízení více čerpadel, PID, PTC, výstupní frekvence do 599 Hz", "Požadavek na čerpací režim, tlak/průtok a tepelnou ochranu motoru"],
    ["Ovládání", "5místná klávesnice s potenciometrem, externí keypad jako volba", "Způsob nastavování rychlosti a lokální obsluha stroje"],
    ["Software a servis", "DriveLink, RJ45 pro PC programování a kopírovací jednotku", "Požadavek na kopírování parametrů a servisní přístup"],
  ],
  e510: [
    ["EMC a prostředí", "Vestavěný EMC filtr, ochrana konformním nátěrem, IP66/NEMA 4X varianta", "Prostředí instalace, vlhkost, prach, umístění mimo rozvaděč"],
    ["Ovládání", "Odnímatelná klávesnice s potenciometrem", "Požadavek na lokální ovládání, servis a nastavování rychlosti"],
    ["Komunikace a servis", "RS485 Modbus, RJ45 pro PC a kopírovací jednotku, DriveLink", "Napojení na řídicí systém a způsob zálohy parametrů"],
    ["Aplikace", "Průmyslové dveře, dopravníky, mixéry, ventilátory, mýtné závory, odstředivky / separátory", "Typ stroje, zátěžový profil, provozní prostředí a režimy řízení"],
  ],
  e510s: [
    ["Zatěžovací režim", "Dvojité jmenovité zatížení: normální / těžký provoz u výkonů nad 18,5 kW", "Charakter zátěže, přetížení, pracovní cyklus a rezerva výkonu"],
    ["Ovládání", "Odnímatelná klávesnice s potenciometrem, LCD klávesnice jako volba", "Požadavek na komfort obsluhy a lokální nastavování"],
    ["Komunikační karty", "Volitelně Profibus, Ethernet TCP/IP, DeviceNet, CANopen, EtherNet/IP", "Požadovaný průmyslový protokol a návaznost na nadřazený systém"],
    ["Software a servis", "RJ45 pro PC programování, kopírovací jednotka, DriveLink, PID", "Servisní přístup, kopírování parametrů a regulační funkce aplikace"],
  ],
  a510s: [
    ["Zatěžovací režim", "Dvojité jmenovité zatížení: normální / těžký provoz", "Pracovní cyklus, přetížení, rozběh a požadovaná výkonová rezerva"],
    ["Ovládání", "Odnímatelná klávesnice, LCD klávesnice jako volba, RJ45 pro PC a kopírovací jednotku", "Lokální obsluha, servisní přístup a kopírování parametrů"],
    ["Komunikační karty", "Volitelně Profibus, EtherCAT, CANopen, Ethernet TCP/IP", "Průmyslový protokol, rychlost komunikace a integrace do stroje"],
    ["Aplikace", "Kompresory, jeřáby, výtahy, drtiče, extrudery, navíjení, pily, lisy", "Typ pohonu, zpětná vazba, bezpečnost a nároky na přesnost řízení"],
  ],
  e710: [
    ["Zatěžovací režim", "Dvojité jmenovité zatížení: normální / těžký provoz", "Charakter zátěže, přetížení a požadovaná rezerva výkonu"],
    ["Ovládání", "Odnímatelná klávesnice, LCD klávesnice jako volba, RJ45 pro PC a kopírovací jednotku", "Způsob lokální obsluhy, servis a kopírování parametrů"],
    ["Komunikační karty", "Volitelně Profibus, EtherCAT, CANopen, Ethernet TCP/IP", "Požadovaný protokol a návaznost na PLC nebo řídicí systém"],
    ["Aplikace", "Dopravníky, balení, manipulace, mixéry, pily, odstředivky / separátory", "Typ stroje, zpětná vazba, přesnost regulace a počet signálů"],
  ],
};

const iconPaths = [
  '<circle cx="12" cy="12" r="9"/><path d="M12 12 6 8M12 12l7-1M12 12l-2 7"/>',
  '<path d="M6 18c4-10 8-10 12 0"/><path d="M4 18h16"/>',
  '<path d="M20 4C11 4 5 10 5 19c9 0 15-6 15-15Z"/>',
  '<path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Z"/>',
  '<path d="M8 19V8a4 4 0 0 1 8 0v11"/><path d="M5 19h14"/>',
  '<path d="M4 7h16M7 7v10M17 7v10M4 17h16"/>',
];

function icon(index) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">${iconPaths[index % iconPaths.length]}</svg>`;
}

function pageLink(key) {
  return key === "f510" ? "f510.html" : `${key}.html`;
}

function renderProductPage() {
  const root = document.getElementById("productRoot");
  const key = document.body.dataset.model;
  const product = productPages[key];
  if (!root || !product) return;
  const matrixRows = [...product.matrix, ...(matrixExtensions[key] || [])];

  document.title = `${product.title} | Frekvenční měniče TECO`;
  document.querySelectorAll("[data-product-title]").forEach((node) => {
    node.textContent = product.model;
  });

  root.innerHTML = `
    <section class="hero">
      <div class="hero-reference">
        <div class="hero-main">
          <div class="hero-copy">
            <h1>${product.title}</h1>
            <p>${product.subtitle}</p>
            <div class="hero-actions">
              <a class="button" href="#matrix">Technické parametry</a>
              <a class="button secondary" href="${product.catalog}" download>Stáhnout katalog</a>
            </div>
          </div>
          <div class="product-visual catalog-visual">
            <img src="${product.image}" alt="${product.title}" loading="eager" decoding="sync">
          </div>
        </div>
        <aside class="hero-spec-panel">
          ${product.specs.map(([label, value], index) => `
            <div class="spec-row">
              ${icon(index)}
              <div><b>${label}</b><span>${value}</span></div>
            </div>
          `).join("")}
        </aside>
      </div>
    </section>

    <section class="apps-band">
      <div class="section">
        <div class="two-col">
          <div>
            <h2>Kdy použít ${product.model}</h2>
            <p class="section-lead">${product.lead}</p>
            <ul class="app-list">
              ${product.apps.map((item, index) => `<li>${icon(index)}${item}</li>`).join("")}
            </ul>
          </div>
          <aside class="side-panel">
            <h3>Proč zvolit ${product.model}</h3>
            <ul>${product.arguments.map((item) => `<li>${item}</li>`).join("")}</ul>
          </aside>
        </div>
      </div>
    </section>

    <section class="dark-band">
      <div class="section">
        <h2>Funkce důležité pro projekty</h2>
        <div class="benefit-grid f510-benefits">
          ${product.benefits.map(([title, text], index) => `
            <div class="benefit">${icon(index)}<b>${title}</b><span>${text}</span></div>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="compare-wrap" id="matrix">
      <div class="section">
        <div class="compare-heading">
          <div>
            <h2>Objednací a technická matrix</h2>
            <p>Přehled pomůže připravit podklady pro správný výběr měniče ${product.model} podle napětí, výkonu motoru, krytí, ovládání, komunikace a požadovaného příslušenství.</p>
          </div>
        </div>
        <table class="matrix order-matrix">
          <thead><tr><th>Oblast</th><th>Katalogová volba</th><th>Co ověřit v poptávce</th></tr></thead>
          <tbody>
            ${matrixRows.map(([area, value, check]) => `<tr><td>${area}</td><td>${value}</td><td>${check}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    </section>

    <section class="apps-band" id="katalog">
      <div class="section">
        <div class="download-card">
          <div>
            <h2>Katalogový list ${product.model}</h2>
            <p>Stáhněte si katalogový list ${product.model} s technickými parametry, funkcemi, možnostmi komunikace a podklady pro návrh konkrétní aplikace.</p>
          </div>
          <a class="button" href="${product.catalog}" download>Stáhnout PDF</a>
        </div>
      </div>
    </section>

    <section class="cta-section" id="kontakt">
      <div class="cta-box">
        <svg class="cta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 5h16v11H8l-4 4V5Z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/></svg>
        <div>
          <h2>Poptat TECO ${product.model}</h2>
          <p>Pro správný výběr frekvenčního měniče potřebujeme znát výkon a proud motoru, napětí, aplikaci, komunikaci, krytí, filtr a požadovaný způsob ovládání.</p>
        </div>
        <a class="button" href="contact.html?model=${encodeURIComponent(product.model)}#poptavka">Poptat ${product.model}</a>
      </div>
    </section>
  `;
}

renderProductPage();
