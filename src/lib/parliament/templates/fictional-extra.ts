import { buildChamber as b, type Template } from "./build";

const t = (id: string, title: string, subtitle: string, make: Template["make"]): Template => ({
  id,
  category: "fictional",
  title,
  subtitle,
  make,
});

// Seat distributions and positions are illustrative.
export const FICTIONAL_EXTRA: Template[] = [
  t("fictional-extra-commune-france-1936", "Commune of France", "Federal Congress · Kaiserreich-inspired factional scenario (1936)", () =>
    b({ name: "Federal Congress", country: "Commune of France", totalSeats: 400, shape: "classroom", government: ["TRA", "SYN", "COOP"] }, [
      ["Travailleur Federation", "TRA", "#c73840", 115, -8, -3, ["Syndicalism", "Socialism", "Workers' self-management", "Federalism", "Anti-fascism"]],
      ["Orthodox Syndicalist Unions", "SYN", "#a82d35", 90, -8, -4, ["Revolutionary syndicalism", "Trade unionism", "Social ownership", "Industrial democracy", "Internationalism"]],
      ["Anarchist Communes", "ANA", "#454047", 55, -9, -9, ["Anarcho-syndicalism", "Anarchist communism", "Mutual aid", "Direct democracy", "Anti-militarism"]],
      ["Jacobin Centralists", "JAC", "#802530", 50, -9, 8, ["Totalism", "Revolutionary socialism", "Centralism", "State socialism", "Vanguardism"]],
      ["Sorelian National Revolutionaries", "SOR", "#754139", 35, -7, 9, ["Totalism", "National syndicalism", "Revolutionary nationalism", "Militarism", "Authoritarian socialism"]],
      ["Rural Cooperative Union", "COOP", "#8a9950", 35, -6, -2, ["Agrarian socialism", "Cooperativism", "Localism", "Federalism", "Socialism"]],
      ["Independent Socialist Municipalities", "ISM", "#d97686", 20, -6, -5, ["Democratic socialism", "Municipal socialism", "Civil libertarianism", "Secularism", "Feminism"]],
    ])),
  t("fictional-extra-german-empire-1936", "German Empire", "Reichstag · Kaiserreich-inspired imperial constitutional crisis (1936)", () =>
    b({ name: "Reichstag", country: "German Empire", totalSeats: 397, shape: "hemicycle", government: ["Z", "NLP", "DKP", "FVP"] }, [
      ["Social Democratic Party", "SPD", "#d23b48", 120, -5, -3, ["Social democracy", "Democratic socialism", "Trade unionism", "Parliamentarism", "Constitutionalism"]],
      ["Catholic Centre Party", "Z", "#a68a48", 85, 0, 3, ["Political Catholicism", "Christian democracy", "Federalism", "Social market economy", "Constitutional monarchism"]],
      ["National Liberal Party", "NLP", "#d4b643", 65, 5, 2, ["National liberalism", "Economic liberalism", "Constitutional monarchism", "Imperialism", "Gradualism"]],
      ["German Conservative Party", "DKP", "#365077", 55, 4, 7, ["Conservatism", "Monarchism", "Agrarianism", "Prussian nationalism", "Militarism"]],
      ["Free-minded People's Party", "FVP", "#e0c65c", 30, 2, -3, ["Social liberalism", "Parliamentarism", "Civil libertarianism", "Secularism", "Free trade"]],
      ["German Fatherland Bloc", "DV", "#625044", 27, 3, 9, ["Authoritarian conservatism", "Pan-Germanism", "Militarism", "Imperialism", "Anti-socialism"]],
      ["Polish, Alsatian and Danish Delegations", "REG", "#689676", 15, -1, -2, ["Minority rights", "Regionalism", "Federalism", "Cultural pluralism", "Constitutionalism"]],
    ])),
  t("fictional-extra-russian-republic-1936", "Russian Republic", "State Duma · Kaiserreich-inspired contested republic (1936)", () =>
    b({ name: "State Duma", country: "Russian Republic", totalSeats: 450, shape: "hemicycle", government: ["KAD", "OCT", "PS"] }, [
      ["Socialist Revolutionary Party", "SR", "#d78438", 100, -7, -3, ["Agrarian socialism", "Democratic socialism", "Republicanism", "Federalism", "Cooperativism"]],
      ["Constitutional Democratic Party", "KAD", "#4b8ac4", 95, 2, -2, ["Liberalism", "Constitutionalism", "Parliamentarism", "Civil libertarianism", "Republicanism"]],
      ["Octobrist Constitutional Union", "OCT", "#4c687f", 75, 4, 4, ["Liberal conservatism", "Constitutionalism", "Economic liberalism", "Patriotism", "Gradualism"]],
      ["People's State Coalition", "PS", "#a99355", 65, 1, 5, ["National conservatism", "Republicanism", "Protectionism", "Statism", "Social conservatism"]],
      ["Russian Social Democratic Labour Party", "RSD", "#bd455a", 45, -6, -4, ["Social democracy", "Democratic socialism", "Marxism", "Trade unionism", "Internationalism"]],
      ["National Renewal Movement", "NRM", "#6a493d", 45, -2, 9, ["National populism", "Authoritarianism", "Corporatism", "Militarism", "Revanchism"]],
      ["Federal Peoples' Alliance", "FPA", "#659875", 25, -2, -4, ["Federalism", "Minority rights", "Regionalism", "Cultural pluralism", "Social liberalism"]],
    ])),
  t("fictional-extra-panem", "Panem", "National Assembly · imagined post-rebellion constitutional settlement", () =>
    b({ name: "National Assembly", country: "Republic of Panem", totalSeats: 300, shape: "hemicycle", government: ["DR", "RL", "AGR"] }, [
      ["District Reconstruction Alliance", "DR", "#527ca6", 85, -3, -3, ["Social democracy", "Republicanism", "Federalism", "Reconstructionism", "Civil libertarianism"]],
      ["Rebel Labour Congress", "RL", "#bc4147", 65, -7, -3, ["Democratic socialism", "Trade unionism", "Workers' self-management", "Anti-authoritarianism", "Egalitarianism"]],
      ["Agrarian District League", "AGR", "#809d48", 45, -4, -1, ["Agrarianism", "Cooperativism", "Food sovereignty", "Localism", "Federalism"]],
      ["Capitol Civic Reform", "CCR", "#b39b60", 35, 4, -2, ["Liberalism", "Constitutionalism", "Market economy", "Civil libertarianism", "Reconciliation"]],
      ["District Thirteen Security Bloc", "D13", "#626b77", 30, -7, 8, ["State socialism", "Centralism", "Militarism", "Technocracy", "Authoritarianism"]],
      ["Free Districts Green Network", "FGN", "#3c996d", 25, -5, -6, ["Green politics", "Decentralization", "Participatory democracy", "Pacifism", "Eco-socialism"]],
      ["National Continuity Association", "NCA", "#76516f", 15, 5, 8, ["Authoritarian conservatism", "Elitism", "Centralism", "Corporatism", "Paternalism"]],
    ])),
  t("fictional-extra-oceania", "Oceania", "People's Assembly · 1984, invented regime caucuses; no free elections", () =>
    b({ name: "People's Assembly", country: "Oceania", totalSeats: 600, shape: "classroom", government: ["IP", "TRU", "PEA", "LOV", "PL", "OP", "PAC"] }, [
      ["Inner Party Directorate", "IP", "#343842", 240, -8, 10, ["Ingsoc", "Totalitarianism", "Oligarchical collectivism", "Centralism", "Political repression"]],
      ["Ministry of Truth Delegation", "TRU", "#73516c", 90, -8, 10, ["Ingsoc", "Censorship", "Historical revisionism", "Personality cult", "Totalitarianism"]],
      ["Ministry of Peace Delegation", "PEA", "#66714d", 80, -8, 10, ["Ingsoc", "Militarism", "Permanent war", "Ultranationalism", "Centralism"]],
      ["Ministry of Love Delegation", "LOV", "#4d424a", 70, -8, 10, ["Ingsoc", "Police statism", "Mass surveillance", "Political repression", "Totalitarianism"]],
      ["Ministry of Plenty Delegation", "PL", "#887f56", 55, -9, 9, ["Ingsoc", "Command economy", "State socialism", "Bureaucratic collectivism", "Central planning"]],
      ["Outer Party Administrative Cadres", "OP", "#687b8f", 45, -8, 9, ["Ingsoc", "Bureaucratic collectivism", "Statism", "Centralism", "Technocracy"]],
      ["Production Area Appointees", "PAC", "#8b6356", 20, -8, 9, ["Ingsoc", "Productivism", "Command economy", "Paternalism", "Political conformity"]],
    ])),
  t("fictional-extra-norsefire", "Norsefire Britain", "National Assembly · V for Vendetta-inspired appointed regime caucuses", () =>
    b({ name: "National Assembly", country: "Norsefire Britain", totalSeats: 400, shape: "westminster", government: ["NF", "FI", "EY", "EA", "MO", "FA", "CW"] }, [
      ["Norsefire Leadership Council", "NF", "#30343c", 160, 3, 10, ["Fascism", "Totalitarianism", "Ultranationalism", "Leader principle", "Social conservatism"]],
      ["Finger Security Delegation", "FI", "#5a4246", 65, 3, 10, ["Fascism", "Police statism", "Political repression", "Militarism", "Authoritarian nationalism"]],
      ["Eye Surveillance Directorate", "EY", "#566479", 45, 2, 10, ["Mass surveillance", "Technocracy", "Totalitarianism", "Centralism", "Statism"]],
      ["Ear Intelligence Directorate", "EA", "#6a6480", 35, 2, 10, ["Mass surveillance", "National security statism", "Authoritarianism", "Centralism", "Political repression"]],
      ["Mouth Public Information Bureau", "MO", "#9d7350", 40, 3, 10, ["Fascism", "Censorship", "Propaganda", "Ultranationalism", "Personality cult"]],
      ["Faith and National Renewal Caucus", "FA", "#85664e", 30, 2, 10, ["Religious nationalism", "Christian nationalism", "Social conservatism", "Authoritarianism", "Traditionalism"]],
      ["Chartered Industry and Works Council", "CW", "#728078", 25, 6, 9, ["Corporatism", "State capitalism", "Economic nationalism", "Productivism", "Authoritarian conservatism"]],
    ])),
  t("fictional-extra-landsraad", "Landsraad", "High Council · Dune, illustrative pre-Atreides imperial balance", () =>
    b({ name: "Landsraad High Council", country: "Imperium of the Known Universe", totalSeats: 500, shape: "circle", government: ["COR", "HAR", "CHO"] }, [
      ["House Corrino and Imperial Clients", "COR", "#b49748", 125, 5, 9, ["Absolute monarchism", "Feudalism", "Imperialism", "Militarism", "Traditionalism"]],
      ["House Atreides and Reformist Houses", "ATR", "#4d9173", 100, 0, 3, ["Paternalistic conservatism", "Feudalism", "Constitutionalism", "Reformism", "Aristocratic liberalism"]],
      ["House Harkonnen and Extractive Houses", "HAR", "#7d3e42", 95, 8, 10, ["Authoritarianism", "Feudalism", "Mercantilism", "Oligarchy", "Militarism"]],
      ["CHOAM-aligned Trading Houses", "CHO", "#b17c42", 80, 9, 5, ["Mercantilism", "Commercial oligarchy", "Monopoly capitalism", "Pragmatism", "Imperialism"]],
      ["Minor Houses' Autonomy Compact", "MIN", "#668bb0", 50, 3, 1, ["Decentralization", "Aristocratic constitutionalism", "Localism", "Traditionalism", "Anti-centralism"]],
      ["Conservative Dynastic League", "DYN", "#786486", 30, 4, 8, ["Dynastic legitimism", "Monarchism", "Traditionalism", "Feudalism", "Social conservatism"]],
      ["Neutral Houses' Balance Caucus", "NEU", "#8a9283", 20, 2, 2, ["Neutralism", "Balance of power", "Pragmatism", "Decentralization", "Commercial liberalism"]],
    ])),
  t("fictional-extra-westeros", "Westeros", "Great Council · imagined negotiated succession, regional delegations", () =>
    b({ name: "Great Council", country: "Seven Kingdoms of Westeros", totalSeats: 350, shape: "circle" }, [
      ["Northern Lords and Winterfell", "NTH", "#7d8c99", 60, -1, 4, ["Feudalism", "Regionalism", "Traditionalism", "Localism", "Paternalistic conservatism"]],
      ["Vale and Riverlands Compact", "VRC", "#6a99bc", 65, 1, 3, ["Feudalism", "Constitutional monarchism", "Decentralization", "Traditionalism", "Agrarianism"]],
      ["Westerlands Dynastic Bloc", "WST", "#b54b4c", 60, 7, 7, ["Feudalism", "Dynastic legitimism", "Oligarchy", "Mercantilism", "Monarchism"]],
      ["Reach Lords and Oldtown", "RCH", "#7c9b50", 60, 4, 6, ["Agrarianism", "Feudalism", "Religious conservatism", "Traditionalism", "Paternalism"]],
      ["Dornish Delegation", "DOR", "#d08c43", 40, 0, -1, ["Regionalism", "Decentralization", "Legal pluralism", "Hereditary monarchism", "Cultural autonomy"]],
      ["Crownlands and Stormlands Loyalists", "CSL", "#b6a14e", 45, 3, 7, ["Monarchism", "Centralism", "Dynastic legitimism", "Militarism", "Feudalism"]],
      ["Iron Islands Captains' Moot", "IRM", "#526d71", 20, 2, 8, ["Elective monarchism", "Regional nationalism", "Militarism", "Traditionalism", "Anti-centralism"]],
    ])),
  t("fictional-extra-federation-planets", "United Federation of Planets", "Federation Council · Star Trek-inspired, invented policy caucuses", () =>
    b({ name: "Federation Council", country: "United Federation of Planets", totalSeats: 300, shape: "circle", government: ["EXP", "SCI", "PLU"] }, [
      ["Exploration and Cooperation Caucus", "EXP", "#477eb4", 85, -5, -5, ["Post-scarcity socialism", "Liberal internationalism", "Scientific humanism", "Federalism", "Pluralism"]],
      ["Vulcan Scientific Rationalists", "SCI", "#70968d", 55, -4, -2, ["Technocracy", "Rationalism", "Pacifism", "Environmentalism", "Constitutionalism"]],
      ["Planetary Pluralist Alliance", "PLU", "#9476b4", 50, -3, -6, ["Multiculturalism", "Civil libertarianism", "Federalism", "Minority rights", "Participatory democracy"]],
      ["Frontier Security Coalition", "FSC", "#a35b50", 40, -2, 4, ["Civic patriotism", "Defensive realism", "Federalism", "Public service", "Security conservatism"]],
      ["Ecological Stewardship Network", "ECO", "#4f9c68", 30, -6, -5, ["Green politics", "Eco-socialism", "Animal rights", "Intergenerational justice", "Decentralization"]],
      ["Planetary Autonomy League", "PAL", "#c49b4c", 25, -1, -4, ["Localism", "Subsidiarity", "Civil libertarianism", "Cultural pluralism", "Anti-centralism"]],
      ["Interstellar Mediation Forum", "IMF", "#6ba6b7", 15, -3, -7, ["Pacifism", "Diplomatic internationalism", "Neutralism", "Humanitarianism", "Deliberative democracy"]],
    ])),
  t("fictional-extra-terran-federation", "Terran Federation", "Senate · Starship Troopers-inspired service-franchise polity", () =>
    b({ name: "Federal Senate", country: "Terran Federation", totalSeats: 360, shape: "hemicycle", government: ["SC", "CIV", "IND"] }, [
      ["Federal Service Conservatives", "SC", "#3f5975", 105, 4, 7, ["Civic militarism", "Service-based citizenship", "Conservatism", "Federalism", "Meritocracy"]],
      ["Civic Republican Union", "CIV", "#6b88a5", 80, 1, 3, ["Civic republicanism", "Constitutionalism", "Federalism", "Public service", "Rule of law"]],
      ["Veterans' Welfare League", "VWL", "#b95858", 55, -3, 4, ["Welfare statism", "Veterans' rights", "Civic patriotism", "Social conservatism", "Public service"]],
      ["Frontier Colonies Alliance", "FCA", "#ae8d4a", 40, 4, 2, ["Regionalism", "Localism", "Frontier expansionism", "Economic liberalism", "Federalism"]],
      ["Industrial Mobilization Bloc", "IND", "#7d8270", 35, 6, 6, ["State capitalism", "Corporatism", "Productivism", "Militarism", "Technocracy"]],
      ["Universal Citizenship Reformers", "UCR", "#8567a8", 30, -2, -4, ["Universal suffrage", "Liberal democracy", "Civil libertarianism", "Egalitarianism", "Constitutional reform"]],
      ["Strategic Restraint Caucus", "SRC", "#5a978b", 15, 0, -1, ["Non-interventionism", "Fiscal conservatism", "Constitutionalism", "Civilian oversight", "Pragmatism"]],
    ])),
  t("whatif-extra-federal-europe", "Federal European Union", "House of Citizens · sovereign federal republic, illustrative election", () =>
    b({ name: "House of Citizens", country: "Federal European Union", totalSeats: 720, shape: "hemicycle", threshold: 3, government: ["SOC", "LIB", "GRN"] }, [
      ["European Social Democratic Union", "SOC", "#d54b58", 190, -4, -3, ["Social democracy", "European federalism", "Social market economy", "Trade unionism", "Progressivism"]],
      ["Christian Democratic People's Union", "CDU", "#4875ac", 175, 3, 3, ["Christian democracy", "European federalism", "Subsidiarity", "Social market economy", "Liberal conservatism"]],
      ["Liberal Federalist Alliance", "LIB", "#d1b147", 115, 4, -4, ["Social liberalism", "European federalism", "Economic liberalism", "Civil libertarianism", "Free trade"]],
      ["Green European Commons", "GRN", "#55974e", 85, -5, -6, ["Green politics", "European federalism", "Feminism", "Participatory democracy", "Climate justice"]],
      ["Democratic Socialist Confederation", "LEFT", "#a83966", 60, -8, -4, ["Democratic socialism", "Eco-socialism", "Trade unionism", "Anti-austerity", "Democratic internationalism"]],
      ["Union of Sovereign Regions", "REG", "#6a9c9b", 40, -1, -3, ["Regionalism", "Subsidiarity", "Minority rights", "Cultural pluralism", "Decentralization"]],
      ["National Sovereignty Front", "NSF", "#52536f", 55, 4, 7, ["National conservatism", "Euroscepticism", "Right-wing populism", "Protectionism", "Social conservatism"]],
    ])),
  t("whatif-extra-us-multiparty-2024", "Multiparty United States", "House of Representatives · hypothetical proportional election (2024)", () =>
    b({ name: "House of Representatives", country: "United States of America", totalSeats: 435, shape: "hemicycle", threshold: 3, government: ["LIB", "LAB", "REF", "GRN"] }, [
      ["National Conservative Party", "NAT", "#b74343", 105, 4, 8, ["National conservatism", "Right-wing populism", "Economic nationalism", "Social conservatism", "Non-interventionism"]],
      ["Liberal Democratic Party", "LIB", "#477bd1", 100, 1, -3, ["Modern liberalism", "Social liberalism", "Liberal internationalism", "Constitutionalism", "Regulated capitalism"]],
      ["Progressive Labour Party", "LAB", "#bf436b", 80, -6, -5, ["Social democracy", "Progressivism", "Trade unionism", "Democratic socialism", "Economic egalitarianism"]],
      ["Constitutional Conservative Party", "CON", "#5a659e", 60, 6, 4, ["Liberal conservatism", "Fiscal conservatism", "Constitutionalism", "Free enterprise", "Atlanticism"]],
      ["Reform and Opportunity Party", "REF", "#bd9943", 40, 2, -1, ["Centrism", "Electoral reform", "Pragmatism", "Fiscal moderation", "Social liberalism"]],
      ["Libertarian Party", "LBT", "#d0b93f", 25, 9, -6, ["Libertarianism", "Classical liberalism", "Free markets", "Civil libertarianism", "Non-interventionism"]],
      ["Green Justice Party", "GRN", "#4a995a", 25, -7, -7, ["Green politics", "Eco-socialism", "Climate justice", "Feminism", "Participatory democracy"]],
    ])),
  t("whatif-extra-arab-federation", "Democratic Arab Federation", "Federal Assembly · voluntary federation under a rights-based constitution", () =>
    b({ name: "Federal Assembly", country: "Democratic Arab Federation", totalSeats: 500, shape: "hemicycle", threshold: 3, government: ["SD", "LIB", "AGR", "PLU"] }, [
      ["Arab Social Democratic Union", "SD", "#c94e56", 135, -5, -3, ["Social democracy", "Democratic pan-Arabism", "Federalism", "Trade unionism", "Gender equality"]],
      ["Constitutional Justice and Development", "CJD", "#57916b", 115, 0, 4, ["Muslim democracy", "Constitutionalism", "Social conservatism", "Social market economy", "Parliamentarism"]],
      ["Liberal Citizenship Alliance", "LIB", "#d1ae4c", 90, 3, -4, ["Social liberalism", "Secularism", "Civil libertarianism", "Federalism", "Equal citizenship"]],
      ["Agrarian and Cooperative Congress", "AGR", "#8b9b4e", 60, -4, -1, ["Agrarianism", "Cooperativism", "Food sovereignty", "Decentralization", "Rural development"]],
      ["Democratic Socialist Front", "DSF", "#a8394b", 40, -8, -4, ["Democratic socialism", "Anti-imperialism", "Secularism", "Trade unionism", "Economic egalitarianism"]],
      ["Pluralist Regions and Communities", "PLU", "#8272ad", 35, -1, -5, ["Minority rights", "Federalism", "Cultural pluralism", "Linguistic rights", "Constitutionalism"]],
      ["Green Water and Cities Movement", "GWC", "#3f9c91", 25, -4, -5, ["Green politics", "Water justice", "Municipalism", "Climate adaptation", "Participatory democracy"]],
    ])),
  t("whatif-extra-ottoman-federation-1936", "Ottoman Federation", "Chamber of Deputies · surviving constitutional federation (1936)", () =>
    b({ name: "Chamber of Deputies", country: "Ottoman Federation", totalSeats: 400, shape: "horseshoe", government: ["LF", "AU", "CP"] }, [
      ["Liberal Federal Union", "LF", "#c6a14d", 100, 3, -2, ["Liberalism", "Ottomanism", "Federalism", "Constitutional monarchism", "Equal citizenship"]],
      ["Committee of Constitutional Progress", "CP", "#a84d4d", 90, 1, 4, ["Civic nationalism", "Constitutionalism", "Developmentalism", "Secular reformism", "Parliamentarism"]],
      ["Arab Provincial Union", "AU", "#609574", 65, -1, 0, ["Regionalism", "Federalism", "Constitutional monarchism", "Linguistic rights", "Agrarianism"]],
      ["Social Democratic Workers' Federation", "SWF", "#c75d78", 50, -6, -4, ["Social democracy", "Trade unionism", "Internationalism", "Secularism", "Minority rights"]],
      ["Constitutional Islamic Association", "CIA", "#788847", 45, -1, 5, ["Islamic constitutionalism", "Social conservatism", "Communitarianism", "Welfare statism", "Monarchism"]],
      ["Communities' Equality League", "CEL", "#8073a6", 30, 0, -4, ["Minority rights", "Religious pluralism", "Federalism", "Civil libertarianism", "Cultural autonomy"]],
      ["Agrarian Cooperative Party", "ACP", "#aa8a52", 20, -4, 1, ["Agrarianism", "Cooperativism", "Localism", "Rural development", "Economic decentralization"]],
    ])),
  t("whatif-extra-commonwealth-today", "Polish–Lithuanian Commonwealth", "Federal Sejm · modern voluntary constitutional commonwealth", () =>
    b({ name: "Federal Sejm", country: "Polish–Lithuanian Commonwealth", totalSeats: 460, shape: "hemicycle", threshold: 4, government: ["CIV", "SOC", "GRN"] }, [
      ["Civic Commonwealth Coalition", "CIV", "#d4a24e", 125, 3, -2, ["Liberalism", "Federalism", "Pro-Europeanism", "Constitutionalism", "Civic nationalism"]],
      ["Christian Democratic Union", "CDU", "#5275a2", 110, 2, 4, ["Christian democracy", "Social market economy", "Subsidiarity", "Social conservatism", "Constitutionalism"]],
      ["Social Democratic Labour Alliance", "SOC", "#c64d65", 80, -5, -3, ["Social democracy", "Trade unionism", "Welfare statism", "Gender equality", "Federalism"]],
      ["National Heritage Confederation", "NHC", "#794b55", 60, 5, 7, ["National conservatism", "Traditionalism", "Euroscepticism", "Economic nationalism", "Social conservatism"]],
      ["Green Baltic Commonwealth", "GRN", "#53976c", 35, -4, -6, ["Green politics", "Environmentalism", "Civil libertarianism", "Participatory democracy", "European federalism"]],
      ["Agrarian and Municipal Union", "AMU", "#96a051", 30, -1, 1, ["Agrarianism", "Localism", "Cooperativism", "Subsidiarity", "Rural development"]],
      ["Equal Nations and Languages", "ENL", "#8174ae", 20, -2, -4, ["Minority rights", "Federalism", "Linguistic rights", "Cultural pluralism", "Social liberalism"]],
    ])),
  t("whatif-extra-socialist-scandinavia", "Socialist Scandinavian Federation", "Federal Assembly · democratic socialist Denmark, Norway and Sweden", () =>
    b({ name: "Federal Assembly", country: "Socialist Scandinavian Federation", totalSeats: 349, shape: "hemicycle", threshold: 3, government: ["SL", "GR", "AC"] }, [
      ["Socialist Labour Federation", "SL", "#c53f56", 110, -7, -3, ["Democratic socialism", "Trade unionism", "Economic democracy", "Nordic model", "Federalism"]],
      ["Green Red Alliance", "GR", "#759a49", 65, -8, -6, ["Eco-socialism", "Feminism", "Climate justice", "Participatory democracy", "Internationalism"]],
      ["Social Democratic Reform Union", "SD", "#df727b", 60, -4, -2, ["Social democracy", "Welfare statism", "Nordic model", "Social market economy", "Parliamentarism"]],
      ["Agrarian Cooperative Federation", "AC", "#9fa347", 40, -4, -2, ["Agrarian socialism", "Cooperativism", "Localism", "Food sovereignty", "Decentralization"]],
      ["Liberal Constitutional Alliance", "LC", "#6b8fc1", 35, 3, -4, ["Social liberalism", "Civil libertarianism", "Constitutionalism", "Market economy", "Federalism"]],
      ["Workers' Council Communists", "WC", "#973a4b", 24, -10, -5, ["Council communism", "Workers' self-management", "Marxism", "Direct democracy", "Internationalism"]],
      ["Sámi and Autonomous Regions Forum", "SAR", "#8c73aa", 15, -4, -5, ["Indigenous rights", "Regionalism", "Cultural autonomy", "Environmentalism", "Federalism"]],
    ])),
];
