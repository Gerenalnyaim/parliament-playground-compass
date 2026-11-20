import { buildChamber as b, type Template } from "./build";

const t = (id: string, title: string, subtitle: string, make: Template["make"]): Template => ({
  id,
  category: "historical",
  title,
  subtitle,
  make,
});

// Seat counts are election results; positions and colours are rough estimates.
export const HISTORICAL: Template[] = [
  t("ru-1917", "Russian Republic", "Constituent Assembly · 1917", () =>
    b({ name: "All-Russian Constituent Assembly", country: "Russian Republic", totalSeats: 767, shape: "classroom" }, [
      ["Bolsheviks", "RSDLP(b)", "#b8202e", 183, -9.5, 7, ["Leninism", "Bolshevism"]],
      ["Left Socialist Revolutionaries", "Left SR", "#e0603a", 40, -8, 0, ["Agrarian socialism", "Narodism"]],
      ["Mensheviks", "RSDLP(m)", "#d77991", 17, -6, -2, ["Menshevism", "Marxism"]],
      ["Socialist Revolutionary Party", "SR", "#d67838", 324, -7, -2, ["Agrarian socialism", "Narodism"]],
      ["Ukrainian Socialist Revolutionaries", "UPSR", "#e5b840", 110, -7, -3, ["Agrarian socialism", "Federalism"]],
      ["Constitutional Democratic Party", "Kadets", "#5187c3", 16, 3, -1, ["Liberalism", "Constitutional monarchism"]],
      ["Muslim and minority lists", "MIN", "#4f9d3a", 77, -1, 2, ["Minority rights", "Regionalism"]],
    ])),
  t("de-1919", "Weimar Germany", "National Assembly · 1919", () =>
    b({ name: "National Assembly", country: "German Reich", totalSeats: 423, government: ["SPD", "Z", "DDP"] }, [
      ["Social Democratic Party of Germany", "SPD", "#e3000f", 165, -6, -2, ["Social democracy"]],
      ["Independent Social Democratic Party of Germany", "USPD", "#b22222", 22, -8, -3, ["Democratic socialism", "Anti-militarism"]],
      ["German Democratic Party", "DDP", "#ddaa00", 75, 1, -3, ["Social liberalism", "Republicanism"]],
      ["Centre Party", "Z", "#222222", 91, 0, 5, ["Political Catholicism", "Christian democracy"]],
      ["German People's Party", "DVP", "#e6b800", 19, 6, 4, ["National liberalism", "Conservative liberalism"]],
      ["German National People's Party", "DNVP", "#4169a1", 44, 5, 8, ["National conservatism", "Monarchism"]],
    ])),
  t("de-1932-jul", "Weimar Germany", "Reichstag · July 1932", () =>
    b({ name: "Reichstag", country: "German Reich", totalSeats: 608 }, [
      ["Communist Party of Germany", "KPD", "#8b0000", 89, -9.5, 7, ["Communism", "Stalinism"]],
      ["Social Democratic Party of Germany", "SPD", "#e3000f", 133, -6, -2, ["Social democracy", "Republicanism"]],
      ["German State Party", "DStP", "#ddaa00", 4, 1, -2, ["Social liberalism"]],
      ["Centre Party", "Z", "#222222", 75, 0, 5, ["Political Catholicism"]],
      ["Bavarian People's Party", "BVP", "#6699cc", 22, 2, 6, ["Political Catholicism", "Federalism"]],
      ["German People's Party", "DVP", "#e6b800", 7, 6, 4, ["Conservative liberalism"]],
      ["German National People's Party", "DNVP", "#4169a1", 37, 5, 9, ["National conservatism", "Monarchism"]],
      ["National Socialist German Workers' Party", "NSDAP", "#964b00", 230, 2, 10, ["National socialism", "Ultranationalism"]],
    ])),
  t("de-1932-nov", "Weimar Germany", "Reichstag · November 1932", () =>
    b({ name: "Reichstag", country: "German Reich", totalSeats: 584 }, [
      ["Communist Party of Germany", "KPD", "#8b0000", 100, -9.5, 7, ["Communism", "Stalinism"]],
      ["Social Democratic Party of Germany", "SPD", "#e3000f", 121, -6, -2, ["Social democracy", "Republicanism"]],
      ["German State Party", "DStP", "#ddaa00", 2, 1, -2, ["Social liberalism"]],
      ["Centre Party", "Z", "#222222", 70, 0, 5, ["Political Catholicism"]],
      ["Bavarian People's Party", "BVP", "#6699cc", 20, 2, 6, ["Political Catholicism", "Federalism"]],
      ["German People's Party", "DVP", "#e6b800", 11, 6, 4, ["Conservative liberalism"]],
      ["German National People's Party", "DNVP", "#4169a1", 52, 5, 9, ["National conservatism", "Monarchism"]],
      ["National Socialist German Workers' Party", "NSDAP", "#964b00", 196, 2, 10, ["National socialism", "Ultranationalism"]],
    ])),
  t("uk-1945", "United Kingdom", "House of Commons · 1945", () =>
    b({ name: "House of Commons", country: "United Kingdom", totalSeats: 640, shape: "westminster", government: ["Lab"] }, [
      ["Labour Party", "Lab", "#e4003b", 393, -7, 1, ["Democratic socialism", "Labourism", "Fabianism"]],
      ["Communist Party of Great Britain", "CPGB", "#aa0000", 2, -9, 7, ["Marxism–Leninism"]],
      ["Common Wealth Party", "CW", "#b22222", 1, -7, -3, ["Socialism", "Cooperativism"]],
      ["Liberal Party", "Lib", "#faa61a", 12, 1, -3, ["Liberalism"]],
      ["National Liberal Party", "NLib", "#afeeee", 11, 4, 3, ["Conservative liberalism"]],
      ["Conservative Party", "Con", "#0087dc", 197, 5, 5, ["Conservatism", "Constitutional monarchism"]],
    ])),
  t("uk-1983", "United Kingdom", "House of Commons · 1983", () =>
    b({ name: "House of Commons", country: "United Kingdom", totalSeats: 650, shape: "westminster", government: ["Con"] }, [
      ["Labour Party", "Lab", "#e4003b", 209, -7, -2, ["Democratic socialism", "Labourism"]],
      ["Liberal Party", "Lib", "#faa61a", 17, 0, -4, ["Social liberalism"]],
      ["Social Democratic Party", "SDP", "#ef5b34", 6, -2, -2, ["Social democracy"]],
      ["Conservative Party", "Con", "#0087dc", 397, 8, 5, ["Thatcherism", "Conservatism"]],
      ["Scottish National Party", "SNP", "#fdf38e", 2, -3, -2, ["Social democracy", "Independentism"]],
      ["Plaid Cymru", "PC", "#005b54", 2, -4, -2, ["Social democracy", "Regionalism"]],
      ["Ulster Unionist Party", "UUP", "#48a5ee", 11, 4, 6, ["Unionism", "Conservatism"]],
      ["Democratic Unionist Party", "DUP", "#d46a4c", 3, 3, 9, ["Unionism", "Christian right"]],
    ])),
  t("us-house-1932", "United States", "House of Representatives · 1932", () =>
    b({ name: "House of Representatives", country: "United States of America", totalSeats: 435, government: ["Dem"] }, [
      ["Farmer–Labor Party", "FL", "#66aa44", 5, -6, -1, ["Agrarian socialism", "Progressivism"]],
      ["Democratic Party", "Dem", "#3333ff", 313, -3, 2, ["Big tent", "Progressivism"]],
      ["Republican Party", "GOP", "#e81b23", 117, 6, 3, ["Conservatism", "Protectionism"]],
    ])),
  t("es-1936", "Second Spanish Republic", "Cortes · 1936", () =>
    b({ name: "Cortes Generales", country: "Spanish Republic", totalSeats: 473, government: ["IR", "UR"] }, [
      ["Communist Party of Spain", "PCE", "#b00000", 17, -9.5, 6, ["Marxism–Leninism"]],
      ["Spanish Socialist Workers' Party", "PSOE", "#e30613", 99, -7, -1, ["Socialism", "Marxism"]],
      ["Republican Left", "IR", "#7d3c98", 87, -2, -3, ["Republicanism", "Radicalism"]],
      ["Republican Union", "UR", "#af7ac5", 37, 0, -3, ["Republicanism", "Liberalism"]],
      ["Republican Left of Catalonia", "ERC", "#f5b400", 21, -3, -3, ["Separatism", "Social democracy"]],
      ["Basque Nationalist Party", "PNV", "#00843d", 9, 2, 5, ["Christian democracy", "Regionalism"]],
      ["Spanish Confederation of Autonomous Right-wing Groups", "CEDA", "#2a5caa", 88, 4, 8, ["Political Catholicism", "Corporatism"]],
      ["Agrarian Party", "PA", "#5d8a3a", 11, 3, 6, ["Agrarianism", "Conservatism"]],
      ["Regionalist League", "LR", "#d4ac0d", 12, 4, 4, ["Regionalism", "Conservatism"]],
      ["Spanish Renovation and Traditionalists", "RE-CT", "#1b2631", 25, 4, 9, ["Monarchism", "Carlism"]],
      ["Spanish Falange", "FE", "#111111", 0, 0, 9.5, ["Falangism"]],
    ])),
  t("it-1921", "Kingdom of Italy", "Chamber of Deputies · 1921", () =>
    b({ name: "Chamber of Deputies", country: "Kingdom of Italy", totalSeats: 535 }, [
      ["Italian Communist Party", "PCdI", "#aa0000", 15, -9, 6, ["Communism", "Bordigism"]],
      ["Italian Socialist Party", "PSI", "#e00000", 123, -8, 0, ["Socialism", "Marxism"]],
      ["Italian People's Party", "PPI", "#f0f0f0", 108, -1, 5, ["Political Catholicism", "Christian democracy"]],
      ["Italian Republican Party", "PRI", "#228b22", 6, -2, -3, ["Republicanism", "Radicalism"]],
      ["National Blocs", "BN", "#333366", 105, 5, 7, ["Nationalism", "Conservatism", "Fascism"]],
    ])),
  t("it-1948", "Italy", "Chamber of Deputies · 1948", () =>
    b({ name: "Chamber of Deputies", country: "Italian Republic", totalSeats: 574, government: ["DC", "US", "PRI", "BN"] }, [
      ["Popular Democratic Front", "FDP", "#c00000", 183, -9, 5, ["Communism", "Socialism"]],
      ["Socialist Unity", "US", "#f08080", 33, -4, -2, ["Social democracy", "Democratic socialism"]],
      ["Italian Republican Party", "PRI", "#228b22", 9, 0, -3, ["Republicanism", "Social liberalism"]],
      ["Christian Democracy", "DC", "#8fb8de", 305, 1, 5, ["Christian democracy", "Political Catholicism"]],
      ["National Bloc", "BN", "#2864b4", 19, 6, 3, ["Liberalism", "Conservatism"]],
      ["National Monarchist Party", "PNM", "#00529f", 14, 4, 7, ["Monarchism", "Conservatism"]],
      ["Italian Social Movement", "MSI", "#202020", 6, 2, 9, ["Neo-fascism", "Nationalism"]],
    ])),
  t("it-1976", "Italy", "Chamber of Deputies · 1976", () =>
    b({ name: "Chamber of Deputies", country: "Italian Republic", totalSeats: 630, government: ["DC"] }, [
      ["Proletarian Democracy", "DP", "#990000", 6, -9, -4, ["Revolutionary socialism"]],
      ["Italian Communist Party", "PCI", "#cc0000", 228, -7.5, -1, ["Eurocommunism", "Gramscianism"]],
      ["Italian Socialist Party", "PSI", "#e75480", 57, -6, -2, ["Democratic socialism"]],
      ["Italian Democratic Socialist Party", "PSDI", "#f08080", 15, -3, -1, ["Social democracy"]],
      ["Radical Party", "PR", "#f4d03f", 4, 0, -8, ["Radicalism", "Civil libertarianism"]],
      ["Italian Republican Party", "PRI", "#228b22", 14, 1, -3, ["Republicanism", "Social liberalism"]],
      ["Christian Democracy", "DC", "#8fb8de", 262, 1, 4, ["Christian democracy"]],
      ["Italian Liberal Party", "PLI", "#2864b4", 5, 6, 1, ["Liberalism"]],
      ["Italian Social Movement – National Right", "MSI-DN", "#202020", 35, 3, 9, ["Neo-fascism", "National conservatism"]],
    ])),
  t("fr-1956", "French Fourth Republic", "National Assembly · 1956", () =>
    b({ name: "National Assembly", country: "French Republic", totalSeats: 595, government: ["SFIO", "RAD", "UDSR"] }, [
      ["French Communist Party", "PCF", "#dd0000", 150, -9, 6, ["Marxism–Leninism"]],
      ["French Section of the Workers' International", "SFIO", "#e75480", 95, -6, -1, ["Social democracy", "Socialism"]],
      ["Radical Party", "RAD", "#e1a5cf", 58, 0, -3, ["Radicalism", "Laïcité"]],
      ["Democratic and Socialist Union of the Resistance", "UDSR", "#a64ca6", 16, -1, -1, ["Social liberalism"]],
      ["Popular Republican Movement", "MRP", "#00a6b2", 83, 1, 4, ["Christian democracy", "Pro-Europeanism"]],
      ["National Centre of Independents and Peasants", "CNIP", "#224488", 95, 6, 5, ["Conservatism", "Agrarianism"]],
      ["Union and French Fraternity", "UFF", "#6a4c93", 52, 4, 7, ["Producerism", "Right-wing populism"]],
    ])),
  t("cl-1973", "Chile", "Chamber of Deputies · 1973", () =>
    b({ name: "Chamber of Deputies", country: "Republic of Chile", totalSeats: 150, government: ["PS", "PC", "PR", "MAPU", "IC"] }, [
      ["Socialist Party", "PS", "#e31b23", 28, -8, 1, ["Socialism", "Marxism"]],
      ["Communist Party", "PC", "#aa0000", 25, -9, 6, ["Marxism–Leninism"]],
      ["Radical Party", "PR", "#cc3333", 5, -4, -2, ["Social democracy", "Radicalism"]],
      ["Popular Unitary Action Movement", "MAPU", "#228b22", 2, -8, 0, ["Marxism", "Christian socialism"]],
      ["Christian Left", "IC", "#dd6633", 1, -6, -1, ["Christian socialism"]],
      ["Christian Democratic Party", "PDC", "#0066cc", 50, -1, 4, ["Christian democracy"]],
      ["National Party", "PN", "#003366", 34, 7, 7, ["National conservatism"]],
      ["Radical Left Party", "PIR", "#a64ca6", 3, -1, -1, ["Social democracy"]],
      ["Radical Democracy", "DR", "#aa66aa", 2, 3, 3, ["Conservative liberalism"]],
    ])),
  t("at-1930", "Austria", "National Council · 1930", () =>
    b({ name: "National Council", country: "Republic of Austria", totalSeats: 165, government: ["CS", "NB"] }, [
      ["Social Democratic Workers' Party", "SDAP", "#e3000f", 72, -7, -2, ["Austromarxism", "Democratic socialism"]],
      ["Christian Social Party", "CS", "#222222", 66, 1, 7, ["Political Catholicism", "Social conservatism"]],
      ["National Economic Bloc and Landbund", "NB", "#d4aa00", 19, 4, 6, ["Agrarianism", "Pan-Germanism"]],
      ["Homeland Bloc", "HB", "#446633", 8, 2, 9, ["Austrofascism", "Corporatism"]],
    ])),
  t("cs-1946", "Czechoslovakia", "Constituent National Assembly · 1946", () =>
    b({ name: "Constituent National Assembly", country: "Czechoslovak Republic", totalSeats: 300, government: ["KSC", "KSS", "CSNS", "CSL", "CSSD", "DS", "SP", "SS"] }, [
      ["Communist Party of Czechoslovakia", "KSC", "#cc0000", 93, -9, 7, ["Marxism–Leninism"]],
      ["Communist Party of Slovakia", "KSS", "#aa0000", 21, -9, 7, ["Marxism–Leninism"]],
      ["Czechoslovak Social Democracy", "CSSD", "#e87524", 37, -6, -1, ["Social democracy"]],
      ["Czechoslovak National Socialist Party", "CSNS", "#f0a030", 55, -4, -1, ["Social liberalism", "Civic nationalism"]],
      ["Czechoslovak People's Party", "CSL", "#ffd700", 46, 1, 5, ["Christian democracy"]],
      ["Democratic Party", "DS", "#224488", 43, 2, 4, ["Christian democracy", "Agrarianism"]],
      ["Freedom Party", "SS", "#4488aa", 3, 1, 3, ["Christian democracy"]],
      ["Labour Party", "SP", "#d95f59", 2, -4, -1, ["Social democracy"]],
    ])),
  t("fi-1916", "Finland", "Parliament · 1916", () =>
    b({ name: "Parliament", country: "Grand Duchy of Finland", totalSeats: 200 }, [
      ["Social Democratic Party of Finland", "SDP", "#e11931", 103, -8, -2, ["Socialism", "Marxism"]],
      ["Agrarian League", "ML", "#349a2a", 19, -1, 3, ["Agrarianism"]],
      ["Young Finnish Party", "NSP", "#3377bb", 23, 3, -1, ["Liberalism", "Nationalism"]],
      ["Finnish Party", "SP", "#225588", 33, 3, 6, ["Conservatism", "Nationalism"]],
      ["Swedish People's Party of Finland", "SFP", "#ffdd00", 21, 4, 1, ["Liberalism", "Minority rights"]],
      ["Christian Workers' Union", "SKTL", "#b18040", 1, -3, 5, ["Christian socialism"]],
    ])),
  t("no-1945", "Norway", "Storting · 1945", () =>
    b({ name: "Storting", country: "Kingdom of Norway", totalSeats: 150, government: ["Ap"] }, [
      ["Communist Party of Norway", "NKP", "#aa0000", 11, -9, 6, ["Marxism–Leninism"]],
      ["Labour Party", "Ap", "#e31836", 76, -6, -1, ["Social democracy", "Labourism"]],
      ["Liberal Party", "V", "#008866", 20, 0, -3, ["Social liberalism"]],
      ["Farmers' Party", "Bp", "#00843d", 10, 1, 4, ["Agrarianism"]],
      ["Christian Democratic Party", "KrF", "#f5b324", 8, 0, 6, ["Christian democracy"]],
      ["Conservative Party", "H", "#0077bb", 25, 5, 4, ["Conservatism"]],
    ])),
  t("se-1968", "Sweden", "Second Chamber · 1968", () =>
    b({ name: "Second Chamber", country: "Kingdom of Sweden", totalSeats: 233, government: ["S"] }, [
      ["Left Party – Communists", "VPK", "#aa0000", 3, -9, 2, ["Eurocommunism"]],
      ["Swedish Social Democratic Party", "S", "#e8112d", 125, -5, -1, ["Social democracy", "Nordic model"]],
      ["Centre Party", "C", "#009933", 39, 0, 1, ["Agrarianism", "Liberalism"]],
      ["People's Party", "FP", "#006ab3", 34, 3, -2, ["Social liberalism"]],
      ["Rightist Party", "H", "#225599", 32, 6, 4, ["Conservatism"]],
    ])),
  t("jp-1928", "Japan", "House of Representatives · 1928", () =>
    b({ name: "House of Representatives", country: "Empire of Japan", totalSeats: 466, government: ["Seiyukai"] }, [
      ["Labour-Farmer Party", "RNT", "#b22222", 2, -8, -1, ["Socialism", "Agrarian socialism"]],
      ["Social Democratic Party", "SMT", "#e75480", 4, -5, -1, ["Social democracy"]],
      ["Japan Labour-Farmer Party", "NRNT", "#cc5555", 1, -6, -1, ["Socialism"]],
      ["Constitutional Democratic Party", "Minseito", "#3399cc", 216, 4, 3, ["Liberalism", "Constitutional monarchism"]],
      ["Friends of Constitutional Government", "Seiyukai", "#996633", 217, 3, 6, ["Conservatism", "Nationalism"]],
      ["Reform Club", "Jitsugyo", "#aa9933", 4, 6, 4, ["Conservative liberalism"]],
    ])),
  t("il-1949", "Israel", "Constituent Assembly · 1949", () =>
    b({ name: "Constituent Assembly", country: "State of Israel", totalSeats: 120, government: ["Mapai", "URF", "PP", "SD", "DNL"] }, [
      ["United Workers' Party", "Mapam", "#cc0000", 19, -8, 1, ["Marxism", "Labor Zionism"]],
      ["Communist Party of Israel", "Maki", "#aa0000", 4, -9, 5, ["Communism"]],
      ["Workers' Party of the Land of Israel", "Mapai", "#e34234", 46, -6, 2, ["Social democracy", "Labor Zionism"]],
      ["Progressive Party", "PP", "#ffd700", 5, 0, -2, ["Social liberalism", "Zionism"]],
      ["Sephardim and Oriental Communities", "SD", "#d4aa55", 4, 0, 4, ["Minority rights", "Zionism"]],
      ["Democratic List of Nazareth", "DNL", "#66aa88", 2, -2, 1, ["Minority rights"]],
      ["General Zionists", "GZ", "#3377cc", 7, 6, 2, ["Liberalism", "Zionism"]],
      ["United Religious Front", "URF", "#222266", 16, 0, 8, ["Religious Zionism", "Social conservatism"]],
      ["Herut", "Herut", "#2255aa", 14, 5, 7, ["Revisionist Zionism", "National conservatism"]],
    ])),
  t("in-1952", "India", "Lok Sabha · 1952", () =>
    b({ name: "Lok Sabha", country: "Republic of India", totalSeats: 489, shape: "horseshoe", government: ["INC"] }, [
      ["Communist Party of India", "CPI", "#cc0000", 16, -9, 6, ["Marxism–Leninism"]],
      ["Socialist Party", "SP", "#cc3333", 12, -7, -2, ["Democratic socialism"]],
      ["Peasants and People's Party", "KMPP", "#66aa44", 9, -5, -1, ["Gandhism", "Agrarian socialism"]],
      ["Indian National Congress", "INC", "#19aaed", 364, -4, 0, ["Nehruvian socialism", "Secularism", "Big tent"]],
      ["Scheduled Castes Federation", "SCF", "#2255bb", 2, -4, -3, ["Ambedkarism", "Social justice"]],
      ["Bharatiya Jana Sangh", "BJS", "#ff9933", 3, 3, 7, ["Hindu nationalism"]],
      ["All India Hindu Mahasabha", "HMS", "#ee7700", 4, 3, 8, ["Hindu nationalism", "Social conservatism"]],
      ["All India Ram Rajya Parishad", "RRP", "#dd6600", 3, 2, 9, ["Traditionalism", "Social conservatism"]],
    ])),
  t("pt-1975", "Portugal", "Constituent Assembly · 1975", () =>
    b({ name: "Constituent Assembly", country: "Portuguese Republic", totalSeats: 250 }, [
      ["Popular Democratic Union", "UDP", "#aa0000", 1, -9.5, 6, ["Maoism", "Hoxhaism"]],
      ["Portuguese Communist Party", "PCP", "#cc0000", 30, -9, 7, ["Marxism–Leninism"]],
      ["Portuguese Democratic Movement", "MDP", "#cc5555", 5, -7, 1, ["Socialism", "Anti-fascism"]],
      ["Socialist Party", "PS", "#ff66aa", 116, -6, -2, ["Democratic socialism", "Social democracy"]],
      ["Popular Democratic Party", "PPD", "#ff8800", 81, -1, 0, ["Social democracy", "Social liberalism"]],
      ["Democratic and Social Centre", "CDS", "#0099dd", 16, 4, 5, ["Christian democracy", "Conservatism"]],
    ])),
  t("gr-1981", "Greece", "Hellenic Parliament · 1981", () =>
    b({ name: "Hellenic Parliament", country: "Hellenic Republic", totalSeats: 300, government: ["PASOK"] }, [
      ["Communist Party of Greece", "KKE", "#bb0000", 13, -9, 6, ["Marxism–Leninism"]],
      ["Panhellenic Socialist Movement", "PASOK", "#008844", 172, -7, -1, ["Democratic socialism", "Left-wing nationalism"]],
      ["New Democracy", "ND", "#0055aa", 115, 5, 5, ["Liberal conservatism", "Christian democracy"]],
    ])),
  t("pl-1989", "Poland", "Contract Sejm · 1989", () =>
    b({ name: "Sejm", country: "Polish People's Republic", totalSeats: 460, government: ["SOL", "ZSL", "SD", "PZPR"] }, [
      ["Polish United Workers' Party", "PZPR", "#cc0000", 173, -8, 7, ["Marxism–Leninism"]],
      ["United People's Party", "ZSL", "#228b22", 76, -5, 5, ["Agrarian socialism"]],
      ["Democratic Party", "SD", "#3377bb", 27, -2, 4, ["Social liberalism"]],
      ["Solidarity Citizens' Committee", "SOL", "#e00020", 161, -1, 2, ["Big tent", "Anti-communism"]],
      ["PAX Association", "PAX", "#555577", 10, -2, 6, ["Political Catholicism"]],
      ["Christian Social Association", "ChSS", "#668899", 8, -3, 5, ["Christian socialism"]],
      ["Polish Catholic-Social Union", "PZKS", "#887755", 5, -1, 6, ["Political Catholicism"]],
    ])),
  t("ddr-1990", "East Germany", "People's Chamber · 1990", () =>
    b({ name: "People's Chamber", country: "German Democratic Republic", totalSeats: 400, government: ["CDU", "DSU", "DA", "SPD", "BFD"] }, [
      ["Party of Democratic Socialism", "PDS", "#bb0055", 66, -8, 1, ["Democratic socialism"]],
      ["Social Democratic Party", "SPD", "#e3000f", 88, -4, -2, ["Social democracy"]],
      ["Alliance 90", "B90", "#66aa33", 12, -3, -6, ["Civil libertarianism", "Direct democracy"]],
      ["Green Party – Independent Women's Association", "Grüne-UFV", "#228b22", 8, -5, -6, ["Green politics", "Feminism"]],
      ["Association of Free Democrats", "BFD", "#ffdd00", 21, 5, -2, ["Liberalism"]],
      ["Christian Democratic Union", "CDU", "#222222", 163, 3, 4, ["Christian democracy"]],
      ["Democratic Awakening", "DA", "#dd8800", 4, 2, 2, ["Christian democracy"]],
      ["German Social Union", "DSU", "#2277bb", 25, 5, 6, ["National conservatism"]],
      ["Democratic Farmers' Party of Germany", "DBD", "#228855", 9, -3, 2, ["Agrarianism"]],
      ["National Democratic Party of Germany", "NDPD", "#e6aa00", 2, 1, 4, ["Nationalism"]],
      ["United Left Action Alliance", "AVL", "#aa2222", 1, -8, -5, ["Libertarian socialism"]],
    ])),
  t("hu-1990", "Hungary", "National Assembly · 1990", () =>
    b({ name: "National Assembly", country: "Republic of Hungary", totalSeats: 386, government: ["MDF", "FKGP", "KDNP"] }, [
      ["Hungarian Socialist Party", "MSZP", "#cc0000", 33, -5, 1, ["Social democracy"]],
      ["Alliance of Free Democrats", "SZDSZ", "#2299cc", 92, 4, -5, ["Liberalism"]],
      ["Alliance of Young Democrats", "Fidesz", "#ff8800", 21, 4, -6, ["Liberalism", "Anti-communism"]],
      ["Hungarian Democratic Forum", "MDF", "#006633", 164, 3, 5, ["National conservatism", "Christian democracy"]],
      ["Independent Smallholders' Party", "FKGP", "#339933", 44, 4, 6, ["Agrarianism", "Conservatism"]],
      ["Christian Democratic People's Party", "KDNP", "#aa8844", 21, 2, 6, ["Christian democracy"]],
    ])),
  t("nz-1935", "New Zealand", "House of Representatives · 1935", () =>
    b({ name: "House of Representatives", country: "Dominion of New Zealand", totalSeats: 80, shape: "westminster", government: ["Lab"] }, [
      ["New Zealand Labour Party", "Lab", "#d82c20", 53, -7, 0, ["Democratic socialism", "Labourism"]],
      ["Ratana", "Ratana", "#8844aa", 2, -4, 2, ["Indigenism", "Social justice"]],
      ["United–Reform Coalition", "UR", "#2255aa", 19, 6, 5, ["Conservatism", "Liberalism"]],
      ["Country Party", "CP", "#338833", 1, -1, 3, ["Agrarianism"]],
    ])),
  t("au-1972", "Australia", "House of Representatives · 1972", () =>
    b({ name: "House of Representatives", country: "Commonwealth of Australia", totalSeats: 125, shape: "westminster", government: ["ALP"] }, [
      ["Australian Labor Party", "ALP", "#de3533", 67, -5, -3, ["Social democracy", "Labourism"]],
      ["Liberal Party of Australia", "Lib", "#0047ab", 38, 5, 4, ["Liberal conservatism"]],
      ["Country Party", "CP", "#00843d", 20, 3, 5, ["Agrarianism", "Conservatism"]],
    ])),
  t("de-1972", "West Germany", "Bundestag · 1972", () =>
    b({ name: "Bundestag", country: "Federal Republic of Germany", totalSeats: 496, government: ["SPD", "FDP"] }, [
      ["Social Democratic Party of Germany", "SPD", "#e3000f", 230, -5, -2, ["Social democracy"]],
      ["Free Democratic Party", "FDP", "#ffed00", 41, 3, -4, ["Liberalism", "Social liberalism"]],
      ["Christian Democratic Union", "CDU", "#222222", 177, 4, 5, ["Christian democracy", "Liberal conservatism"]],
      ["Christian Social Union in Bavaria", "CSU", "#008ac5", 48, 4, 6, ["Christian democracy", "Social conservatism"]],
    ])),
  t("ca-1993", "Canada", "House of Commons · 1993", () =>
    b({ name: "House of Commons", country: "Canada", totalSeats: 295, shape: "westminster", government: ["Lib"] }, [
      ["New Democratic Party", "NDP", "#f58220", 9, -6, -3, ["Social democracy"]],
      ["Bloc Québécois", "BQ", "#33b2cc", 54, -3, -3, ["Social democracy", "Separatism"]],
      ["Liberal Party", "Lib", "#d71920", 177, 0, -2, ["Social liberalism", "Federalism"]],
      ["Progressive Conservative Party", "PC", "#003399", 2, 5, 2, ["Liberal conservatism"]],
      ["Reform Party", "Ref", "#339933", 52, 7, 6, ["Right-wing populism", "Fiscal conservatism"]],
    ])),
  t("za-1994", "South Africa", "National Assembly · 1994", () =>
    b({ name: "National Assembly", country: "Republic of South Africa", totalSeats: 400, government: ["ANC", "NP", "IFP"] }, [
      ["Pan Africanist Congress", "PAC", "#44aa33", 5, -7, 2, ["Pan-Africanism", "African socialism"]],
      ["African National Congress", "ANC", "#009543", 252, -5, -2, ["Social democracy", "Anti-racism", "Non-sectarianism"]],
      ["Democratic Party", "DP", "#0066cc", 7, 4, -4, ["Liberalism"]],
      ["National Party", "NP", "#ff9933", 82, 5, 6, ["Conservatism", "Nationalism"]],
      ["Inkatha Freedom Party", "IFP", "#cc2222", 43, 3, 6, ["Conservatism", "Federalism"]],
      ["African Christian Democratic Party", "ACDP", "#663399", 2, 4, 8, ["Christian right", "Social conservatism"]],
      ["Freedom Front", "FF", "#ff6600", 9, 5, 7, ["Ethnic nationalism", "Minority rights"]],
    ])),
  t("ve-2015", "Venezuela", "National Assembly · 2015", () =>
    b({ name: "National Assembly", country: "Bolivarian Republic of Venezuela", totalSeats: 167, government: ["GPP"] }, [
      ["Great Patriotic Pole", "GPP", "#cc0000", 55, -8, 7, ["Chavismo", "Bolivarianism"]],
      ["Democratic Unity Roundtable", "MUD", "#0099cc", 109, 2, -1, ["Big tent", "Liberal democracy"]],
      ["Indigenous representatives", "IND", "#a67c52", 3, -1, -2, ["Indigenism", "Minority rights"]],
    ])),
];
