/*
  Logic Puzzles — single-puzzle starter
  All data is embedded to avoid any CORS or hosting issues.
  Simple state is stored in localStorage.
*/

(function () {
  /**
   * Puzzles catalog
   * Three friends (Ava, Ben, Cara) run booths at a weekend festival.
   * Each sells a different item (Candles, Lemonade, Paintings) and is at a different location (North, Center, South).
   * Use the clues to match each person with their item and location.
   */
  const basePuzzles = [
    {
      id: "festival-booths-v1",
      difficulty: "easy",
      title: "Festival Booths (Easy)",
      intro:
        "HarborFest has come to Seabrook. Three friends—Ava, Ben, and Cara—are volunteering to raise funds for the community arts program. Each is running a different booth—Candles, Lemonade, or Paintings—at a different spot along the promenade: North, Center, or South. Use the clues to figure out who sells what and where their booth is.",
      groups: [
        { key: "People", values: ["Ava", "Ben", "Cara"] },
        { key: "Items", values: ["Candles", "Lemonade", "Paintings"] },
        { key: "Locations", values: ["North", "Center", "South"] },
      ],
      solution: {
        Items: { Ava: "Lemonade", Ben: "Candles", Cara: "Paintings" },
        Locations: { Ava: "South", Ben: "Center", Cara: "North" },
      },
      clues: [
        "Ava is not in the Center.",
        "The Lemonade stand is south of Ben.",
        "Cara sells Paintings.",
        "The Candles booth is not at the North location.",
      ],
    },
    {
      id: "regatta-rooms-v1",
      difficulty: "medium",
      title: "Regatta Rooms (Medium)",
      intro:
        "During Seabrook's regatta weekend, four out-of-town skippers—Dina, Eli, Farah, and Hugo—checked into the Harbor Inn. Each skipper took a different room (101, 102, 201, 202) and arrived on a different day (Thu, Fri, Sat, Sun). Work out who stayed where and when.",
      groups: [
        { key: "Skippers", values: ["Dina", "Eli", "Farah", "Hugo"] },
        { key: "Rooms", values: ["101", "102", "201", "202"] },
        { key: "Days", values: ["Thu", "Fri", "Sat", "Sun"] },
      ],
      solution: {
        Rooms: { Dina: "201", Eli: "101", Farah: "202", Hugo: "102" },
        Days: { Dina: "Fri", Eli: "Sun", Farah: "Thu", Hugo: "Sat" },
      },
      clues: [
        "The guest in room 201 arrived earlier than Hugo.",
        "Farah checked in before Dina but not on Thursday.",
        "Room 102 was not taken on Sunday.",
        "Eli did not stay on the second floor.",
        "The Saturday arrival was on the first floor.",
        "Room 202 is on a higher floor than Eli's room.",
      ],
    },
    {
      id: "harbor-bistro-hard-v1",
      difficulty: "hard",
      title: "Harbor Bistro Reservations (Hard)",
      intro:
        "On Saturday night, five friends—Iris, Jonah, Kira, Luis, and Maya—booked the Harbor Bistro. Each reserved a different time (6:00, 6:30, 7:00, 7:30, 8:00), sat at a different table (1–5), and ordered a different dish (Chowder, Pasta, Salad, Tacos, Risotto). Use the clues to determine who ate what, when, and where they sat.",
      groups: [
        { key: "Guests", values: ["Iris", "Jonah", "Kira", "Luis", "Maya"] },
        { key: "Dishes", values: ["Chowder", "Pasta", "Salad", "Tacos", "Risotto"] },
        { key: "Times", values: ["6:00", "6:30", "7:00", "7:30", "8:00"] },
        { key: "Tables", values: ["1", "2", "3", "4", "5"] },
      ],
      solution: {
        Dishes: { Iris: "Pasta", Jonah: "Chowder", Kira: "Risotto", Luis: "Tacos", Maya: "Salad" },
        Times: { Iris: "7:30", Jonah: "6:00", Kira: "8:00", Luis: "6:30", Maya: "7:00" },
        Tables: { Iris: "4", Jonah: "1", Kira: "5", Luis: "2", Maya: "3" },
      },
      clues: [
        "Jonah arrived earlier than Maya.",
        "The Chowder was served at 6:00.",
        "The Risotto diner sat at table 5.",
        "Iris's table number is higher than Maya's, but not the highest.",
        "The 7:00 reservation did not order Pasta.",
        "The Pasta order is 30 minutes after the 7:00 reservation.",
        "Luis's table is immediately next to table 3.",
        "The Salad order is at table 3.",
        "The 6:30 reservation did not order Chowder.",
        "The Tacos diner has an earlier time than the Pasta diner.",
      ],
    },
  ];

  // ---------- Generation helpers to add more puzzles ----------
  function permute(values) {
    const arr = values.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 7 + 3) % (i + 1); // deterministic shuffle
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function mapSolution(rows, cols) {
    const mapping = {};
    for (let i = 0; i < rows.length; i++) mapping[rows[i]] = cols[i];
    return mapping;
  }

  function generateEasyPuzzles(count) {
    const peopleSets = [
      ["Nia", "Owen", "Pia"],
      ["Quinn", "Rafi", "Sia"],
      ["Tara", "Uri", "Vik"],
      ["Wren", "Xavi", "Yara"],
      ["Liam", "Noa", "Poe"],
      ["Ana", "Bo", "Cal"],
      ["Dee", "Eli", "Flo"],
      ["Gus", "Hana", "Ike"],
      ["Jae", "Kai", "Lux"],
    ];
    const itemSets = [
      ["Books", "Tea", "Cookies"],
      ["Soap", "Jam", "Candles"],
      ["Bracelets", "Posters", "Mugs"],
      ["Maps", "Honey", "Succulents"],
      ["Stickers", "Cupcakes", "Keychains"],
      ["Lemonade", "Brownies", "Necklaces"],
      ["Berries", "Pies", "Cider"],
      ["Scarves", "Pins", "Notebooks"],
      ["Planters", "Art Prints", "Magnets"],
    ];
    const locs = ["North", "Center", "South"];

    const list = [];
    for (let i = 0; i < count; i++) {
      const people = peopleSets[i % peopleSets.length];
      const items = itemSets[i % itemSets.length];
      const itemsPerm = permute(items);
      const locsPerm = permute(locs);
      list.push({
        id: `market-easy-${i + 2}-v1`,
        difficulty: "easy",
        title: `${people[0]}, ${people[1]}, ${people[2]} (Easy ${i + 2})`,
        intro:
          `Three friends—${people.join(", ")}—are volunteering at the market. Each runs a different booth and location. Use the clues to match people, items, and locations.`,
        groups: [
          { key: "People", values: people },
          { key: "Items", values: items },
          { key: "Locations", values: locs },
        ],
        solution: {
          Items: mapSolution(people, itemsPerm),
          Locations: mapSolution(people, locsPerm),
        },
        clues: [
          `${people[0]} does not sell ${itemsPerm[1]}.`,
          `${people[1]} sells ${itemsPerm[2]}.`,
          `The ${itemsPerm[0]} booth is not at ${locsPerm[1]}.`,
          `${people[2]} is not at ${locsPerm[0]}.`,
        ],
      });
    }
    return list;
  }

  function generateMediumPuzzles(count) {
    const nameSets = [
      ["Asha", "Beau", "Cian", "Dora"],
      ["Enzo", "Faye", "Gio", "Hera"],
      ["Ilan", "Juno", "Kade", "Luz"],
      ["Mira", "Nico", "Omar", "Pia"],
      ["Quin", "Rhea", "Sven", "Tess"],
      ["Uma", "Vera", "Walt", "Xeno"],
      ["Yves", "Zara", "Aria", "Bran"],
      ["Cleo", "Dane", "Eira", "Finn"],
      ["Gale", "Hope", "Iris", "Jett"],
    ];
    const rooms = ["101", "102", "201", "202"];
    const days = ["Thu", "Fri", "Sat", "Sun"];
    const list = [];
    for (let i = 0; i < count; i++) {
      const people = nameSets[i % nameSets.length];
      const roomsPerm = permute(rooms);
      const daysPerm = permute(days);
      list.push({
        id: `inn-medium-${i + 2}-v1`,
        difficulty: "medium",
        title: `Harbor Inn (Medium ${i + 2})`,
        intro:
          `Four guests—${people.join(", ")}—each stayed in a different room and arrived on different days. Work out who stayed where and when.`,
        groups: [
          { key: "Guests", values: people },
          { key: "Rooms", values: rooms },
          { key: "Days", values: days },
        ],
        solution: {
          Rooms: mapSolution(people, roomsPerm),
          Days: mapSolution(people, daysPerm),
        },
        clues: [
          `${people[0]} did not stay in room ${roomsPerm[1]}.`,
          `${people[1]} stayed in room ${roomsPerm[2]}.`,
          `Room ${roomsPerm[0]} was not taken on ${daysPerm[1]}.`,
          `The ${daysPerm[2]} guest is not in room ${roomsPerm[3]}.`,
          `${people[2]} did not arrive on ${daysPerm[0]}.`,
        ],
      });
    }
    return list;
  }

  function generateHardPuzzles(count) {
    const guestSets = [
      ["Ada", "Bryn", "Cora", "Drew", "Ezra"],
      ["Fia", "Gabe", "Hale", "Iris", "Jace"],
      ["Kira", "Levi", "Mina", "Nash", "Odin"],
      ["Pia", "Quill", "Rami", "Sage", "Tali"],
      ["Uma", "Vik", "Wren", "Xavi", "Yara"],
      ["Zane", "Ari", "Bo", "Cleo", "Dane"],
      ["Eli", "Faye", "Gio", "Hera", "Ilan"],
      ["Juno", "Kade", "Luz", "Mira", "Nico"],
      ["Omar", "Poe", "Quin", "Rhea", "Sven"],
    ];
    const dishesSets = [
      ["Curry", "Pasta", "Salad", "Tacos", "Risotto"],
      ["Chowder", "Burger", "Pizza", "Sushi", "Stew"],
      ["Paella", "Gnocchi", "Wraps", "Ramen", "Falafel"],
      ["Bibimbap", "Tagine", "Pierogi", "Pho", "Enchiladas"],
      ["Kebabs", "Quiche", "Burrito", "Pad Thai", "Lasagna"],
      ["Udon", "Ceviche", "Mezze", "Tart", "Tostadas"],
      ["Dumplings", "Risotto", "Katsu", "Casserole", "Chili"],
      ["Biryani", "Tamales", "Fondue", "Crostini", "Satay"],
      ["Calzone", "Poke", "Shawarma", "Stroganoff", "Gumbo"],
    ];
    const times = ["6:00", "6:30", "7:00", "7:30", "8:00"];
    const tables = ["1", "2", "3", "4", "5"];
    const list = [];
    for (let i = 0; i < count; i++) {
      const guests = guestSets[i % guestSets.length];
      const dishes = dishesSets[i % dishesSets.length];
      const dishesPerm = permute(dishes);
      const timesPerm = permute(times);
      const tablesPerm = permute(tables);
      list.push({
        id: `bistro-hard-${i + 2}-v1`,
        difficulty: "hard",
        title: `Bistro Night (Hard ${i + 2})`,
        intro:
          `Five friends—${guests.join(", ")}—each dined at different times, tables, and dishes. Deduce the full seating plan.`,
        groups: [
          { key: "Guests", values: guests },
          { key: "Dishes", values: dishes },
          { key: "Times", values: times },
          { key: "Tables", values: tables },
        ],
        solution: {
          Dishes: mapSolution(guests, dishesPerm),
          Times: mapSolution(guests, timesPerm),
          Tables: mapSolution(guests, tablesPerm),
        },
        clues: [
          `${guests[0]} arrived earlier than ${guests[1]}.`,
          `The ${dishesPerm[0]} diner sat at table ${tablesPerm[0]}.`,
          `${guests[2]}'s table number is not ${tablesPerm[3]}.`,
          `The ${timesPerm[2]} reservation did not order ${dishesPerm[1]}.`,
          `${guests[3]} did not dine at ${timesPerm[4]}.`,
          `The ${dishesPerm[2]} diner sat later than ${guests[4]}.`,
          `Table ${tablesPerm[2]} was not at ${timesPerm[0]}.`,
          `${guests[1]} did not order ${dishesPerm[3]}.`,
        ],
      });
    }
    return list;
  }

  const puzzles = [
    ...basePuzzles,
    ...generateEasyPuzzles(9),
    ...generateMediumPuzzles(9),
    ...generateHardPuzzles(9),
  ];

  // Themes
  const themes = [
    {
      id: 'deep-sea', name: 'Deep Sea', cssVars: {
        '--bg': '#060913', '--panel': '#0b1326', '--card': '#0a1020',
        '--text': '#e7eeff', '--muted': '#9db1d9', '--accent': '#8fb3ff', '--accent-2': '#60efc6',
        '--border': '#213055', '--grid': '#1a2649', '--grid-alt': '#121c34',
        '--danger': '#ff6b7a', '--ok': '#3ad7a5'
      }
    },
    {
      id: 'twilight', name: 'Twilight', cssVars: {
        '--bg': '#0b0a13', '--panel': '#17122b', '--card': '#131028',
        '--text': '#efeaff', '--muted': '#c2b8ea', '--accent': '#d28cff', '--accent-2': '#8de2ff',
        '--border': '#2b2160', '--grid': '#2a2350', '--grid-alt': '#1b173c',
        '--danger': '#ff7a8a', '--ok': '#86f1c7'
      }
    },
    {
      id: 'forest', name: 'Forest', cssVars: {
        '--bg': '#06110c', '--panel': '#0c1a14', '--card': '#0a1812',
        '--text': '#e6fff4', '--muted': '#9ed3bf', '--accent': '#7ce2b8', '--accent-2': '#b7ffdf',
        '--border': '#1c3b2d', '--grid': '#1b3a2e', '--grid-alt': '#122a21',
        '--danger': '#ff7b7b', '--ok': '#62e6b9'
      }
    },
    {
      id: 'aurora', name: 'Aurora', cssVars: {
        '--bg': '#070b12', '--panel': '#0d1633', '--card': '#0a1228',
        '--text': '#e9f7ff', '--muted': '#a4c2e6', '--accent': '#77ffee', '--accent-2': '#8fb3ff',
        '--border': '#1e2e5a', '--grid': '#1a2a54', '--grid-alt': '#111f42',
        '--danger': '#ff7a9a', '--ok': '#5ee7c7'
      }
    },
    {
      id: 'crimson', name: 'Crimson', cssVars: {
        '--bg': '#140909', '--panel': '#1f0f15', '--card': '#1a0d12',
        '--text': '#ffeef0', '--muted': '#e3b2bd', '--accent': '#ff7a8a', '--accent-2': '#ffd1a1',
        '--border': '#3a1a24', '--grid': '#341823', '--grid-alt': '#24131b',
        '--danger': '#ff6b6b', '--ok': '#ffd166'
      }
    },
    {
      id: 'slate', name: 'Slate', cssVars: {
        '--bg': '#0b0f16', '--panel': '#121a26', '--card': '#0f1722',
        '--text': '#e9efff', '--muted': '#a1b3da', '--accent': '#9ab0ff', '--accent-2': '#60efc6',
        '--border': '#22305b', '--grid': '#1a2547', '--grid-alt': '#121c3d',
        '--danger': '#ff6b7a', '--ok': '#3ad7a5'
      }
    },
    {
      id: 'sunset', name: 'Sunset', cssVars: {
        '--bg': '#140e0a', '--panel': '#1d1712', '--card': '#1a1410',
        '--text': '#fff1e9', '--muted': '#ffd0b8', '--accent': '#ffb38f', '--accent-2': '#ffd27a',
        '--border': '#3a2a20', '--grid': '#33261e', '--grid-alt': '#241b16',
        '--danger': '#ff7a7a', '--ok': '#ffd166'
      }
    },
    {
      id: 'teal-glow', name: 'Teal Glow', cssVars: {
        '--bg': '#071111', '--panel': '#0f1e21', '--card': '#0b171a',
        '--text': '#e7fffb', '--muted': '#9fe1d6', '--accent': '#5ee7c7', '--accent-2': '#8fb3ff',
        '--border': '#1a3a3a', '--grid': '#163131', '--grid-alt': '#0f2424',
        '--danger': '#ff7b8a', '--ok': '#4fe9c9'
      }
    },
    {
      id: 'royal', name: 'Royal', cssVars: {
        '--bg': '#0a0a14', '--panel': '#14133a', '--card': '#101032',
        '--text': '#ece9ff', '--muted': '#c0b8ff', '--accent': '#b48cff', '--accent-2': '#77ffee',
        '--border': '#262169', '--grid': '#231f5c', '--grid-alt': '#18164a',
        '--danger': '#ff7aa2', '--ok': '#8fe7ff'
      }
    },
    {
      id: 'ember', name: 'Ember', cssVars: {
        '--bg': '#120a06', '--panel': '#1e1410', '--card': '#1a120e',
        '--text': '#fff4ec', '--muted': '#ffd1b8', '--accent': '#ff9560', '--accent-2': '#ffd166',
        '--border': '#3a261d', '--grid': '#332119', '--grid-alt': '#241812',
        '--danger': '#ff6b6b', '--ok': '#ffd166'
      }
    },
  ];

  function applyTheme(themeId) {
    const t = themes.find((x) => x.id === themeId) || themes[0];
    const root = document.documentElement;
    Object.entries(t.cssVars).forEach(([k, v]) => root.style.setProperty(k, v));
    try { localStorage.setItem('lp_theme', t.id); } catch (_) {}
  }
  function initThemeSelector() {
    const select = document.getElementById('themeSelect');
    if (!select) return;
    select.innerHTML = themes.map(t => `<option value="${t.id}">${t.name}</option>`).join('');
    const saved = localStorage.getItem('lp_theme');
    if (saved) select.value = saved;
    applyTheme(select.value);
    select.onchange = () => applyTheme(select.value);
  }

  // Achievements
  const achievements = [
    { id: 'first-solve', name: 'First Steps', desc: 'Solve your first puzzle.' },
    { id: 'five-solves', name: 'Getting Warm', desc: 'Solve 5 puzzles.' },
    { id: 'ten-solves', name: 'On a Roll', desc: 'Solve 10 puzzles.' },
    { id: 'easy-master', name: 'Easy Master', desc: 'Solve all easy puzzles.' },
    { id: 'medium-master', name: 'Midway Pro', desc: 'Solve all medium puzzles.' },
    { id: 'hard-starter', name: 'Hard Starter', desc: 'Solve a hard puzzle.' },
    { id: 'hard-hunter', name: 'Hard Hunter', desc: 'Solve 5 hard puzzles.' },
    { id: 'note-taker', name: 'Scribe', desc: 'Add notes to a puzzle.' },
    { id: 'come-back', name: 'Return Visit', desc: 'Solve a puzzle after reloading the page.' },
    { id: 'theme-swap', name: 'Stylist', desc: 'Change the theme.' },
  ];
  function achKey(id) { return `lp_ach_${id}`; }
  function hasAch(id) { try { return localStorage.getItem(achKey(id)) === '1'; } catch (_) { return false; } }
  function unlockAch(id) { try { localStorage.setItem(achKey(id), '1'); } catch (_) {} }
  function countSolvedByDifficulty(diff) {
    return puzzles.filter(p => p.difficulty === diff && (isCompleted(p.id) || evaluateSavedIsSolved(p))).length;
  }
  function evaluateAchievementsOnEvents(event) {
    // event can be 'solve', 'notes', 'theme', 'load'
    const totalSolved = puzzles.filter(p => isCompleted(p.id) || evaluateSavedIsSolved(p)).length;
    if (totalSolved >= 1) unlockAch('first-solve');
    if (totalSolved >= 5) unlockAch('five-solves');
    if (totalSolved >= 10) unlockAch('ten-solves');
    if (countSolvedByDifficulty('easy') >= 10) unlockAch('easy-master');
    if (countSolvedByDifficulty('medium') >= 10) unlockAch('medium-master');
    if (countSolvedByDifficulty('hard') >= 1) unlockAch('hard-starter');
    if (countSolvedByDifficulty('hard') >= 5) unlockAch('hard-hunter');
    if (event === 'notes') unlockAch('note-taker');
    if (event === 'theme') unlockAch('theme-swap');
    if (event === 'load' && totalSolved >= 1) unlockAch('come-back');
    renderAchievements();
  }
  function renderAchievements() {
    const grid = document.getElementById('achievementsGrid');
    if (!grid) return;
    grid.innerHTML = achievements.map(a => {
      const locked = !hasAch(a.id);
      return `<div class="ach-card ${locked ? 'locked' : ''}"><h4>${a.name}</h4><p>${a.desc}</p></div>`;
    }).join('');
  }
  function initAchievementsModal() {
    const modal = document.getElementById('achievementsModal');
    const btn = document.getElementById('achievementsBtn');
    const closeBtn = document.getElementById('closeAchievements');
    if (!modal || !btn || !closeBtn) return;
    btn.onclick = () => { modal.classList.add('show'); renderAchievements(); };
    closeBtn.onclick = () => { modal.classList.remove('show'); };
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('show'); });
  }
  // Save and load helpers
  function storageKeys(puzzleId) {
    return {
      state: `lp_state_${puzzleId}`,
      notes: `lp_notes_${puzzleId}`,
    };
  }
  function loadState(puzzleId) {
    try {
      const raw = localStorage.getItem(storageKeys(puzzleId).state);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }
  function saveState(puzzleId, state) {
    try {
      localStorage.setItem(storageKeys(puzzleId).state, JSON.stringify(state));
    } catch (_) {
      // ignore
    }
  }

  function loadNotes(puzzleId) {
    try {
      return localStorage.getItem(storageKeys(puzzleId).notes) || "";
    } catch (_) {
      return "";
    }
  }
  function saveNotes(puzzleId, text) {
    try {
      localStorage.setItem(storageKeys(puzzleId).notes, text);
    } catch (_) {
      // ignore
    }
  }

  // Completion tracking
  function completionKey(puzzleId) {
    return `lp_complete_${puzzleId}`;
  }
  function setCompleted(puzzleId) {
    try { localStorage.setItem(completionKey(puzzleId), "1"); } catch (_) {}
  }
  function isCompleted(puzzleId) {
    try { return localStorage.getItem(completionKey(puzzleId)) === "1"; } catch (_) { return false; }
  }

  // Build a square grid for every pair of groups against the first group
  // Example: People vs Items, People vs Locations
  function initState(groups) {
    const primary = groups[0].values;
    const others = groups.slice(1);
    const state = {};
    for (const group of others) {
      const key = group.key; // Items, Locations
      state[key] = {};
      for (const row of primary) {
        state[key][row] = {};
        for (const col of group.values) {
          state[key][row][col] = 0; // 0 unknown, 1 yes, -1 no
        }
      }
    }
    return state;
  }

  function cycleCell(value) {
    // unknown -> yes -> no -> unknown
    if (value === 0) return 1;
    if (value === 1) return -1;
    return 0;
  }

  function renderPuzzle(root, data, state) {
    root.innerHTML = "";

    // Title in top bar
    const titleNode = document.getElementById("puzzleTitle");
    if (titleNode) titleNode.textContent = data.title;

    const body = document.createElement("div");
    body.className = "puzzle-body";

    // Clues
    const clues = document.createElement("aside");
    clues.className = "clues";
    clues.innerHTML = `
      <h3>Story</h3>
      <p class="story">${data.intro}</p>
      <h3>Clues</h3>
      <ol>${data.clues.map((c) => `<li>${c}</li>`).join("")}</ol>
      <div class="legend" style="margin-top:12px">
        <span><span class="swatch swatch-yes"></span>Yes</span>
        <span><span class="swatch swatch-no"></span>No</span>
        <span>Tap a cell to cycle</span>
      </div>
    `;

    // Grids: for each non-primary group, render a grid against primary
    const gridsWrap = document.createElement("div");
    gridsWrap.className = "grids";

    const primary = data.groups[0];
    for (let g = 1; g < data.groups.length; g++) {
      const group = data.groups[g];
      const section = document.createElement("section");
      section.className = "grid-wrapper";
      section.setAttribute("aria-label", `${primary.key} vs ${group.key}`);

      const table = document.createElement("table");
      table.className = "grid";

      // Header row
      const thead = document.createElement("thead");
      const headRow = document.createElement("tr");
      headRow.appendChild(document.createElement("th")); // top-left corner empty
      for (const col of group.values) {
        const th = document.createElement("th");
        th.textContent = col;
        headRow.appendChild(th);
      }
      thead.appendChild(headRow);
      table.appendChild(thead);

      // Body
      const tbody = document.createElement("tbody");
      for (const row of primary.values) {
        const tr = document.createElement("tr");
        const rowHead = document.createElement("th");
        rowHead.className = "row-header";
        rowHead.textContent = row;
        tr.appendChild(rowHead);

        for (const col of group.values) {
          const td = document.createElement("td");
          const btn = document.createElement("button");
          btn.className = "cell";
          btn.setAttribute("type", "button");
          btn.setAttribute("aria-label", `${row} vs ${col}`);
          const current = state[group.key][row][col];
          setCellVisual(btn, current);

          btn.addEventListener("click", () => {
            const next = cycleCell(state[group.key][row][col]);
            state[group.key][row][col] = next;
            setCellVisual(btn, next);
            saveState(data.id, state);
          });

          td.appendChild(btn);
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
      table.appendChild(tbody);
      section.appendChild(table);

      // sub-header for which grid this is
      const caption = document.createElement("div");
      caption.className = "grid-caption";
      caption.textContent = `${primary.key} × ${group.key}`;
      section.insertBefore(caption, table);

      gridsWrap.appendChild(section);
    }

    // Notes panel (separate, will be placed to the right on wide screens)
    const notesPanel = document.createElement("aside");
    notesPanel.className = "notes-panel";
    notesPanel.innerHTML = `
      <h3>Notes</h3>
      <textarea id="notesArea" aria-label="Notes" placeholder="Jot down deductions..."></textarea>
    `;

    body.appendChild(clues);
    body.appendChild(gridsWrap);
    body.appendChild(notesPanel);

    // Render
    root.appendChild(body);

    // Actions
    document.getElementById("resetBtn").onclick = () => {
      const cleared = initState(data.groups);
      saveState(data.id, cleared);
      renderPuzzle(root, data, cleared);
    };
    document.getElementById("checkBtn").onclick = () => {
      const result = evaluateSolution(state, data);
      if (result.ok) {
        toast("Correct! Nicely solved.");
        setCompleted(data.id);
        renderMenu();
        evaluateAchievementsOnEvents('solve');
      } else {
        toast("Not correct yet — keep deducing!");
      }
    };

    // Notes wiring
    const notesEl = body.querySelector('#notesArea');
    if (notesEl) {
      notesEl.value = loadNotes(data.id);
      notesEl.addEventListener('input', (e) => {
        saveNotes(data.id, e.target.value);
        evaluateAchievementsOnEvents('notes');
      });
    }
  }

  function setCellVisual(btn, state) {
    const symbols = { 0: "·", 1: "✔", "-1": "✖" };
    const classes = ["state-unknown", "state-yes", "state-no"];
    btn.classList.remove(...classes);
    if (state === 0) btn.classList.add("state-unknown");
    else if (state === 1) btn.classList.add("state-yes");
    else btn.classList.add("state-no");
    btn.textContent = symbols[state];
  }

  function toast(message) {
    let n = document.createElement("div");
    n.textContent = message;
    n.style.position = "fixed";
    n.style.bottom = "22px";
    n.style.left = "50%";
    n.style.transform = "translateX(-50%)";
    n.style.background = "#111a36";
    n.style.border = "1px solid var(--border)";
    n.style.padding = "10px 14px";
    n.style.borderRadius = "10px";
    n.style.boxShadow = "var(--shadow)";
    n.style.zIndex = 9999;
    document.body.appendChild(n);
    setTimeout(() => n.remove(), 1600);
  }

  function evaluateSolution(state, data) {
    const primary = data.groups[0].values; // People
    const outcome = { ok: true };

    // Check each mapping declared in solution (e.g., Items, Locations)
    for (const groupKey of Object.keys(data.solution)) {
      const targetGroup = data.groups.find((g) => g.key === groupKey);
      const mapping = data.solution[groupKey];

      // Row-wise: exactly one YES per person, and it matches the solution
      for (const person of primary) {
        const row = state[groupKey][person];
        const yesCols = Object.keys(row).filter((col) => row[col] === 1);
        if (yesCols.length !== 1 || yesCols[0] !== mapping[person]) {
          outcome.ok = false;
          return outcome;
        }
      }

      // Column-wise: each option is chosen exactly once
      for (const option of targetGroup.values) {
        let count = 0;
        for (const person of primary) {
          if (state[groupKey][person][option] === 1) count++;
        }
        if (count !== 1) {
          outcome.ok = false;
          return outcome;
        }
      }
    }
    return outcome;
  }

  function evaluateSavedIsSolved(p) {
    const saved = loadState(p.id);
    if (!saved) return false;
    return evaluateSolution(saved, p).ok;
  }

  function renderMenu() {
    const easy = document.getElementById("puzzleSelectEasy");
    const medium = document.getElementById("puzzleSelectMedium");
    const hard = document.getElementById("puzzleSelectHard");
    if (!easy || !medium || !hard) return;

    function fillSelect(selectEl, diffKey) {
      const items = puzzles.filter((p) => p.difficulty === diffKey);
      selectEl.innerHTML = items
        .map((p) => {
          const solved = isCompleted(p.id) || evaluateSavedIsSolved(p);
          const prefix = solved ? "✓ " : "○ ";
          return `<option value="${p.id}">${prefix}${p.title}</option>`;
        })
        .join("");
      selectEl.onchange = () => {
        loadPuzzleById(selectEl.value);
      };
    }

    fillSelect(easy, "easy");
    fillSelect(medium, "medium");
    fillSelect(hard, "hard");
  }

  // Entry
  // Simple puzzle switching
  const root = document.getElementById("puzzle-root");
  const menu = document.getElementById("puzzleMenu");
  const homeBtn = document.getElementById("homeBtn");
  renderMenu();
  initThemeSelector();
  initAchievementsModal();

  function loadPuzzleById(puzzleId) {
    const p = puzzles.find((x) => x.id === puzzleId) || puzzles[0];
    const restored = loadState(p.id);
    const state = restored ?? initState(p.groups);
    if (!restored) saveState(p.id, state);
    renderPuzzle(root, p, state);
  }

  // Initial
  loadPuzzleById(puzzles[0].id);
  evaluateAchievementsOnEvents('load');

  // Handlers
  // menu events are handled by the <select>
  if (homeBtn) {
    homeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      loadPuzzleById(puzzles[0].id);
    });
  }

  // Theme change unlock tracking
  const themeSelect = document.getElementById('themeSelect');
  if (themeSelect) themeSelect.addEventListener('change', () => evaluateAchievementsOnEvents('theme'));
})();


