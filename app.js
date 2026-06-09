// Helper function to map country names to ISO codes for FlagCDN
function getCountryCode(countryName) {
    const mapping = {
        "argentina": "ar",
        "france": "fr",
        "germany": "de",
        "west germany": "de",
        "spain": "es",
        "italy": "it",
        "brazil": "br",
        "england": "gb-eng",
        "uruguay": "uy",
        "mexico": "mx",
        "south africa": "za",
        "south korea": "kr",
        "korea republic": "kr",
        "czechia": "cz",
        "canada": "ca",
        "bosnia & herzegovina": "ba",
        "bosnia and herzegovina": "ba",
        "qatar": "qa",
        "switzerland": "ch",
        "morocco": "ma",
        "haiti": "ht",
        "scotland": "gb-sct",
        "usa": "us",
        "united states": "us",
        "paraguay": "py",
        "australia": "au",
        "turkey": "tr",
        "turkiye": "tr",
        "curacao": "cw",
        "cote d'ivoire": "ci",
        "ecuador": "ec",
        "netherlands": "nl",
        "japan": "jp",
        "sweden": "se",
        "tunisia": "tn",
        "belgium": "be",
        "egypt": "eg",
        "iran": "ir",
        "new zealand": "nz",
        "cabo verde": "cv",
        "cape verde": "cv",
        "saudi arabia": "sa",
        "senegal": "sn",
        "iraq": "iq",
        "norway": "no",
        "algeria": "dz",
        "austria": "at",
        "jordan": "jo",
        "portugal": "pt",
        "dr congo": "cd",
        "congo dr": "cd",
        "uzbekistan": "uz",
        "colombia": "co",
        "croatia": "hr",
        "ghana": "gh",
        "panama": "pa"
    };
    const clean = countryName.toLowerCase().trim();
    return mapping[clean] || "un";
}

function getFlagImgHTML(countryName, width = 24, isCircle = false) {
    const code = getCountryCode(countryName);
    const style = isCircle 
        ? `width: 100%; height: 100%; object-fit: cover; border-radius: 50%;` 
        : `width: ${width}px; height: auto; border-radius: 2px; box-shadow: 0 1px 3px rgba(0,0,0,0.2); vertical-align: middle;`;
    return `<img src="https://flagcdn.com/w80/${code}.png" class="flag-icon-img" alt="${countryName} flag" style="${style}">`;
}

// Historical World Cup Champions Dataset (1930-2022)
const championsData = [
    {
        year: 2022,
        winner: "Argentina",
        flag: "🇦🇷",
        runnerUp: "France",
        score: "3-3 (4-2 pen)",
        matchesPlayed: 7,
        wins: 4,
        draws: 2,
        losses: 1,
        goalsScored: 15,
        goalsConceded: 8,
        cleanSheets: 3,
        possession: 57.4,
        tacticalProfile: "Dynamic, hybrid transition system built to maximize Lionel Messi's playmaking. Possessed high tactical flexibility, combining solid defensive block configurations with lethal vertical counter-attacks and possession control.",
        matches: [
            { stage: "Group Stage", opponent: "Saudi Arabia", score: "1-2", result: "L", cleanSheet: false },
            { stage: "Group Stage", opponent: "Mexico", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "Poland", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Round of 16", opponent: "Australia", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Quarter-Final", opponent: "Netherlands", score: "2-2 (4-3 pen)", result: "D", cleanSheet: false },
            { stage: "Semi-Final", opponent: "Croatia", score: "3-0", result: "W", cleanSheet: true },
            { stage: "Final", opponent: "France", score: "3-3 (4-2 pen)", result: "D", cleanSheet: false }
        ]
    },
    {
        year: 2018,
        winner: "France",
        flag: "🇫🇷",
        runnerUp: "Croatia",
        score: "4-2",
        matchesPlayed: 7,
        wins: 6,
        draws: 1,
        losses: 0,
        goalsScored: 14,
        goalsConceded: 6,
        cleanSheets: 4,
        possession: 49.0,
        tacticalProfile: "Pragmatic, compact defensive shape focused on rapid counter-attacks utilizing Kylian Mbappé's blistering pace and Antoine Griezmann's spatial awareness. Dominant in physical duels and set pieces.",
        matches: [
            { stage: "Group Stage", opponent: "Australia", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Group Stage", opponent: "Peru", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "Denmark", score: "0-0", result: "D", cleanSheet: true },
            { stage: "Round of 16", opponent: "Argentina", score: "4-3", result: "W", cleanSheet: false },
            { stage: "Quarter-Final", opponent: "Uruguay", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Semi-Final", opponent: "Belgium", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Final", opponent: "Croatia", score: "4-2", result: "W", cleanSheet: false }
        ]
    },
    {
        year: 2014,
        winner: "Germany",
        flag: "🇩🇪",
        runnerUp: "Argentina",
        score: "1-0 (aet)",
        matchesPlayed: 7,
        wins: 6,
        draws: 1,
        losses: 0,
        goalsScored: 18,
        goalsConceded: 4,
        cleanSheets: 4,
        possession: 60.7,
        tacticalProfile: "High-intensity possession and positional play, heavy counter-pressing, and fluid attacking rotations. Blessed with a legendary midfield control unit (Kroos, Schweinsteiger) and dynamic wide players.",
        matches: [
            { stage: "Group Stage", opponent: "Portugal", score: "4-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "Ghana", score: "2-2", result: "D", cleanSheet: false },
            { stage: "Group Stage", opponent: "USA", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Round of 16", opponent: "Algeria", score: "2-1 (aet)", result: "W", cleanSheet: false },
            { stage: "Quarter-Final", opponent: "France", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Semi-Final", opponent: "Brazil", score: "7-1", result: "W", cleanSheet: false },
            { stage: "Final", opponent: "Argentina", score: "1-0 (aet)", result: "W", cleanSheet: true }
        ]
    },
    {
        year: 2010,
        winner: "Spain",
        flag: "🇪🇸",
        runnerUp: "Netherlands",
        score: "1-0 (aet)",
        matchesPlayed: 7,
        wins: 6,
        draws: 0,
        losses: 1,
        goalsScored: 8,
        goalsConceded: 2,
        cleanSheets: 5,
        possession: 67.0,
        tacticalProfile: "The absolute peak of Tiki-Taka. Dominated games entirely through short-passing combinations, extreme possession control, and an immediate chokehold counter-press upon losing the ball. Conceded only 2 goals.",
        matches: [
            { stage: "Group Stage", opponent: "Switzerland", score: "0-1", result: "L", cleanSheet: false },
            { stage: "Group Stage", opponent: "Honduras", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "Chile", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Round of 16", opponent: "Portugal", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Quarter-Final", opponent: "Paraguay", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Semi-Final", opponent: "Germany", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Final", opponent: "Netherlands", score: "1-0 (aet)", result: "W", cleanSheet: true }
        ]
    },
    {
        year: 2006,
        winner: "Italy",
        flag: "🇮🇹",
        runnerUp: "France",
        score: "1-1 (5-3 pen)",
        matchesPlayed: 7,
        wins: 5,
        draws: 2,
        losses: 0,
        goalsScored: 12,
        goalsConceded: 2,
        cleanSheets: 5,
        possession: 48.7,
        tacticalProfile: "Masterclass defensive resilience anchored by Fabio Cannavaro and Gianluigi Buffon. Extremely compact structure that absorbed pressure and countered with clinical efficiency and elite set-play operations.",
        matches: [
            { stage: "Group Stage", opponent: "Ghana", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "USA", score: "1-1", result: "D", cleanSheet: false },
            { stage: "Group Stage", opponent: "Czechia", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Round of 16", opponent: "Australia", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Quarter-Final", opponent: "Ukraine", score: "3-0", result: "W", cleanSheet: true },
            { stage: "Semi-Final", opponent: "Germany", score: "2-0 (aet)", result: "W", cleanSheet: true },
            { stage: "Final", opponent: "France", score: "1-1 (5-3 pen)", result: "D", cleanSheet: false }
        ]
    },
    {
        year: 2002,
        winner: "Brazil",
        flag: "🇧🇷",
        runnerUp: "Germany",
        score: "2-0",
        matchesPlayed: 7,
        wins: 7,
        draws: 0,
        losses: 0,
        goalsScored: 18,
        goalsConceded: 4,
        cleanSheets: 4,
        possession: 54.0,
        tacticalProfile: "Led by the legendary Three R's (Ronaldo, Ronaldinho, Rivaldo) in a fluid 3-5-2 system. Blended individual artistic genius with strong wing-back overlaps (Cafu, Roberto Carlos) and a balanced defensive spine.",
        matches: [
            { stage: "Group Stage", opponent: "Turkey", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Group Stage", opponent: "China", score: "4-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "Costa Rica", score: "5-2", result: "W", cleanSheet: false },
            { stage: "Round of 16", opponent: "Belgium", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Quarter-Final", opponent: "England", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Semi-Final", opponent: "Turkey", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Final", opponent: "Germany", score: "2-0", result: "W", cleanSheet: true }
        ]
    },
    {
        year: 1998,
        winner: "France",
        flag: "🇫🇷",
        runnerUp: "Brazil",
        score: "3-0",
        matchesPlayed: 7,
        wins: 6,
        draws: 1,
        losses: 0,
        goalsScored: 15,
        goalsConceded: 2,
        cleanSheets: 5,
        possession: null,
        tacticalProfile: "A legendary defensive line (Thuram, Blanc, Desailly, Lizarazu) combined with Zinedine Zidane's midfield magic. Relied on physical dominance, tactical discipline, and strong defensive foundations.",
        matches: [
            { stage: "Group Stage", opponent: "South Africa", score: "3-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "Saudi Arabia", score: "4-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "Denmark", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Round of 16", opponent: "Paraguay", score: "1-0 (aet)", result: "W", cleanSheet: true },
            { stage: "Quarter-Final", opponent: "Italy", score: "0-0 (4-3 pen)", result: "D", cleanSheet: true },
            { stage: "Semi-Final", opponent: "Croatia", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Final", opponent: "Brazil", score: "3-0", result: "W", cleanSheet: true }
        ]
    },
    {
        year: 1994,
        winner: "Brazil",
        flag: "🇧🇷",
        runnerUp: "Italy",
        score: "0-0 (3-2 pen)",
        matchesPlayed: 7,
        wins: 5,
        draws: 2,
        losses: 0,
        goalsScored: 11,
        goalsConceded: 3,
        cleanSheets: 5,
        possession: null,
        tacticalProfile: "A more pragmatic, defensively solid Brazilian side than in years past. Balanced by the lethal strike partnership of Romário and Bebeto up front, alongside a hard-working, structured midfield.",
        matches: [
            { stage: "Group Stage", opponent: "Russia", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "Cameroon", score: "3-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "Sweden", score: "1-1", result: "D", cleanSheet: false },
            { stage: "Round of 16", opponent: "USA", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Quarter-Final", opponent: "Netherlands", score: "3-2", result: "W", cleanSheet: false },
            { stage: "Semi-Final", opponent: "Sweden", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Final", opponent: "Italy", score: "0-0 (3-2 pen)", result: "D", cleanSheet: true }
        ]
    },
    {
        year: 1990,
        winner: "West Germany",
        flag: "🇩🇪",
        runnerUp: "Argentina",
        score: "1-0",
        matchesPlayed: 7,
        wins: 5,
        draws: 2,
        losses: 0,
        goalsScored: 15,
        goalsConceded: 3,
        cleanSheets: 2,
        possession: null,
        tacticalProfile: "Powerful, athletic, and tactically disciplined team directed by Lothar Matthäus. Used a solid sweeper system, strong wing-backs, and clinical finishing to dominate a highly defensive tournament.",
        matches: [
            { stage: "Group Stage", opponent: "Yugoslavia", score: "4-1", result: "W", cleanSheet: false },
            { stage: "Group Stage", opponent: "UAE", score: "5-1", result: "W", cleanSheet: false },
            { stage: "Group Stage", opponent: "Colombia", score: "1-1", result: "D", cleanSheet: false },
            { stage: "Round of 16", opponent: "Netherlands", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Quarter-Final", opponent: "Czechoslovakia", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Semi-Final", opponent: "England", score: "1-1 (4-3 pen)", result: "D", cleanSheet: false },
            { stage: "Final", opponent: "Argentina", score: "1-0", result: "W", cleanSheet: true }
        ]
    },
    {
        year: 1986,
        winner: "Argentina",
        flag: "🇦🇷",
        runnerUp: "West Germany",
        score: "3-2",
        matchesPlayed: 7,
        wins: 6,
        draws: 1,
        losses: 0,
        goalsScored: 14,
        goalsConceded: 5,
        cleanSheets: 3,
        possession: null,
        tacticalProfile: "Organized around the absolute genius of Diego Maradona in a flexible 3-5-2 system. Provided a solid defensive foundation that allowed Maradona creative freedom to dismantle opposing lines single-handedly.",
        matches: [
            { stage: "Group Stage", opponent: "South Korea", score: "3-1", result: "W", cleanSheet: false },
            { stage: "Group Stage", opponent: "Italy", score: "1-1", result: "D", cleanSheet: false },
            { stage: "Group Stage", opponent: "Bulgaria", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Round of 16", opponent: "Uruguay", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Quarter-Final", opponent: "England", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Semi-Final", opponent: "Belgium", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Final", opponent: "West Germany", score: "3-2", result: "W", cleanSheet: false }
        ]
    },
    {
        year: 1982,
        winner: "Italy",
        flag: "🇮🇹",
        runnerUp: "West Germany",
        score: "3-1",
        matchesPlayed: 7,
        wins: 4,
        draws: 3,
        losses: 0,
        goalsScored: 12,
        goalsConceded: 6,
        cleanSheets: 2,
        possession: null,
        tacticalProfile: "Classic Italian tactical cunning. Stood out for the 'Zona Mista' system, solid man-marking (Gentile on Maradona/Zico), and the clinical scoring run of Paolo Rossi in the knockout stages.",
        matches: [
            { stage: "Group Stage", opponent: "Poland", score: "0-0", result: "D", cleanSheet: true },
            { stage: "Group Stage", opponent: "Peru", score: "1-1", result: "D", cleanSheet: false },
            { stage: "Group Stage", opponent: "Cameroon", score: "1-1", result: "D", cleanSheet: false },
            { stage: "Round 2 Group", opponent: "Argentina", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Round 2 Group", opponent: "Brazil", score: "3-2", result: "W", cleanSheet: false },
            { stage: "Semi-Final", opponent: "Poland", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Final", opponent: "West Germany", score: "3-1", result: "W", cleanSheet: false }
        ]
    },
    {
        year: 1978,
        winner: "Argentina",
        flag: "🇦🇷",
        runnerUp: "Netherlands",
        score: "3-1 (aet)",
        matchesPlayed: 7,
        wins: 5,
        draws: 1,
        losses: 1,
        goalsScored: 15,
        goalsConceded: 4,
        cleanSheets: 3,
        possession: null,
        tacticalProfile: "High-intensity, aggressive pressing and attacking fluidity under César Luis Menotti. Mario Kempes provided clinical finishing, backed by a passionate home support and physical robustness.",
        matches: [
            { stage: "Group Stage 1", opponent: "Hungary", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Group Stage 1", opponent: "France", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Group Stage 1", opponent: "Italy", score: "0-1", result: "L", cleanSheet: false },
            { stage: "Group Stage 2", opponent: "Poland", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Group Stage 2", opponent: "Brazil", score: "0-0", result: "D", cleanSheet: true },
            { stage: "Group Stage 2", opponent: "Peru", score: "6-0", result: "W", cleanSheet: true },
            { stage: "Final", opponent: "Netherlands", score: "3-1 (aet)", result: "W", cleanSheet: false }
        ]
    },
    {
        year: 1974,
        winner: "West Germany",
        flag: "🇩🇪",
        runnerUp: "Netherlands",
        score: "2-1",
        matchesPlayed: 7,
        wins: 6,
        draws: 0,
        losses: 1,
        goalsScored: 13,
        goalsConceded: 4,
        cleanSheets: 4,
        possession: null,
        tacticalProfile: "Organized around Franz Beckenbauer's pioneering role as an attacking sweeper (Libero). Showcased high physical stamina, tactical versatility, and Gerd Müller's clinical positioning in the box.",
        matches: [
            { stage: "Group Stage 1", opponent: "Chile", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Group Stage 1", opponent: "Australia", score: "3-0", result: "W", cleanSheet: true },
            { stage: "Group Stage 1", opponent: "East Germany", score: "0-1", result: "L", cleanSheet: false },
            { stage: "Group Stage 2", opponent: "Yugoslavia", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Group Stage 2", opponent: "Sweden", score: "4-2", result: "W", cleanSheet: false },
            { stage: "Group Stage 2", opponent: "Poland", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Final", opponent: "Netherlands", score: "2-1", result: "W", cleanSheet: false }
        ]
    },
    {
        year: 1970,
        winner: "Brazil",
        flag: "🇧🇷",
        runnerUp: "Italy",
        score: "4-1",
        matchesPlayed: 6,
        wins: 6,
        draws: 0,
        losses: 0,
        goalsScored: 19,
        goalsConceded: 7,
        cleanSheets: 1,
        possession: null,
        tacticalProfile: "Widely regarded as the greatest team ever assembled. Boasted a fluid 4-2-4 / 4-5-1 structure where five legendary number 10s (Pelé, Tostão, Rivellino, Gérson, Jairzinho) played in perfect harmony.",
        matches: [
            { stage: "Group Stage", opponent: "Czechoslovakia", score: "4-1", result: "W", cleanSheet: false },
            { stage: "Group Stage", opponent: "England", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "Romania", score: "3-2", result: "W", cleanSheet: false },
            { stage: "Quarter-Final", opponent: "Peru", score: "4-2", result: "W", cleanSheet: false },
            { stage: "Semi-Final", opponent: "Uruguay", score: "3-1", result: "W", cleanSheet: false },
            { stage: "Final", opponent: "Italy", score: "4-1", result: "W", cleanSheet: false }
        ]
    },
    {
        year: 1966,
        winner: "England",
        flag: "🇬🇧",
        runnerUp: "West Germany",
        score: "4-2 (aet)",
        matchesPlayed: 6,
        wins: 5,
        draws: 1,
        losses: 0,
        goalsScored: 11,
        goalsConceded: 3,
        cleanSheets: 4,
        possession: null,
        tacticalProfile: "Alf Ramsey's 'Wingless Wonders'. Ditching traditional wingers in favor of a narrow, highly structured, hard-working midfield (Bobby Charlton, Nobby Stiles). Strong defensive core anchored by Gordon Banks.",
        matches: [
            { stage: "Group Stage", opponent: "Uruguay", score: "0-0", result: "D", cleanSheet: true },
            { stage: "Group Stage", opponent: "Mexico", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "France", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Quarter-Final", opponent: "Argentina", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Semi-Final", opponent: "Portugal", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Final", opponent: "West Germany", score: "4-2 (aet)", result: "W", cleanSheet: false }
        ]
    },
    {
        year: 1962,
        winner: "Brazil",
        flag: "🇧🇷",
        runnerUp: "Czechoslovakia",
        score: "3-1",
        matchesPlayed: 6,
        wins: 5,
        draws: 1,
        losses: 0,
        goalsScored: 14,
        goalsConceded: 5,
        cleanSheets: 2,
        possession: null,
        tacticalProfile: "Faced an early setback with Pelé's injury, but rose to the occasion under Garrincha's absolute dribbling and goalscoring mastery. Played a balanced, mature 4-3-3 shape.",
        matches: [
            { stage: "Group Stage", opponent: "Mexico", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "Czechoslovakia", score: "0-0", result: "D", cleanSheet: true },
            { stage: "Group Stage", opponent: "Spain", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Quarter-Final", opponent: "England", score: "3-1", result: "W", cleanSheet: false },
            { stage: "Semi-Final", opponent: "Chile", score: "4-2", result: "W", cleanSheet: false },
            { stage: "Final", opponent: "Czechoslovakia", score: "3-1", result: "W", cleanSheet: false }
        ]
    },
    {
        year: 1958,
        winner: "Brazil",
        flag: "🇧🇷",
        runnerUp: "Sweden",
        score: "5-2",
        matchesPlayed: 6,
        wins: 5,
        draws: 1,
        losses: 0,
        goalsScored: 16,
        goalsConceded: 4,
        cleanSheets: 4,
        possession: null,
        tacticalProfile: "Introduced the world to a 17-year-old Pelé and Garrincha. Played a revolutionary, highly fluid 4-2-4 system combining rapid technical interchanges, attacking flair, and tactical innovation.",
        matches: [
            { stage: "Group Stage", opponent: "Austria", score: "3-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "England", score: "0-0", result: "D", cleanSheet: true },
            { stage: "Group Stage", opponent: "Soviet Union", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Quarter-Final", opponent: "Wales", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Semi-Final", opponent: "France", score: "5-2", result: "W", cleanSheet: false },
            { stage: "Final", opponent: "Sweden", score: "5-2", result: "W", cleanSheet: false }
        ]
    },
    {
        year: 1954,
        winner: "West Germany",
        flag: "🇩🇪",
        runnerUp: "Hungary",
        score: "3-2",
        matchesPlayed: 6,
        wins: 5,
        draws: 0,
        losses: 1,
        goalsScored: 25,
        goalsConceded: 14,
        cleanSheets: 1,
        possession: null,
        tacticalProfile: "The 'Miracle of Bern'. Overcame the legendary, seemingly unbeatable Hungarian 'Mighty Magyars' in the final. Showcased high physical conditioning, team cohesion, and clever tactical adjustments by Sepp Herberger.",
        matches: [
            { stage: "Group Stage", opponent: "Turkey", score: "4-1", result: "W", cleanSheet: false },
            { stage: "Group Stage", opponent: "Hungary", score: "3-8", result: "L", cleanSheet: false },
            { stage: "Group Play-off", opponent: "Turkey", score: "7-2", result: "W", cleanSheet: false },
            { stage: "Quarter-Final", opponent: "Yugoslavia", score: "2-0", result: "W", cleanSheet: true },
            { stage: "Semi-Final", opponent: "Austria", score: "6-1", result: "W", cleanSheet: false },
            { stage: "Final", opponent: "Hungary", score: "3-2", result: "W", cleanSheet: false }
        ]
    },
    {
        year: 1950,
        winner: "Uruguay",
        flag: "🇺🇾",
        runnerUp: "Brazil",
        score: "2-1",
        matchesPlayed: 4,
        wins: 3,
        draws: 1,
        losses: 0,
        goalsScored: 15,
        goalsConceded: 5,
        cleanSheets: 1,
        possession: null,
        tacticalProfile: "Responsible for the famous 'Maracanazo'. A tactically resilient, fearless squad led by Obdulio Varela, using aggressive man-marking and direct counter-attacking plays to silence 200,000 Brazilians.",
        matches: [
            { stage: "Group Stage", opponent: "Bolivia", score: "8-0", result: "W", cleanSheet: true },
            { stage: "Final Round", opponent: "Spain", score: "2-2", result: "D", cleanSheet: false },
            { stage: "Final Round", opponent: "Sweden", score: "3-2", result: "W", cleanSheet: false },
            { stage: "Final Round", opponent: "Brazil", score: "2-1", result: "W", cleanSheet: false }
        ]
    },
    {
        year: 1938,
        winner: "Italy",
        flag: "🇮🇹",
        runnerUp: "Hungary",
        score: "4-2",
        matchesPlayed: 4,
        wins: 4,
        draws: 0,
        losses: 0,
        goalsScored: 11,
        goalsConceded: 5,
        cleanSheets: 0,
        possession: null,
        tacticalProfile: "Vittorio Pozzo's 'Metodo' system (a precursor to the W-M formation). Extremely fit and organized team that focused on solid central defensive pivots and rapid vertical transitions.",
        matches: [
            { stage: "Round of 16", opponent: "Norway", score: "2-1 (aet)", result: "W", cleanSheet: false },
            { stage: "Quarter-Final", opponent: "France", score: "3-1", result: "W", cleanSheet: false },
            { stage: "Semi-Final", opponent: "Brazil", score: "2-1", result: "W", cleanSheet: false },
            { stage: "Final", opponent: "Hungary", score: "4-2", result: "W", cleanSheet: false }
        ]
    },
    {
        year: 1934,
        winner: "Italy",
        flag: "🇮🇹",
        runnerUp: "Czechoslovakia",
        score: "2-1 (aet)",
        matchesPlayed: 5,
        wins: 4,
        draws: 1,
        losses: 0,
        goalsScored: 12,
        goalsConceded: 3,
        cleanSheets: 2,
        possession: null,
        tacticalProfile: "Physically imposing, aggressive, and highly organized team under Pozzo. Used rapid long passes to bypass midfields and relied on elite defensive man-marking to choke opposition play.",
        matches: [
            { stage: "Round of 16", opponent: "USA", score: "7-1", result: "W", cleanSheet: false },
            { stage: "Quarter-Final", opponent: "Spain", score: "1-1", result: "D", cleanSheet: false },
            { stage: "Quarter-Final Replay", opponent: "Spain", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Semi-Final", opponent: "Austria", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Final", opponent: "Czechoslovakia", score: "2-1 (aet)", result: "W", cleanSheet: false }
        ]
    },
    {
        year: 1930,
        winner: "Uruguay",
        flag: "🇺🇾",
        runnerUp: "Argentina",
        score: "4-2",
        matchesPlayed: 4,
        wins: 4,
        draws: 0,
        losses: 0,
        goalsScored: 15,
        goalsConceded: 3,
        cleanSheets: 2,
        possession: null,
        tacticalProfile: "The inaugural champions. Possessed outstanding team synergy and individual skill (José Andrade). Played a classic 2-3-5 pyramid formation with fluid attacking wingers and a physical defensive spine.",
        matches: [
            { stage: "Group Stage", opponent: "Peru", score: "1-0", result: "W", cleanSheet: true },
            { stage: "Group Stage", opponent: "Romania", score: "4-0", result: "W", cleanSheet: true },
            { stage: "Semi-Final", opponent: "Yugoslavia", score: "6-1", result: "W", cleanSheet: false },
            { stage: "Final", opponent: "Argentina", score: "4-2", result: "W", cleanSheet: false }
        ]
    }
];

// World Cup 2026 Dataset
const worldCup2026 = {
    groups: [
        { name: "Group A", teams: ["Mexico", "South Africa", "South Korea", "Czechia"], flags: ["🇲🇽", "🇿🇦", "🇰🇷", "🇨🇿"] },
        { name: "Group B", teams: ["Canada", "Bosnia & Herzegovina", "Qatar", "Switzerland"], flags: ["🇨🇦", "🇧🇦", "🇶🇦", "🇨🇭"] },
        { name: "Group C", teams: ["Brazil", "Morocco", "Haiti", "Scotland"], flags: ["🇧🇷", "🇲🇦", "🇭🇹", "🏴󠁧󠁢󠁳󠁣󠁴󠁿"] },
        { name: "Group D", teams: ["USA", "Paraguay", "Australia", "Turkey"], flags: ["🇺🇸", "🇵🇾", "🇦🇺", "🇹🇷"] },
        { name: "Group E", teams: ["Germany", "Curacao", "Cote d'Ivoire", "Ecuador"], flags: ["🇩🇪", "🇨🇼", "🇨🇮", "🇪🇨"] },
        { name: "Group F", teams: ["Netherlands", "Japan", "Sweden", "Tunisia"], flags: ["🇳🇱", "🇯🇵", "🇸🇪", "🇹🇳"] },
        { name: "Group G", teams: ["Belgium", "Egypt", "Iran", "New Zealand"], flags: ["🇧🇪", "🇪🇬", "🇮🇷", "🇳🇿"] },
        { name: "Group H", teams: ["Spain", "Cabo Verde", "Saudi Arabia", "Uruguay"], flags: ["🇪🇸", "🇨🇻", "🇸🇦", "🇺🇾"] },
        { name: "Group I", teams: ["France", "Senegal", "Iraq", "Norway"], flags: ["🇫🇷", "🇸🇳", "🇮🇶", "🇳🇴"] },
        { name: "Group J", teams: ["Argentina", "Algeria", "Austria", "Jordan"], flags: ["🇦🇷", "🇩🇿", "🇦🇹", "🇯🇴"] },
        { name: "Group K", teams: ["Portugal", "DR Congo", "Uzbekistan", "Colombia"], flags: ["🇵🇹", "🇨🇩", "🇺🇿", "🇨🇴"] },
        { name: "Group L", teams: ["England", "Croatia", "Ghana", "Panama"], flags: ["🏴󠁧󠁢󠁥󠁮󠁧󠁿", "🇭🇷", "🇬🇭", "🇵🇦"] }
    ],
    venues: [
        { city: "Mexico City", stadium: "Estadio Azteca", capacity: 87523, country: "Mexico", flag: "🇲🇽" },
        { city: "New York/New Jersey", stadium: "MetLife Stadium (Final Venue)", capacity: 82500, country: "USA", flag: "🇺🇸" },
        { city: "Dallas (Arlington)", stadium: "AT&T Stadium", capacity: 80000, country: "USA", flag: "🇺🇸" },
        { city: "Los Angeles Stadium", stadium: "SoFi Stadium", capacity: 70240, country: "USA", flag: "🇺🇸" },
        { city: "Atlanta", stadium: "Mercedes-Benz Stadium", capacity: 71000, country: "USA", flag: "🇺🇸" },
        { city: "Toronto", stadium: "BMO Field", capacity: 45736, country: "Canada", flag: "🇨🇦" },
        { city: "Vancouver", stadium: "BC Place", capacity: 54500, country: "Canada", flag: "🇨🇦" },
        { city: "Guadalajara", stadium: "Estadio Akron", capacity: 48070, country: "Mexico", flag: "🇲🇽" },
        { city: "Monterrey", stadium: "Estadio BBVA", capacity: 53500, country: "Mexico", flag: "🇲🇽" }
    ],
    openingMatches: [
        {
            team1: "Mexico", team1Flag: "🇲🇽",
            team2: "South Africa", team2Flag: "🇿🇦",
            date: "June 11, 2026",
            time: "18:00 Local",
            stadium: "Estadio Azteca",
            city: "Mexico City",
            group: "Group A (Opening Match)"
        },
        {
            team1: "South Korea", team1Flag: "🇰🇷",
            team2: "Czechia", team2Flag: "🇨🇿",
            date: "June 11, 2026",
            time: "20:30 Local",
            stadium: "Estadio Guadalajara",
            city: "Guadalajara",
            group: "Group A"
        },
        {
            team1: "Canada", team1Flag: "🇨🇦",
            team2: "Bosnia & Herzegovina", team2Flag: "🇧🇦",
            date: "June 12, 2026",
            time: "17:00 Local",
            stadium: "Toronto Stadium",
            city: "Toronto",
            group: "Group B"
        },
        {
            team1: "USA", team1Flag: "🇺🇸",
            team2: "Paraguay", team2Flag: "🇵🇾",
            date: "June 12, 2026",
            time: "19:00 Local",
            stadium: "Los Angeles Stadium",
            city: "Los Angeles",
            group: "Group D"
        }
    ]
};

// Global Chart variables to avoid duplication errors
let trendsChartInstance = null;
let cleanSheetsChartInstance = null;
let possessionChartInstance = null;
let comparisonChartInstance = null;

// DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
    // Nav Navigation Toggling
    setupNavigation();
    
    // Countdown Timer Init
    startCountdown();
    
    // Dashboard Stats Calculation
    loadDashboardStats();
    
    // Champions Explorer Loader
    renderChampionsGrid();
    setupExplorerFilters();
    
    // Trend Analytics Loader
    initTrendCharts("goals");
    setupTrendSelect();
    
    // Compare View Loader
    initComparisonWidget();
    
    // World Cup 2026 Loader
    renderWorldCup2026Hub();
});

// Navigation Controller
function setupNavigation() {
    const navButtons = document.querySelectorAll(".nav-item");
    const tabContents = document.querySelectorAll(".tab-content");
    
    navButtons.forEach(button => {
        button.addEventListener("click", () => {
            const targetTab = button.getAttribute("data-tab");
            
            navButtons.forEach(btn => btn.classList.remove("active"));
            tabContents.forEach(tab => tab.classList.remove("active"));
            
            button.classList.add("active");
            document.getElementById(targetTab).classList.add("active");
            
            // Adjust charts resizing if they are on the newly displayed tab
            if (targetTab === "trends-tab") {
                setTimeout(() => {
                    if (trendsChartInstance) trendsChartInstance.resize();
                    if (cleanSheetsChartInstance) cleanSheetsChartInstance.resize();
                    if (possessionChartInstance) possessionChartInstance.resize();
                }, 50);
            } else if (targetTab === "compare-tab") {
                setTimeout(() => {
                    if (comparisonChartInstance) comparisonChartInstance.resize();
                }, 50);
            }
        });
    });
}

// 2026 World Cup Countdown Timer
function startCountdown() {
    // Opening Match: June 11, 2026 at 18:00 Mexico Time (Central Standard Time / UTC-6)
    // In UTC: June 12, 2026 00:00:00 (approx)
    // Let's count down to June 11, 2026, 18:00:00 local time (which matches the user local clock offset)
    const targetDate = new Date("2026-06-11T18:00:00");
    
    const timeNumDays = document.getElementById("days-val");
    const timeNumHours = document.getElementById("hours-val");
    const timeNumMins = document.getElementById("mins-val");
    const timeNumSecs = document.getElementById("secs-val");
    
    function updateClock() {
        const now = new Date();
        const diff = targetDate - now;
        
        if (diff <= 0) {
            document.querySelector(".countdown-container").innerHTML = `
                <div class="countdown-label" style="color: var(--primary)">
                    <i class="lucide-sparkles"></i> World Cup 2026 is LIVE!
                </div>
            `;
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / 1000 / 60) % 60);
        const secs = Math.floor((diff / 1000) % 60);
        
        timeNumDays.textContent = String(days).padStart(2, "0");
        timeNumHours.textContent = String(hours).padStart(2, "0");
        timeNumMins.textContent = String(mins).padStart(2, "0");
        timeNumSecs.textContent = String(secs).padStart(2, "0");
    }
    
    updateClock();
    setInterval(updateClock, 1000);
}

// Dashboard High-Level Stats Loader
function loadDashboardStats() {
    // 1. Most successful team
    const titlesCount = {};
    championsData.forEach(c => {
        titlesCount[c.winner] = (titlesCount[c.winner] || 0) + 1;
    });
    let mostSuccessful = "";
    let maxTitles = 0;
    for (const team in titlesCount) {
        if (titlesCount[team] > maxTitles) {
            maxTitles = titlesCount[team];
            mostSuccessful = team;
        }
    }
    
    // Find flag for most successful
    document.getElementById("stat-success-team").innerHTML = `${getFlagImgHTML(mostSuccessful, 28)} <span style="vertical-align: middle; margin-left: 0.5rem;">${mostSuccessful}</span>`;
    document.getElementById("stat-success-sub").textContent = `${maxTitles} World Cup Titles`;
    
    // 2. Highest goals in a campaign (West Germany 1954 - 25 goals)
    let highestGoals = 0;
    let highestGoalsTeam = "";
    let highestGoalsYear = 0;
    championsData.forEach(c => {
        if (c.goalsScored > highestGoals) {
            highestGoals = c.goalsScored;
            highestGoalsTeam = c.winner;
            highestGoalsYear = c.year;
        }
    });
    document.getElementById("stat-goals-campaign").textContent = `${highestGoals} Goals`;
    document.getElementById("stat-goals-sub").innerHTML = `${getFlagImgHTML(highestGoalsTeam, 20)} <span style="vertical-align: middle; margin-left: 0.25rem;">${highestGoalsTeam} (${highestGoalsYear})</span>`;
    
    // 3. Best defense (fewest goals conceded by winner)
    let fewestConceded = 99;
    let defensiveWinner = "";
    let defensiveYear = 0;
    championsData.forEach(c => {
        // Only count modern campaigns with 6+ matches
        if (c.matchesPlayed >= 6 && c.goalsConceded < fewestConceded) {
            fewestConceded = c.goalsConceded;
            defensiveWinner = c.winner;
            defensiveYear = c.year;
        }
    });
    document.getElementById("stat-defense-campaign").textContent = `${fewestConceded} Conceded`;
    document.getElementById("stat-defense-sub").innerHTML = `${getFlagImgHTML(defensiveWinner, 20)} <span style="vertical-align: middle; margin-left: 0.25rem;">${defensiveWinner} (${defensiveYear})</span>`;
    
    // 4. Absolute clean sheet percentage leader (Spain 2010 / Italy 2006 / France 1998 all had 5 clean sheets out of 7 matches = 71.4%)
    let bestCSCount = 0;
    let bestCSTeams = [];
    championsData.forEach(c => {
        if (c.cleanSheets > bestCSCount) {
            bestCSCount = c.cleanSheets;
            bestCSTeams = [c];
        } else if (c.cleanSheets === bestCSCount) {
            bestCSTeams.push(c);
        }
    });
    
    const csLeader = bestCSTeams[0]; // Take Spain 2010 as default or display Spain
    document.getElementById("stat-clean-sheets").textContent = `${bestCSCount} Shutouts`;
    document.getElementById("stat-clean-sub").innerHTML = `<span style="vertical-align: middle;">Record held by: </span>` + bestCSTeams.map(t => `${getFlagImgHTML(t.winner, 16)} <span style="vertical-align: middle; margin-right: 0.5rem;">${t.winner} '${String(t.year).substring(2)}</span>`).join("");
}

// Champions Grid Rendering & Filters
let currentExplorerSearch = "";
let currentExplorerSort = "year-desc";

function renderChampionsGrid() {
    const grid = document.getElementById("explorer-champions-grid");
    grid.innerHTML = "";
    
    // Filter & Sort
    let filtered = championsData.filter(c => {
        const searchLower = currentExplorerSearch.toLowerCase();
        return c.winner.toLowerCase().includes(searchLower) || c.year.toString().includes(searchLower) || c.runnerUp.toLowerCase().includes(searchLower);
    });
    
    filtered.sort((a, b) => {
        if (currentExplorerSort === "year-desc") return b.year - a.year;
        if (currentExplorerSort === "year-asc") return a.year - b.year;
        if (currentExplorerSort === "goals-scored") return b.goalsScored - a.goalsScored;
        if (currentExplorerSort === "clean-sheets") return b.cleanSheets - a.cleanSheets;
        if (currentExplorerSort === "conceded-asc") return a.goalsConceded - b.goalsConceded;
        return 0;
    });
    
    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
                <i class="lucide-frown" style="font-size: 3rem; margin-bottom: 1rem; color: var(--text-muted);"></i>
                <p>No champions found matching your criteria.</p>
            </div>
        `;
        return;
    }
    
    filtered.forEach(c => {
        const card = document.createElement("div");
        card.className = "champion-card";
        card.innerHTML = `
            <div class="champion-badge">🏆 Winner</div>
            <div class="champion-year">${c.year}</div>
            <div class="champion-country">${getFlagImgHTML(c.winner, 28)} <span style="vertical-align: middle; margin-left: 0.5rem;">${c.winner}</span></div>
            <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.5rem; margin-top: 0.5rem;">
                <strong>Runner-up:</strong> ${c.runnerUp} (${c.score})
            </div>
            <div class="champion-stats-mini">
                <div class="mini-stat">
                    <div class="mini-label">Scored</div>
                    <div class="mini-val" style="color: var(--primary)">${c.goalsScored}</div>
                </div>
                <div class="mini-stat">
                    <div class="mini-label">Conceded</div>
                    <div class="mini-val" style="color: var(--accent-red)">${c.goalsConceded}</div>
                </div>
                <div class="mini-stat">
                    <div class="mini-label">Clean Sheets</div>
                    <div class="mini-val" style="color: var(--secondary)">${c.cleanSheets}</div>
                </div>
            </div>
        `;
        
        card.addEventListener("click", () => openChampionModal(c));
        grid.appendChild(card);
    });
}

function setupExplorerFilters() {
    const searchInput = document.getElementById("explorer-search");
    const sortSelect = document.getElementById("explorer-sort");
    
    searchInput.addEventListener("input", (e) => {
        currentExplorerSearch = e.target.value;
        renderChampionsGrid();
    });
    
    sortSelect.addEventListener("change", (e) => {
        currentExplorerSort = e.target.value;
        renderChampionsGrid();
    });
}

// Modal System
function openChampionModal(champion) {
    const overlay = document.getElementById("champion-modal-overlay");
    
    document.getElementById("modal-winner").textContent = champion.winner;
    document.getElementById("modal-flag").innerHTML = getFlagImgHTML(champion.winner, 40);
    document.getElementById("modal-year").textContent = champion.year;
    document.getElementById("modal-runner-up").textContent = champion.runnerUp;
    document.getElementById("modal-score").textContent = champion.score;
    
    document.getElementById("modal-val-matches").textContent = champion.matchesPlayed;
    document.getElementById("modal-val-wins").textContent = champion.wins;
    document.getElementById("modal-val-goals").textContent = champion.goalsScored;
    document.getElementById("modal-val-conceded").textContent = champion.goalsConceded;
    document.getElementById("modal-val-cleansheets").textContent = champion.cleanSheets;
    document.getElementById("modal-val-possession").textContent = champion.possession ? `${champion.possession}%` : "N/A";
    
    document.getElementById("modal-tactical-profile").textContent = champion.tacticalProfile;
    
    // Load matches list
    const matchesList = document.getElementById("modal-matches-list");
    matchesList.innerHTML = "";
    
    champion.matches.forEach(m => {
        const item = document.createElement("div");
        item.className = "modal-match-item";
        
        const badgeClass = m.cleanSheet ? "" : "conceded";
        const badgeText = m.cleanSheet ? "Clean Sheet" : "Conceded";
        
        item.innerHTML = `
            <div>
                <strong style="color: var(--text-primary); font-size: 0.9rem;">${m.stage}</strong><br>
                <span style="color: var(--text-secondary); font-size: 0.8rem;">vs. ${m.opponent}</span>
            </div>
            <div style="text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 0.25rem;">
                <span class="modal-match-score">${m.result} ${m.score}</span>
                <span class="modal-match-badge ${badgeClass}">${badgeText}</span>
            </div>
        `;
        matchesList.appendChild(item);
    });
    
    overlay.classList.add("active");
    
    // Close events
    const closeBtn = document.getElementById("modal-close-btn");
    const closeOverlay = () => {
        overlay.classList.remove("active");
    };
    
    closeBtn.onclick = closeOverlay;
    overlay.onclick = (e) => {
        if (e.target === overlay) closeOverlay();
    };
}

// Trend Analytics Tab - Charts Initialization
function initTrendCharts() {
    // Filter sort ascending for chronological trend
    const chronologicalData = [...championsData].sort((a, b) => a.year - b.year);
    const labels = chronologicalData.map(c => c.year);
    
    // Chart 1: Goals Scored vs Conceded
    const ctxTrends = document.getElementById("trendsGoalsChart").getContext("2d");
    if (trendsChartInstance) trendsChartInstance.destroy();
    
    trendsChartInstance = new Chart(ctxTrends, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Goals Scored (GF)',
                    data: chronologicalData.map(c => c.goalsScored),
                    borderColor: '#00e676',
                    backgroundColor: 'rgba(0, 230, 118, 0.1)',
                    borderWidth: 3,
                    tension: 0.3,
                    fill: true,
                    pointBackgroundColor: '#00e676',
                    pointHoverRadius: 7
                },
                {
                    label: 'Goals Conceded (GA)',
                    data: chronologicalData.map(c => c.goalsConceded),
                    borderColor: '#ff3d00',
                    backgroundColor: 'rgba(255, 61, 0, 0.05)',
                    borderWidth: 2,
                    tension: 0.3,
                    fill: false,
                    pointBackgroundColor: '#ff3d00',
                    pointHoverRadius: 5
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#f8faf9', font: { family: 'Outfit', weight: 'bold' } }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const champion = chronologicalData[context.dataIndex];
                            return `${context.dataset.label}: ${context.parsed.y} (${champion.winner})`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#90a49c', font: { family: 'Montserrat' } }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#90a49c', font: { family: 'Montserrat' } }
                }
            }
        }
    });

    // Chart 2: Clean Sheets Trend
    const ctxCS = document.getElementById("trendsCSChart").getContext("2d");
    if (cleanSheetsChartInstance) cleanSheetsChartInstance.destroy();
    
    cleanSheetsChartInstance = new Chart(ctxCS, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Clean Sheets Count',
                    data: chronologicalData.map(c => c.cleanSheets),
                    backgroundColor: 'rgba(255, 215, 0, 0.4)',
                    borderColor: '#ffd700',
                    borderWidth: 2,
                    borderRadius: 5,
                    hoverBackgroundColor: 'rgba(255, 215, 0, 0.8)'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#f8faf9', font: { family: 'Outfit', weight: 'bold' } }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const champion = chronologicalData[context.dataIndex];
                            return `${champion.winner} (${champion.year}): ${context.parsed.y} Clean Sheets (Out of ${champion.matchesPlayed} matches)`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: '#90a49c', font: { family: 'Montserrat' } }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#90a49c', stepSize: 1, font: { family: 'Montserrat' } }
                }
            }
        }
    });

    // Chart 3: Possession Trend (Only modern campaigns, 2002 onwards)
    const modernChampions = chronologicalData.filter(c => c.possession !== null);
    const modernLabels = modernChampions.map(c => c.year);
    
    const ctxPoss = document.getElementById("trendsPossChart").getContext("2d");
    if (possessionChartInstance) possessionChartInstance.destroy();
    
    possessionChartInstance = new Chart(ctxPoss, {
        type: 'line',
        data: {
            labels: modernLabels,
            datasets: [
                {
                    label: 'Average Ball Possession %',
                    data: modernChampions.map(c => c.possession),
                    borderColor: '#38ef7d',
                    backgroundColor: 'rgba(56, 239, 125, 0.15)',
                    borderWidth: 3,
                    tension: 0.3,
                    fill: true,
                    pointBackgroundColor: '#ffd700',
                    pointBorderColor: '#38ef7d',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 9
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#f8faf9', font: { family: 'Outfit', weight: 'bold' } }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const champion = modernChampions[context.dataIndex];
                            return `${champion.winner} (${champion.year}): ${context.parsed.y}% Avg Possession`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#90a49c', font: { family: 'Montserrat' } }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#90a49c', font: { family: 'Montserrat' } },
                    min: 40,
                    max: 75
                }
            }
        }
    });
}

function setupTrendSelect() {
    // Add insights explanations dynamically
    const averageGoals = (championsData.reduce((acc, c) => acc + c.goalsScored, 0) / championsData.length).toFixed(1);
    const averageCS = (championsData.reduce((acc, c) => acc + c.cleanSheets, 0) / championsData.length).toFixed(1);
    
    document.getElementById("trend-insight-goals").innerHTML = `
        <li><strong>Highest-Scoring Era:</strong> West Germany's campaign in 1954 scored <strong>25 goals</strong>, a record for champions, during an era where defenses were wide open.</li>
        <li><strong>The Pragmatic Turn (1990-2010):</strong> Spain in 2010 holds the record for the fewest goals scored by a champion (only <strong>8 goals</strong>), relying on strict defensive tiki-taka control.</li>
        <li><strong>Average Goals:</strong> On average, a World Cup champion scores <strong>${averageGoals} goals</strong> over their tournament run.</li>
    `;
    
    document.getElementById("trend-insight-defense").innerHTML = `
        <li><strong>Gold Standards (2 goals GA):</strong> France (1998), Italy (2006), and Spain (2010) hold the record for the stingiest defenses in a champion's run, allowing only 2 goals.</li>
        <li><strong>Average Clean Sheets:</strong> Champions keep an average of <strong>${averageCS} clean sheets</strong> per tournament, representing ~50-70% of matches.</li>
        <li><strong>Defense Wins Championships:</strong> In 2022, Argentina conceded 8 goals, which is exceptionally high for a champion, representing a highly volatile tournament.</li>
    `;
}

// Compare Champions Widget Controller
function initComparisonWidget() {
    const select1 = document.getElementById("compare-team-1");
    const select2 = document.getElementById("compare-team-2");
    
    // Populate Selects
    championsData.forEach(c => {
        const opt1 = document.createElement("option");
        opt1.value = c.year;
        opt1.textContent = `${c.year} - ${c.winner}`;
        
        const opt2 = document.createElement("option");
        opt2.value = c.year;
        opt2.textContent = `${c.year} - ${c.winner}`;
        
        select1.appendChild(opt1);
        select2.appendChild(opt2);
    });
    
    // Set default selections
    select1.value = 2010; // Spain 2010
    select2.value = 2022; // Argentina 2022
    
    updateComparison();
    
    select1.addEventListener("change", updateComparison);
    select2.addEventListener("change", updateComparison);
}

function updateComparison() {
    const year1 = parseInt(document.getElementById("compare-team-1").value);
    const year2 = parseInt(document.getElementById("compare-team-2").value);
    
    const champ1 = championsData.find(c => c.year === year1);
    const champ2 = championsData.find(c => c.year === year2);
    
    if (!champ1 || !champ2) return;
    
    // Team 1 UI Card
    document.getElementById("comp-flag-1").innerHTML = getFlagImgHTML(champ1.winner, 64, true);
    document.getElementById("comp-year-1").textContent = champ1.year;
    document.getElementById("comp-name-1").textContent = champ1.winner;
    document.getElementById("comp-gf-1").textContent = champ1.goalsScored;
    document.getElementById("comp-ga-1").textContent = champ1.goalsConceded;
    document.getElementById("comp-cs-1").textContent = champ1.cleanSheets;
    document.getElementById("comp-poss-1").textContent = champ1.possession ? `${champ1.possession}%` : "N/A";
    document.getElementById("comp-wins-1").textContent = `${champ1.wins}W - ${champ1.draws}D - ${champ1.losses}L`;
    document.getElementById("comp-tactical-1").textContent = champ1.tacticalProfile;

    // Team 2 UI Card
    document.getElementById("comp-flag-2").innerHTML = getFlagImgHTML(champ2.winner, 64, true);
    document.getElementById("comp-year-2").textContent = champ2.year;
    document.getElementById("comp-name-2").textContent = champ2.winner;
    document.getElementById("comp-gf-2").textContent = champ2.goalsScored;
    document.getElementById("comp-ga-2").textContent = champ2.goalsConceded;
    document.getElementById("comp-cs-2").textContent = champ2.cleanSheets;
    document.getElementById("comp-poss-2").textContent = champ2.possession ? `${champ2.possession}%` : "N/A";
    document.getElementById("comp-wins-2").textContent = `${champ2.wins}W - ${champ2.draws}D - ${champ2.losses}L`;
    document.getElementById("comp-tactical-2").textContent = champ2.tacticalProfile;
    
    // Load Comparison Chart
    const ctxComp = document.getElementById("comparisonChart").getContext("2d");
    if (comparisonChartInstance) comparisonChartInstance.destroy();
    
    // Draw Radar Chart comparing: Goals Scored, Goals Conceded (Inverted for comparison), Clean Sheets, Wins, Matches Played, Possession (if available)
    const metrics = ["Goals Scored", "Goals Conceded", "Clean Sheets", "Wins", "Avg Possession (%)"];
    
    const val1 = [
        champ1.goalsScored,
        champ1.goalsConceded, // Low is better, but chart is relative
        champ1.cleanSheets,
        champ1.wins,
        champ1.possession || 50 // Default to 50 if N/A for visual symmetry
    ];
    
    const val2 = [
        champ2.goalsScored,
        champ2.goalsConceded,
        champ2.cleanSheets,
        champ2.wins,
        champ2.possession || 50
    ];
    
    // Normalization factors to make radar display nicely
    // Scored: max 25, Conceded: max 14 (will invert it so fewer is better), Clean Sheets: max 7, Wins: max 7, Possession: max 100
    // Normalized values out of 10
    const norm1 = [
        (champ1.goalsScored / 25) * 100,
        ((14 - champ1.goalsConceded) / 14) * 100, // Inverted: 0 conceded = 100, 14 conceded = 0
        (champ1.cleanSheets / 7) * 100,
        (champ1.wins / 7) * 100,
        champ1.possession || 50
    ];
    
    const norm2 = [
        (champ2.goalsScored / 25) * 100,
        ((14 - champ2.goalsConceded) / 14) * 100,
        (champ2.cleanSheets / 7) * 100,
        (champ2.wins / 7) * 100,
        champ2.possession || 50
    ];

    comparisonChartInstance = new Chart(ctxComp, {
        type: 'radar',
        data: {
            labels: ["Attack Power (GF)", "Defense Solidity (GA Inverted)", "Clean Sheets", "Win Rate", "Ball Possession"],
            datasets: [
                {
                    label: `${champ1.winner} (${champ1.year})`,
                    data: norm1,
                    backgroundColor: 'rgba(0, 230, 118, 0.2)',
                    borderColor: '#00e676',
                    borderWidth: 3,
                    pointBackgroundColor: '#00e676',
                    pointHoverRadius: 6
                },
                {
                    label: `${champ2.winner} (${champ2.year})`,
                    data: norm2,
                    backgroundColor: 'rgba(255, 215, 0, 0.2)',
                    borderColor: '#ffd700',
                    borderWidth: 3,
                    pointBackgroundColor: '#ffd700',
                    pointHoverRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#f8faf9', font: { family: 'Outfit', weight: 'bold' } }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const datasetIndex = context.datasetIndex;
                            const currentChamp = datasetIndex === 0 ? champ1 : champ2;
                            const dataIndex = context.dataIndex;
                            
                            let actualVal = "";
                            if (dataIndex === 0) actualVal = `${currentChamp.goalsScored} Goals`;
                            else if (dataIndex === 1) actualVal = `${currentChamp.goalsConceded} Conceded`;
                            else if (dataIndex === 2) actualVal = `${currentChamp.cleanSheets} Clean Sheets`;
                            else if (dataIndex === 3) actualVal = `${currentChamp.wins} Wins`;
                            else if (dataIndex === 4) actualVal = currentChamp.possession ? `${currentChamp.possession}%` : "N/A";
                            
                            return `${currentChamp.winner}: ${actualVal} (Strength Index: ${context.parsed.r.toFixed(0)}/100)`;
                        }
                    }
                }
            },
            scales: {
                r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.08)' },
                    grid: { color: 'rgba(255, 255, 255, 0.08)' },
                    pointLabels: { color: '#90a49c', font: { family: 'Outfit', weight: 'bold', size: 11 } },
                    ticks: { display: false },
                    min: 0,
                    max: 100
                }
            }
        }
    });
}

// 2026 World Cup Hub Renderer
function renderWorldCup2026Hub() {
    // Render Groups
    const groupsGrid = document.getElementById("groups-grid");
    groupsGrid.innerHTML = "";
    
    worldCup2026.groups.forEach(g => {
        const card = document.createElement("div");
        card.className = "group-card";
        
        let teamsHTML = "";
        g.teams.forEach((t, index) => {
            teamsHTML += `
                <div class="group-team-item">
                    <span class="group-team-flag">${getFlagImgHTML(t, 24, true)}</span>
                    <span style="vertical-align: middle;">${t}</span>
                </div>
            `;
        });
        
        card.innerHTML = `
            <div class="group-header">
                <span>${g.name}</span>
                <i data-lucide="trophy" style="width: 16px; height: 16px; color: var(--secondary)"></i>
            </div>
            <div class="group-teams-list">
                ${teamsHTML}
            </div>
        `;
        groupsGrid.appendChild(card);
    });
    
    // Render Opening Fixtures
    const fixturesList = document.getElementById("fixtures-list");
    fixturesList.innerHTML = "";
    
    worldCup2026.openingMatches.forEach(m => {
        const item = document.createElement("div");
        item.className = "fixture-item";
        item.innerHTML = `
            <div class="fixture-teams">
                <div class="fixture-team">
                    <span class="fixture-team-flag">${getFlagImgHTML(m.team1, 44, true)}</span>
                    <span class="fixture-team-name">${m.team1}</span>
                </div>
                <span class="fixture-vs">VS</span>
                <div class="fixture-team">
                    <span class="fixture-team-flag">${getFlagImgHTML(m.team2, 44, true)}</span>
                    <span class="fixture-team-name">${m.team2}</span>
                </div>
            </div>
            <div class="fixture-info">
                <span class="fixture-time">${m.time}</span>
                <span class="fixture-date">${m.date}</span>
                <span class="fixture-venue">${m.stadium}, ${m.city}</span>
                <span style="font-size: 0.65rem; color: var(--primary); font-weight: bold; margin-top: 0.25rem;">${m.group}</span>
            </div>
        `;
        fixturesList.appendChild(item);
    });
    
    // Render Host Venues
    const venuesList = document.getElementById("venues-list");
    venuesList.innerHTML = "";
    
    worldCup2026.venues.forEach(v => {
        const row = document.createElement("tr");
        row.style.borderBottom = "1px solid rgba(255, 255, 255, 0.05)";
        row.innerHTML = `
            <td style="padding: 1rem 0.5rem; font-weight: 700; color: var(--text-primary); display: flex; align-items: center; gap: 0.5rem;">
                <span>${getFlagImgHTML(v.country, 20)}</span>
                <span style="vertical-align: middle;">${v.city}</span>
            </td>
            <td style="padding: 1rem 0.5rem; color: var(--text-secondary);">${v.stadium}</td>
            <td style="padding: 1rem 0.5rem; color: var(--primary); font-family: var(--font-heading); font-weight: bold; text-align: right;">
                ${v.capacity.toLocaleString()}
            </td>
        `;
        venuesList.appendChild(row);
    });

    // Re-create icons dynamically
    if (window.lucide) {
        window.lucide.createIcons();
    }
}
