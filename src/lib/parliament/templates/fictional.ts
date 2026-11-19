import { arcadiaPreset } from "../presets";
import { buildChamber as b, type Template } from "./build";

const t = (id: string, title: string, subtitle: string, make: Template["make"]): Template => ({
  id,
  category: "fictional",
  title,
  subtitle,
  make,
});

// Fictional positions are interpretive estimates; what-if seat counts are illustrative.
export const FICTIONAL: Template[] = [
  t("fictional-arcadia", "Republic of Arcadia", "National Assembly · the default example", arcadiaPreset),
  t("fictional-sordland-1953", "Sordland", "Grand National Assembly · Suzerain (1953)", () =>
    b({ name: "Grand National Assembly", country: "Republic of Sordland", totalSeats: 250, shape: "hemicycle", threshold: 10, government: ["USP"] }, [
      ["United Sordland Party", "USP", "#b99b43", 130, -1, 5, ["Big tent", "Conservatism", "Nationalism"]],
      ["People's Freedom and Justice Party", "PFJP", "#d94343", 70, 1, -4, ["Liberalism", "Social democracy"]],
      ["National Front Party", "NFP", "#65402c", 40, 2, 9, ["Nationalism", "National conservatism"]],
      ["Independents", "Ind", "#999999", 10, -5, -2, ["Minority rights", "Socialism"]],
    ])),
  t("fictional-rizia-1950", "Rizia", "House of Delegates · Suzerain (1950)", () =>
    b({ name: "House of Delegates", country: "Kingdom of Rizia", totalSeats: 70, shape: "horseshoe", government: ["RNC"] }, [
      ["Rizian National Coalition", "RNC", "#28569a", 44, 5, 7, ["Conservatism", "Monarchism"]],
      ["Rizian People's Party", "RPP", "#e6be36", 26, -2, -3, ["Liberalism", "Social democracy"]],
    ])),
  t("fictional-uob-1936", "Union of Britain", "Congress of Trade Unions · Kaiserreich-inspired (1936)", () =>
    b({ name: "Congress of Trade Unions", country: "Union of Britain", totalSeats: 300, shape: "classroom", government: ["FED", "AUT"] }, [
      ["Autonomists", "AUT", "#db7659", 75, -8, -7, ["Libertarian socialism", "Federalism"]],
      ["Federationists", "FED", "#c73535", 140, -8, -3, ["Syndicalism", "Socialism"]],
      ["Maximists", "MAX", "#762c37", 85, -9, 9, ["Revolutionary socialism", "National communism"]],
    ])),
  t("fictional-galactic-senate", "Galactic Republic", "Galactic Senate · Star Wars, secession crisis", () =>
    b({ name: "Galactic Senate", country: "Galactic Republic", totalSeats: 1000, shape: "circle", government: ["LOY"] }, [
      ["Loyalist Committee and allies", "LOY", "#497dc4", 460, 0, 3, ["Liberal democracy", "Big tent"]],
      ["Separatist sympathizers", "SEP", "#b64c43", 280, 5, 4, ["Regionalism", "Nationalism"]],
      ["Corporate delegations", "COR", "#bf9b45", 120, 9, 5, ["Neoliberalism", "Technocracy"]],
      ["Non-aligned planetary delegations", "NON", "#8e8e9c", 140, 0, -2, ["Localism", "Neutralism"]],
    ])),
  t("fictional-corporatist-state", "Corporate Republic", "Chamber of Corporations · corporatist example", () => {
    const p = b({ name: "Chamber of Corporations", country: "Corporate Republic of Valdoria", totalSeats: 400, shape: "corporatist", government: ["NRP"] }, [
      ["Workers' Socialist Party", "WSP", "#c1121f", 40, -7, 1, ["Socialism", "Labourism"]],
      ["Labour Federation", "LF", "#f46036", 70, -4, 2, ["Syndicalism", "Social democracy"]],
      ["National Renewal Party", "NRP", "#1d3557", 230, 1, 7, ["Corporatism", "National conservatism"]],
      ["Commerce League", "CL", "#7f5539", 60, 6, 3, ["Fiscal conservatism", "Corporatism"]],
    ]);
    const id = (abbr: string) => p.parties.find((x) => x.abbreviation === abbr)?.id ?? "";
    p.corporate = {
      unions: { label: "Unions", seats: 120, affiliations: { [id("WSP")]: 25, [id("LF")]: 55, [id("NRP")]: 30 } },
      employers: { label: "Employers", seats: 100, affiliations: { [id("NRP")]: 60, [id("CL")]: 30 } },
    };
    return p;
  }),
  t("fictional-citadel-council", "Citadel Space", "Citadel Council · Mass Effect, 2183", () =>
    b({ name: "Citadel Council", country: "Citadel Space", totalSeats: 3, shape: "circle" }, [
      ["Asari councillor", "ASA", "#7355b5", 1, -1, -3, ["Liberal internationalism", "Centrism"]],
      ["Salarian councillor", "SAL", "#6f9956", 1, 2, 4, ["Technocracy"]],
      ["Turian councillor", "TUR", "#557690", 1, 1, 6, ["Conservatism"]],
    ])),
  t("whatif-weimar-united-front", "Germany", "What if · SPD–KPD united front, November 1932", () =>
    b({ name: "Reichstag", country: "German Republic", totalSeats: 584, shape: "hemicycle" }, [
      ["SPD–KPD United Front", "UF", "#c52939", 221, -8, 0, ["Social democracy", "Communism", "Anti-fascism"]],
      ["Centre Party", "Z", "#b6924d", 70, 1, 4, ["Christian democracy"]],
      ["Bavarian People's Party", "BVP", "#6191c4", 20, 3, 5, ["Christian democracy", "Regionalism"]],
      ["German National People's Party", "DNVP", "#34445b", 52, 5, 8, ["National conservatism", "Monarchism"]],
      ["National Socialist German Workers' Party", "NSDAP", "#74442c", 196, 2, 10, ["Fascism", "Nationalism"]],
      ["Other parliamentary parties", "OTH", "#999999", 25, 3, 1, ["Big tent"]],
    ])),
  t("whatif-uk-pr-2024", "United Kingdom", "What if · 2024 votes under nationwide proportional representation", () =>
    b({ name: "House of Commons", country: "United Kingdom", totalSeats: 650, shape: "westminster", threshold: 0, government: ["Lab", "LD", "Grn"] }, [
      ["Labour Party", "Lab", "#e4003b", 219, -3, 0, ["Social democracy", "Third Way"], { votes: 33.7 }],
      ["Conservative Party", "Con", "#0087dc", 154, 5, 4.5, ["Conservatism"], { votes: 23.7 }],
      ["Reform UK", "Ref", "#12b6cf", 93, 5, 7.5, ["Right-wing populism", "Euroscepticism"], { votes: 14.29 }],
      ["Liberal Democrats", "LD", "#faa61a", 79, 0, -4, ["Liberalism", "Pro-Europeanism"], { votes: 12.22 }],
      ["Green Party of England and Wales", "Grn", "#02a95b", 42, -6, -5, ["Green politics"], { votes: 6.4 }],
      ["Scottish National Party", "SNP", "#fdf38e", 16, -3, -3, ["Social democracy", "Civic nationalism"], { votes: 2.52 }],
      ["Sinn Féin", "SF", "#326760", 5, -5, 0, ["Irish republicanism"], { votes: 0.73 }],
      ["Workers Party of Britain", "WPB", "#b31b25", 5, -7, 4, ["Socialism"], { votes: 0.73 }],
      ["Plaid Cymru", "PC", "#005b54", 4, -4, -3, ["Social democracy", "Regionalism"], { votes: 0.68 }],
      ["Democratic Unionist Party", "DUP", "#d46a4c", 4, 2, 8, ["Unionism", "Social conservatism"], { votes: 0.6 }],
      ["Alliance Party", "APNI", "#f6cb2f", 3, 0, -3, ["Liberalism", "Non-sectarianism"], { votes: 0.41 }],
      ["Ulster Unionist Party", "UUP", "#48a5ee", 2, 3, 4, ["Unionism", "Conservatism"], { votes: 0.33 }],
      ["Scottish Green Party", "SGP", "#63a74d", 2, -6, -5, ["Green politics"], { votes: 0.32 }],
      ["Social Democratic and Labour Party", "SDLP", "#2aa82c", 2, -3, -1, ["Social democracy"], { votes: 0.3 }],
      ["Traditional Unionist Voice", "TUV", "#0c3a6a", 1, 3, 8, ["Unionism"], { votes: 0.17 }],
      ["Other parties, independents and Speaker", "OTH", "#999999", 19, -1, 0, ["Big tent"], { votes: 2.9 }],
    ])),
  t("whatif-us-house-pr-2024", "United States", "What if · 2024 House votes, two-party national PR", () =>
    b({ name: "House of Representatives", country: "United States of America", totalSeats: 435, shape: "hemicycle", government: ["GOP"] }, [
      ["Democratic Party", "Dem", "#3333ff", 212, -2.5, -2, ["Modern liberalism", "Progressivism"]],
      ["Republican Party", "GOP", "#e81b23", 223, 6, 6, ["Conservatism", "Right-wing populism"]],
    ])),
  t("whatif-europe-socialist-majority", "European Union", "What if · Socialist majority in the European Parliament", () =>
    b({ name: "European Parliament", country: "European Union", totalSeats: 720, shape: "hemicycle", government: ["S&D", "LEFT"] }, [
      ["The Left", "LEFT", "#a52342", 145, -8, -4, ["Democratic socialism", "Eco-socialism"]],
      ["Socialists and Democrats", "S&D", "#e74046", 230, -4.5, -2, ["Social democracy", "Pro-Europeanism"]],
      ["Greens/European Free Alliance", "G/EFA", "#429b42", 80, -4, -5, ["Green politics", "Regionalism"]],
      ["Renew Europe", "RE", "#e5bd25", 70, 3, -3, ["Liberalism", "European federalism"]],
      ["European People's Party", "EPP", "#2581c4", 130, 4, 3, ["Christian democracy"]],
      ["Conservative and nationalist groups", "RIGHT", "#34436d", 65, 4, 7, ["National conservatism", "Euroscepticism"]],
    ])),
  t("whatif-russia-constituent-1917", "Russia", "What if · The Constituent Assembly survives, SR government", () =>
    b({ name: "Constituent Assembly", country: "Russian Democratic Federative Republic", totalSeats: 700, shape: "classroom", government: ["SR", "USR"] }, [
      ["Socialist Revolutionary Party", "SR", "#d67838", 300, -7, -2, ["Agrarian socialism", "Democratic socialism"]],
      ["Ukrainian Socialist Revolutionaries", "USR", "#e5b840", 80, -7, -3, ["Agrarian socialism", "Federalism"]],
      ["Bolsheviks", "BOL", "#b8202e", 170, -9.5, 7, ["Leninism", "Communism"]],
      ["Mensheviks", "MEN", "#d77991", 25, -6, -2, ["Marxism", "Social democracy"]],
      ["Constitutional Democrats", "KAD", "#5187c3", 35, 3, -2, ["Liberalism"]],
      ["Regional and minority lists", "REG", "#6a9c75", 90, -2, -3, ["Federalism", "Minority rights"]],
    ])),
  t("whatif-sweden-no-sd-2022", "Sweden", "What if · 2022 Riksdag without the Sweden Democrats", () =>
    b({ name: "Riksdag", country: "Kingdom of Sweden", totalSeats: 349, shape: "hemicycle", government: ["S", "MP", "C"] }, [
      ["Left Party", "V", "#af0000", 30, -7.5, -3, ["Socialism", "Feminism"]],
      ["Social Democrats", "S", "#e8112d", 135, -4, -1, ["Social democracy", "Nordic model"]],
      ["Green Party", "MP", "#83cf39", 23, -4, -5.5, ["Green politics"]],
      ["Centre Party", "C", "#009933", 30, 3, -4, ["Liberalism", "Agrarianism"]],
      ["Liberals", "L", "#006ab3", 20, 3.5, -1, ["Liberalism"]],
      ["Moderate Party", "M", "#52bdec", 87, 5.5, 2.5, ["Liberal conservatism"]],
      ["Christian Democrats", "KD", "#000077", 24, 4, 4.5, ["Christian democracy"]],
    ])),
  t("whatif-scandinavia-united", "Scandinavian Federation", "What if · Denmark, Norway and Sweden share a parliament", () =>
    b({ name: "Federal Scandinavian Assembly", country: "Scandinavian Federation", totalSeats: 400, shape: "horseshoe", government: ["SD", "GRN", "CL"] }, [
      ["Nordic Socialist Alliance", "NSA", "#a92842", 40, -7, -4, ["Democratic socialism", "Feminism"]],
      ["Scandinavian Social Democrats", "SD", "#df3847", 130, -4, -1.5, ["Social democracy", "Nordic model"]],
      ["Green Federation", "GRN", "#539a46", 40, -4, -5, ["Green politics"]],
      ["Centre and Liberal Union", "CL", "#e4b13f", 55, 3, -3, ["Liberalism", "Agrarianism"]],
      ["Conservative Union", "CU", "#3276ad", 90, 5, 3, ["Liberal conservatism"]],
      ["Nordic Sovereignty Alliance", "NS", "#273f6b", 45, 2, 7, ["National conservatism", "Euroscepticism"]],
    ])),
  t("whatif-us-union-congress-1861", "United States", "What if · 1861 Union-state House, abolitionist realignment", () =>
    b({ name: "House of Representatives", country: "United States of America", totalSeats: 180, shape: "horseshoe", government: ["REP"] }, [
      ["Republican Party", "REP", "#b93b42", 115, 2, -2, ["Republicanism", "Protectionism"]],
      ["Unionist Democrats", "DEM", "#3c69a5", 40, 1, 4, ["Conservatism", "Agrarianism"]],
      ["Constitutional Unionists", "CU", "#c19b47", 25, 3, 3, ["Conservatism", "Unionism"]],
    ])),
  t("whatif-kurdish-confederation", "Democratic Confederation of Kurdistan", "What if · A confederal peoples' assembly", () =>
    b({ name: "Confederal Peoples' Council", country: "Democratic Confederation of Kurdistan", totalSeats: 200, shape: "circle", government: ["DC", "WOM", "ECO"] }, [
      ["Democratic Confederalist Movement", "DC", "#d5b62d", 75, -7, -7, ["Democratic confederalism", "Social ecology"]],
      ["Women's Autonomous Councils", "WOM", "#9555b4", 40, -7, -8, ["Jineology", "Feminism"]],
      ["Ecology and Commune Delegates", "ECO", "#548f45", 25, -7, -8, ["Communalism", "Social ecology"]],
      ["Pluralist Communities Forum", "PCF", "#5d9daa", 35, -2, -4, ["Minority rights", "Non-sectarianism"]],
      ["Local Enterprise and Agrarian List", "LEA", "#bd8d45", 25, 2, 1, ["Agrarianism", "Localism"]],
    ])),
  t("whatif-pan-african-federation", "African Federation", "What if · An elected, sovereign Pan-African Parliament", () =>
    b({ name: "Pan-African Parliament", country: "African Federation", totalSeats: 600, shape: "circle", government: ["LAB", "AGR", "GRN"] }, [
      ["African Labour and Socialist Alliance", "LAB", "#cc3d46", 190, -6, -2, ["Democratic socialism", "Anti-imperialism"]],
      ["Agrarian and Cooperative Union", "AGR", "#b79942", 105, -3, 1, ["Agrarianism", "Cooperativism"]],
      ["African Green Movement", "GRN", "#438e54", 50, -4, -4, ["Green politics", "Climate justice"]],
      ["Liberal Federal Alliance", "LFA", "#e4b941", 100, 3, -3, ["Liberalism", "Federalism"]],
      ["Democratic Conservative Union", "DCU", "#3e69a1", 100, 4, 5, ["Conservatism", "Christian democracy"]],
      ["Regional Autonomy Forum", "RAF", "#9379a7", 55, 0, -2, ["Regionalism", "Minority rights"]],
    ])),
  t("whatif-yugoslavia-2020", "Yugoslavia", "What if · The federation survives into 2020", () =>
    b({ name: "Federal Assembly", country: "Federal Republic of Yugoslavia", totalSeats: 300, shape: "hemicycle", government: ["SD", "LIB", "GRN", "REG"] }, [
      ["League of Democratic Socialists", "LDS", "#b82e42", 55, -7, -2, ["Democratic socialism", "Market socialism"]],
      ["Federal Social Democratic Alliance", "SD", "#df5260", 85, -4, -2, ["Social democracy", "Federalism"]],
      ["Green and Civic Forum", "GRN", "#589d50", 25, -4, -5, ["Green politics", "Civic nationalism"]],
      ["Liberal Reform Union", "LIB", "#e2b33e", 45, 4, -3, ["Liberalism", "Pro-Europeanism"]],
      ["Christian and Conservative Alliance", "CCA", "#3c72ac", 45, 4, 4, ["Christian democracy", "Conservatism"]],
      ["Republican Sovereignty Bloc", "RSB", "#78604c", 30, 1, 7, ["Ethnic nationalism", "Social conservatism"]],
      ["Regional and Minority Council", "REG", "#8d72ad", 15, -1, -3, ["Regionalism", "Minority rights"]],
    ])),
  t("whatif-ussr-multiparty-1991", "Soviet Union", "What if · A multiparty Union election in 1991", () =>
    b({ name: "Union Assembly", country: "Union of Sovereign Soviet Republics", totalSeats: 600, shape: "classroom", government: ["REF", "SD", "AGR"] }, [
      ["Orthodox Communist Bloc", "OCB", "#922936", 140, -9.5, 8, ["Marxism–Leninism", "Soviet patriotism"]],
      ["Reform Communist Platform", "REF", "#d44245", 170, -6, 0, ["Market socialism", "Reformism"]],
      ["Social Democratic Union", "SD", "#dd7b83", 95, -4, -3, ["Social democracy", "Federalism"]],
      ["Democratic Liberal Alliance", "DLA", "#4f88bd", 100, 6, -4, ["Liberalism", "Liberal democracy"]],
      ["Agrarian Cooperative Union", "AGR", "#b09a40", 40, -4, 2, ["Agrarian socialism", "Cooperativism"]],
      ["Republics' Sovereignty Forum", "RSF", "#6f9c76", 55, 0, -2, ["Regionalism", "Federalism"]],
    ])),
  t("whatif-france-exile-1936", "France in Exile", "What if · An elected republican assembly in Algiers, 1936", () =>
    b({ name: "National Assembly in Exile", country: "French Republic in Exile", totalSeats: 240, shape: "horseshoe", government: ["RAD", "DR", "SOC"] }, [
      ["Republican Socialist Union", "SOC", "#d86068", 45, -4, -2, ["Social democracy", "Republicanism"]],
      ["Radical Republican Party", "RAD", "#b979aa", 65, -1, -2, ["Radicalism", "Liberalism"]],
      ["Democratic Republican Alliance", "DR", "#d6ab4f", 55, 4, 1, ["Conservative liberalism", "Republicanism"]],
      ["Catholic Republican Federation", "CRF", "#4779af", 40, 4, 5, ["Christian democracy", "Conservatism"]],
      ["Royalist National Union", "RNU", "#354c70", 35, 4, 8, ["Monarchism", "Nationalism"]],
    ])),
  t("whatif-germany-democratic-1936", "Germany", "What if · A democratic Reichstag survives into 1936", () =>
    b({ name: "Reichstag", country: "German Republic", totalSeats: 600, shape: "hemicycle", government: ["SPD", "Z", "DDP"] }, [
      ["Communist Party of Germany", "KPD", "#a92631", 90, -9, 6, ["Communism", "Marxism–Leninism"]],
      ["Social Democratic Party", "SPD", "#df3044", 190, -5, -2, ["Social democracy", "Anti-fascism"]],
      ["German Democratic Party", "DDP", "#d6b548", 65, 1, -3, ["Social liberalism", "Liberal democracy"]],
      ["Centre Party", "Z", "#8d794e", 80, 1, 4, ["Christian democracy"]],
      ["German People's Party", "DVP", "#df9b38", 65, 5, 2, ["National liberalism"]],
      ["German National People's Party", "DNVP", "#354457", 70, 5, 8, ["National conservatism", "Monarchism"]],
      ["Bavarian People's Party", "BVP", "#5382b5", 25, 3, 5, ["Christian democracy", "Regionalism"]],
      ["Regional and minority lists", "REG", "#929292", 15, 0, -2, ["Minority rights", "Regionalism"]],
    ])),
  t("whatif-iberian-federation", "Iberian Federation", "What if · Spain and Portugal form a democratic federation", () =>
    b({ name: "Federal Congress", country: "Iberian Federation", totalSeats: 500, shape: "hemicycle", government: ["SOC", "LEFT", "GRN", "REG"] }, [
      ["Iberian Socialist Alliance", "SOC", "#df3447", 170, -4, -2, ["Social democracy", "Federalism"]],
      ["United Left of Iberia", "LEFT", "#a12d54", 65, -8, -4, ["Democratic socialism", "Eco-socialism"]],
      ["Green and Animal Rights Alliance", "GRN", "#559b48", 30, -4, -5, ["Green politics", "Animal rights"]],
      ["Liberal Citizens' Union", "LIB", "#e3a33c", 45, 5, -3, ["Liberalism"]],
      ["People's Democratic Federation", "PDF", "#3977b4", 135, 5, 4, ["Christian democracy", "Liberal conservatism"]],
      ["National Sovereignty Bloc", "NSB", "#416337", 35, 4, 8, ["National conservatism"]],
      ["Regional Nations Forum", "REG", "#8c70af", 20, -2, -3, ["Regionalism", "Minority rights"]],
    ])),
  t("fictional-blank", "Blank chamber", "Start from nothing", () =>
    ({ ...b({ name: "New Parliament", country: "Republic of Nowhere", totalSeats: 200, remainder: "vacant" }, []) })),
];
