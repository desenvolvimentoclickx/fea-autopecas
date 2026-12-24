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
  { code: "46776197", name: "Anel sincronizador interno 1ª/2ª marcha", app: "Doblo e Stilo", group: "Câmbio" },
  { code: "46776199", name: "Anel sincronizador 1ª/2ª marcha", app: "Palio, Uno e Marea", group: "Câmbio" },
  { code: "46776198", name: "Anel sincronizador intermediário 1ª/2ª marcha", app: "Palio, Doblo e Idea", group: "Câmbio" },
  { code: "51973250", name: "Caixa do filtro de ar", app: "Toro e Renegade Diesel", group: "Filtros" },
  { code: "55266797", name: "Cárter de óleo do motor", app: "Argo, Uno e Mobi 1.0 12V", group: "Motor" },
  { code: "BBM4171002200", name: "Cilindro de embreagem lado câmbio", app: "HB20 e HB20S 1.0 3C", group: "Embreagem" },
  { code: "BBMS500", name: "Cilindro mestre do pedal de embreagem", app: "HB20 1.0 12V e 1.6 16V", group: "Embreagem" },
  { code: "JZZ109119", name: "Correia dentada", app: "Gol, Voyage, Fox e Saveiro Economy", group: "Correias" },
  { code: "24592342", name: "Engrenagem do virabrequim", app: "Corsa 1.0 02/", group: "Motor" },
  { code: "7589255", name: "Pulverizador de óleo", app: "Uno e Palio Fire", group: "Motor" },
  { code: "55226056", name: "Tensor da correia dentada", app: "Palio 1.4", group: "Correias" },
  { code: "030109243", name: "Tensor da correia dentada", app: "Gol, Fox e Polo", group: "Correias" },
  { code: "93353848", name: "Tensor da correia dentada", app: "Corsa, Agile e Onix", group: "Correias" },
  { code: "51791950", name: "Tubo gargalo do tanque", app: "Strada 96/19", group: "Combustível" },
  { code: "55267985", name: "Válvula termostática", app: "Argo, Cronos, Mobi e Uno 16/", group: "Arrefecimento" },
  { code: "7891799528966", name: "Aditivo pronto uso rosa Wurth W-Max", app: "Sistema de arrefecimento", group: "Arrefecimento" },
  { code: "55279645", name: "Bomba de óleo", app: "Argo e Mobi 1.0 6V 3C 16/", group: "Motor" },
  { code: "100197684", name: "Caixa do filtro de ar", app: "Grand Siena, Mobi e Novo Palio", group: "Filtros" },
  { code: "88904447", name: "Correia dentada", app: "Onix 12/", group: "Correias" },
  { code: "0986AL1513", name: "Lâmpada de farol H4 12V 60/55W Bosch", app: "Aplicação universal H4", group: "Elétrica" },
  { code: "7891252801841", name: "Jogo de juntas do motor com retentor Sabó", app: "Gol e Fox 1.6 8V 02/", group: "Motor" },
  { code: "7892415925206", name: "Jogo de juntas do motor com retentor", app: "Hilux 3.0 16V 05/ (RMR 9317 4 JM)", group: "Motor" },
  { code: "030103157E", name: "Injetor de óleo Jet Cooler", app: "Gol 1.0 Power", group: "Motor" },
  { code: "52193723", name: "Barra estabilizadora dianteira", app: "Toro 16/", group: "Suspensão" },
  { code: "46768927", name: "Anel sincronizador 5ª marcha", app: "Palio 01/ Fire", group: "Câmbio" },
  { code: "51791952", name: "Tubo gargalo do tanque", app: "Palio e Siena 96/17", group: "Combustível" },
  { code: "7892761120034", name: "Mangueira de retorno de água do radiador", app: "Ka 3C 14/ (BRO.01.12.00)", group: "Arrefecimento" },
  { code: "26306227", name: "Mangote do reservatório de água", app: "Onix 1.0 20/ Turbo e Aspirado", group: "Arrefecimento" },
  { code: "52126299", name: "Radiador", app: "Strada 1.4 20/ com ar-condicionado", group: "Arrefecimento" },
  { code: "7908557913664", name: "Conjunto de engrenagem 5ª marcha móvel 39 dentes", app: "Palio e Uno Fire", group: "Câmbio" },
  { code: "52022972", name: "Motor ventilador do radiador", app: "Mobi 1.0 17/ e Strada 1.4 20/", group: "Arrefecimento" },
  { code: "7096919", name: "Reservatório de óleo da direção hidráulica", app: "Palio e Strada", group: "Direção" },
  { code: "100251423", name: "Caixa do filtro de ar", app: "Fiat Argo Firefly 1.0 2021", group: "Filtros" },
  { code: "6QE721261E", name: "Cilindro auxiliar de embreagem", app: "Gol e Voyage G5 08/", group: "Embreagem" },
  { code: "6QE721388A", name: "Cilindro mestre de embreagem", app: "Gol e Voyage G5 08/", group: "Embreagem" },
  { code: "7908212436538", name: "Jet Cooler de óleo", app: "Kwid, Logan, Sandero e Duster 1.0 12V 3C", group: "Motor" },
  { code: "7908212436576", name: "Jet Cooler de óleo reto", app: "Kwid, Logan e Sandero 1.0 12V 3C", group: "Motor" },
  { code: "55277926", name: "Polia do virabrequim simples", app: "Palio 1.6/1.8 16V 11/", group: "Motor" },
  { code: "55266800", name: "Sonda lambda pós-catalisador", app: "Argo e Mobi 1.0 6V/8V", group: "Injeção" },
  { code: "BC261472-", name: "Motor ventilador do radiador", app: "Corolla 2.0 10/19 Aspirado", group: "Arrefecimento" },
  { code: "7909900042604", name: "Jet Cooler de óleo", app: "Clio, Kangoo e Sandero 1.6/2.0 16V K4M", group: "Motor" },
  { code: "2S657A564A", name: "Atuador hidráulico de embreagem", app: "Fiesta 96/ e EcoSport", group: "Embreagem" },
  { code: "ABRO 412-AB", name: "Silicone alta temperatura ABRO 85g preto", app: "Vedação de motor e juntas", group: "Motor" },
  { code: "7893026839296", name: "Pastilha de freio dianteira", app: "Punto 12/ e Mobi 16/", group: "Freios" },
  { code: "7909900042673", name: "Jet Cooler de óleo", app: "Logan, Kwid e Sandero 1.0 3C 17/", group: "Motor" },
  { code: "7908557930418", name: "Eixo piloto do câmbio", app: "F-250, F-350 e F-4000 4x2 98/ (todos)", group: "Câmbio" },
  { code: "030145167L", name: "Suporte do alternador", app: "Gol G6 e G7 12/ direção hidráulica", group: "Motor" },
  { code: "6RF412319", name: "Prato do amortecedor dianteiro", app: "Gol G5, Voyage 08/, Golf e A3", group: "Suspensão" },
  { code: "5U0422371A", name: "Reservatório da direção hidráulica com tampa", app: "Gol e Polo 12/", group: "Direção" },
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
