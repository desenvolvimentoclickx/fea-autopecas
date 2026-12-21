const CATALOG = [
  { code: "BCMZ22D STD", name: "Bronzina central STD", app: "Sprinter 2.2 16V CDI OM651", group: "Bronzinas" },
  { code: "25319300", name: "Bico injetor de combustível", app: "Corsa 1.0 MPFI", group: "Injeção" },
  { code: "27826", name: "Biela", app: "Blazer, S10, F1000, Ranger, Sprinter e Land Rover", group: "Motor" },
  { code: "70486", name: "Biela", app: "Hilux Pitbull 2.5 16V", group: "Motor" },
  { code: "27819", name: "Biela do motor", app: "Hilux 2.8 3L / 3.0 5L aspirado", group: "Motor" },
  { code: "BBMZ22D 025", name: "Bronzina de biela 025", app: "Sprinter 2.2 16V CDI OM611LA 99/", group: "Bronzinas" },
  { code: "BBFI23D050", name: "Bronzina de biela 050", app: "Ducato 2.3 16V 10/ Multijet", group: "Bronzinas" },
  { code: "BBMZ22D 050", name: "Bronzina de biela 050", app: "Sprinter 2.2 16V CDI OM611LA 99/", group: "Bronzinas" },
  { code: "BBFI23D100", name: "Bronzina de biela 100", app: "Ducato 2.3 16V 10/ Multijet", group: "Bronzinas" },
  { code: "22590", name: "Bronzina central 050", app: "Hilux 3.0", group: "Bronzinas" },
  { code: "BCMZ22D 025", name: "Bronzina central 025", app: "Sprinter 2.2 16V CDI OM651 12/", group: "Bronzinas" },
  { code: "BCFI23D050", name: "Bronzina central 050", app: "Ducato 2.3 16V 10/ Multijet", group: "Bronzinas" },
  { code: "BCMZ22D 050", name: "Bronzina central 050", app: "Sprinter 2.2 16V CDI OM611LA 99/", group: "Bronzinas" },
  { code: "BCFI23D075", name: "Bronzina central 075", app: "Ducato 2.3 16V 10/ Multijet", group: "Bronzinas" },
  { code: "BCMZ22D 075", name: "Bronzina central 075", app: "Sprinter 2.2 16V CDI OM651 12/", group: "Bronzinas" },
  { code: "20389", name: "Bronzina de biela 0.25", app: "Hilux SW4 3.0 TD", group: "Bronzinas" },
  { code: "24075", name: "Bronzina central 0,75", app: "Ranger, Land Rover, Sprinter, F1000 e S10", group: "Bronzinas" },
  { code: "20387", name: "Bronzina de mancal 0.25", app: "Hilux SW4 3.0 TD", group: "Bronzinas" },
  { code: "22653", name: "Bronzina de biela 050", app: "Ranger, Sprinter, S10 HS e Maxion 2.5", group: "Bronzinas" },
  { code: "22591", name: "Bronzina de biela 0.50", app: "Hilux SW4 3.0 TD", group: "Bronzinas" },
  { code: "20347", name: "Bronzina de mancal 0.25", app: "Hilux 2.4 2L / 3L / 5L", group: "Bronzinas" },
  { code: "MCP81692", name: "Cabeçote do filtro de combustível", app: "L200 Triton 3.2 Diesel 07/16", group: "Filtros" },
  { code: "789910116764", name: "Cabeçote do motor", app: "L200 2.5 97 HPE 03 / Pajero", group: "Motor" },
  { code: "ARL8834", name: "Filtro de ar", app: "Celta 01/ e Prisma 1.0/1.4 06/12", group: "Filtros" },
  { code: "ARL8832", name: "Filtro de ar", app: "Corsa 1.0/1.4/1.6 94/01 e Agile", group: "Filtros" },
  { code: "XS10550", name: "Jogo de cabos de vela", app: "Fiesta, Ka e Courier 99/ 1.0/1.6 Rocam", group: "Ignição" },
  { code: "SCG73", name: "Jogo de cabos de vela", app: "Corsa 1.0/1.4/1.6 8V 96/", group: "Ignição" },
  { code: "7897707501649", name: "Jogo de cabos de vela", app: "Gol Trend 1.0 8V e Polo 1.6 8V EA111", group: "Ignição" },
  { code: "46480362", name: "Vela de ignição", app: "Palio, Uno, Idea, Doblo, Punto, Siena e Strada", group: "Ignição" },
  { code: "7897707510559", name: "Vela de ignição", app: "Gol e Fox 1.0/1.6 8V EA111 05/", group: "Ignição" },
  { code: "7908304870608", name: "Biela do motor", app: "Hilux 3.0 16V 1KD 05/", group: "Motor" },
  { code: "7891342016414", name: "Filtro de óleo", app: "Mobi e Argo 1.0/1.3 17/", group: "Filtros" },
  { code: "12625458", name: "Biela do motor", app: "Trailblazer 2.8 Diesel 2012 a 2025", group: "Motor" },
  { code: "7891342005296", name: "Filtro de óleo", app: "Palio, Uno, Siena, Doblo, Idea, Punto e Grand Siena", group: "Filtros" },
  { code: "PEL119", name: "Filtro de óleo", app: "Palio 1.6/1.8 11/ Etorq", group: "Filtros" },
  { code: "7897707511037", name: "Vela de ignição", app: "Corsa, Celta, Onix e Prisma 1.0 8V", group: "Ignição" },
  { code: "7897707510153", name: "Vela de ignição", app: "Palio e Grand Siena 1.4 8V 12/", group: "Ignição" },
  { code: "7894766784662", name: "Pistão e anéis STD", app: "Hilux 2.8 16V 16/", group: "Motor" },
  { code: "7894766783931", name: "Bronzina de biela 050", app: "Hilux 2.8 16V 16/", group: "Bronzinas" },
  { code: "7891342000192", name: "Filtro de óleo", app: "Corsa, Monza, Onix, Vectra e Celta", group: "Filtros" },
  { code: "7909090006790", name: "Bico injetor", app: "GM Cruze 1.8 16V Flex 2011 a 2016", group: "Injeção" },
  { code: "030198401D", name: "Biela do motor", app: "VW Fox, Gol e Voyage 1.0 longa", group: "Motor" },
  { code: "030105101BG", name: "Virabrequim", app: "Gol e Fox Power 1.0 03/", group: "Motor" },
  { code: "7894766632543", name: "Biela do motor", app: "Onix e Prisma 1.0 8V 13/16", group: "Motor" },
  { code: "4047023136671", name: "Jogo de cabos de vela", app: "Palio 1.0/1.4 8V 04/ Fire", group: "Ignição" },
  { code: "032105401AH", name: "Biela", app: "Gol, Fox, Polo e Golf 1.6 Flex", group: "Motor" },
  { code: "35.159", name: "Kit de distribuição corrente e engrenagem", app: "Hilux 2.8 16/", group: "Motor" },
  { code: "7897707509652", name: "Vela de ignição", app: "Ka, Fiesta 1.0/1.6 e Courier", group: "Ignição" },
  { code: "7909090025951", name: "Caixa de direção elétrica", app: "S10 e Trailblazer 2017/2026", group: "Direção" },
];

const grid = document.getElementById("catalogGrid");
const search = document.getElementById("catalogSearch");
const filters = document.getElementById("catalogFilters");
const count = document.getElementById("catalogCount");

if (grid && search && filters && count) {
  const groups = ["Todos", ...new Set(CATALOG.map((item) => item.group))];
  let activeGroup = "Todos";

  filters.innerHTML = groups
    .map((group) => `<button type="button" data-group="${group}" class="${group === "Todos" ? "is-active" : ""}">${group}</button>`)
    .join("");

  const waLink = (item) => {
    const text = `Olá! Quero consultar o preço da peça ${item.name} (${item.code}) para ${item.app}.`;
    return `https://wa.me/5586995572094?text=${encodeURIComponent(text)}`;
  };

  const render = () => {
    const term = search.value.trim().toLowerCase();
    const items = CATALOG.filter((item) => {
      const groupOk = activeGroup === "Todos" || item.group === activeGroup;
      const hay = `${item.code} ${item.name} ${item.app} ${item.group}`.toLowerCase();
      return groupOk && hay.includes(term);
    });

    count.textContent = `${items.length} ${items.length === 1 ? "peça encontrada" : "peças encontradas"}`;

    if (!items.length) {
      grid.innerHTML = `<p class="catalog-empty">Nenhuma peça com esse filtro. Fale no WhatsApp que a equipe confere o estoque.</p>`;
      return;
    }

    grid.innerHTML = items
      .map(
        (item) => `
        <article class="catalog-card">
          <span class="catalog-card__code">${item.code}</span>
          <h3>${item.name}</h3>
          <p>${item.app}</p>
          <a class="btn btn--block" href="${waLink(item)}" target="_blank" rel="noopener">Consultar no WhatsApp</a>
        </article>`
      )
      .join("");
  };

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    activeGroup = button.dataset.group;
    filters.querySelectorAll("button").forEach((el) => el.classList.toggle("is-active", el === button));
    render();
  });

  search.addEventListener("input", render);
  render();
}
