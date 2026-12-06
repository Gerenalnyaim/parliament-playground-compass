import { buildChamber as b, type Template, type TemplateCategory } from "./build";

const t = (category: TemplateCategory, id: string, title: string, subtitle: string, make: Template["make"]): Template => ({ id, category, title, subtitle, make });

export const MORE_TEMPLATES: Template[] = [
  // ── Modern day ─────────────────────────────────────────────
  t("modern", "at-2024", "Austria", "Nationalrat · 2024 election", () =>
    b({ name: "Nationalrat", country: "Austria", totalSeats: 183, shape: "hemicycle", system: "parliamentary-republic", government: ["ÖVP", "SPÖ", "NEOS"], governmentName: "Stocker government" }, [
      ["Freedom Party of Austria", "FPÖ", "#1f5fb0", 57, 4, 7, ["Right-wing populism", "National conservatism", "Euroscepticism", "Anti-immigration", "Austrian nationalism"]],
      ["Austrian People's Party", "ÖVP", "#5bc0be", 51, 4, 3, ["Christian democracy", "Liberal conservatism", "Pro-Europeanism", "Social market economy", "Federalism"]],
      ["Social Democratic Party of Austria", "SPÖ", "#e3000f", 41, -4, -2, ["Social democracy", "Pro-Europeanism", "Trade unionism", "Progressivism", "Welfare state"]],
      ["NEOS – The New Austria", "NEOS", "#e84188", 18, 4, -4, ["Liberalism", "Pro-Europeanism", "Economic liberalism", "Social liberalism", "Federalism"]],
      ["The Greens", "Grüne", "#88b626", 16, -3, -6, ["Green politics", "Environmentalism", "Pro-Europeanism", "Progressivism", "Feminism"]],
    ])),
  t("modern", "ee-2023", "Estonia", "Riigikogu · 2023 election", () =>
    b({ name: "Riigikogu", country: "Estonia", totalSeats: 101, shape: "hemicycle", government: ["RE", "E200", "SDE"], governmentName: "Kallas III cabinet" }, [
      ["Reform Party", "RE", "#ffd500", 37, 6, -2, ["Liberalism", "Economic liberalism", "Pro-Europeanism", "Atlanticism", "Fiscal conservatism"]],
      ["Conservative People's Party", "EKRE", "#00478f", 17, 2, 8, ["National conservatism", "Right-wing populism", "Euroscepticism", "Anti-immigration", "Social conservatism"]],
      ["Centre Party", "KESK", "#007557", 16, -2, 2, ["Centrism", "Social liberalism", "Populism", "Minority rights", "Welfare state"]],
      ["Estonia 200", "E200", "#06778d", 14, 3, -4, ["Liberalism", "Pro-Europeanism", "Social liberalism", "Atlanticism", "Progressivism"]],
      ["Social Democratic Party", "SDE", "#e10600", 9, -4, -3, ["Social democracy", "Pro-Europeanism", "Progressivism", "Welfare state", "Trade unionism"]],
      ["Isamaa", "IE", "#009cde", 8, 5, 5, ["National conservatism", "Christian democracy", "Liberal conservatism", "Atlanticism", "Fiscal conservatism"]],
    ])),
  t("modern", "lv-2022", "Latvia", "Saeima · 2022 election", () =>
    b({ name: "Saeima", country: "Latvia", totalSeats: 100, shape: "hemicycle", government: ["JV", "ZZS", "PRO"] }, [
      ["New Unity", "JV", "#7fbc41", 26, 4, 0, ["Liberal conservatism", "Christian democracy", "Pro-Europeanism", "Atlanticism", "Centrism"]],
      ["Union of Greens and Farmers", "ZZS", "#2e8b57", 16, 0, 3, ["Agrarianism", "Green conservatism", "Regionalism", "Centrism", "Social conservatism"]],
      ["United List", "AS", "#2a5caa", 15, 3, 3, ["Liberal conservatism", "Regionalism", "Economic liberalism", "Pro-Europeanism", "Atlanticism"]],
      ["National Alliance", "NA", "#9e1b32", 13, 3, 8, ["National conservatism", "Latvian nationalism", "Social conservatism", "Anti-immigration", "Atlanticism"]],
      ["Stability!", "S!", "#f39200", 11, -1, 5, ["Right-wing populism", "Euroscepticism", "Social conservatism", "Anti-establishment", "Populism"]],
      ["The Progressives", "PRO", "#d6006f", 10, -4, -6, ["Social democracy", "Green politics", "Progressivism", "Pro-Europeanism", "Feminism"]],
      ["Latvia First", "LPV", "#5b2c83", 9, 2, 6, ["Right-wing populism", "Social conservatism", "Euroscepticism", "Populism", "Anti-establishment"]],
    ])),
  t("modern", "si-2022", "Slovenia", "National Assembly · 2022 election", () =>
    b({ name: "National Assembly", country: "Slovenia", totalSeats: 90, shape: "hemicycle", government: ["GS", "SD", "Levica"], support: ["IT", "HU"], governmentName: "Golob government" }, [
      ["Freedom Movement", "GS", "#0081c9", 41, -1, -4, ["Green liberalism", "Social liberalism", "Pro-Europeanism", "Progressivism", "Environmentalism"]],
      ["Slovenian Democratic Party", "SDS", "#ffcc00", 27, 4, 7, ["National conservatism", "Right-wing populism", "Anti-immigration", "Social conservatism", "Atlanticism"]],
      ["New Slovenia", "NSi", "#00a0e3", 8, 5, 4, ["Christian democracy", "Conservatism", "Pro-Europeanism", "Economic liberalism", "Social conservatism"]],
      ["Social Democrats", "SD", "#e2001a", 7, -4, -3, ["Social democracy", "Pro-Europeanism", "Progressivism", "Welfare state", "Trade unionism"]],
      ["The Left", "Levica", "#c8102e", 5, -8, -6, ["Democratic socialism", "Eco-socialism", "Anti-capitalism", "Feminism", "Anti-neoliberalism"]],
      ["Italian national community", "IT", "#009246", 1, 0, 0, ["Minority rights", "Regionalism", "Centrism", "Pro-Europeanism", "Cultural pluralism"]],
      ["Hungarian national community", "HU", "#436f4d", 1, 0, 1, ["Minority rights", "Regionalism", "Centrism", "Pro-Europeanism", "Cultural pluralism"]],
    ])),
  t("modern", "br-2022", "Brazil", "Chamber of Deputies · 2022 election", () =>
    b({ name: "Chamber of Deputies", country: "Brazil", totalSeats: 513, shape: "hemicycle", method: "dhondt", system: "presidential-republic", government: ["PT", "PCdoB", "PV", "PSB", "PDT", "PSOL", "REDE", "MDB", "PSD", "UNIÃO"], governmentName: "Lula III administration",
      posts: [{ title: "President", party: "PT", holder: "Luiz Inácio Lula da Silva", group: "head" }, { title: "Vice President", party: "PSB", holder: "Geraldo Alckmin", group: "head" }],
      blocs: [
        { name: "Brazil of Hope Federation", color: "#c4122f", members: ["PT", "PCdoB", "PV"], leader: "PT", ideologies: ["Social democracy", "Lulism", "Progressivism", "Developmentalism", "Welfare state"] },
        { name: "PSOL–REDE Federation", color: "#ffcc00", members: ["PSOL", "REDE"], leader: "PSOL", ideologies: ["Democratic socialism", "Green politics", "Progressivism", "Anti-neoliberalism", "Environmentalism"] },
        { name: "PSDB–Cidadania Federation", color: "#0080c8", members: ["PSDB", "CID"], leader: "PSDB", ideologies: ["Social democracy", "Centrism", "Economic liberalism", "Pro-Europeanism", "Liberalism"] },
      ] }, [
      ["Liberal Party", "PL", "#1e3a8a", 99, 6, 7, ["Bolsonarism", "Right-wing populism", "Social conservatism", "Economic liberalism", "Anti-communism"]],
      ["Workers' Party", "PT", "#c4122f", 68, -6, -2, ["Lulism", "Social democracy", "Democratic socialism", "Developmentalism", "Trade unionism"]],
      ["Brazil Union", "UNIÃO", "#0a3d91", 59, 5, 3, ["Liberal conservatism", "Economic liberalism", "Centrism", "Federalism", "Big tent"]],
      ["Progressistas", "PP", "#1f6fb2", 47, 5, 5, ["Conservatism", "Economic liberalism", "Agrarianism", "Big tent", "Social conservatism"]],
      ["Brazilian Democratic Movement", "MDB", "#2e9e47", 42, 2, 2, ["Centrism", "Big tent", "Liberalism", "Federalism", "Pragmatism"]],
      ["Social Democratic Party", "PSD", "#f0a500", 42, 3, 2, ["Centrism", "Liberal conservatism", "Big tent", "Federalism", "Pragmatism"]],
      ["Republicanos", "REP", "#1a5fa8", 41, 4, 7, ["Christian right", "Social conservatism", "Evangelicalism", "Economic liberalism", "Conservatism"]],
      ["Democratic Labour Party", "PDT", "#e84a27", 17, -4, -1, ["Laborism", "Social democracy", "Developmentalism", "Nationalism", "Welfare state"]],
      ["Brazilian Socialist Party", "PSB", "#f6a21e", 14, -4, -2, ["Social democracy", "Progressivism", "Developmentalism", "Centre-left politics", "Welfare state"]],
      ["Brazilian Social Democracy Party", "PSDB", "#0080c8", 13, 3, 0, ["Social democracy", "Third Way", "Economic liberalism", "Centrism", "Liberalism"]],
      ["Socialism and Liberty Party", "PSOL", "#ffcc00", 12, -8, -6, ["Democratic socialism", "Anti-capitalism", "Feminism", "Anti-neoliberalism", "Eco-socialism"]],
      ["Podemos", "POD", "#2db34a", 12, 3, 3, ["Centrism", "Populism", "Liberal conservatism", "Direct democracy", "Anti-establishment"]],
      ["Avante", "AVANTE", "#e57a2b", 7, 0, 2, ["Centrism", "Populism", "Big tent", "Pragmatism", "Social conservatism"]],
      ["Social Christian Party", "PSC", "#39a845", 6, 4, 7, ["Christian democracy", "Social conservatism", "Evangelicalism", "Anti-abortion", "Conservatism"]],
      ["Communist Party of Brazil", "PCdoB", "#a5061c", 6, -8, 0, ["Communism", "Marxism-Leninism", "Developmentalism", "Anti-imperialism", "Left-wing nationalism"]],
      ["Green Party", "PV", "#2e8b57", 6, -3, -5, ["Green politics", "Environmentalism", "Progressivism", "Sustainable development", "Social liberalism"]],
      ["Cidadania", "CID", "#ed1c86", 5, 1, -2, ["Social liberalism", "Centrism", "Progressivism", "Pro-Europeanism", "Liberalism"]],
      ["Patriota", "PATRI", "#00843d", 4, 5, 8, ["Right-wing populism", "Social conservatism", "Brazilian nationalism", "Anti-communism", "Conservatism"]],
      ["Solidariedade", "SD", "#f58220", 4, -1, 1, ["Laborism", "Trade unionism", "Centrism", "Social democracy", "Pragmatism"]],
      ["Republican Party of the Social Order", "PROS", "#ff8c00", 3, 0, 2, ["Centrism", "Big tent", "Social conservatism", "Pragmatism", "Populism"]],
      ["New Party", "NOVO", "#f37021", 3, 9, 0, ["Classical liberalism", "Libertarianism", "Economic liberalism", "Fiscal conservatism", "Anti-establishment"]],
      ["Sustainability Network", "REDE", "#00a19a", 2, -3, -5, ["Green politics", "Sustainable development", "Environmentalism", "Progressivism", "Social liberalism"]],
      ["Brazilian Labour Party", "PTB", "#0f4c81", 1, 3, 7, ["Social conservatism", "Right-wing populism", "Conservatism", "Laborism", "Anti-communism"]],
    ])),
  // ── Historical ─────────────────────────────────────────────
  t("historical", "de-1933", "German Reich", "Reichstag · March 1933 election", () =>
    b({ name: "Reichstag", country: "German Reich", totalSeats: 647, shape: "hemicycle", government: ["NSDAP", "KSWR"], governmentName: "Hitler cabinet" }, [
      ["Communist Party of Germany", "KPD", "#8b0000", 81, -10, 7, ["Communism", "Marxism-Leninism", "Stalinism", "Revolutionary socialism", "Anti-fascism"]],
      ["Social Democratic Party", "SPD", "#e3000f", 120, -5, -2, ["Social democracy", "Marxism", "Parliamentarism", "Republicanism", "Trade unionism"]],
      ["German State Party", "DStP", "#d4b643", 5, 2, -2, ["Liberalism", "Social liberalism", "Republicanism", "Parliamentarism", "Constitutionalism"]],
      ["Christian Social People's Service", "CSVD", "#f2a33a", 4, 2, 6, ["Protestant politics", "Christian democracy", "Social conservatism", "Conservatism", "Anti-socialism"]],
      ["Centre Party", "Z", "#000000", 73, 0, 4, ["Political Catholicism", "Christian democracy", "Social conservatism", "Federalism", "Centrism"]],
      ["Bavarian People's Party", "BVP", "#5ab4e5", 19, 2, 5, ["Political Catholicism", "Bavarian regionalism", "Federalism", "Conservatism", "Monarchism"]],
      ["German People's Party", "DVP", "#d6a92b", 2, 5, 3, ["National liberalism", "Economic liberalism", "Conservatism", "Monarchism", "Anti-socialism"]],
      ["German Farmers' Party", "DBP", "#3a7d44", 2, 2, 3, ["Agrarianism", "Conservatism", "Federalism", "Regionalism", "Protectionism"]],
      ["Agricultural League", "LB", "#6a9f3f", 1, 3, 5, ["Agrarianism", "Conservatism", "Protectionism", "Monarchism", "Anti-socialism"]],
      ["Combat Front Black-White-Red", "KSWR", "#3f4a5a", 52, 5, 8, ["National conservatism", "Monarchism", "Authoritarian conservatism", "Militarism", "Anti-communism"]],
      ["National Socialist German Workers' Party", "NSDAP", "#6b4a2b", 288, 3, 10, ["Nazism", "Fascism", "Antisemitism", "Ultranationalism", "Totalitarianism"]],
    ])),
  t("historical", "de-1949", "West Germany", "Bundestag · 1949 election", () =>
    b({ name: "Bundestag", country: "West Germany", totalSeats: 402, shape: "hemicycle", government: ["CDU", "CSU", "FDP", "DP"], governmentName: "First Adenauer cabinet",
      posts: [{ title: "Chancellor", party: "CDU", holder: "Konrad Adenauer", group: "head" }, { title: "Vice-Chancellor", party: "FDP", holder: "Franz Blücher", group: "head" }],
      blocs: [{ name: "CDU/CSU", color: "#151518", members: ["CDU", "CSU"], leader: "CDU", ideologies: ["Christian democracy", "Social market economy", "Conservatism", "Atlanticism", "Anti-communism"] }] }, [
      ["Communist Party of Germany", "KPD", "#8b0000", 15, -10, 6, ["Communism", "Marxism-Leninism", "Stalinism", "Anti-fascism", "German reunification"]],
      ["Social Democratic Party", "SPD", "#e3000f", 131, -5, -1, ["Social democracy", "Democratic socialism", "German reunification", "Trade unionism", "Anti-communism"]],
      ["South Schleswig Voters' Association", "SSW", "#003f87", 1, -1, 0, ["Minority rights", "Regionalism", "Danish minority interests", "Social liberalism", "Federalism"]],
      ["Economic Reconstruction Union", "WAV", "#c27a2c", 12, 1, 3, ["Populism", "Middle-class politics", "Regionalism", "Bavarian regionalism", "Anti-establishment"]],
      ["Centre Party", "Z", "#222222", 10, 0, 4, ["Political Catholicism", "Christian democracy", "Social conservatism", "Federalism", "Centrism"]],
      ["Christian Democratic Union", "CDU", "#151518", 115, 3, 4, ["Christian democracy", "Social market economy", "Conservatism", "Atlanticism", "Anti-communism"]],
      ["Christian Social Union", "CSU", "#0080c8", 24, 3, 6, ["Christian democracy", "Bavarian regionalism", "Social conservatism", "Federalism", "Conservatism"]],
      ["Free Democratic Party", "FDP", "#ffd600", 52, 6, 1, ["Liberalism", "Classical liberalism", "National liberalism", "Economic liberalism", "Secularism"]],
      ["Bavaria Party", "BP", "#5ab4e5", 17, 2, 5, ["Bavarian regionalism", "Separatism", "Federalism", "Conservatism", "Monarchism"]],
      ["German Party", "DP", "#d9a21b", 17, 4, 7, ["National conservatism", "Federalism", "Regionalism", "Conservatism", "Anti-communism"]],
      ["German Conservative Party – German Right Party", "DKP-DRP", "#3f4a5a", 5, 4, 9, ["National conservatism", "Ultranationalism", "Revanchism", "Monarchism", "Anti-communism"]],
      ["Independent members", "IND", "#9a9a9a", 3, 0, 0, ["Independent politics", "Localism", "Centrism", "Pragmatism", "Anti-establishment"]],
    ])),
  t("historical", "jp-1993", "Japan", "House of Representatives · 1993 election", () =>
    b({ name: "House of Representatives", country: "Japan", totalSeats: 511, shape: "hemicycle", government: ["JSP", "JRP", "KMT", "JNP", "DSP", "NPS", "SDF"], governmentName: "Hosokawa cabinet",
      posts: [{ title: "Prime Minister", party: "JNP", holder: "Morihiro Hosokawa", group: "head" }, { title: "Deputy Prime Minister", party: "JRP", holder: "Tsutomu Hata", group: "head" }] }, [
      ["Japanese Communist Party", "JCP", "#db001c", 15, -9, -2, ["Communism", "Marxism", "Pacifism", "Anti-imperialism", "Anti-militarism"]],
      ["Japan Socialist Party", "JSP", "#e5547c", 70, -6, -3, ["Democratic socialism", "Pacifism", "Social democracy", "Trade unionism", "Anti-militarism"]],
      ["Socialist Democratic Federation", "SDF", "#f48fb1", 4, -3, -3, ["Social democracy", "Progressivism", "Reformism", "Pacifism", "Welfare state"]],
      ["Democratic Socialist Party", "DSP", "#3a7dc9", 15, -1, 1, ["Social democracy", "Anti-communism", "Trade unionism", "Centrism", "Reformism"]],
      ["Komeito", "KMT", "#f39800", 51, 0, 2, ["Buddhist politics", "Humanism", "Pacifism", "Welfare state", "Centrism"]],
      ["New Party Sakigake", "NPS", "#2e8b57", 13, 1, -1, ["Reformism", "Environmentalism", "Liberalism", "Centrism", "Anti-corruption"]],
      ["Japan New Party", "JNP", "#4db6ac", 35, 2, -1, ["Reformism", "Liberalism", "Decentralization", "Anti-corruption", "Centrism"]],
      ["Japan Renewal Party", "JRP", "#1565c0", 55, 4, 2, ["Reformism", "Neoliberalism", "Conservatism", "Electoral reform", "Liberal conservatism"]],
      ["Liberal Democratic Party", "LDP", "#3ca324", 223, 5, 5, ["Conservatism", "Liberal conservatism", "Japanese nationalism", "Developmentalism", "Big tent"]],
      ["Independent members", "IND", "#9a9a9a", 30, 2, 2, ["Independent politics", "Localism", "Conservatism", "Pragmatism", "Centrism"]],
    ])),
  // ── Fictional & what if ────────────────────────────────────
  t("fictional", "fictional-malenyev", "Malenyevist Republic", "Supreme Soviet of Novaya Zemlya · invented post-revolutionary state", () =>
    b({ name: "Supreme Soviet", country: "Malenyevist Republic", totalSeats: 350, shape: "hemicycle", system: "one-party-state", government: ["MPU", "SOL", "AGR"],
      blocs: [{ name: "Patriotic Front of the Revolution", color: "#a3121b", members: ["MPU", "SOL", "AGR", "YTH"], leader: "MPU", minors: ["YTH"], ideologies: ["Malenyevism", "Sollism", "Patriotic socialism", "State socialism", "Anti-imperialism"] }] }, [
      ["Malenyevist Party of Unity", "MPU", "#a3121b", 180, -8, 8, ["Malenyevism", "Marxism-Leninism", "Patriotic socialism", "Personality cult", "Central planning"]],
      ["Sollist Workers' League", "SOL", "#d84a3a", 60, -7, 3, ["Sollism", "Trade unionism", "Workers' self-management", "Left-wing nationalism", "Industrial democracy"]],
      ["Agrarian Union of the North", "AGR", "#7a9a3a", 40, -5, 4, ["Agrarian socialism", "Cooperativism", "Food sovereignty", "Ruralism", "Patriotic socialism"]],
      ["Revolutionary Youth Union", "YTH", "#e57f5b", 20, -8, 6, ["Malenyevism", "Vanguardism", "Militarism", "Revolutionary socialism", "Anti-imperialism"]],
      ["Maldrossi Circle", "MAL", "#5b3b7a", 30, -9, 9, ["Maldrossi Thought", "Totalism", "Hardline communism", "Centralism", "Militarism"]],
      ["Reform Socialist Deputies", "RSD", "#e3a33b", 20, -4, -3, ["Market socialism", "Democratic socialism", "Reformism", "Glasnost", "Decentralization"]],
    ])),
  t("fictional", "fictional-archipelago", "Archipelago Commonwealth", "General Council · invented island federation", () =>
    b({ name: "General Council", country: "Archipelago Commonwealth", totalSeats: 120, shape: "horseshoe", government: ["ISL", "GRN", "FSH"],
      blocs: [{ name: "Tide Coalition", color: "#2a9d8f", members: ["ISL", "GRN", "FSH"], leader: "ISL", ideologies: ["Federalism", "Environmentalism", "Social democracy", "Regionalism", "Localism"] }] }, [
      ["Islanders' Federal Party", "ISL", "#2a9d8f", 38, -2, -1, ["Federalism", "Social democracy", "Regionalism", "Localism", "Pro-Europeanism"]],
      ["Ocean Greens", "GRN", "#43aa8b", 18, -5, -6, ["Green politics", "Environmentalism", "Eco-socialism", "Participatory democracy", "Pacifism"]],
      ["Fishers' and Sailors' League", "FSH", "#277da1", 12, -3, 3, ["Agrarianism", "Trade unionism", "Food sovereignty", "Localism", "Protectionism"]],
      ["Mainland Unity", "MU", "#e76f51", 30, 5, 6, ["Unionism", "National conservatism", "Centralism", "Economic liberalism", "Social conservatism"]],
      ["Free Port Liberals", "FPL", "#f4a261", 14, 8, -3, ["Classical liberalism", "Free trade", "Economic liberalism", "Civil libertarianism", "Federalism"]],
      ["Northern Isles Independence", "NII", "#264653", 8, -1, 0, ["Separatism", "Regionalism", "Left-wing nationalism", "Self-determination", "Social democracy"]],
    ])),
  t("fictional", "whatif-spain-1940", "Spain: the Republic survives", "Cortes · what if the Republic won the Civil War (1940)", () =>
    b({ name: "Cortes Generales", country: "Spanish Republic", totalSeats: 473, shape: "hemicycle", government: ["PSOE", "IR", "PCE", "ERC", "UR"],
      blocs: [{ name: "Popular Front", color: "#c62828", members: ["PSOE", "IR", "PCE", "ERC", "UR", "POUM"], leader: "PSOE", minors: ["POUM"], ideologies: ["Anti-fascism", "Republicanism", "Social democracy", "Popular frontism", "Secularism"] }] }, [
      ["Spanish Socialist Workers' Party", "PSOE", "#e3000f", 120, -6, -2, ["Social democracy", "Marxism", "Republicanism", "Trade unionism", "Anti-fascism"]],
      ["Communist Party of Spain", "PCE", "#8b0000", 70, -9, 6, ["Communism", "Marxism-Leninism", "Stalinism", "Popular frontism", "Anti-fascism"]],
      ["Republican Left", "IR", "#6a1b9a", 75, -2, -3, ["Left-wing republicanism", "Secularism", "Social liberalism", "Progressivism", "Anti-clericalism"]],
      ["Republican Union", "UR", "#8e44ad", 30, 0, -1, ["Republicanism", "Liberalism", "Secularism", "Centrism", "Constitutionalism"]],
      ["Republican Left of Catalonia", "ERC", "#ffb232", 35, -3, -3, ["Catalan nationalism", "Left-wing republicanism", "Social democracy", "Federalism", "Secularism"]],
      ["Workers' Party of Marxist Unification", "POUM", "#b71c1c", 18, -9, -4, ["Anti-Stalinism", "Revolutionary socialism", "Marxism", "Workers' self-management", "Internationalism"]],
      ["Syndicalist Party", "PS", "#3a3a3a", 15, -9, -7, ["Anarcho-syndicalism", "Libertarian socialism", "Trade unionism", "Direct democracy", "Anti-militarism"]],
      ["Basque Nationalist Party", "EAJ-PNV", "#1b7f3b", 20, 2, 4, ["Basque nationalism", "Christian democracy", "Federalism", "Political Catholicism", "Regionalism"]],
      ["Republican Democratic Right", "DRR", "#1f4e8c", 50, 4, 5, ["Liberal conservatism", "Christian democracy", "Republicanism", "Social conservatism", "Constitutionalism"]],
      ["Radical Republican Party", "PRR", "#f3c623", 40, 3, 2, ["Radicalism", "Republicanism", "Centrism", "Liberalism", "Secularism"]],
    ])),
];
