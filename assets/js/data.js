/* =============================================================================
   The Norwegian Financial System — data model
   Nodes (domains), edges (relationships) and a curated set of real institutions.
   Logos are referenced from /logos and shown only where they add recognition.
   Names are illustrative of each domain, not exhaustive.
   ========================================================================== */
(function () {
  // ---- logo filename lookup (resolved to files that exist in /logos) --------
  const L = {
    nbim: 'nbim-wide.png', folketrygdfondet: 'folketrygdfondet.png', klp: 'klp-wide.png',
    ferd: 'ferd-capital-wide.png', aker: 'aker-asa-wide.png', kistefos: 'kistefos-wide.png',
    sundt: 'sundt-as.png', rasmussen: 'rasmussengruppen.png', awilhelmsen: 'awilhelmsen.svg',
    umoe: 'umoe-wide.png', arendals: 'arendals-fossekompani-wide.png',
    gjensidige: 'gjensidige-pensjon-wide.png', oslopensjon: 'oslo-pensjonsforsikring.png',
    dnbam: 'dnb-am-wide.png', storebrand: 'storebrand-am-wide.png', odin: 'odin-wide.png',
    skagen: 'skagen-funds-wide.png', alfredberg: 'alfred-berg-wide.png', holberg: 'holberg-wide.png',
    paretoam: 'pareto-am.png', first: 'first-fondene.png', arcticam: 'arctic-am.png',
    nordeaam: 'nordea-am-wide.png', eika: 'eika-kapital-wide.png', landkreditt: 'landkreditt-wide.png',
    delphi: 'delphi-fondene-wide.png', fondsfinans: 'fondsfinans.png',
    sector: 'sector-am.png', taiga: 'taiga-fund-wide.png', sissener: 'sissener-wide.png',
    storm: 'storm-capital.png', carn: 'carn-capital.png', norron: 'norron.png', borea: 'borea-am.png',
    fsn: 'fsn-capital-wide.png', norvestor: 'norvestor-wide.png', verdane: 'verdane-wide.png',
    herkules: 'herkules.png', summa: 'summa-equity-wide.png', longship: 'longship.png',
    altor: 'altor-wide.png', eqt: 'eqt-wide.png', nordiccap: 'nordic-capital-wide.png',
    cubera: 'cubera-wide.png', argentum: 'argentum.png', credo: 'credo-partners.png',
    hg: 'hg-capital-wide.png', ik: 'ik-partners.png', triton: 'triton-partners-wide.png',
    northzone: 'northzone-wide.png', alliance: 'alliance-ventures-wide.png', idekapital: 'idekapital-wide.png',
    skyfall: 'skyfall-ventures-wide.png', hadean: 'hadean-ventures.png', antler: 'antler-wide.png',
    investinor: 'investinor.jpg', schibstedv: 'schibsted-ventures.png', sandwater: 'sandwater.png',
    sarsia: 'sarsia-seed.png', katapult: 'katapult-wide.png', startuplab: 'startuplab-wide.png',
    crowberry: 'crowberry-capital-wide.png',
    entra: 'entra.jpg', olavthon: 'olav-thon-gruppen.png', klpeiendom: 'klp-eiendom.png',
    nrp: 'nrp-maritime-wide.png', formue: 'formue.png', paretowm: 'pareto-wealth-management.png',
    dnbpb: 'dnb-private-banking-wide.png', soderberg: 'soderberg-partners-wealth.svg',
    dnbmarkets: 'dnb-markets-wide.png', paretosec: 'pareto-securities-wide.png', abg: 'abg-wide.png',
    carnegie: 'carnegie-investment-bank.png', arcticsec: 'arctic-securities-wide.png',
    seboslo: 'seb-oslo-wide.png', nordeacib: 'nordea-cib-wide.png', danskecib: 'danske-bank-cib-wide.png',
    sb1markets: 'sparebank1-markets-wide.png', fearnley: 'fearnley-securities.png',
    norne: 'norne-securities-wide.png', jpmoslo: 'jpmorgan-oslo.png', handelscm: 'handelsbanken-capital-markets.png',
    nordnet: 'nordnet-wide.png', firi: 'firi.jpg', nbx: 'nbx.png', k33: 'k33-trading.png',
    quantfolio: 'quantfolio-wide.png', lucinity: 'lucinity-wide.png',
    statkraft: 'statkraft.png', equinor: 'equinor-trading-wide.png', hoegh: 'hoegh-autoliners.jpg',
    odfjell: 'odfjell.png', solstad: 'solstad.jpg', walwil: 'wallenius-wilhelmsen.png',
    grieg: 'grieg-group.png', colorline: 'color-line.png',
    nordpool: 'nord-pool-wide.png', mft: 'mft-energy-wide.png', centrica: 'centrica-energy.svg',
    incommodities: 'incommodities-wide.png', trafigura: 'trafigura-wide.png', glencore: 'glencore-wide.png',
    danskecom: 'danske-commodities.png', lyse: 'lyse-energy.png', eidsiva: 'eidsiva-energi-wide.png',
    aneo: 'aneo-wide.png', skagerak: 'skagerak-energi.png',
    norgesbank: 'norges-bank.png', finanstilsynet: 'finanstilsynet-no.png',
    findep: 'finansdepartementet-no.png', nfd: 'nfd-no.png', ssb: 'ssb.png',
    norfund: 'norfund-wide.png', nysno: 'nysno-climate-investments.svg',
    mckinsey: 'mckinsey-oslo.png', bcg: 'bcg-oslo.png', bain: 'bain-oslo-wide.png',
    kearney: 'kearney-no-wide.png', accenture: 'accenture-no-wide.png', arkwright: 'arkwright-consulting-wide.png',
    implement: 'implement-consulting-group.jpg', bearingpoint: 'bearingpoint-no-wide.png',
    deloitte: 'deloitte-no-wide.png', ey: 'ey-no-wide.png', kpmg: 'kpmg-no-wide.png',
    pwc: 'pwc-no-wide.png', bdo: 'bdo-bergen-wide.png',
    bahr: 'bahr.png', wiersholm: 'wiersholm-wide.png', thommessen: 'thommessen.png',
    schjodt: 'schjodt-law.png', wikborg: 'wikborg-rein.png', selmer: 'selmer-law-wide.png',
    haavind: 'haavind-wide.png', kvale: 'kvale-law.svg', svw: 'simonsen-vogt-wiig.png',
    dnb: 'dnb-wide.png', handelsbanken: 'handelsbanken-wide.png', sbmore: 'sparebanken-more-wide.png',
    brage: 'brage-finans.png', dnbliv: 'dnb-liv-wide.png', nordealiv: 'nordea-liv-wide.png',
    gabler: 'gabler.png', obos: 'obos.jpg', selvaag: 'selvaag-bolig.png', fredensborg: 'fredensborg.png',
    mustad: 'mustad-eiendom.png', nordr: 'nordr.jpg', banenor: 'bane-nor-eiendom.png',
    norquant: 'norquant-wide.png'
  };
  const f = (name, key) => ({ name: name, logo: key ? L[key] : null });

  // ---- palette: one accent family per domain --------------------------------
  const palette = {
    public:     { accent: '#9A6B12', bg: '#FAF3E1', ink: '#7A540C' },
    owners:     { accent: '#2F6B4F', bg: '#EAF3EE', ink: '#235540' },
    buyside:    { accent: '#0E7C86', bg: '#E5F1F2', ink: '#0B5C64' },
    sellside:   { accent: '#1F5FA6', bg: '#E9F0FA', ink: '#194E89' },
    issuers:    { accent: '#566173', bg: '#EDEFF2', ink: '#3B434F' },
    bodies:     { accent: '#6A6964', bg: '#F1F0EC', ink: '#444441' },
    energy:     { accent: '#2C5E66', bg: '#E5F0F1', ink: '#234B52' },
    banks:      { accent: '#355E8C', bg: '#E8F0F8', ink: '#284A70' },
    fintech:    { accent: '#9B3A72', bg: '#F8EAF2', ink: '#7C2A5B' },
    infra:      { accent: '#3A5687', bg: '#EAEEF7', ink: '#2A4366' },
    quant:      { accent: '#B24A2A', bg: '#FAEDE6', ink: '#933C22' },
    data:       { accent: '#46627F', bg: '#EBEFF4', ink: '#324C64' },
    academia:   { accent: '#6B4FA0', bg: '#EFEAF7', ink: '#4F3A7A' },
    services:   { accent: '#5E4794', bg: '#EFEBF7', ink: '#4C3A7E' },
    insurance:  { accent: '#2E7D6B', bg: '#E6F3EE', ink: '#1F5A4D' },
    realestate: { accent: '#3E6E86', bg: '#E8F1F4', ink: '#2B5563' }
  };

  // ---- relationship line styles ---------------------------------------------
  const edgeStyles = {
    flow:      { stroke: '#2A2E27', width: 2.3, dash: '',      cap: 'round', label: 'Capital, securities & lending' },
    market:    { stroke: '#2E6FB0', width: 1.9, dash: '',      cap: 'round', label: 'Trading, listing & settlement' },
    oversight: { stroke: '#B8902F', width: 1.6, dash: '6 4',   cap: 'butt',  label: 'Oversight, policy & EEA rules' },
    advice:    { stroke: '#7C66B0', width: 1.6, dash: '6 4',   cap: 'butt',  label: 'Advice — deals, audit & law' },
    talent:    { stroke: '#9A9E96', width: 1.7, dash: '0.5 5', cap: 'round', label: 'Talent pipeline' }
  };

  // ---- the domains -----------------------------------------------------------
  const nodes = [
    // ===== oversight band =====
    { id: 'eu', kind: 'public', title: 'EU / EEA', role: 'Rules imported via the EEA',
      blurb: 'Most of the rulebook is written in Brussels and adopted into Norwegian law through the EEA agreement — MiFID II, CRR/CRD, Solvency II, AIFMD, MAR and more. The European supervisory authorities set the standards Norway follows.',
      featured: [], groups: [{ title: 'Bodies', items: [f('ESMA'), f('EBA'), f('EIOPA'), f('ECB'), f('ESRB')] }] },

    { id: 'norges', kind: 'public', title: 'Norges Bank', role: 'Central bank · policy rate · the krone',
      blurb: 'Sets the policy rate, issues the krone and runs the real-time settlement system (NBO) that every bank clears through. It also houses NBIM, the manager of the oil fund.',
      featured: [f('Norges Bank', 'norgesbank'), f('NBIM', 'nbim')],
      groups: [{ title: 'Core roles', items: [f('Monetary policy'), f('NOK & cash'), f('NBO settlement'), f('Financial stability'), f('Houses NBIM')] }] },

    { id: 'findep', kind: 'public', title: 'Finansdepartementet', role: 'Budget · tax · the oil-fund mandate',
      blurb: 'The Ministry of Finance owns the Government Pension Fund Global (SPU), writes its mandate, sets fiscal policy and tax, and answers to the Storting. Statistics Norway (SSB) supplies the official numbers.',
      featured: [f('Finansdept.', 'findep'), f('Folketrygdfondet', 'folketrygdfondet'), f('SSB', 'ssb')],
      groups: [{ title: 'In its orbit', items: [f('Owner of SPU'), f('Fiscal policy & tax'), f('Folketrygdfondet (SPN)', 'folketrygdfondet'), f('Statistics Norway', 'ssb')] }] },

    { id: 'fsa', kind: 'public', title: 'Finanstilsynet', role: 'The financial supervisory authority',
      blurb: 'Licenses and supervises banks, fund managers, insurers, auditors, market venues and advisers — and enforces conduct and capital rules across the system.',
      featured: [f('Finanstilsynet', 'finanstilsynet')],
      groups: [{ title: 'Supervises', items: [f('Banks & credit'), f('Funds & managers'), f('Insurers & pensions'), f('Markets & venues'), f('Auditors & advisers')] }] },

    { id: 'funding', kind: 'public', title: 'Public funding & dev finance', role: 'Grants · soft loans · guarantees · state capital',
      blurb: 'The public risk-capital layer that backs innovation, exports and the green transition where private capital is thin — through grants, guarantees, soft loans and direct equity.',
      featured: [f('Norfund', 'norfund'), f('Investinor', 'investinor'), f('Nysnø', 'nysno')],
      groups: [{ title: 'Institutions', items: [f('Innovasjon Norge'), f('Eksfin'), f('Siva'), f('Forskningsrådet'), f('Investinor', 'investinor'), f('Norfund', 'norfund'), f('Nysnø', 'nysno'), f('Nærings- og fiskeridep.', 'nfd')] }] },

    // ===== the value-chain spine =====
    { id: 'owners', kind: 'owners', title: 'Capital owners', role: 'Who holds the capital',
      blurb: 'The base of the system: pools of long-term savings looking for a return. The oil fund alone is one of the largest single owners of listed equity on earth — and Norwegian households, pensions, insurers and family offices add hundreds of billions more.',
      featured: [f('Oljefondet', 'nbim'), f('KLP', 'klp'), f('Ferd', 'ferd'), f('Aker', 'aker'), f('Kistefos', 'kistefos')],
      groups: [
        { title: 'Sovereign & state funds', items: [f('Oljefondet — SPU / NBIM', 'nbim'), f('Folketrygdfondet — SPN', 'folketrygdfondet')] },
        { title: 'Pensions & insurance reserves', items: [f('KLP', 'klp'), f('Oslo Pensjonsforsikring', 'oslopensjon'), f('Gjensidige', 'gjensidige'), f('SPK'), f('Pensjonskasser')] },
        { title: 'Households & savers', items: [f('Bank deposits'), f('Fond / mutual funds'), f('ASK'), f('IPS'), f('BSU')] },
        { title: 'Family offices', items: [f('Ferd', 'ferd'), f('Aker / TRG', 'aker'), f('Kistefos', 'kistefos'), f('Sundt', 'sundt'), f('Rasmussengruppen', 'rasmussen'), f('Awilhelmsen', 'awilhelmsen'), f('Umoe', 'umoe'), f('Arendals Fossekompani', 'arendals'), f('Canica'), f('Fredriksen')] },
        { title: 'Foundations & endowments', items: [f('Sparebankstiftelsen DNB'), f('Gjensidigestiftelsen'), f('Kavli'), f('UNI')] }
      ] },

    { id: 'buyside', kind: 'buyside', title: 'Buy side', role: 'Who invests it',
      blurb: 'The managers who turn savings into positions — from index funds tracking the world to private-equity and venture firms backing companies directly. They buy from, and through, the sell side.',
      featured: [f('DNB AM', 'dnbam'), f('Storebrand', 'storebrand'), f('ODIN', 'odin'), f('FSN', 'fsn'), f('Northzone', 'northzone')],
      groups: [
        { title: 'Asset management', items: [f('DNB AM', 'dnbam'), f('KLP', 'klp'), f('Storebrand / SKAGEN', 'storebrand'), f('SKAGEN', 'skagen'), f('ODIN', 'odin'), f('Alfred Berg', 'alfredberg'), f('Holberg', 'holberg'), f('Pareto AM', 'paretoam'), f('FIRST', 'first'), f('Arctic AM', 'arcticam'), f('Nordea AM', 'nordeaam'), f('Eika', 'eika'), f('Landkreditt', 'landkreditt'), f('Delphi', 'delphi'), f('Fondsfinans', 'fondsfinans')] },
        { title: 'Hedge funds & alternatives', items: [f('Sector AM', 'sector'), f('Taiga', 'taiga'), f('Sissener', 'sissener'), f('Storm Capital', 'storm'), f('Carn', 'carn'), f('Norron', 'norron'), f('Borea', 'borea')] },
        { title: 'Private equity', items: [f('FSN Capital', 'fsn'), f('Norvestor', 'norvestor'), f('Verdane', 'verdane'), f('Herkules', 'herkules'), f('Summa Equity', 'summa'), f('Longship', 'longship'), f('Altor', 'altor'), f('EQT', 'eqt'), f('Nordic Capital', 'nordiccap'), f('Cubera', 'cubera'), f('Argentum', 'argentum'), f('Credo', 'credo'), f('HgCapital', 'hg'), f('IK Partners', 'ik'), f('Triton', 'triton')] },
        { title: 'Venture capital', items: [f('Northzone', 'northzone'), f('Alliance VC', 'alliance'), f('Idékapital', 'idekapital'), f('Skyfall', 'skyfall'), f('Hadean', 'hadean'), f('Antler', 'antler'), f('Investinor', 'investinor'), f('Schibsted Ventures', 'schibstedv'), f('Sandwater', 'sandwater'), f('Sarsia Seed', 'sarsia'), f('Katapult', 'katapult'), f('StartupLab', 'startuplab'), f('Crowberry', 'crowberry')] },
        { title: 'Real assets', items: [f('Entra', 'entra'), f('Olav Thon', 'olavthon'), f('KLP Eiendom', 'klpeiendom'), f('NRP', 'nrp')] },
        { title: 'Wealth management', items: [f('Formue', 'formue'), f('Pareto Wealth', 'paretowm'), f('DNB Private Banking', 'dnbpb'), f('Söderberg & Partners', 'soderberg')] }
      ] },

    { id: 'sell', kind: 'sellside', title: 'Sell side · banks & markets', role: 'Who intermediates',
      blurb: 'The investment banks and brokers that connect capital with the companies that need it: advising on deals, underwriting IPOs and bonds, making markets and producing research.',
      featured: [f('DNB Markets', 'dnbmarkets'), f('Pareto', 'paretosec'), f('ABG', 'abg'), f('Carnegie', 'carnegie'), f('Arctic', 'arcticsec')],
      groups: [
        { title: 'Investment banking (IBD)', items: [f('M&A advisory'), f('ECM — IPOs & equity'), f('DCM — bonds')] },
        { title: 'Sales & trading', items: [f('Equities'), f('FICC'), f('Market-making')] },
        { title: 'Research & brokerage', items: [f('Equity & credit research'), f('Buy / hold / sell'), f('Custody & prime'), f('Securities lending')] },
        { title: 'Houses', items: [f('DNB Markets', 'dnbmarkets'), f('Pareto Securities', 'paretosec'), f('ABG Sundal Collier', 'abg'), f('Carnegie', 'carnegie'), f('Arctic Securities', 'arcticsec'), f('SEB', 'seboslo'), f('Nordea', 'nordeacib'), f('Danske Bank', 'danskecib'), f('SpareBank 1 Markets', 'sb1markets'), f('Fearnley', 'fearnley'), f('Norne', 'norne'), f('Handelsbanken', 'handelscm'), f('GS · MS · JPM', 'jpmoslo')] }
      ] },

    { id: 'issuers', kind: 'issuers', title: 'Issuers · real economy', role: 'Who needs the capital',
      blurb: 'Where the money actually goes to work — listed champions in energy, seafood and shipping, the vast base of private firms and SMEs, the startups of tomorrow, and the state itself.',
      featured: [f('Höegh', 'hoegh'), f('Odfjell', 'odfjell'), f('Wallenius W.', 'walwil'), f('Grieg', 'grieg'), f('Color Line', 'colorline')],
      groups: [
        { title: 'Listed on Oslo Børs', items: [f('Equinor'), f('Aker BP'), f('Mowi'), f('SalMar'), f('Norsk Hydro'), f('Yara'), f('Kongsberg'), f('Nordic Semiconductor'), f('Tomra'), f('Kahoot')] },
        { title: 'Shipping & offshore', items: [f('Höegh Autoliners', 'hoegh'), f('Odfjell', 'odfjell'), f('Solstad', 'solstad'), f('Wallenius Wilhelmsen', 'walwil'), f('Grieg', 'grieg'), f('Color Line', 'colorline'), f('Frontline'), f('Flex LNG')] },
        { title: 'Private firms & SMEs', items: [f('The bulk of the economy')] },
        { title: 'Startups & scale-ups', items: [f('Funded by VC & angels')] },
        { title: 'State & municipalities', items: [f('Statsobligasjoner'), f('Kommunalbanken (KBN)')] }
      ] },

    // ===== right rail =====
    { id: 'bodies', kind: 'bodies', title: 'Industry bodies', role: 'Standards & representation',
      blurb: 'Trade associations and standard-setters that represent the industry, run market conventions and shape regulation.',
      featured: [], groups: [{ title: 'Bodies', items: [f('Finans Norge'), f('VFF'), f('NVCA'), f('Nordic Trustee'), f('VPFF')] }] },

    { id: 'energy', kind: 'energy', title: 'Energy & commodities', role: 'Power & commodity trading',
      blurb: 'Norway is an energy superpower, and a deep ecosystem of producers, utilities and commodity-trading houses turns oil, gas and hydropower into priced, hedged, tradable flows.',
      featured: [f('Statkraft', 'statkraft'), f('Equinor', 'equinor'), f('Nord Pool', 'nordpool'), f('MFT', 'mft'), f('Trafigura', 'trafigura')],
      groups: [
        { title: 'Producers & utilities', items: [f('Statkraft', 'statkraft'), f('Equinor', 'equinor'), f('Aneo', 'aneo'), f('Lyse', 'lyse'), f('Eidsiva', 'eidsiva'), f('Skagerak Energi', 'skagerak')] },
        { title: 'Power markets', items: [f('Nord Pool', 'nordpool')] },
        { title: 'Commodity traders', items: [f('MFT Energy', 'mft'), f('Centrica Energy', 'centrica'), f('InCommodities', 'incommodities'), f('Danske Commodities', 'danskecom'), f('Trafigura', 'trafigura'), f('Glencore', 'glencore')] }
      ] },

    // ===== bottom band =====
    { id: 'banks', kind: 'banks', title: 'Commercial & retail banks', role: 'Deposits · lending · payments',
      blurb: 'The plumbing of everyday finance: they take deposits, run the payment rails and lend to households and companies — funding much of it through covered bonds (OMF).',
      featured: [f('DNB', 'dnb'), f('Handelsbanken', 'handelsbanken'), f('SpareBank 1', 'sb1markets'), f('Sparebanken Møre', 'sbmore')],
      groups: [{ title: 'Banks', items: [f('DNB', 'dnb'), f('Nordea', 'nordeacib'), f('SpareBank 1 (SR / SMN / Nord)', 'sb1markets'), f('Sparebanken Vest / Sør / Møre', 'sbmore'), f('Handelsbanken', 'handelsbanken'), f('Danske Bank', 'danskecib'), f('Brage Finans', 'brage'), f('Landkreditt', 'landkreditt')] }] },

    { id: 'fintech', kind: 'fintech', title: 'Fintech & crypto', role: 'Digital access · payments · crypto',
      blurb: 'The challengers rebuilding access, payments and investing as software — plus a small but real crypto and digital-asset scene.',
      featured: [f('Nordnet', 'nordnet'), f('Firi', 'firi'), f('K33', 'k33'), f('Quantfolio', 'quantfolio'), f('NBX', 'nbx')],
      groups: [{ title: 'Players', items: [f('Vipps MobilePay'), f('Nordnet', 'nordnet'), f('Lunar'), f('Bank Norwegian'), f('Kron'), f('Settle'), f('Quantfolio', 'quantfolio'), f('Lucinity', 'lucinity'), f('K33', 'k33'), f('Firi', 'firi'), f('NBX', 'nbx')] }] },

    { id: 'infra', kind: 'infra', title: 'Market infrastructure', role: 'Listing · clearing · settlement',
      blurb: 'The exchange, central securities depository and clearing systems where securities are listed, traded and settled — now part of Euronext.',
      featured: [], groups: [{ title: 'Infrastructure', items: [f('Oslo Børs'), f('OSEBX / OBX'), f('Euronext'), f('Euronext Securities (VPS)'), f('CCP clearing'), f('NBO settlement')] }] },

    { id: 'quant', kind: 'quant', title: 'Quant & electronic trading', role: 'Liquidity · algos · systematic',
      blurb: 'The fast, systematic layer of the market: global market-makers and prop firms that provide liquidity, plus a few homegrown quant managers.',
      featured: [f('NorQuant', 'norquant')],
      groups: [{ title: 'Players', items: [f('Jane Street'), f('Optiver'), f('Flow Traders'), f('XTX'), f('Citadel Securities'), f('NorQuant', 'norquant'), f('Systematic & algo desks')] }] },

    { id: 'data', kind: 'data', title: 'Data, ratings & indices', role: 'Terminals · ratings · benchmarks',
      blurb: 'The information layer everyone runs on: terminals and market data, credit ratings, and the index benchmarks portfolios are measured against.',
      featured: [], groups: [{ title: 'Providers', items: [f('Bloomberg'), f('LSEG'), f('FactSet'), f('Infront'), f("Moody's"), f('S&P'), f('Fitch'), f('Nordic Credit Rating'), f('MSCI'), f('FTSE Russell')] }] },

    // ===== left rail =====
    { id: 'insure', kind: 'insurance', title: 'Insurance', role: 'Life & P&C · large asset owners',
      blurb: 'Life and property-&-casualty insurers — and the pension reserves they manage — make this one of the biggest pools of long-term capital in the country.',
      featured: [f('Gjensidige', 'gjensidige'), f('Storebrand', 'storebrand'), f('KLP', 'klp'), f('DNB Liv', 'dnbliv')],
      groups: [{ title: 'Insurers', items: [f('Gjensidige', 'gjensidige'), f('Storebrand', 'storebrand'), f('KLP', 'klp'), f('DNB Liv', 'dnbliv'), f('Nordea Liv', 'nordealiv'), f('If'), f('Tryg'), f('Fremtind'), f('Protector'), f('Gabler', 'gabler')] }] },

    { id: 're', kind: 'realestate', title: 'Real estate & mortgage', role: 'Property · mortgages · covered bonds',
      blurb: 'Property is where most Norwegian household wealth — and bank lending — actually sits. Mortgages are funded through covered bonds (OMF), and developers and landlords are major capital users.',
      featured: [f('Entra', 'entra'), f('Olav Thon', 'olavthon'), f('OBOS', 'obos'), f('Selvaag Bolig', 'selvaag')],
      groups: [{ title: 'Developers & landlords', items: [f('Entra', 'entra'), f('Olav Thon', 'olavthon'), f('OBOS', 'obos'), f('Selvaag Bolig', 'selvaag'), f('Fredensborg', 'fredensborg'), f('Mustad Eiendom', 'mustad'), f('Nordr', 'nordr'), f('Bane NOR Eiendom', 'banenor'), f('KLP Eiendom', 'klpeiendom')] },
        { title: 'Mortgage & agents', items: [f('Covered bonds (OMF)'), f('DNB Eiendom'), f('EiendomsMegler 1'), f('Husbanken')] }] },

    { id: 'serv', kind: 'services', title: 'Professional services', role: 'Consulting · audit · law',
      blurb: 'The advisers behind every deal, audit and restructuring — strategy consultants, the Big Four and the corporate law firms that make transactions happen.',
      featured: [f('McKinsey', 'mckinsey'), f('Deloitte', 'deloitte'), f('BAHR', 'bahr'), f('Wiersholm', 'wiersholm'), f('Thommessen', 'thommessen')],
      groups: [
        { title: 'Strategy consulting', items: [f('McKinsey', 'mckinsey'), f('BCG', 'bcg'), f('Bain', 'bain'), f('Kearney', 'kearney'), f('Accenture', 'accenture'), f('Arkwright', 'arkwright'), f('Implement', 'implement'), f('BearingPoint', 'bearingpoint')] },
        { title: 'Audit & advisory', items: [f('Deloitte', 'deloitte'), f('EY', 'ey'), f('KPMG', 'kpmg'), f('PwC', 'pwc'), f('BDO', 'bdo')] },
        { title: 'Law', items: [f('BAHR', 'bahr'), f('Wiersholm', 'wiersholm'), f('Thommessen', 'thommessen'), f('Schjødt', 'schjodt'), f('Wikborg Rein', 'wikborg'), f('Selmer', 'selmer'), f('Haavind', 'haavind'), f('Kvale', 'kvale'), f('Simonsen Vogt Wiig', 'svw')] }
      ] },

    { id: 'acad', kind: 'academia', title: 'Academia & talent', role: 'The talent pipeline',
      blurb: 'The business schools and universities that train the analysts, traders, quants and lawyers the whole system runs on.',
      featured: [], groups: [{ title: 'Institutions', items: [f('NHH'), f('BI'), f('NTNU'), f('UiO'), f('UiT'), f('OsloMet')] }] }
  ];

  // ---- the relationships -----------------------------------------------------
  const edges = [
    // forward value chain
    { from: 'owners', to: 'buyside', type: 'flow', label: 'allocate capital', always: true, fromSide: 'r', toSide: 'l' },
    { from: 'buyside', to: 'sell', type: 'flow', label: 'trade & execute', always: true, fromSide: 'r', toSide: 'l' },
    { from: 'sell', to: 'issuers', type: 'flow', label: 'raise capital', always: true, fromSide: 'r', toSide: 'l' },
    // the return loop
    { from: 'issuers', to: 'owners', type: 'flow', label: 'ownership, dividends & returns flow back', always: true, fromSide: 'b', toSide: 'b', bow: 'under' },
    // oversight
    { from: 'eu', to: 'fsa', type: 'oversight', label: 'EU / EEA rules via the EEA', fromSide: 't', toSide: 't', bow: 'over' },
    { from: 'norges', to: 'owners', type: 'oversight', label: 'monetary policy · houses NBIM', fromSide: 'b', toSide: 't' },
    { from: 'findep', to: 'owners', type: 'oversight', label: 'mandate · tax · budget', fromSide: 'b', toSide: 't' },
    { from: 'fsa', to: 'buyside', type: 'oversight', label: 'supervises', fromSide: 'b', toSide: 't' },
    { from: 'fsa', to: 'sell', type: 'oversight', label: 'supervises', fromSide: 'b', toSide: 't' },
    { from: 'funding', to: 'issuers', type: 'oversight', label: 'grants · loans · guarantees', fromSide: 'b', toSide: 't' },
    // markets
    { from: 'issuers', to: 'infra', type: 'market', label: 'list & trade here', fromSide: 'b', toSide: 't' },
    { from: 'infra', to: 'sell', type: 'market', label: 'clearing & settlement', fromSide: 't', toSide: 'b' },
    { from: 'quant', to: 'infra', type: 'market', label: 'liquidity & algo trading', fromSide: 'l', toSide: 'r' },
    { from: 'energy', to: 'issuers', type: 'market', label: 'trade power & commodities', fromSide: 'l', toSide: 'r' },
    // banking & credit
    { from: 'banks', to: 'owners', type: 'flow', label: 'deposits & savings', fromSide: 't', toSide: 'b' },
    { from: 're', to: 'banks', type: 'flow', label: 'mortgages & covered bonds (OMF)', fromSide: 'r', toSide: 'l' },
    { from: 'fintech', to: 'banks', type: 'flow', label: 'digital access & payments', fromSide: 'l', toSide: 'r' },
    { from: 'insure', to: 'owners', type: 'flow', label: 'major asset owners', fromSide: 'r', toSide: 'l' },
    // advice & talent
    { from: 'serv', to: 'owners', type: 'advice', label: 'advise: deals, audit & law', fromSide: 'r', toSide: 'l' },
    { from: 'acad', to: 'serv', type: 'talent', label: 'talent pipeline', fromSide: 'b', toSide: 't' }
  ];

  // domain order for the legend chips & DOM stacking on mobile
  const order = ['eu', 'norges', 'findep', 'fsa', 'funding', 'owners', 'buyside', 'sell', 'issuers',
    'energy', 'banks', 'fintech', 'infra', 'quant', 'data', 'insure', 're', 'serv', 'acad', 'bodies'];

  // logos that are near-white (built for dark backgrounds) — shown on a dark chip
  const darkLogos = ['nysno-climate-investments.svg', 'awilhelmsen.svg', 'pareto-am.png',
    'carn-capital.png', 'cubera-wide.png', 'sandwater.png', 'nord-pool-wide.png',
    'centrica-energy.svg', 'arkwright-consulting-wide.png', 'schjodt-law.png'];

  window.FL = { palette, edgeStyles, nodes, edges, order, darkLogos, logoBase: 'logos/' };
})();
