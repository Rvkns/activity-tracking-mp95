/**
 * Activity & Resource Tracking Application Logic - MP95 (Media Point 95)
 * Connected directly to Neon PostgreSQL Backend API & LocalStorage Fallback
 */

const INITIAL_PROJECTS = [
  { id: "PRJ-001", progetto: "Boe mensa-IT-Digital", stato: "Manutenzione", pm: "Lara Tini Brunozzi", effort: 1 },
  { id: "PRJ-002", progetto: "Intouch-IT-Digital", stato: "Manutenzione", pm: "Lara Tini Brunozzi", effort: 1 },
  { id: "PRJ-003", progetto: "NRC-IT-Digital - TOYOTA", stato: "In corso", pm: "Serena Lacorte", effort: 5 },
  { id: "PRJ-004", progetto: "NRC-IT-Digital - LEXUS", stato: "In corso", pm: "Serena Lacorte", effort: 5 },
  { id: "PRJ-005", progetto: "Paperless-IT-Digital", stato: "In corso", pm: "Serena Lacorte", effort: 5 },
  { id: "PRJ-006", progetto: "WIDE-IT-Digital", stato: "In corso", pm: "Serena Lacorte", effort: 25 },
  { id: "PRJ-007", progetto: "Franchise-IT-Digital", stato: "In corso", pm: "Serena Lacorte", effort: 10 },
  { id: "PRJ-008", progetto: "Rinnovi Digitali-IT-Digital", stato: "Terminato", pm: "Serena Lacorte", effort: 0 },
  { id: "PRJ-009", progetto: "CMS - gestione ticket secondo livello-IT-Digital", stato: "In corso", pm: "Valerio Andreuccioli", effort: 30 },
  { id: "PRJ-010", progetto: "CMS-IT-Digital", stato: "In corso", pm: "Valerio Andreuccioli", effort: 70 },
  { id: "PRJ-011", progetto: "Dismissione Halley-IT-Corporate", stato: "Stand by", pm: "Emanuela Raschellà", effort: 0 },
  { id: "PRJ-012", progetto: "Flag usato akita-IT-Digital", stato: "Da iniziare", pm: "Valerio Andreuccioli", effort: 10 },
  { id: "PRJ-013", progetto: "Sailpoint-IT-Digital", stato: "In corso", pm: "Stefano Giovannella", effort: 40 },
  { id: "PRJ-014", progetto: "Service Now-IT-Digital", stato: "Manutenzione", pm: "Stefano Giovannella", effort: 2 },
  { id: "PRJ-015", progetto: "WayTo Apps-IT-Digital", stato: "Manutenzione", pm: "Stefano Giovannella", effort: 5 },
  { id: "PRJ-016", progetto: "WayTo-IT-Digital", stato: "Manutenzione", pm: "Stefano Giovannella", effort: 10 },
  { id: "PRJ-017", progetto: "Service Now 2.0-IT-Digital", stato: "In corso", pm: "Stefano Giovannella", effort: 5 },
  { id: "PRJ-018", progetto: "Repository per Product Quality", stato: "In corso", pm: "Francesco Di Legge", effort: 10 },
  { id: "PRJ-019", progetto: "AI LAB", stato: "In corso", pm: "Francesco Di Legge", effort: 15 },
  { id: "PRJ-020", progetto: "ACT AS A BSS PARTNER - Survey-IT-Digital", stato: "Attività periodica", pm: "Emanuela Raschellà", effort: 15 },
  { id: "PRJ-021", progetto: "Digital Finance - Controlling-IT-Digital", stato: "In corso", pm: "Emanuela Raschellà", effort: 15 },
  { id: "PRJ-022", progetto: "Digital Sales-IT-Digital", stato: "In corso", pm: "Emanuela Raschellà", effort: 35 },
  { id: "PRJ-023", progetto: "Procedura Service Now-IT-Digital", stato: "Terminato", pm: "Emanuela Raschellà", effort: 100 },
  { id: "PRJ-024", progetto: "Digital Finance - Purchasing-IT-Digital", stato: "In corso", pm: "Emanuela Raschellà", effort: 20 },
  { id: "PRJ-025", progetto: "TED-IT-Digital", stato: "Manutenzione", pm: "Emanuela Raschellà", effort: 20 },
  { id: "PRJ-026", progetto: "BRiT WayDoc-IT-Digital", stato: "Terminato", pm: "Serena Lacorte", effort: 20 },
  { id: "PRJ-027", progetto: "Calendario chiusure-IT-Digital", stato: "In corso", pm: "Serena Lacorte", effort: 0 },
  { id: "PRJ-028", progetto: "DEALER RISK-IT-Digital", stato: "Attività periodica", pm: "Serena Lacorte", effort: 1 },
  { id: "PRJ-029", progetto: "Backlog Bearit -IT-Digital", stato: "In corso", pm: "Serena Lacorte", effort: 20 },
  { id: "PRJ-030", progetto: "MIA - KPI Dealer-IT-Digital", stato: "In corso", pm: "Serena Lacorte", effort: 20 },
  { id: "PRJ-031", progetto: "OWE-IT-Digital", stato: "Attività periodica", pm: "Serena Lacorte", effort: 0 },
  { id: "PRJ-032", progetto: "Riaddebbiti/fatturazione-IT-Digital", stato: "Attività periodica", pm: "Serena Lacorte", effort: 10 },
  { id: "PRJ-033", progetto: "Warehouse channel -IT-Digital", stato: "Manutenzione", pm: "Serena Lacorte", effort: 30 },
  { id: "PRJ-034", progetto: "WayTo Kinto-IT-Digital", stato: "Manutenzione", pm: "Serena Lacorte", effort: 5 },
  { id: "PRJ-035", progetto: "WayTo-IT-Digital", stato: "Manutenzione", pm: "Serena Lacorte", effort: 15 },
  { id: "PRJ-036", progetto: "Service Now Flotte -IT-Digital", stato: "In corso", pm: "Serena Lacorte", effort: 15 }
];

const OFFICIAL_COORDINATORS = [
  { name: "Valerio Andreuccioli", reparto: "Data Management", badgeColor: "#06B6D4" },
  { name: "Serena Lacorte", reparto: "IT&Digital", badgeColor: "#2872FA" },
  { name: "Stefano Giovannella", reparto: "Infra", badgeColor: "#EC4899" },
  { name: "Emanuela Raschellà", reparto: "Corporate", badgeColor: "#F59E0B" },
  { name: "Lara Tini Brunozzi", reparto: "Support&Help Desk", badgeColor: "#10B981" },
  { name: "Francesco Di Legge", reparto: "Innovation", badgeColor: "#A78BFA" }
];

let customCoordinators = JSON.parse(localStorage.getItem('mp95_custom_coordinators')) || [];

function getAllCoordinators() {
  // Defensively drop malformed entries (e.g. missing/blank name) so a single
  // corrupt localStorage record can never throw and abort a DB sync in progress.
  const validCustom = customCoordinators.filter(c => c && typeof c.name === 'string' && c.name.trim());
  return [...OFFICIAL_COORDINATORS, ...validCustom];
}

// Historically pre-populated with invented placeholder names for demo purposes.
// Real coordinator resources now live exclusively in the Neon DB
// (mp95_coordinator_resources) — nothing is hardcoded here anymore.
const DEFAULT_COORDINATOR_RESOURCES = {};

/**
 * Maps a PM name to its official coordinator name.
 * Uses EXACT full-name matching first, then falls back to a curated alias map.
 * IMPORTANT: Never match on first-name substrings alone — resource names
 * like "Stefano Rinaldi" must NOT be remapped to "Stefano Giovannella".
 */
const PM_ALIAS_MAP = {
  'aurora parisi':          'Serena Lacorte',
  'serena lacorte':         'Serena Lacorte',
  'daniele de dominicis':   'Valerio Andreuccioli',
  'valerio andreuccioli':   'Valerio Andreuccioli',
  'federico arte':          'Stefano Giovannella',
  'stefano giovannella':    'Stefano Giovannella',
  'francesca rozzi':        'Emanuela Raschellà',
  'emanuela raschellà':     'Emanuela Raschellà',
  'emanuela raschella':     'Emanuela Raschellà',
  'lara tini brunozzi':     'Lara Tini Brunozzi',
  'alessia fontana':        'Francesco Di Legge',
  'francesco di legge':     'Francesco Di Legge'
};

function sanitizeProjectPM(pm) {
  if (!pm) return 'Serena Lacorte';
  const str = pm.trim();
  if (!str) return 'Serena Lacorte';
  const lower = str.toLowerCase();

  // 1. Exact full-name match against official coordinators
  const matched = OFFICIAL_COORDINATORS.find(c => c.name.toLowerCase() === lower);
  if (matched) return matched.name;

  // 2. Curated alias map (full-name match only, no substring)
  if (PM_ALIAS_MAP[lower]) return PM_ALIAS_MAP[lower];

  // 3. Return the original string — do NOT guess
  return str;
}

// App State
let projects = (JSON.parse(localStorage.getItem('mp95_projects')) || [...INITIAL_PROJECTS]).map(p => ({
  ...p,
  pm: sanitizeProjectPM(p.pm)
}));
let coordinatorResources = JSON.parse(localStorage.getItem('mp95_resources')) || DEFAULT_COORDINATOR_RESOURCES;
let areaHistoryEvents = JSON.parse(localStorage.getItem('mp95_area_history')) || [];

function recordLocalAreaUpdate({ pm, reparto, project_id, progetto, operation, changes }) {
  if (!pm || !changes || changes.length === 0) return;
  const cleanPm = sanitizeProjectPM(pm);
  const allCoords = getAllCoordinators();
  const coordObj = allCoords.find(c => c.name.toLowerCase() === cleanPm.toLowerCase());
  const finalReparto = reparto || (coordObj ? coordObj.reparto : 'Generale');

  const newEvent = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    project_id: project_id || null,
    progetto: progetto || 'Attività Area',
    pm: cleanPm,
    reparto: finalReparto,
    operation: operation || 'UPDATE',
    recorded_at: new Date().toISOString(),
    changes,
    isLocal: true
  };

  areaHistoryEvents.unshift(newEvent);
  if (areaHistoryEvents.length > 300) {
    areaHistoryEvents = areaHistoryEvents.slice(0, 300);
  }
  localStorage.setItem('mp95_area_history', JSON.stringify(areaHistoryEvents));
}

function computeProjectDiffChanges(oldPrj, newPrj) {
  if (!oldPrj) {
    return [
      `Nuova attività inserita (Stato: ${newPrj.stato || 'In corso'}, Effort: ${newPrj.effort ?? 0}%, Avanzamento: ${newPrj.avanzamento ?? 0}%)`
    ];
  }
  const changes = [];
  if ((oldPrj.progetto || '').trim() !== (newPrj.progetto || '').trim()) {
    changes.push(`Nome: "${oldPrj.progetto || '—'}" → "${newPrj.progetto || '—'}"`);
  }
  if ((oldPrj.stato || '').trim() !== (newPrj.stato || '').trim()) {
    changes.push(`Stato: ${oldPrj.stato || '—'} → ${newPrj.stato || '—'}`);
  }
  if ((parseInt(oldPrj.avanzamento) || 0) !== (parseInt(newPrj.avanzamento) || 0)) {
    changes.push(`Avanzamento: ${parseInt(oldPrj.avanzamento) || 0}% → ${parseInt(newPrj.avanzamento) || 0}%`);
  }
  if ((parseInt(oldPrj.effort) || 0) !== (parseInt(newPrj.effort) || 0)) {
    changes.push(`Effort: ${parseInt(oldPrj.effort) || 0}% → ${parseInt(newPrj.effort) || 0}%`);
  }
  if ((oldPrj.risorsa || '').trim() !== (newPrj.risorsa || '').trim()) {
    changes.push(`Risorse: ${oldPrj.risorsa || 'Nessuna'} → ${newPrj.risorsa || 'Nessuna'}`);
  }
  if ((oldPrj.stato_tempistiche || 'In linea') !== (newPrj.stato_tempistiche || 'In linea')) {
    changes.push(`Tempistiche: ${oldPrj.stato_tempistiche || 'In linea'} → ${newPrj.stato_tempistiche || 'In linea'}`);
  }
  if ((parseFloat(oldPrj.effort_previsto) || 0) !== (parseFloat(newPrj.effort_previsto) || 0)) {
    changes.push(`Effort previsto: ${parseFloat(oldPrj.effort_previsto) || 0} → ${parseFloat(newPrj.effort_previsto) || 0} gg/u`);
  }
  if ((parseFloat(oldPrj.effort_residuo) || 0) !== (parseFloat(newPrj.effort_residuo) || 0)) {
    changes.push(`Effort residuo: ${parseFloat(oldPrj.effort_residuo) || 0} → ${parseFloat(newPrj.effort_residuo) || 0} gg/u`);
  }
  const oldScad = oldPrj.scadenza ? String(oldPrj.scadenza).slice(0, 10) : '';
  const newScad = newPrj.scadenza ? String(newPrj.scadenza).slice(0, 10) : '';
  if (oldScad !== newScad) {
    changes.push(`Scadenza: ${oldScad || 'Nessuna'} → ${newScad || 'Nessuna'}`);
  }
  if ((oldPrj.descrizione || '').trim() !== (newPrj.descrizione || '').trim()) {
    changes.push('Descrizione attività aggiornata');
  }
  if ((oldPrj.criticita || '').trim() !== (newPrj.criticita || '').trim()) {
    changes.push('Criticità / Note aggiornate');
  }
  if ((oldPrj.pm || '').trim().toLowerCase() !== (newPrj.pm || '').trim().toLowerCase()) {
    changes.push(`Coordinatore: ${oldPrj.pm || '—'} → ${newPrj.pm || '—'}`);
  }
  if (changes.length === 0) {
    changes.push('Conferma/aggiornamento scheda attività');
  }
  return changes;
}

async function syncHistoryFromNeonDB() {
  try {
    const resHist = await fetch('/api/history');
    if (!resHist.ok) return;
    const dbEvents = await resHist.json();
    if (!Array.isArray(dbEvents)) return;

    const normalizedDb = dbEvents.map(ev => ({
      ...ev,
      pm: sanitizeProjectPM(ev.pm)
    }));

    // Retain local-only events (e.g. TEAM resource edits, DELETEs, or very recent local project edits not yet in DB)
    const keptLocal = (areaHistoryEvents || []).filter(loc => {
      if (!loc || !loc.isLocal) return false;
      if (loc.operation === 'TEAM' || loc.operation === 'DELETE') return true;
      const locTime = new Date(loc.recorded_at).getTime();
      const matchedInDb = normalizedDb.some(dbEv =>
        dbEv.project_id === loc.project_id &&
        Math.abs(new Date(dbEv.recorded_at).getTime() - locTime) < 120000
      );
      return !matchedInDb;
    });

    areaHistoryEvents = [...keptLocal, ...normalizedDb].sort(
      (a, b) => new Date(b.recorded_at).getTime() - new Date(a.recorded_at).getTime()
    ).slice(0, 300);
    localStorage.setItem('mp95_area_history', JSON.stringify(areaHistoryEvents));
  } catch (err) {
    console.warn('Storico area da cache locale:', err.message);
  }
}

function syncResourceProjectsToProjectsTable() {
  const allCoords = getAllCoordinators();
  let changed = false;

  Object.keys(coordinatorResources).forEach(pmName => {
    const coordObj = allCoords.find(c => c.name.toLowerCase() === pmName.toLowerCase());
    const reparto = coordObj ? coordObj.reparto : null;
    const resList = coordinatorResources[pmName] || [];

    resList.forEach(r => {
      const rName = typeof r === 'string' ? r : r.name;
      const rProjects = typeof r === 'object' && r.projects ? r.projects : [];

      rProjects.forEach(pName => {
        if (!pName || !pName.trim()) return;
        const normPName = pName.trim().toLowerCase();
        const normPm = pmName.trim().toLowerCase();

        const existingPrj = projects.find(p => {
          const pNorm = p.progetto.trim().toLowerCase();
          const pmNorm = sanitizeProjectPM(p.pm).toLowerCase();
          return (pNorm === normPName || normPName.startsWith(pNorm) || pNorm.startsWith(normPName)) && pmNorm === normPm;
        });

        if (existingPrj) {
          if (!existingPrj.allocazioni) existingPrj.allocazioni = [];
          const existsInAlloc = existingPrj.allocazioni.some(a => a && a.risorsa && a.risorsa.trim().toLowerCase() === rName.trim().toLowerCase());
          if (!existsInAlloc) {
            existingPrj.allocazioni.push({ risorsa: rName.trim(), effort: 10 });
            const names = existingPrj.allocazioni.map(a => a.risorsa);
            existingPrj.risorsa = names.join(', ');
            existingPrj.effort = existingPrj.allocazioni.reduce((sum, a) => sum + (parseInt(a.effort) || 0), 0);
            if (!existingPrj.reparto && reparto) existingPrj.reparto = reparto;
            changed = true;
          }
        }
      });
    });
  });

  if (changed) {
    localStorage.setItem('mp95_projects', JSON.stringify(projects));
  }
}

// Rimuove i blocchi <pre id="injected-html"/"injected-js"> che un tool esterno
// (IDE/estensione di sviluppo agganciata al dev server) inietta a runtime nel
// body con il sorgente completo di index.html/app.js. Non fanno parte
// dell'app: non sono presenti nella risposta del server né nei file sorgente,
// vengono aggiunti solo lato client dopo il caricamento della pagina.
function removeInjectedSourceDumps() {
  try {
    document.querySelectorAll('[id^="injected-"]').forEach(el => el.remove());
  } catch (e) {
    console.warn('removeInjectedSourceDumps err:', e);
  }
}

// Osserva il body e ripulisce eventuali nuovi dump iniettati in qualsiasi momento
const injectedSourceObserver = new MutationObserver(() => removeInjectedSourceDumps());
injectedSourceObserver.observe(document.body, { childList: true });

// DOM Load
document.addEventListener('DOMContentLoaded', async () => {
  removeInjectedSourceDumps();
  initTheme();
  initNavigation();
  initDashboard();
  initAnalyticsView();
  initProjectsView();
  initCompletedView();
  initCoordinatorsView();
  initTimelineView();
  initReportsView();
  initModals();
  initExcelFileHandlers();

  // Load from Neon DB API — single source of truth
  // syncResourceProjectsToProjectsTable runs AFTER DB data arrives
  await fetchFromNeonDB();
  removeInjectedSourceDumps();
});

/* ----------------------------------------------------
   THEME MANAGEMENT (Light / Dark Mode)
---------------------------------------------------- */
function initTheme() {
  const savedTheme = localStorage.getItem('mp95_theme') || 'dark';
  applyTheme(savedTheme);

  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const newTheme = isLight ? 'dark' : 'light';
      applyTheme(newTheme);
      localStorage.setItem('mp95_theme', newTheme);
      showToast(`Tema ${newTheme === 'light' ? 'Chiaro (Light)' : 'Scuro (Dark)'} attivato!`);
    });
  }
}

function applyTheme(theme) {
  const themeBtn = document.getElementById('themeToggleBtn');
  if (theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    if (themeBtn) {
      themeBtn.innerHTML = `<i class="fa-solid fa-moon" style="color:var(--mp95-blue);"></i> Tema Scuro`;
      themeBtn.title = "Passa al Tema Scuro (Dark)";
    }
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (themeBtn) {
      themeBtn.innerHTML = `<i class="fa-solid fa-sun" style="color:var(--mp95-orange);"></i> Tema Chiaro`;
      themeBtn.title = "Passa al Tema Chiaro (Light)";
    }
  }
}


// Sync data from Neon DB — single source of truth for all users
async function fetchFromNeonDB() {
  let dbReached = false;
  try {
    const resPrj = await fetch('/api/projects');
    if (resPrj.ok) {
      const data = await resPrj.json();
      if (Array.isArray(data) && data.length > 0) {
        // DB is authoritative: replace entire local state.
        // Each row is transformed independently — a single malformed record
        // must never throw and silently discard the sync for every other project.
        const allCoords = getAllCoordinators();
        projects = data.map(p => {
          try {
            const cleanPm = sanitizeProjectPM(p.pm);
            const coordObj = allCoords.find(c => c.name.toLowerCase() === cleanPm.toLowerCase());
            const defaultReparto = coordObj ? coordObj.reparto : 'Digital';
            return {
              ...p,
              pm: cleanPm,
              reparto: (p.reparto && p.reparto.trim()) ? p.reparto.trim() : defaultReparto
            };
          } catch (rowErr) {
            console.warn('Reparto sync fallito per il progetto', p && p.id, rowErr);
            return p;
          }
        });
        localStorage.setItem('mp95_projects', JSON.stringify(projects));
        dbReached = true;
      }
    }

    const resResources = await fetch('/api/resources');
    if (resResources.ok) {
      const resData = await resResources.json();
      if (Object.keys(resData).length > 0) {
        // Merge DB resources with defaults so coordinators without
        // DB entries still show their hardcoded team members
        const merged = { ...DEFAULT_COORDINATOR_RESOURCES };
        Object.keys(resData).forEach(coordName => {
          if (!merged[coordName]) {
            merged[coordName] = resData[coordName];
          } else {
            // DB entries take precedence; add any DB-only members
            const existingNames = new Set(merged[coordName].map(r => (typeof r === 'string' ? r : r.name).toLowerCase()));
            resData[coordName].forEach(dbRes => {
              const dbName = (typeof dbRes === 'string' ? dbRes : dbRes.name).toLowerCase();
              if (!existingNames.has(dbName)) {
                merged[coordName].push(dbRes);
              } else {
                // Update role/projects from DB
                const idx = merged[coordName].findIndex(r => (typeof r === 'string' ? r : r.name).toLowerCase() === dbName);
                if (idx >= 0) merged[coordName][idx] = dbRes;
              }
            });
          }
        });
        coordinatorResources = merged;
        localStorage.setItem('mp95_resources', JSON.stringify(coordinatorResources));
        dbReached = true;
      }
    }

    await syncHistoryFromNeonDB();
  } catch (err) {
    console.log("DB non raggiungibile — dati da LocalStorage offline cache.");
  } finally {
    if (dbReached) {
      console.log("✓ Dati sincronizzati dal DB Neon PostgreSQL.");
    }
    syncResourceProjectsToProjectsTable();
    refreshAllViews();
  }
}

// Save State: LocalStorage (offline/fast) + Neon DB (cross-user consistency)
function saveState() {
  localStorage.setItem('mp95_projects', JSON.stringify(projects));
  localStorage.setItem('mp95_resources', JSON.stringify(coordinatorResources));
  refreshAllViews();

  // Persist to Neon DB asynchronously so other users get the latest data
  persistToNeonDB();
}

// Debounced write to DB to avoid flooding on rapid saves
let _persistTimer = null;
function persistToNeonDB() {
  if (_persistTimer) clearTimeout(_persistTimer);
  _persistTimer = setTimeout(async () => {
    try {
      await fetch('/api/projects/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projects)
      });
      await fetch('/api/resources', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(coordinatorResources)
      });
      await syncHistoryFromNeonDB();
      renderCoordinatorsGrid();
      console.log('✓ Stato salvato nel DB Neon.');
    } catch (err) {
      console.warn('⚠ Impossibile sincronizzare con il DB Neon:', err.message);
    }
  }, 500); // debounce 500ms
}

function refreshAllViews() {
  renderDashboard();
  renderAnalyticsView();
  renderProjectsTable();
  renderCompletedView();
  renderCoordinatorsGrid();
  populatePmFilterOptions();
  populateStatusFilterOptions();
  populateTimelinePmFilter();
  refreshTimelineView();
}

/* ----------------------------------------------------
   NAVIGATION
---------------------------------------------------- */
function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  const viewSections = document.querySelectorAll('.view-section');
  const sectionTitle = document.getElementById('sectionTitle');
  const sectionSubtitle = document.getElementById('sectionSubtitle');
  const openWikiBtn = document.getElementById('openWikiBtn');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const closeSidebarBtn = document.getElementById('closeSidebarBtn');
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');

  const titles = {
    dashboard: { title: "Executive Dashboard", subtitle: "Panoramica generale dell'effort e delle attività dei coordinatori MP95" },
    analytics: { title: "Analytics & Executive KPI", subtitle: "Analisi avanzata delle metriche di effort, reparto e saturazione delle risorse MP95" },
    projects: { title: "Gestione Progetti & Effort", subtitle: "Elenco completo dei progetti censiti con allocazioni percentuale" },
    completed: { title: "Archivio Progetti Conclusi & Delivery KPI", subtitle: "Monitoraggio della puntualità (On-Time Delivery), scostamento effort e storicità progetti" },
    coordinators: { title: "Carico di Lavoro & Risorse Coordinatori", subtitle: "Analisi della capacità, progetti e risorse gestite per ciascun PM" },
    timeline: { title: "Governance Temporale & Timeline", subtitle: "Monitoraggio della durata, pianificazione e calendario delle attività MP95" },
    reports: { title: "Reportistica & Import/Export", subtitle: "Esportazione report CSV/JSON e caricamento file Excel (.xlsx)" },
    wiki: { title: "Wiki & Guida Utente TrackMaster MP95", subtitle: "Manuale d'uso completo dell'applicazione e guida a tutte le funzionalità" }
  };

  function openMobileSidebar() {
    if (sidebar) sidebar.classList.add('mobile-open');
    if (sidebarOverlay) sidebarOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileSidebar() {
    if (sidebar) sidebar.classList.remove('mobile-open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileSidebar);
  if (closeSidebarBtn) closeSidebarBtn.addEventListener('click', closeMobileSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeMobileSidebar);

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetView = item.getAttribute('data-view');

      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');

      viewSections.forEach(sec => sec.classList.remove('active'));
      const activeSection = document.getElementById(`view-${targetView}`);
      if (activeSection) activeSection.classList.add('active');

      if (titles[targetView]) {
        sectionTitle.textContent = titles[targetView].title;
        sectionSubtitle.textContent = titles[targetView].subtitle;
      }

      // Close mobile drawer on selection
      closeMobileSidebar();
    });
  });

  if (openWikiBtn) {
    openWikiBtn.addEventListener('click', () => {
      const wikiNavItem = document.querySelector('.nav-item[data-view="wiki"]');
      if (wikiNavItem) wikiNavItem.click();
    });
  }
}

/* ----------------------------------------------------
   NAVIGATION HELPER
---------------------------------------------------- */
function navigateToView(viewName) {
  const navItem = document.querySelector(`.nav-item[data-view="${viewName}"]`);
  if (navItem) navItem.click();
}

/* ----------------------------------------------------
   DASHBOARD VIEW
---------------------------------------------------- */
let dashboardWorkloadMode = 'coordinators'; // 'coordinators' | 'resources'

function initDashboard() {
  // Purge any stale custom coordinators entry that contains non-official people
  // (e.g. Alfredo added via old UI). OFFICIAL_COORDINATORS is the single source of truth.
  const officialNames = new Set(OFFICIAL_COORDINATORS.map(c => c.name));
  const storedCustom = JSON.parse(localStorage.getItem('mp95_custom_coordinators')) || [];
  const cleanedCustom = storedCustom.filter(c => !officialNames.has(c.name));
  // If list changed, persist the cleaned version
  if (cleanedCustom.length !== storedCustom.length) {
    localStorage.setItem('mp95_custom_coordinators', JSON.stringify(cleanedCustom));
    customCoordinators = cleanedCustom;
  }

  const btnCoord = document.getElementById('btnWorkloadCoordinators');
  const btnRes = document.getElementById('btnWorkloadResources');

  if (btnCoord && btnRes) {
    // Clone buttons to strip any previously attached listeners
    const newBtnCoord = btnCoord.cloneNode(true);
    const newBtnRes = btnRes.cloneNode(true);
    btnCoord.parentNode.replaceChild(newBtnCoord, btnCoord);
    btnRes.parentNode.replaceChild(newBtnRes, btnRes);

    newBtnCoord.addEventListener('click', () => {
      dashboardWorkloadMode = 'coordinators';
      newBtnCoord.className = 'btn btn-primary btn-sm';
      newBtnRes.className = 'btn btn-secondary btn-sm';
      renderPmWorkloadOverview();
    });
    newBtnRes.addEventListener('click', () => {
      dashboardWorkloadMode = 'resources';
      newBtnRes.className = 'btn btn-primary btn-sm';
      newBtnCoord.className = 'btn btn-secondary btn-sm';
      renderPmWorkloadOverview();
    });
  }

  renderDashboard();
  initKpiPopovers();
}

function initKpiPopovers() {
  const cards = document.querySelectorAll('.kpi-card[id]');
  cards.forEach(card => {
    const cardId = card.id;
    const popoverId = cardId.replace('kpiCard', 'kpiPopover');
    let popover = card.querySelector('.kpi-popover') || document.getElementById(popoverId);
    if (!popover) return;

    // Move to body to prevent clipping from card's overflow:hidden and hover transform
    if (popover.parentNode !== document.body) {
      document.body.appendChild(popover);
    }

    let hideTimer;

    const showPopover = () => {
      clearTimeout(hideTimer);
      const rect = card.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      let top = rect.bottom + 8;
      let left = rect.left;

      const popoverWidth = 360;
      if (left + popoverWidth > vw - 16) {
        left = Math.max(16, vw - popoverWidth - 16);
      }

      const popoverHeight = 320;
      if (top + popoverHeight > vh - 16 && rect.top > popoverHeight + 16) {
        top = rect.top - popoverHeight - 8;
      }

      popover.style.top = `${top}px`;
      popover.style.left = `${left}px`;
      popover.classList.add('popover-active');
    };

    const hidePopover = () => {
      hideTimer = setTimeout(() => {
        popover.classList.remove('popover-active');
      }, 150);
    };

    card.onmouseenter = showPopover;
    card.onmouseleave = hidePopover;
    popover.onmouseenter = () => clearTimeout(hideTimer);
    popover.onmouseleave = hidePopover;
  });
}

function renderDashboard() {
  document.getElementById('kpiTotalProjects').textContent = projects.length;
  
  const activeProjects = projects.filter(p => !isProjectCompleted(p));
  document.getElementById('kpiActiveProjects').textContent = activeProjects.length;

  const pmsSet = new Set(activeProjects.map(p => p.pm.trim()));
  document.getElementById('kpiTotalPMs').textContent = pmsSet.size;

  const totalEffort = activeProjects.reduce((acc, p) => acc + (p.effort || 0), 0);
  const avgEffort = activeProjects.length > 0 ? (totalEffort / activeProjects.length).toFixed(1) : 0;
  document.getElementById('kpiAvgEffort').textContent = `${avgEffort}%`;

  // KPI: A rischio / In ritardo (su progetti attivi)
  const atRisk = activeProjects.filter(p => {
    const st = (p.stato_tempistiche || '').toLowerCase();
    return st === 'a rischio' || st === 'in ritardo';
  }).length;
  const kpiRisk = document.getElementById('kpiAtRisk');
  if (kpiRisk) kpiRisk.textContent = atRisk;

  renderDashboardPopovers(activeProjects);
  renderStatusDistribution();
  renderPmWorkloadOverview();
}

function renderDashboardPopovers(activeProjects) {
  const allProjects = projects;
  const totalCount = allProjects.length;

  // 1. Popover: Totale Progetti
  const popoverTotal = document.getElementById('kpiPopoverTotalProjects');
  if (popoverTotal) {
    const completedCount = allProjects.filter(isProjectCompleted).length;
    const roadmapCount = activeProjects.filter(isRoadmapProject).length;
    const continuousCount = activeProjects.filter(isContinuousActivity).length;

    // Dept counts for active projects
    const deptMap = {};
    activeProjects.forEach(p => {
      const d = p.reparto || 'Non Specificato';
      deptMap[d] = (deptMap[d] || 0) + 1;
    });
    const topDepts = Object.entries(deptMap).sort((a, b) => b[1] - a[1]).slice(0, 3);

    popoverTotal.innerHTML = `
      <div class="kpi-popover-head">
        <div class="kpi-popover-title">
          <i class="fa-solid fa-folder-open" style="color:var(--mp95-orange);"></i> Panoramica Portfolio Progetti
        </div>
        <span class="kpi-popover-badge badge-periodica">${totalCount} totali</span>
      </div>
      <div class="kpi-popover-list">
        <div class="kpi-popover-item">
          <span><i class="fa-solid fa-route" style="color:var(--mp95-blue); margin-right:0.35rem;"></i> Progetti a Roadmap (Delivery)</span>
          <span style="font-weight:800; color:var(--text-main);">${roadmapCount}</span>
        </div>
        <div class="kpi-popover-item">
          <span><i class="fa-solid fa-wrench" style="color:#06B6D4; margin-right:0.35rem;"></i> Manutenzioni & Spot (AMS)</span>
          <span style="font-weight:800; color:var(--text-main);">${continuousCount}</span>
        </div>
        <div class="kpi-popover-item">
          <span><i class="fa-solid fa-box-archive" style="color:var(--success); margin-right:0.35rem;"></i> Completati & Archiviati</span>
          <span style="font-weight:800; color:var(--text-main);">${completedCount}</span>
        </div>
        ${topDepts.length > 0 ? `
          <div style="font-size:0.75rem; color:var(--text-dim); margin-top:0.25rem; font-weight:700;">
            Aree con maggior volume:
          </div>
          ${topDepts.map(([dName, cnt]) => `
            <div class="kpi-popover-item" style="font-size:0.75rem; padding:0.35rem 0.6rem;">
              <span>${dName}</span>
              <span style="font-weight:700; color:var(--mp95-blue);">${cnt} prj</span>
            </div>
          `).join('')}
        ` : ''}
      </div>
      <div class="kpi-popover-footer">
        <span>Portfolio censito in MP95</span>
        <span style="color:var(--mp95-blue); font-weight:700;">Tabella Progetti →</span>
      </div>
    `;
  }

  // 2. Popover: Progetti In Corso (Top progetti per effort/avanzamento)
  const popoverActive = document.getElementById('kpiPopoverActiveProjects');
  if (popoverActive) {
    const topActiveProjects = [...activeProjects].sort((a, b) => (b.effort || 0) - (a.effort || 0)).slice(0, 5);

    popoverActive.innerHTML = `
      <div class="kpi-popover-head">
        <div class="kpi-popover-title">
          <i class="fa-solid fa-spinner" style="color:var(--success);"></i> Top Progetti Attivi per Effort
        </div>
        <span class="kpi-popover-badge badge-in-corso">${activeProjects.length} attivi</span>
      </div>
      <div class="kpi-popover-list">
        ${topActiveProjects.map(p => `
          <div class="kpi-popover-item clickable" onclick="openEditProjectModal('${p.id}')" title="Clicca per aprire la scheda di ${p.progetto}">
            <div style="display:flex; flex-direction:column; gap:0.15rem; min-width:0;">
              <span style="font-weight:700; color:var(--text-main); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:230px;">
                ${p.progetto}
              </span>
              <span style="font-size:0.7rem; color:var(--text-dim);">
                ${p.pm}${p.risorsa ? ` • ${p.risorsa}` : ''}
              </span>
            </div>
            <div style="display:flex; flex-direction:column; align-items:flex-end; gap:0.15rem; flex-shrink:0;">
              <span class="badge ${getBadgeClass(p.stato)}" style="font-size:0.65rem; padding:0.1rem 0.35rem;">${p.effort}%</span>
              <span style="font-size:0.68rem; font-weight:700; color:var(--text-muted);">${p.avanzamento || 0}% av.</span>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="kpi-popover-footer">
        <span>Fai clic su un progetto per aprirlo</span>
        <span style="color:var(--success); font-weight:700;">Modifica rapida ✏️</span>
      </div>
    `;
  }

  // 3. Popover: Coordinatori / PM
  const popoverCoords = document.getElementById('kpiPopoverCoordinators');
  if (popoverCoords) {
    const allCoords = OFFICIAL_COORDINATORS;
    const coordData = allCoords.map(c => {
      const pmPrjs = getProjectsForCoordinator(c.name).filter(p => !isProjectCompleted(p));
      const personalEffort = getCoordinatorPersonalEffort(c.name);
      const teamEffort = pmPrjs.reduce((s, p) => s + (p.effort || 0), 0);
      return { 
        name: c.name, 
        reparto: c.reparto, 
        count: pmPrjs.length, 
        effort: personalEffort,
        teamEffort: teamEffort
      };
    }).sort((a, b) => b.effort - a.effort);

    popoverCoords.innerHTML = `
      <div class="kpi-popover-head">
        <div class="kpi-popover-title">
          <i class="fa-solid fa-users" style="color:var(--mp95-blue);"></i> Carico di Lavoro Coordinatori
        </div>
        <span class="kpi-popover-badge badge-in-corso">${coordData.length} PM</span>
      </div>
      <div class="kpi-popover-list">
        ${coordData.map(c => {
          const isOverloaded = c.effort > 100;
          return `
            <div class="kpi-popover-item">
              <div style="display:flex; flex-direction:column; gap:0.1rem;">
                <span style="font-weight:700; color:var(--text-main); font-size:0.82rem;">${c.name}</span>
                <span style="font-size:0.7rem; color:var(--text-dim);">${c.reparto || 'Generale'} • ${c.count} attività</span>
              </div>
              <div style="display:flex; flex-direction:column; align-items:flex-end; gap:0.15rem;">
                <span class="badge ${isOverloaded ? 'badge-terminato' : 'badge-manutenzione'}" style="font-size:0.72rem; font-weight:800;">
                  ${isOverloaded ? '⚠️ Overload ' : ''}${c.effort}%
                </span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="kpi-popover-footer">
        <span>Capacità standard: 100% per coordinatore</span>
        <span style="color:var(--mp95-blue); font-weight:700;">Vista Coordinatori →</span>
      </div>
    `;
  }

  // 4. Popover: Effort Medio Progetto
  const popoverAvg = document.getElementById('kpiPopoverAvgEffort');
  if (popoverAvg) {
    const totalEffort = activeProjects.reduce((acc, p) => acc + (p.effort || 0), 0);
    const avgEffort = activeProjects.length > 0 ? (totalEffort / activeProjects.length).toFixed(1) : 0;
    const fteVal = (totalEffort / 100).toFixed(1);

    const largePrjs = activeProjects.filter(p => (p.effort || 0) >= 25).length;
    const medPrjs = activeProjects.filter(p => (p.effort || 0) >= 10 && (p.effort || 0) < 25).length;
    const smallPrjs = activeProjects.filter(p => (p.effort || 0) < 10).length;

    popoverAvg.innerHTML = `
      <div class="kpi-popover-head">
        <div class="kpi-popover-title">
          <i class="fa-solid fa-percent" style="color:var(--mp95-orange);"></i> Analisi Dimensionamento Effort
        </div>
        <span class="kpi-popover-badge badge-periodica">${fteVal} FTE</span>
      </div>
      <div class="kpi-popover-list">
        <div class="kpi-popover-item">
          <span><i class="fa-solid fa-chart-simple" style="color:var(--mp95-blue); margin-right:0.35rem;"></i> Effort Totale Cumulativo</span>
          <span style="font-weight:800; color:var(--mp95-orange); font-size:0.9rem;">${totalEffort}%</span>
        </div>
        <div class="kpi-popover-item">
          <span><i class="fa-solid fa-user-gear" style="color:var(--success); margin-right:0.35rem;"></i> Risorse Equivalenti a Tempo Pieno</span>
          <span style="font-weight:800; color:var(--text-main);">${fteVal} FTE</span>
        </div>
        <div style="font-size:0.75rem; color:var(--text-dim); margin-top:0.25rem; font-weight:700;">
          Ripartizione per grandezza:
        </div>
        <div class="kpi-popover-item" style="font-size:0.75rem; padding:0.35rem 0.6rem;">
          <span>🔴 Progetti Grandi (≥ 25% effort)</span>
          <span style="font-weight:700;">${largePrjs} progetti</span>
        </div>
        <div class="kpi-popover-item" style="font-size:0.75rem; padding:0.35rem 0.6rem;">
          <span>🟡 Progetti Medi (10% — 24%)</span>
          <span style="font-weight:700;">${medPrjs} progetti</span>
        </div>
        <div class="kpi-popover-item" style="font-size:0.75rem; padding:0.35rem 0.6rem;">
          <span>🟢 Micro / Task leggeri (&lt; 10%)</span>
          <span style="font-weight:700;">${smallPrjs} progetti</span>
        </div>
      </div>
      <div class="kpi-popover-footer">
        <span>Media calcolata su ${activeProjects.length} progetti attivi</span>
        <span style="color:var(--mp95-orange); font-weight:700;">Media: ${avgEffort}%</span>
      </div>
    `;
  }

  // 5. Popover: A Rischio / In Ritardo (Detailed critical projects requested by user!)
  const popoverRisk = document.getElementById('kpiPopoverAtRisk');
  if (popoverRisk) {
    const atRiskProjects = activeProjects.filter(p => {
      const st = (p.stato_tempistiche || '').toLowerCase();
      return st === 'a rischio' || st === 'in ritardo';
    });

    if (atRiskProjects.length === 0) {
      popoverRisk.innerHTML = `
        <div class="kpi-popover-head">
          <div class="kpi-popover-title">
            <i class="fa-solid fa-circle-check" style="color:var(--success);"></i> Tempistiche di Consegna
          </div>
          <span class="kpi-popover-badge badge-in-corso" style="background:rgba(16,185,129,0.15); color:var(--success);">0 criticità</span>
        </div>
        <div style="text-align:center; padding:1.5rem 0.75rem; color:var(--text-muted); font-size:0.85rem;">
          <i class="fa-solid fa-circle-check" style="font-size:2rem; color:var(--success); margin-bottom:0.6rem; display:block;"></i>
          <span style="font-weight:700; color:var(--text-main); display:block;">Tutti i progetti sono in linea!</span>
          Nessuna attività presenta ritardi o segnalazioni di rischio al momento.
        </div>
        <div class="kpi-popover-footer">
          <span>Monitoraggio continuo tempistiche</span>
          <span style="color:var(--success); font-weight:700;">100% On-Track</span>
        </div>
      `;
    } else {
      popoverRisk.innerHTML = `
        <div class="kpi-popover-head">
          <div class="kpi-popover-title">
            <i class="fa-solid fa-triangle-exclamation" style="color:var(--danger);"></i> Progetti con Tempistiche Critiche
          </div>
          <span class="kpi-popover-badge" style="background:rgba(239,68,68,0.15); color:var(--danger); border:1px solid rgba(239,68,68,0.3);">
            ${atRiskProjects.length} critic${atRiskProjects.length === 1 ? 'ità' : 'ità'}
          </span>
        </div>
        <div class="kpi-popover-list">
          ${atRiskProjects.map(p => {
            const isLate = (p.stato_tempistiche || '').toLowerCase().includes('ritardo');
            const itemClass = isLate ? 'danger-item' : 'warning-item';
            const badgeIcon = isLate ? '🔴 In ritardo' : '🟡 A rischio';
            const deadlineFormatted = p.scadenza ? formatLocalDateISO(p.scadenza) : 'Data fine non definita';

            return `
              <div class="kpi-popover-item clickable ${itemClass}" onclick="openEditProjectModal('${p.id}')" title="Clicca per aprire ${p.progetto} e aggiornare tempistiche/criticità">
                <div style="display:flex; flex-direction:column; gap:0.2rem; min-width:0;">
                  <div style="font-weight:800; color:var(--text-main); font-size:0.84rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:240px;">
                    ${p.progetto}
                  </div>
                  <div style="font-size:0.72rem; color:var(--text-dim); display:flex; align-items:center; gap:0.35rem; flex-wrap:wrap;">
                    <span><i class="fa-solid fa-user-tie" style="font-size:0.68rem;"></i> ${p.pm}</span>
                    ${p.risorsa ? `<span>• <i class="fa-solid fa-user" style="font-size:0.68rem;"></i> ${p.risorsa}</span>` : ''}
                  </div>
                  <div style="font-size:0.7rem; color:${isLate ? 'var(--danger)' : '#F59E0B'}; font-weight:700;">
                    <i class="fa-regular fa-calendar"></i> Scadenza: ${deadlineFormatted}
                  </div>
                  ${p.criticita ? `
                    <div style="font-size:0.68rem; color:var(--text-muted); font-style:italic; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:240px;">
                      "${p.criticita}"
                    </div>
                  ` : ''}
                </div>
                <div style="display:flex; flex-direction:column; align-items:flex-end; gap:0.25rem; flex-shrink:0;">
                  <span style="font-size:0.68rem; font-weight:800; padding:0.15rem 0.45rem; border-radius:var(--radius-full); ${isLate ? 'background:rgba(239,68,68,0.2); color:var(--danger);' : 'background:rgba(245,158,11,0.2); color:#F59E0B;'}">
                    ${badgeIcon}
                  </span>
                  <span style="font-size:0.72rem; font-weight:700; color:var(--mp95-orange);">${p.effort || 0}% effort</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="kpi-popover-footer">
          <span>Fai clic su un progetto per gestirlo</span>
          <span style="color:var(--danger); font-weight:700;">Intervento richiesto ⚠️</span>
        </div>
      `;
    }
  }
}

function renderStatusDistribution() {
  const container = document.getElementById('statusDistributionContainer');
  if (!container) return;

  const counts = {};
  projects.forEach(p => {
    const st = p.stato.trim();
    counts[st] = (counts[st] || 0) + 1;
  });

  const badgeClassMap = {
    'In corso': 'badge-in-corso',
    'Manutenzione': 'badge-manutenzione',
    'Terminato': 'badge-terminato',
    'Stand by': 'badge-stand-by',
    'Da iniziare': 'badge-da-iniziare',
    'Attività periodica': 'badge-periodica',
    'Spot': 'badge-spot'
  };

  container.innerHTML = '';
  Object.keys(counts).forEach(status => {
    const cnt = counts[status];
    const pct = Math.round((cnt / projects.length) * 100);
    const badgeClass = badgeClassMap[status] || 'badge-periodica';

    const rowHtml = `
      <div style="display:flex; flex-direction:column; gap:0.35rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.88rem;">
          <span class="badge ${badgeClass}">${status}</span>
          <span style="font-weight:700;">${cnt} progetti (${pct}%)</span>
        </div>
        <div class="effort-progress-bg">
          <div class="effort-progress-fill" style="width: ${pct}%;"></div>
        </div>
      </div>
    `;
    container.innerHTML += rowHtml;
  });
}

function getResourceEffort(resourceName) {
  if (!resourceName) return 0;
  const cleanName = resourceName.trim().toLowerCase();
  return projects.reduce((acc, p) => {
    if (isProjectCompleted(p)) return acc;
    if (p.allocazioni && Array.isArray(p.allocazioni) && p.allocazioni.length > 0) {
      const matched = p.allocazioni.find(a => a && a.risorsa && a.risorsa.trim().toLowerCase() === cleanName);
      if (matched) return acc + (parseInt(matched.effort) || 0);
    } else {
      const rName = (p.risorsa && p.risorsa.trim()) ? p.risorsa.trim().toLowerCase() : sanitizeProjectPM(p.pm).toLowerCase();
      if (rName.includes(cleanName)) {
        return acc + (p.effort || 0);
      }
    }
    return acc;
  }, 0);
}

function getCoordinatorPersonalEffort(coordName) {
  if (!coordName) return 0;
  const normCoord = coordName.trim().toLowerCase();
  return projects.reduce((acc, p) => {
    if (isProjectCompleted(p)) return acc;
    if (sanitizeProjectPM(p.pm).toLowerCase() === normCoord) {
      if (p.allocazioni && Array.isArray(p.allocazioni) && p.allocazioni.length > 0) {
        const matched = p.allocazioni.find(a => a && a.risorsa && a.risorsa.trim().toLowerCase() === normCoord);
        if (matched) return acc + (parseInt(matched.effort) || 0);
      } else {
        const rName = (p.risorsa || '').trim().toLowerCase();
        if (!rName || rName.includes(normCoord)) {
          return acc + (p.effort || 0);
        }
      }
    }
    return acc;
  }, 0);
}

function renderPmWorkloadOverview() {
  const container = document.getElementById('pmWorkloadOverview');
  if (!container) return;

  container.innerHTML = '';

  if (dashboardWorkloadMode === 'coordinators') {
    // Use ONLY official coordinators — custom ones (localStorage) are excluded here
    const officialCoords = OFFICIAL_COORDINATORS;

    // Build effort map keyed strictly to official coordinator names
    const pmEfforts = {};
    officialCoords.forEach(c => {
      pmEfforts[c.name] = { count: 0, totalEffort: 0, reparto: c.reparto || 'Generale' };
    });

    const coordNameSet = new Set(officialCoords.map(c => c.name));
    projects.forEach(p => {
      if (isProjectCompleted(p)) return;
      const pmName = sanitizeProjectPM(p.pm);
      if (!coordNameSet.has(pmName)) return; // Skip anyone not in the official list
      pmEfforts[pmName].count += 1;

      // Personal effort only if no external resource is assigned or if resource is coordinator
      const rName = (p.risorsa || '').trim().toLowerCase();
      if (!rName || rName === pmName.toLowerCase()) {
        pmEfforts[pmName].totalEffort += (p.effort || 0);
      }
    });

    officialCoords.forEach(coord => {
      const pmName = coord.name;
      const data = pmEfforts[pmName];
      const totalEffort = data.totalEffort;
      
      const barPct = Math.min(totalEffort, 100);

      let statusText = `${totalEffort}%`;
      let colorStyle = 'var(--mp95-blue)';
      let bgStyle = 'linear-gradient(90deg, var(--mp95-blue), var(--success))';

      if (totalEffort > 100) {
        statusText = `${totalEffort}% ⚠️ Overload (+${totalEffort - 100}%)`;
        colorStyle = 'var(--danger)';
        bgStyle = 'var(--danger)';
      }

      const row = document.createElement('div');
      row.style.cssText = 'display:flex; flex-direction:column; gap:0.4rem; padding:0.65rem 0.85rem; background:rgba(255,255,255,0.02); border-radius:var(--radius-md); cursor:pointer; transition:background 0.18s;';
      row.title = `Clicca per vedere il dettaglio di ${pmName}`;
      row.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <span style="font-weight:700; font-size:0.9rem;">${pmName}</span>
            <span style="font-size:0.75rem; color:var(--text-dim); margin-left:0.4rem;">(${data.reparto})</span>
          </div>
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <span style="font-weight:800; font-size:0.82rem; color:${colorStyle};">
              ${statusText} (${data.count} attività)
            </span>
            <i class="fa-solid fa-arrow-right" style="font-size:0.75rem; color:var(--text-dim);"></i>
          </div>
        </div>
        <div class="effort-progress-bg" title="Effort Totale Progetti Gestiti dal Coordinatore ${pmName}">
          <div class="effort-progress-fill" style="width: ${barPct}%; background: ${bgStyle};"></div>
        </div>
      `;
      row.addEventListener('mouseenter', () => { row.style.background = 'rgba(255,255,255,0.055)'; });
      row.addEventListener('mouseleave', () => { row.style.background = 'rgba(255,255,255,0.02)'; });
      row.addEventListener('click', () => {
        navigateToView('coordinators');
        // Highlight the coordinator's card after a short delay for the view to render
        setTimeout(() => {
          const cards = document.querySelectorAll('#coordinatorsGrid .pm-card');
          cards.forEach(card => {
            const h4 = card.querySelector('h4');
            if (h4 && h4.textContent.trim() === pmName) {
              card.scrollIntoView({ behavior: 'smooth', block: 'center' });
              card.style.outline = '2px solid var(--mp95-blue)';
              card.style.transition = 'outline 0.3s';
              setTimeout(() => { card.style.outline = ''; }, 2000);
            }
          });
        }, 150);
      });
      container.appendChild(row);
    });
  } else {
    // Operational Resources
    const resourceEfforts = {};

    projects.forEach(p => {
      const rName = p.risorsa && p.risorsa.trim() ? p.risorsa.trim() : null;
      if (rName) {
        if (!resourceEfforts[rName]) {
          resourceEfforts[rName] = { count: 0, totalEffort: 0, pm: sanitizeProjectPM(p.pm) };
        }
        resourceEfforts[rName].count += 1;
        resourceEfforts[rName].totalEffort += (p.effort || 0);
      }
    });

    const rNames = Object.keys(resourceEfforts);
    if (rNames.length === 0) {
      container.innerHTML = `<div style="font-size:0.85rem; color:var(--text-muted); padding:1rem; text-align:center;">Nessuna risorsa operativa specifica inserita nei progetti.</div>`;
      return;
    }

    rNames.forEach(rName => {
      const data = resourceEfforts[rName];
      const totalEffort = data.totalEffort;
      
      const barPct = Math.min(totalEffort, 100);

      let statusText = `${totalEffort}%`;
      let colorStyle = 'var(--mp95-blue)';
      let bgStyle = 'linear-gradient(90deg, var(--mp95-blue), var(--success))';

      if (totalEffort > 100) {
        statusText = `${totalEffort}% ⚠️ Overload (+${totalEffort - 100}%)`;
        colorStyle = 'var(--danger)';
        bgStyle = 'var(--danger)';
      }

      const rowHtml = `
        <div style="display:flex; flex-direction:column; gap:0.4rem; padding:0.65rem 0.85rem; background:rgba(255,255,255,0.02); border-radius:var(--radius-md);">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <span style="font-weight:700; font-size:0.9rem;">${rName}</span>
              <span style="font-size:0.75rem; color:var(--text-dim); margin-left:0.4rem;">(Team ${data.pm})</span>
            </div>
            <span style="font-weight:800; font-size:0.82rem; color:${colorStyle};">
              ${statusText} (${data.count} attività)
            </span>
          </div>
          <div class="effort-progress-bg" title="Effort Risorsa (Capacità Standard 100%)">
            <div class="effort-progress-fill" style="width: ${barPct}%; background: ${bgStyle};"></div>
          </div>
        </div>
      `;
      container.innerHTML += rowHtml;
    });
  }
}

/* ----------------------------------------------------
   ANALYTICS & EXECUTIVE KPI VIEW
---------------------------------------------------- */
function initAnalyticsView() {
  renderAnalyticsView();
}

function renderAnalyticsView() {
  const totalPrj = projects.length;
  if (totalPrj === 0) return;

  const activeProjects = projects.filter(p => !isProjectCompleted(p));

  // 1. Top KPI Calculations (active workload)
  const totalEffort = activeProjects.reduce((acc, p) => acc + (p.effort || 0), 0);
  const totalFTE = (totalEffort / 100).toFixed(1);

  // Saturation Rate (% of official coordinators capacity, 6 * 100% = 600%)
  const officialCoordsCount = OFFICIAL_COORDINATORS.length;
  const maxCapacity = officialCoordsCount * 100;
  const saturationPct = Math.round((totalEffort / maxCapacity) * 100);

  const avgProgress = Math.round(projects.reduce((acc, p) => acc + (p.avanzamento || 0), 0) / totalPrj);

  const atRiskCount = activeProjects.filter(p => {
    const st = (p.stato_tempistiche || '').toLowerCase();
    return st === 'a riskio' || st === 'a rischio' || st === 'in ritardo';
  }).length;
  const riskRatio = activeProjects.length > 0 ? Math.round((atRiskCount / activeProjects.length) * 100) : 0;

  // Department breakdown (active projects effort)
  const deptEffort = {};
  const deptCount = {};
  activeProjects.forEach(p => {
    const dept = p.reparto || 'Non Specificato';
    deptEffort[dept] = (deptEffort[dept] || 0) + (p.effort || 0);
    deptCount[dept] = (deptCount[dept] || 0) + 1;
  });

  let topDept = 'Non Specificato';
  let maxDeptEffort = -1;
  Object.keys(deptEffort).forEach(d => {
    if (deptEffort[d] > maxDeptEffort) {
      maxDeptEffort = deptEffort[d];
      topDept = d;
    }
  });

  // Render Top KPI Cards
  const satEl = document.getElementById('analyticsKpiSaturation');
  if (satEl) satEl.textContent = `${saturationPct}%`;
  const fteEl = document.getElementById('analyticsKpiFTE');
  if (fteEl) fteEl.textContent = totalFTE;
  const topDeptEl = document.getElementById('analyticsKpiTopDept');
  if (topDeptEl) topDeptEl.textContent = topDept;
  const avgProgEl = document.getElementById('analyticsKpiAvgProgress');
  if (avgProgEl) avgProgEl.textContent = `${avgProgress}%`;
  const riskRatioEl = document.getElementById('analyticsKpiRiskRatio');
  if (riskRatioEl) riskRatioEl.textContent = `${riskRatio}% (${atRiskCount} prj)`;

  // 2. Department Breakdown Widget
  const deptContainer = document.getElementById('analyticsDepartmentContainer');
  const deptTag = document.getElementById('analyticsDeptCountTag');
  if (deptTag) deptTag.textContent = `${Object.keys(deptEffort).length} Reparti Attivi`;

  if (deptContainer) {
    deptContainer.innerHTML = '';
    const sortedDepts = Object.keys(deptEffort).sort((a, b) => deptEffort[b] - deptEffort[a]);

    const colorMap = {
      'Data Management': '#06B6D4',
      'Data management': '#06B6D4',
      'Innovation':      '#A78BFA',
      'IT&Digital':      '#2872FA',
      'Digital':         '#2872FA',
      'Corporate':       '#F59E0B',
      'Support&Help Desk': '#10B981',
      'Governance':      '#10B981',
      'Infrastructure, Network & Security': '#EC4899',
      'Infra':           '#EC4899'
    };

    sortedDepts.forEach(dept => {
      const eff = deptEffort[dept];
      const count = deptCount[dept];
      const pctOfTotal = Math.round((eff / totalEffort) * 100) || 0;
      const fte = (eff / 100).toFixed(1);
      const color = colorMap[dept] || '#94A3B8';

      const row = document.createElement('div');
      row.style.cssText = 'display:flex; flex-direction:column; gap:0.4rem; padding:0.65rem 0.85rem; background:rgba(255,255,255,0.02); border-radius:var(--radius-md); border:1px solid var(--border-color);';
      row.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <span style="font-weight:700; font-size:0.9rem; color:var(--text-main);">${dept}</span>
            <span style="font-size:0.75rem; color:var(--text-dim); margin-left:0.4rem;">(${count} progetti)</span>
          </div>
          <div style="display:flex; align-items:center; gap:0.6rem;">
            <span style="font-size:0.78rem; font-weight:700; color:${color};">${fte} FTE</span>
            <span style="font-weight:800; font-size:0.85rem; color:var(--text-main);">${eff}% (${pctOfTotal}%)</span>
          </div>
        </div>
        <div class="effort-progress-bg" style="height:7px;">
          <div class="effort-progress-fill" style="width: ${Math.min(eff, 100)}%; background: ${color};"></div>
        </div>
      `;
      deptContainer.appendChild(row);
    });
  }

  // 3. Coordinators Load & Capacity Matrix Widget
  const coordContainer = document.getElementById('analyticsCoordinatorsContainer');
  if (coordContainer) {
    coordContainer.innerHTML = '';
    const allCoords = getAllCoordinators();

    allCoords.forEach(coord => {
      const pmName = coord.name;
      const pmPrjs = projects.filter(p => sanitizeProjectPM(p.pm).toLowerCase() === pmName.toLowerCase());
      const pmEffort = getCoordinatorPersonalEffort(pmName);
      const pmAvgAv = pmPrjs.length > 0 ? Math.round(pmPrjs.reduce((acc, p) => acc + (p.avanzamento || 0), 0) / pmPrjs.length) : 0;
      const teamRes = coordinatorResources[pmName] || [];

      let badgeText = '🟢 Bilanciato';
      let badgeColor = 'var(--success)';
      if (pmEffort > 100) {
        badgeText = '🔴 Overload';
        badgeColor = 'var(--danger)';
      } else if (pmEffort < 40 && pmPrjs.length > 0) {
        badgeText = '🟡 Sotto-utilizzato';
        badgeColor = 'var(--warning)';
      }

      const row = document.createElement('div');
      row.style.cssText = 'display:flex; flex-direction:column; gap:0.4rem; padding:0.65rem 0.85rem; background:rgba(255,255,255,0.02); border-radius:var(--radius-md); border:1px solid var(--border-color);';
      row.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <span style="font-weight:700; font-size:0.9rem;">${pmName}</span>
            <span style="font-size:0.75rem; color:var(--text-dim); margin-left:0.4rem;">(${coord.reparto || 'Generale'})</span>
          </div>
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <span style="font-size:0.75rem; font-weight:700; color:${badgeColor};">${badgeText}</span>
            <span style="font-weight:800; font-size:0.85rem; color:var(--mp95-orange);">${pmEffort}% effort</span>
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.78rem; color:var(--text-muted); margin-top:0.1rem;">
          <span>Progetti: <strong>${pmPrjs.length}</strong> | Team: <strong>${teamRes.length} persone</strong></span>
          <span>Avanzamento Medio: <strong>${pmAvgAv}%</strong></span>
        </div>
        <div class="effort-progress-bg" style="height:6px; margin-top:0.2rem;">
          <div class="effort-progress-fill" style="width: ${Math.min(pmEffort, 100)}%; background: ${pmEffort > 100 ? 'var(--danger)' : 'var(--mp95-blue)'};"></div>
        </div>
      `;
      coordContainer.appendChild(row);
    });
  }

  // 4. Progress & Health Container Widget
  const healthContainer = document.getElementById('analyticsProgressHealthContainer');
  if (healthContainer) {
    healthContainer.innerHTML = '';

    const avBuckets = {
      'Iniziale (0-25%)': 0,
      'Intermedio (26-75%)': 0,
      'Avanzato (76-99%)': 0,
      'Completato (100%)': 0
    };

    projects.forEach(p => {
      const av = parseInt(p.avanzamento) || 0;
      if (av >= 100) avBuckets['Completato (100%)']++;
      else if (av >= 76) avBuckets['Avanzato (76-99%)']++;
      else if (av >= 26) avBuckets['Intermedio (26-75%)']++;
      else avBuckets['Iniziale (0-25%)']++;
    });

    Object.keys(avBuckets).forEach(bucket => {
      const count = avBuckets[bucket];
      const pct = Math.round((count / totalPrj) * 100) || 0;

      const row = document.createElement('div');
      row.style.cssText = 'display:flex; flex-direction:column; gap:0.35rem;';
      row.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.85rem;">
          <span style="font-weight:600; color:var(--text-main);">${bucket}</span>
          <span style="font-weight:700;">${count} progetti (${pct}%)</span>
        </div>
        <div class="effort-progress-bg" style="height:6px;">
          <div class="effort-progress-fill" style="width: ${pct}%; background: linear-gradient(90deg, var(--mp95-blue), var(--success));"></div>
        </div>
      `;
      healthContainer.appendChild(row);
    });
  }

  // 5. Activity Types & Status Breakdown Widget
  const typeContainer = document.getElementById('analyticsActivityTypesContainer');
  if (typeContainer) {
    typeContainer.innerHTML = '';

    const statusCounts = {};
    projects.forEach(p => {
      const st = p.stato.trim();
      statusCounts[st] = (statusCounts[st] || 0) + 1;
    });

    Object.keys(statusCounts).forEach(status => {
      const cnt = statusCounts[status];
      const pct = Math.round((cnt / totalPrj) * 100) || 0;
      const statusEffort = projects.filter(p => p.stato.trim() === status).reduce((acc, p) => acc + (p.effort || 0), 0);

      const row = document.createElement('div');
      row.style.cssText = 'display:flex; flex-direction:column; gap:0.4rem; padding:0.6rem 0.8rem; background:rgba(255,255,255,0.02); border-radius:var(--radius-sm); border:1px solid var(--border-color);';
      row.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="badge ${getBadgeClass(status)}">${status}</span>
          <span style="font-weight:700; font-size:0.85rem;">${cnt} progetti (${pct}%)</span>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.78rem; color:var(--text-dim); margin-top:0.1rem;">
          <span>Effort Cumulativo: <strong>${statusEffort}%</strong></span>
          <span>FTE: <strong>${(statusEffort / 100).toFixed(1)}</strong></span>
        </div>
      `;
      typeContainer.appendChild(row);
    });
  }
}

/* ----------------------------------------------------
   PROJECTS VIEW
---------------------------------------------------- */
function initProjectsView() {
  populatePmFilterOptions();

  document.getElementById('projectSearchInput').addEventListener('input', renderProjectsTable);
  initStatusMultiSelect('statusFilter', renderProjectsTable);
  populateStatusFilterOptions();
  document.getElementById('pmFilter').addEventListener('change', renderProjectsTable);
  const tFilter = document.getElementById('tempisticheFilter');
  if (tFilter) tFilter.addEventListener('change', renderProjectsTable);
  const rFilter = document.getElementById('repartoFilter');
  if (rFilter) rFilter.addEventListener('change', renderProjectsTable);
  const sSelect = document.getElementById('sortProjectsSelect');
  if (sSelect) sSelect.addEventListener('change', renderProjectsTable);

  renderProjectsTable();
}

function populatePmFilterOptions() {
  const select = document.getElementById('pmFilter');
  if (!select) return;
  
  const currentVal = select.value;
  select.innerHTML = `<option value="">Tutti i PM / Coordinatori</option>`;
  
  const pmsSet = new Set();
  getAllCoordinators().forEach(c => pmsSet.add(c.name));
  projects.forEach(p => { if (p.pm && p.pm.trim()) pmsSet.add(p.pm.trim()); });

  pmsSet.forEach(pm => {
    select.innerHTML += `<option value="${pm}">${pm}</option>`;
  });
  select.value = currentVal;
}

function getBadgeClass(status) {
  const st = status.toLowerCase();
  if (st.includes('spot')) return 'badge-spot';
  if (st.includes('in corso')) return 'badge-in-corso';
  if (st.includes('manutenzione')) return 'badge-manutenzione';
  if (st.includes('terminato')) return 'badge-terminato';
  if (st.includes('stand by')) return 'badge-stand-by';
  if (st.includes('da iniziare')) return 'badge-da-iniziare';
  if (st.includes('periodica')) return 'badge-periodica';
  return 'badge-in-corso';
}

function getTempisticheClass(temp) {
  const t = temp.toLowerCase();
  if (t.includes('ritardo')) return 'tempistiche-ritardo';
  if (t.includes('rischio')) return 'tempistiche-rischio';
  return 'tempistiche-linea';
}

function getAvanzamentoClass(av) {
  if (av >= 100) return 'av-full';
  if (av >= 75) return 'av-high';
  if (av >= 40) return 'av-mid';
  return 'av-low';
}

function getRepartoBadge(reparto) {
  if (!reparto) return '<span style="color:var(--text-dim); font-size:0.78rem;">—</span>';
  const colorMap = {
    'Data management': '#06B6D4',
    'Innovation':      '#A78BFA',
    'Digital':         '#2872FA',
    'Corporate':       '#F59E0B',
    'Governance':      '#10B981',
    'Infrastructure, Network & Security': '#EC4899'
  };
  const color = colorMap[reparto] || '#94A3B8';
  return `<span style="display:inline-block;font-size:0.72rem;font-weight:700;padding:0.18rem 0.55rem;border-radius:9999px;background:${color}22;color:${color};border:1px solid ${color}55;white-space:nowrap;">${reparto}</span>`;
}

function formatScadenza(dateStr) {
  if (!dateStr) return '<span style="color:var(--text-dim); font-size:0.78rem;">—</span>';
  const d = new Date(dateStr);
  const isPast = d < new Date();
  const label = d.toLocaleDateString('it-IT', { day: '2-digit', month: 'short', year: 'numeric' });
  return `<span class="date-pill ${isPast ? 'past' : ''}">${label}</span>`;
}

function formatDateInizio(dateStr) {
  if (!dateStr) return '<span style="color:var(--text-dim); font-size:0.78rem;">—</span>';
  const d = new Date(dateStr);
  const label = d.toLocaleDateString('it-IT', { day: '2-digit', month: 'short', year: 'numeric' });
  return `<span class="date-pill" style="background:rgba(16,185,129,0.15); color:var(--success); border-color:rgba(16,185,129,0.3);">${label}</span>`;
}

function formatFriendlyDate(dateStr) {
  if (!dateStr) return '<span style="color:var(--text-dim); font-size:0.78rem;">—</span>';
  
  const rawStr = String(dateStr).slice(0, 10);
  const parts = rawStr.split('-');
  if (parts.length < 3) return `<span style="color:var(--text-dim); font-size:0.78rem;">${dateStr}</span>`;

  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  const d = new Date(year, month, day);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dZero = new Date(d);
  dZero.setHours(0, 0, 0, 0);

  const diffDays = Math.round((today - dZero) / (1000 * 60 * 60 * 24));

  let label = '';
  let style = '';

  if (diffDays === 0) {
    label = 'Oggi';
    style = 'background:rgba(16,185,129,0.15); color:var(--success); border:1px solid rgba(16,185,129,0.3); font-weight:700;';
  } else if (diffDays === 1) {
    label = 'Ieri';
    style = 'background:rgba(40,114,250,0.15); color:var(--mp95-blue); border:1px solid rgba(40,114,250,0.3); font-weight:700;';
  } else {
    const formatted = `${String(day).padStart(2, '0')}/${String(month + 1).padStart(2, '0')}/${year}`;
    if (diffDays > 30) {
      label = `⚠️ ${formatted}`;
      style = 'background:rgba(245,158,11,0.15); color:#F59E0B; border:1px solid rgba(245,158,11,0.3); font-weight:700;';
    } else {
      label = formatted;
      style = 'background:rgba(255,255,255,0.05); color:var(--text-muted); border:1px solid var(--border-color);';
    }
  }

  const titleAttr = `Data ultimo aggiornamento: ${rawStr}${diffDays > 30 ? ' (non aggiornato da oltre 30 giorni)' : ''}`;
  return `<span class="date-pill" style="${style}" title="${titleAttr}">${label}</span>`;
}

// Multi-select status filters (Projects + Timeline), built from the states present in the data
const STATUS_FILTER_IDS = ['statusFilter', 'timelineStatusFilter'];

// Returns lowercased selected states (empty = all)
function getSelectedStatuses(rootId = 'statusFilter') {
  return Array.from(document.querySelectorAll(`#${rootId} input[type="checkbox"]:checked`))
    .map(cb => cb.value.toLowerCase());
}

function matchesStatusSelection(project, selectedStatuses) {
  return selectedStatuses.length === 0 ||
    selectedStatuses.includes((project.stato || '').trim().toLowerCase());
}

function updateStatusFilterLabel(rootId) {
  const label = document.querySelector(`#${rootId} .multi-select-label`);
  if (!label) return;
  const checked = Array.from(document.querySelectorAll(`#${rootId} input[type="checkbox"]:checked`))
    .map(cb => cb.value);
  if (checked.length === 0) label.textContent = 'Tutti gli Stati';
  else if (checked.length <= 2) label.textContent = checked.join(', ');
  else label.textContent = `${checked.length} Stati selezionati`;
}

// Rebuild status checkboxes of every status filter, keeping current selection
function populateStatusFilterOptions() {
  const states = new Map(); // lowercased key -> display label
  projects.forEach(p => {
    const st = (p.stato || '').trim();
    if (st && !states.has(st.toLowerCase())) states.set(st.toLowerCase(), st);
  });
  const sorted = Array.from(states.values()).sort((a, b) => a.localeCompare(b, 'it'));

  STATUS_FILTER_IDS.forEach(rootId => {
    const container = document.querySelector(`#${rootId} .multi-select-options`);
    if (!container) return;
    const selected = new Set(getSelectedStatuses(rootId));
    container.replaceChildren();
    sorted.forEach(st => {
      const option = document.createElement('label');
      option.className = 'multi-select-option';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.value = st;
      cb.checked = selected.has(st.toLowerCase());
      option.append(cb, ' ' + st);
      container.appendChild(option);
    });
    updateStatusFilterLabel(rootId);
  });
}

function initStatusMultiSelect(rootId, onChange) {
  const root = document.getElementById(rootId);
  if (!root) return;
  const toggle = root.querySelector('.multi-select-toggle');
  const panel = root.querySelector('.multi-select-panel');

  const setOpen = open => {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', e => {
    e.stopPropagation();
    setOpen(panel.hidden);
  });
  // Delegated: checkboxes are rebuilt whenever data changes
  root.querySelector('.multi-select-options').addEventListener('change', () => {
    updateStatusFilterLabel(rootId);
    onChange();
  });
  root.querySelector('.multi-select-clear').addEventListener('click', () => {
    root.querySelectorAll('input[type="checkbox"]').forEach(cb => { cb.checked = false; });
    updateStatusFilterLabel(rootId);
    onChange();
  });
  document.addEventListener('click', e => {
    if (!root.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !panel.hidden) { setOpen(false); toggle.focus(); }
  });
}

function renderProjectsTable() {
  const tbody = document.getElementById('projectsTableBody');
  if (!tbody) return;

  const search = document.getElementById('projectSearchInput').value.toLowerCase();
  const selectedStatuses = getSelectedStatuses();
  const pmFilter = document.getElementById('pmFilter').value;
  const tFilter = document.getElementById('tempisticheFilter');
  const tempisticheFilter = tFilter ? tFilter.value : '';
  const rFilter = document.getElementById('repartoFilter');
  const repartoFilter = rFilter ? rFilter.value : '';
  const sortSelect = document.getElementById('sortProjectsSelect');
  const sortOption = sortSelect ? sortSelect.value : 'updated-desc';

  const filtered = projects.filter(p => {
    const matchesSearch = p.progetto.toLowerCase().includes(search) || p.pm.toLowerCase().includes(search) ||
      (p.risorsa || '').toLowerCase().includes(search);
    const matchesStatus = matchesStatusSelection(p, selectedStatuses);
    const matchesPm = !pmFilter || p.pm.trim() === pmFilter;
    const matchesTempistiche = !tempisticheFilter ||
      (p.stato_tempistiche || 'In linea').toLowerCase() === tempisticheFilter.toLowerCase();
    const matchesReparto = !repartoFilter || (p.reparto || '') === repartoFilter;
    return matchesSearch && matchesStatus && matchesPm && matchesTempistiche && matchesReparto;
  });

  filtered.sort((a, b) => {
    if (sortOption === 'updated-desc' || sortOption === 'updated-asc') {
      const dateA = a.data_ultimo_aggiornamento ? new Date(a.data_ultimo_aggiornamento).getTime() : 0;
      const dateB = b.data_ultimo_aggiornamento ? new Date(b.data_ultimo_aggiornamento).getTime() : 0;
      return sortOption === 'updated-desc' ? dateB - dateA : dateA - dateB;
    }
    if (sortOption === 'effort-desc') return (b.effort || 0) - (a.effort || 0);
    if (sortOption === 'avanzamento-desc') return (b.avanzamento || 0) - (a.avanzamento || 0);
    return (a.id || '').localeCompare(b.id || '', undefined, { numeric: true });
  });

  tbody.innerHTML = '';
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="14" style="text-align:center; padding:2rem; color:var(--text-muted);">Nessun progetto trovato</td></tr>`;
    return;
  }

  filtered.forEach(p => {
    const badgeClass = getBadgeClass(p.stato);
    const avPct = parseInt(p.avanzamento) || 0;
    const avClass = getAvanzamentoClass(avPct);
    const tempisticheLabel = p.stato_tempistiche || 'In linea';
    const tempisticheClass = getTempisticheClass(tempisticheLabel);
    const startHtml = formatDateInizio(p.data_inizio);
    const scadenzaHtml = formatScadenza(p.scadenza);
    const updatedHtml = formatFriendlyDate(p.data_ultimo_aggiornamento);
    const risorsaText = p.risorsa || '<span style="color:var(--text-dim); font-size:0.78rem;">—</span>';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="font-weight:700; color:var(--text-dim); font-size:0.82rem;">${p.id}</td>
      <td>
        <div style="font-weight:700;">${p.progetto}</div>
        ${p.descrizione ? `<div style="font-size:0.75rem; color:var(--text-dim); margin-top:0.2rem; max-width:220px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${p.descrizione}">${p.descrizione}</div>` : ''}
      </td>
      <td>${getRepartoBadge(p.reparto)}</td>
      <td style="font-size:0.85rem; color:var(--text-muted);">${risorsaText}</td>
      <td><span class="badge ${badgeClass}">${p.stato}</span></td>
      <td style="color:var(--text-muted); font-size:0.85rem;">${p.pm}</td>
      <td>
        <div class="effort-bar-container">
          <div class="effort-progress-bg">
            <div class="effort-progress-fill" style="width: ${Math.min(p.effort, 100)}%;"></div>
          </div>
          <span class="effort-val">${p.effort}%</span>
        </div>
      </td>
      <td>
        <div class="avanzamento-cell">
          <div class="avanzamento-bar-bg">
            <div class="avanzamento-bar-fill ${avClass}" style="width:${avPct}%;"></div>
          </div>
          <span class="avanzamento-label">${avPct}%</span>
        </div>
      </td>
      <td>${startHtml}</td>
      <td>${scadenzaHtml}</td>
      <td>${updatedHtml}</td>
      <td><span class="${tempisticheClass}">${tempisticheLabel}</span></td>
      <td>
        ${p.criticita
          ? `<div class="criticita-cell" title="${p.criticita.replace(/"/g, '&quot;')}">
               <i class="fa-solid fa-triangle-exclamation" style="color:var(--warning); font-size:0.85rem; flex-shrink:0;"></i>
               <span class="criticita-text">${p.criticita}</span>
             </div>`
          : `<button class="btn btn-secondary btn-sm criticita-empty-btn" onclick="openEditProjectModal('${p.id}')" title="Aggiungi criticità">
               <i class="fa-solid fa-plus" style="font-size:0.75rem;"></i> Aggiungi nota
             </button>`
        }
      </td>
      <td style="text-align:right;">
        <button class="btn btn-secondary btn-sm" onclick="openProjectHistoryModal('${p.id}')" title="Storico avanzamento">
          <i class="fa-solid fa-clock-rotate-left"></i>
        </button>
        <button class="btn btn-secondary btn-sm" onclick="openEditProjectModal('${p.id}')">
          <i class="fa-solid fa-pen-to-square"></i>
        </button>
        <button class="btn btn-secondary btn-sm" onclick="deleteProject('${p.id}')" style="color:var(--danger);">
          <i class="fa-solid fa-trash"></i>
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

/* ----------------------------------------------------
   COMPLETED PROJECTS ARCHIVE & DELIVERY KPI VIEW
---------------------------------------------------- */
function isProjectCompleted(p) {
  if (!p) return false;
  const st = (p.stato || '').trim().toLowerCase();
  const av = parseInt(p.avanzamento || 0, 10);
  return st === 'terminato' || st === 'completato' || st === 'in fase di chiusura' || av >= 100;
}

function initCompletedView() {
  const searchInput = document.getElementById('completedSearchInput');
  const pmFilter = document.getElementById('completedPmFilter');
  const deptFilter = document.getElementById('completedDeptFilter');

  if (searchInput) searchInput.addEventListener('input', renderCompletedView);
  if (pmFilter) pmFilter.addEventListener('change', renderCompletedView);
  if (deptFilter) deptFilter.addEventListener('change', renderCompletedView);

  renderCompletedView();
}

function renderCompletedView() {
  const completedProjects = projects.filter(isProjectCompleted);

  // 1. Executive KPI Cards
  const totalCompleted = completedProjects.length;
  const kpiTotalEl = document.getElementById('kpiCompletedTotal');
  if (kpiTotalEl) kpiTotalEl.textContent = totalCompleted;

  const onTimeCount = completedProjects.filter(p => (p.stato_tempistiche || '').toLowerCase() === 'in linea').length;
  const onTimePct = totalCompleted > 0 ? Math.round((onTimeCount / totalCompleted) * 100) : 0;
  const kpiOnTimeEl = document.getElementById('kpiCompletedOnTimePct');
  if (kpiOnTimeEl) kpiOnTimeEl.textContent = `${onTimePct}%`;

  let totalDays = 0;
  let validDatesCount = 0;
  completedProjects.forEach(p => {
    if (p.data_inizio && p.scadenza) {
      const start = new Date(p.data_inizio);
      const end = new Date(p.scadenza);
      const diffMs = end - start;
      if (!isNaN(diffMs) && diffMs >= 0) {
        const days = Math.round(diffMs / (1000 * 60 * 60 * 24));
        totalDays += days;
        validDatesCount++;
      }
    }
  });
  const avgDays = validDatesCount > 0 ? Math.round(totalDays / validDatesCount) : 0;
  const kpiAvgDaysEl = document.getElementById('kpiCompletedAvgDays');
  if (kpiAvgDaysEl) kpiAvgDaysEl.textContent = `${avgDays} gg`;

  const totalPlannedEffort = completedProjects.reduce((acc, p) => acc + (p.effort_previsto || 0), 0);
  const kpiPlannedEl = document.getElementById('kpiCompletedTotalPlanned');
  if (kpiPlannedEl) kpiPlannedEl.textContent = `${totalPlannedEffort} gg/u`;

  populateCompletedFilters();

  // 2. Performance Breakdown per PM
  const pmDeliveryContainer = document.getElementById('completedPmDeliveryContainer');
  if (pmDeliveryContainer) {
    pmDeliveryContainer.innerHTML = '';
    const allCoords = getAllCoordinators();
    allCoords.forEach(coord => {
      const pmName = coord.name;
      const pmDonePrjs = completedProjects.filter(p => sanitizeProjectPM(p.pm).toLowerCase() === pmName.toLowerCase());
      if (pmDonePrjs.length === 0) return;

      const pmOnTime = pmDonePrjs.filter(p => (p.stato_tempistiche || '').toLowerCase() === 'in linea').length;
      const pct = Math.round((pmOnTime / pmDonePrjs.length) * 100);

      const row = document.createElement('div');
      row.style.cssText = 'display:flex; flex-direction:column; gap:0.35rem; padding:0.5rem 0.75rem; background:rgba(255,255,255,0.02); border-radius:var(--radius-sm); border:1px solid var(--border-color);';
      row.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.85rem;">
          <span style="font-weight:700;">${pmName}</span>
          <span style="font-weight:800; color:${pct >= 80 ? 'var(--success)' : (pct >= 50 ? 'var(--warning)' : 'var(--danger)')};">
            ${pct}% On-Time (${pmDonePrjs.length} conclusi)
          </span>
        </div>
        <div class="effort-progress-bg" style="height:6px;">
          <div class="effort-progress-fill" style="width: ${pct}%; background: ${pct >= 80 ? 'var(--success)' : (pct >= 50 ? 'var(--warning)' : 'var(--danger)')};"></div>
        </div>
      `;
      pmDeliveryContainer.appendChild(row);
    });

    if (pmDeliveryContainer.children.length === 0) {
      pmDeliveryContainer.innerHTML = `<div style="font-size:0.82rem; color:var(--text-dim); text-align:center; padding:1rem;">Nessun progetto concluso attualmente registrato.</div>`;
    }
  }

  // 3. Performance Breakdown per Reparto
  const deptContainer = document.getElementById('completedDeptContainer');
  if (deptContainer) {
    deptContainer.innerHTML = '';
    const deptCounts = {};
    completedProjects.forEach(p => {
      const d = p.reparto || 'Generale';
      deptCounts[d] = (deptCounts[d] || 0) + 1;
    });

    const deptKeys = Object.keys(deptCounts);
    deptKeys.forEach(d => {
      const count = deptCounts[d];
      const pctOfTotal = totalCompleted > 0 ? Math.round((count / totalCompleted) * 100) : 0;

      const row = document.createElement('div');
      row.style.cssText = 'display:flex; flex-direction:column; gap:0.35rem; padding:0.5rem 0.75rem; background:rgba(255,255,255,0.02); border-radius:var(--radius-sm); border:1px solid var(--border-color);';
      row.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.85rem;">
          <span style="font-weight:700;">${d}</span>
          <span style="font-weight:800; color:var(--mp95-orange);">${count} progetti (${pctOfTotal}%)</span>
        </div>
        <div class="effort-progress-bg" style="height:6px;">
          <div class="effort-progress-fill" style="width: ${pctOfTotal}%; background: var(--mp95-orange);"></div>
        </div>
      `;
      deptContainer.appendChild(row);
    });

    if (deptKeys.length === 0) {
      deptContainer.innerHTML = `<div style="font-size:0.82rem; color:var(--text-dim); text-align:center; padding:1rem;">Nessun dato per reparto disponibile.</div>`;
    }
  }

  // 4. Archive Table Rendering
  renderCompletedProjectsTable(completedProjects);
}

function populateCompletedFilters() {
  const pmSelect = document.getElementById('completedPmFilter');
  const deptSelect = document.getElementById('completedDeptFilter');
  if (!pmSelect || !deptSelect) return;

  const currentPm = pmSelect.value;
  const currentDept = deptSelect.value;

  const completedProjects = projects.filter(isProjectCompleted);
  const pms = [...new Set(completedProjects.map(p => sanitizeProjectPM(p.pm)))].filter(Boolean);
  const depts = [...new Set(completedProjects.map(p => p.reparto || 'Generale'))].filter(Boolean);

  pmSelect.innerHTML = `<option value="">Tutti i Coordinatori (${pms.length})</option>`;
  pms.forEach(pm => {
    const opt = document.createElement('option');
    opt.value = pm;
    opt.textContent = pm;
    if (pm === currentPm) opt.selected = true;
    pmSelect.appendChild(opt);
  });

  deptSelect.innerHTML = `<option value="">Tutti i Reparti (${depts.length})</option>`;
  depts.forEach(d => {
    const opt = document.createElement('option');
    opt.value = d;
    opt.textContent = d;
    if (d === currentDept) opt.selected = true;
    deptSelect.appendChild(opt);
  });
}

function renderCompletedProjectsTable(completedProjects) {
  const tbody = document.getElementById('completedProjectsTbody');
  if (!tbody) return;

  const searchText = (document.getElementById('completedSearchInput') || {}).value || '';
  const pmFilter = (document.getElementById('completedPmFilter') || {}).value || '';
  const deptFilter = (document.getElementById('completedDeptFilter') || {}).value || '';

  const filtered = completedProjects.filter(p => {
    const normSearch = searchText.trim().toLowerCase();
    const matchesSearch = !normSearch ||
      p.progetto.toLowerCase().includes(normSearch) ||
      (p.risorsa && p.risorsa.toLowerCase().includes(normSearch)) ||
      (p.id && p.id.toLowerCase().includes(normSearch));

    const matchesPm = !pmFilter || sanitizeProjectPM(p.pm).toLowerCase() === pmFilter.toLowerCase();
    const matchesDept = !deptFilter || (p.reparto || 'Generale').toLowerCase() === deptFilter.toLowerCase();

    return matchesSearch && matchesPm && matchesDept;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="10" style="text-align:center; padding:2rem; color:var(--text-muted);">Nessun progetto concluso trovato.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(p => {
    const startStr = p.data_inizio ? String(p.data_inizio).slice(0, 10) : '—';
    const endStr = p.scadenza ? String(p.scadenza).slice(0, 10) : '—';
    const tempClass = p.stato_tempistiche === 'In ritardo' ? 'badge-danger' : (p.stato_tempistiche === 'A rischio' ? 'badge-warning' : 'badge-success');

    return `
      <tr>
        <td style="font-weight:700; color:var(--mp95-blue);">${p.id}</td>
        <td style="font-weight:600;">${p.progetto}</td>
        <td><span class="badge badge-secondary" style="font-size:0.7rem;">${p.reparto || 'Generale'}</span></td>
        <td>${p.pm}</td>
        <td>${p.risorsa || '—'}</td>
        <td style="font-size:0.8rem; color:var(--text-muted);">${startStr}</td>
        <td style="font-size:0.8rem; color:var(--text-muted);">${endStr}</td>
        <td><span class="badge ${tempClass}" style="font-size:0.7rem;">${p.stato_tempistiche || 'In linea'}</span></td>
        <td style="font-weight:700; color:var(--success);">100%</td>
        <td style="text-align:right;">
          <button onclick="reopenProject('${p.id}')" class="btn btn-secondary btn-sm" style="padding:0.25rem 0.5rem; font-size:0.75rem;" title="Riapri e riporta In corso">
            <i class="fa-solid fa-rotate-left" style="color:var(--mp95-orange);"></i> Riapri
          </button>
          <button onclick="openEditProjectModal('${p.id}')" class="btn btn-secondary btn-sm" style="padding:0.25rem 0.5rem; font-size:0.75rem;" title="Modifica progetto">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

window.reopenProject = function(id) {
  const prj = projects.find(p => p.id === id);
  if (!prj) return;
  if (!confirm(`Vuoi riaprire il progetto "${prj.progetto}" e riportarlo allo stato "In corso"?`)) return;

  prj.stato = 'In corso';
  if (prj.avanzamento >= 100) prj.avanzamento = 90;
  saveState();
  showToast(`Progetto "${prj.progetto}" riaperto ed impostato In corso.`);
};

window.exportCompletedProjectsReport = function() {
  const completedProjects = projects.filter(isProjectCompleted);
  if (completedProjects.length === 0) {
    showToast('Nessun progetto concluso da esportare.');
    return;
  }

  let csv = 'ID,Progetto,Reparto,PM,Risorsa,Data Inizio,Scadenza,Tempistiche,Effort Previsto (gg/u)\n';
  completedProjects.forEach(p => {
    csv += `"${p.id}","${p.progetto}","${p.reparto || ''}","${p.pm}","${p.risorsa || ''}","${p.data_inizio || ''}","${p.scadenza || ''}","${p.stato_tempistiche || ''}","${p.effort_previsto || 0}"\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute('download', `MP95_ARCHIVIO_PROGETTI_CONCLUSI_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/* ----------------------------------------------------
   COORDINATORS VIEW & TEAM MANAGEMENT
---------------------------------------------------- */
function initCoordinatorsView() {
  renderCoordinatorsGrid();
  initAddCoordinatorModalEvents();
  initResourceModalEvents();
}

function getProjectsForCoordinator(coordName) {
  const normCoord = coordName.trim().toLowerCase();
  return projects.filter(p => {
    const sanitizedPM = sanitizeProjectPM(p.pm).toLowerCase();
    return sanitizedPM === normCoord;
  });
}

function formatAreaUpdateTimestamp(isoOrDateStr) {
  if (!isoOrDateStr) return { dateTimeLabel: 'Nessun dato', freshnessBadge: '' };
  const rawStr = String(isoOrDateStr).trim();
  const isDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(rawStr);
  const dt = new Date(isDateOnly ? `${rawStr}T12:00:00` : rawStr);
  if (isNaN(dt.getTime())) return { dateTimeLabel: 'Nessun dato', freshnessBadge: '' };

  const datePart = dt.toLocaleDateString('it-IT', { day: '2-digit', month: 'short', year: 'numeric' });
  const timePart = !isDateOnly
    ? ' · ' + dt.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })
    : '';

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfTarget = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()).getTime();
  const diffDays = Math.max(0, Math.round((startOfToday - startOfTarget) / (1000 * 60 * 60 * 24)));

  let badgeClass = 'older';
  let badgeText = `${diffDays} gg fa`;
  if (diffDays === 0) {
    badgeClass = 'fresh';
    badgeText = 'Oggi';
  } else if (diffDays === 1) {
    badgeClass = 'fresh';
    badgeText = 'Ieri';
  } else if (diffDays <= 7) {
    badgeClass = 'recent';
    badgeText = `${diffDays} gg fa`;
  }

  return {
    dateTimeLabel: `${datePart}${timePart}`,
    freshnessBadge: `<span class="pm-update-freshness ${badgeClass}">${badgeText}</span>`
  };
}

function getAreaUpdatesForCoordinator(pmName, repartoLabel, prjList) {
  const normCoord = pmName.trim().toLowerCase();
  const matchedEvents = (areaHistoryEvents || []).filter(ev => {
    if (!ev || !ev.pm) return false;
    return sanitizeProjectPM(ev.pm).toLowerCase() === normCoord;
  });

  // Also check project timestamps in case projects were updated or seeded without history entries
  let latestPrjTime = 0;
  let latestPrjDateStr = null;
  (prjList || []).forEach(p => {
    const cand = p.updated_at || p.data_ultimo_aggiornamento;
    if (cand) {
      const t = new Date(cand).getTime();
      if (!isNaN(t) && t > latestPrjTime) {
        latestPrjTime = t;
        latestPrjDateStr = cand;
      }
    }
  });

  let displayEvents = matchedEvents.slice(0, 15);
  if (displayEvents.length === 0 && prjList && prjList.length > 0) {
    displayEvents = prjList
      .slice()
      .sort((a, b) => {
        const tA = new Date(a.updated_at || a.data_ultimo_aggiornamento || 0).getTime() || 0;
        const tB = new Date(b.updated_at || b.data_ultimo_aggiornamento || 0).getTime() || 0;
        return tB - tA;
      })
      .slice(0, 10)
      .map(p => ({
        id: `snap-${p.id}`,
        project_id: p.id,
        progetto: p.progetto,
        pm: pmName,
        reparto: repartoLabel,
        operation: 'SNAPSHOT',
        recorded_at: p.data_ultimo_aggiornamento || p.updated_at || null,
        changes: [
          `Stato: ${p.stato || 'In corso'} · Effort: ${p.effort ?? 0}% · Avanzamento: ${p.avanzamento ?? 0}%`
        ]
      }));
  }

  let bestTimestamp = null;
  if (matchedEvents.length > 0 && matchedEvents[0].recorded_at) {
    bestTimestamp = matchedEvents[0].recorded_at;
    const evTime = new Date(bestTimestamp).getTime();
    if (latestPrjTime > evTime + 86400000 && latestPrjDateStr) {
      bestTimestamp = latestPrjDateStr;
    }
  } else if (latestPrjDateStr) {
    bestTimestamp = latestPrjDateStr;
  }

  return {
    bestTimestamp,
    displayEvents,
    totalCount: matchedEvents.length > 0 ? matchedEvents.length : displayEvents.length
  };
}

function renderCoordinatorsGrid() {
  const grid = document.getElementById('coordinatorsGrid');
  if (!grid) return;

  const allCoords = getAllCoordinators();

  grid.innerHTML = '';
  allCoords.forEach((coord, pmIndex) => {
    const pmName = coord.name;
    const repartoLabel = coord.reparto || 'Generale';
    const badgeColor = coord.badgeColor || '#2872FA';

    const prjList = getProjectsForCoordinator(pmName);
    const resourcesList = coordinatorResources[pmName] || [];
    const areaUpdates = getAreaUpdatesForCoordinator(pmName, repartoLabel, prjList);
    const { dateTimeLabel, freshnessBadge } = formatAreaUpdateTimestamp(areaUpdates.bestTimestamp);
    const latestEv = areaUpdates.displayEvents[0] || null;
    const latestChangePreview = latestEv
      ? `<div class="pm-last-update-detail">
           <span class="pm-last-update-prj"><i class="fa-solid fa-pen-nib" style="color:${badgeColor}; margin-right:0.25rem;"></i>${latestEv.progetto}:</span>
           <span class="pm-last-update-summary">${(latestEv.changes && latestEv.changes[0]) ? latestEv.changes[0] : 'Dati aggiornati'}</span>
         </div>`
      : '';

    // Calculate effort per resource for this coordinator's team
    let teamEffortsSum = 0;
    let resourceCount = 0;
    let overloadedCount = 0;

    const resourceBarsHtml = resourcesList.map(r => {
      const rName = typeof r === 'string' ? r : r.name;
      const rRole = typeof r === 'object' && r.role ? r.role : '';
      const rEffort = getResourceEffort(rName);

      teamEffortsSum += rEffort;
      resourceCount++;
      if (rEffort > 100) overloadedCount++;

      const rBarWidthPct = Math.min(rEffort, 100);
      let rBadge = '<span style="color:var(--success); font-weight:700;">🟢 Std</span>';
      let rFill = 'linear-gradient(90deg, var(--mp95-blue), var(--success))';
      let rColor = 'var(--text-main)';

      if (rEffort > 100) {
        rBadge = '<span style="color:var(--danger); font-weight:800;">🔴 OVERLOAD</span>';
        rFill = 'var(--danger)';
        rColor = 'var(--danger)';
      }

      return `
        <div style="background:rgba(255,255,255,0.03); border:1px solid var(--border-color); border-radius:var(--radius-sm); padding:0.5rem 0.75rem; margin-bottom:0.4rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.8rem; margin-bottom:0.3rem;">
            <div>
              <span style="font-weight:700; color:var(--text-main);">${rName}</span>
              ${rRole ? `<span style="font-size:0.72rem; color:var(--text-dim); margin-left:0.3rem;">(${rRole})</span>` : ''}
            </div>
            <span style="font-weight:800; color:${rColor};">${rEffort}%</span>
          </div>
          <div class="pm-capacity-bar" style="height:6px;" title="Effort individuale di ${rName}">
            <div class="pm-capacity-fill" style="width:${rBarWidthPct}%; background:${rFill};"></div>
          </div>
        </div>
      `;
    }).join('');

    const avgTeamEffort = resourceCount > 0 ? Math.round(teamEffortsSum / resourceCount) : 0;

    let overallBadge = `<span style="color:var(--success); font-weight:700;">🟢 Team in Capacità (Media ${avgTeamEffort}%)</span>`;
    if (overloadedCount > 0) {
      overallBadge = `<span style="color:var(--danger); font-weight:800;">🔴 ${overloadedCount} Risorse in Overload (>100%)</span>`;
    } else if (avgTeamEffort > 100) {
      overallBadge = `<span style="color:var(--danger); font-weight:700;">🔴 Media Team in Overload (${avgTeamEffort}%)</span>`;
    }

    const initials = pmName.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();

    const card = document.createElement('div');
    card.className = 'pm-card';

    card.innerHTML = `
      <div class="pm-header">
        <div class="pm-avatar" style="background:${badgeColor}22; color:${badgeColor}; border:1px solid ${badgeColor}66;">${initials}</div>
        <div class="pm-info">
          <h4>${pmName}</h4>
          <span style="font-size:0.75rem; font-weight:700; padding:0.15rem 0.5rem; border-radius:9999px; background:${badgeColor}22; color:${badgeColor}; border:1px solid ${badgeColor}44;">
            ${repartoLabel}
          </span>
        </div>
      </div>

      <div class="pm-last-update-banner" onclick="toggleAccordion('accordion-upd-${pmIndex}')" title="Clicca per visualizzare il registro completo degli aggiornamenti dell'area ${repartoLabel}">
        <div class="pm-last-update-top">
          <span class="pm-last-update-label">
            <i class="fa-solid fa-clock-rotate-left" style="color:${badgeColor};"></i> Ultimo agg. area:
          </span>
          <div class="pm-last-update-time-group">
            <strong class="pm-last-update-date">${dateTimeLabel}</strong>
            ${freshnessBadge}
          </div>
        </div>
        ${latestChangePreview}
      </div>

      <div class="pm-capacity-gauge">
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.85rem; font-weight:700; margin-bottom:0.4rem;">
          <span>Allocazione Risorse Team (${resourcesList.length} persone)</span>
          <span style="font-size:0.78rem; color:var(--text-dim);">Media: ${avgTeamEffort}%</span>
        </div>
        ${overallBadge}
        <div style="margin-top:0.65rem;">
          ${resourceBarsHtml || '<div style="font-size:0.8rem; color:var(--text-dim); font-style:italic;">Nessuna risorsa nel team</div>'}
        </div>
      </div>

      <div class="pm-stat-row" style="margin-top:0.75rem;">
        <span style="color:var(--text-muted);">Progetti Gestiti dal Coordinatore</span>
        <span style="font-weight:700;">${prjList.length}</span>
      </div>
      <div class="pm-stat-row" style="margin-top:0.3rem;">
        <span style="color:var(--text-muted);">Effort Diretto Coordinatore</span>
        <span style="font-weight:700; color:var(--mp95-blue);">${getCoordinatorPersonalEffort(pmName)}%</span>
      </div>

      <div class="pm-dropdown-section">

        <!-- DROPDOWN 0: STORICO AGGIORNAMENTI AREA -->
        <div class="pm-accordion" id="accordion-upd-${pmIndex}">
          <div class="pm-accordion-header" onclick="toggleAccordion('accordion-upd-${pmIndex}')">
            <span><i class="fa-solid fa-clock-rotate-left" style="color:var(--success); margin-right:0.4rem;"></i> Ultimi Aggiornamenti Area (${areaUpdates.displayEvents.length})</span>
            <i class="fa-solid fa-chevron-down"></i>
          </div>
          <div class="pm-accordion-body">
            ${areaUpdates.displayEvents.length === 0
              ? '<div style="font-size:0.82rem; color:var(--text-dim);">Nessun aggiornamento registrato per questa area</div>'
              : areaUpdates.displayEvents.map(ev => {
                  const evTs = formatAreaUpdateTimestamp(ev.recorded_at);
                  let opLabel = 'MODIFICA';
                  let opClass = 'update';
                  if (ev.operation === 'INSERT') { opLabel = 'NUOVO'; opClass = 'insert'; }
                  else if (ev.operation === 'TEAM') { opLabel = 'TEAM'; opClass = 'team'; }
                  else if (ev.operation === 'DELETE') { opLabel = 'ELIMINATO'; opClass = 'delete'; }
                  else if (ev.operation === 'SNAPSHOT') { opLabel = 'ATTIVO'; opClass = 'snapshot'; }

                  const hasPrj = ev.project_id && projects.some(p => p.id === ev.project_id);
                  const changesPills = (ev.changes || []).map(ch =>
                    `<div class="pm-update-change-pill"><i class="fa-solid fa-angle-right" style="color:var(--mp95-orange); font-size:0.7rem;"></i> <span>${ch}</span></div>`
                  ).join('');

                  return `
                    <div class="pm-update-log-item">
                      <div class="pm-update-log-meta">
                        <span class="pm-update-log-date"><i class="fa-regular fa-clock"></i> ${evTs.dateTimeLabel}</span>
                        <span class="pm-update-op-badge ${opClass}">${opLabel}</span>
                      </div>
                      <div class="pm-update-log-title-row">
                        <span class="pm-update-log-title">${ev.progetto || 'Attività'}</span>
                        ${hasPrj ? `
                          <div style="display:flex; gap:0.35rem; align-items:center;">
                            <button type="button" onclick="openProjectHistoryModal('${ev.project_id}')" class="pm-update-action-btn" title="Storico avanzamento progetto">
                              <i class="fa-solid fa-chart-line"></i>
                            </button>
                            <button type="button" onclick="openEditProjectModal('${ev.project_id}')" class="pm-update-action-btn" title="Apri scheda attività">
                              <i class="fa-solid fa-pen-to-square"></i>
                            </button>
                          </div>
                        ` : ''}
                      </div>
                      <div class="pm-update-changes-list">
                        ${changesPills}
                      </div>
                    </div>
                  `;
                }).join('')
            }
          </div>
        </div>

        <!-- DROPDOWN 1: PROGETTI DEL COORDINATORE (solo dove il coordinatore è anche risorsa attiva) -->
        ${(() => {
          const normCoord = pmName.trim().toLowerCase();
          const activePrjList = prjList.filter(p => {
            if (isProjectCompleted(p)) return false;
            const rName = (p.risorsa || '').trim().toLowerCase();
            return !rName || rName === normCoord;
          });
          return `
            <div class="pm-accordion open" id="accordion-prj-${pmIndex}">
              <div class="pm-accordion-header" onclick="toggleAccordion('accordion-prj-${pmIndex}')">
                <span><i class="fa-solid fa-folder-tree" style="color:var(--mp95-orange); margin-right:0.4rem;"></i> Progetti del Coordinatore (${activePrjList.length})</span>
                <i class="fa-solid fa-chevron-down"></i>
              </div>
              <div class="pm-accordion-body">
                ${activePrjList.length === 0 ? '<div style="font-size:0.82rem; color:var(--text-dim);">Nessun progetto attivo assegnato</div>' : ''}
                ${activePrjList.map(p => `
                  <div class="pm-project-item">
                    <div>
                      <span style="font-weight:600;">${p.progetto}</span>
                      <span class="badge ${getBadgeClass(p.stato)}" style="margin-left:0.4rem; font-size:0.7rem;">${p.stato}</span>
                    </div>
                    <span style="font-weight:700; color:var(--mp95-orange);">${p.effort}%</span>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        })()}

        <!-- DROPDOWN 2: RISORSE DEL TEAM -->
        <div class="pm-accordion" id="accordion-res-${pmIndex}">
          <div class="pm-accordion-header" onclick="toggleAccordion('accordion-res-${pmIndex}')">
            <span><i class="fa-solid fa-users" style="color:var(--mp95-blue); margin-right:0.4rem;"></i> Risorse del Team (${resourcesList.length})</span>
            <i class="fa-solid fa-chevron-down"></i>
          </div>
          <div class="pm-accordion-body">
            ${resourcesList.length === 0 ? '<div style="font-size:0.82rem; color:var(--text-dim); margin-bottom:0.4rem;">Nessuna risorsa nel team</div>' : ''}
            ${resourcesList.map((r, rIdx) => `
              <div class="pm-project-item" style="flex-direction:column; align-items:flex-start; gap:0.25rem; position:relative;">
                <div style="display:flex; justify-content:space-between; align-items:center; width:100%; font-weight:700;">
                  <span><i class="fa-solid fa-user-check" style="color:var(--success); font-size:0.8rem;"></i> ${r.name}</span>
                  <div style="display:flex; align-items:center; gap:0.5rem;">
                    <span style="font-size:0.75rem; color:var(--text-dim);">${r.role || 'Specialista'}</span>
                    <button onclick="openResourceModal('${encodeURIComponent(pmName)}', ${rIdx})" style="background:none; border:none; color:var(--mp95-blue); cursor:pointer; font-size:0.85rem;" title="Modifica risorsa">
                      <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button onclick="deleteTeamResource('${encodeURIComponent(pmName)}', ${rIdx})" style="background:none; border:none; color:var(--danger); cursor:pointer; font-size:0.85rem;" title="Rimuovi risorsa dal team">
                      <i class="fa-solid fa-trash-can"></i>
                    </button>
                  </div>
                </div>
                <div style="font-size:0.75rem; color:var(--text-muted);">
                  Target: ${r.projects && r.projects.length > 0 ? r.projects.join(', ') : 'Nessun progetto specifico'}
                </div>
              </div>
            `).join('')}
            <button class="btn btn-secondary btn-sm" style="margin-top:0.5rem; width:100%; justify-content:center;" onclick="openResourceModal('${encodeURIComponent(pmName)}')">
              <i class="fa-solid fa-user-plus"></i> + Aggiungi Risorsa al Team
            </button>
          </div>
        </div>

        <!-- DROPDOWN 3: PROGETTI DELLE RISORSE -->
        <div class="pm-accordion" id="accordion-resprj-${pmIndex}">
          <div class="pm-accordion-header" onclick="toggleAccordion('accordion-resprj-${pmIndex}')">
            <span><i class="fa-solid fa-diagram-next" style="color:var(--accent-cyan); margin-right:0.4rem;"></i> Progetti delle Risorse</span>
            <i class="fa-solid fa-chevron-down"></i>
          </div>
          <div class="pm-accordion-body">
            ${resourcesList.length === 0 ? '<div style="font-size:0.82rem; color:var(--text-dim);">Nessuna risorsa censita</div>' : `
              <label style="font-size:0.8rem; font-weight:600; color:var(--text-muted);">Seleziona Risorsa del Team:</label>
              <select class="resource-select-box" onchange="renderResourceProjects(this, '${encodeURIComponent(pmName)}')">
                <option value="">-- Scegli Risorsa --</option>
                ${resourcesList.map((r, idx) => `<option value="${idx}">${r.name} (${r.role || 'Specialista'})</option>`).join('')}
              </select>
              <div class="resource-projects-output" style="display:flex; flex-direction:column; gap:0.4rem; margin-top:0.5rem;">
                <div style="font-size:0.8rem; color:var(--text-dim); italic;">Seleziona una risorsa per visualizzare i relativi progetti.</div>
              </div>
            `}
          </div>
        </div>

      </div>
    `;
    grid.appendChild(card);
  });
}

window.toggleAccordion = function(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('open');
};

function getProjectsForResource(resourceName, rawProjectsList = []) {
  if (!resourceName) return [];
  const cleanResName = resourceName.trim().toLowerCase();
  
  const projectMap = new Map();

  // 1. First add all active projects from global `projects` array assigned to this resource
  projects.forEach(p => {
    if (isProjectCompleted(p)) return;
    if (p.risorsa && p.risorsa.trim().toLowerCase() === cleanResName) {
      const key = p.progetto.trim().toLowerCase();
      projectMap.set(key, p);
    }
  });

  // 2. Process rawProjectsList on resource object
  (rawProjectsList || []).forEach(pName => {
    if (!pName || !pName.trim()) return;
    const cleanPName = pName.trim();
    const normKey = cleanPName.toLowerCase();

    if (projectMap.has(normKey)) return;

    // Alias / prefix check
    const existingPrj = projects.find(p => {
      const pNorm = p.progetto.trim().toLowerCase();
      return pNorm === normKey || normKey.startsWith(pNorm) || pNorm.startsWith(normKey);
    });

    if (existingPrj) {
      if (isProjectCompleted(existingPrj)) return;
      const matchKey = existingPrj.progetto.trim().toLowerCase();
      if (!projectMap.has(matchKey)) {
        projectMap.set(matchKey, existingPrj);
      }
    } else {
      projectMap.set(normKey, {
        id: null,
        progetto: cleanPName,
        effort: 0,
        stato: 'In corso',
        isVirtual: true
      });
    }
  });

  return Array.from(projectMap.values());
}

window.renderResourceProjects = function(selectEl, encodedPmName) {
  const pmName = decodeURIComponent(encodedPmName);
  const resourceIdx = selectEl.value;
  const container = selectEl.nextElementSibling;

  if (resourceIdx === "" || !coordinatorResources[pmName] || !coordinatorResources[pmName][resourceIdx]) {
    container.innerHTML = `<div style="font-size:0.8rem; color:var(--text-dim);">Seleziona una risorsa per visualizzare i relativi progetti.</div>`;
    return;
  }

  const res = coordinatorResources[pmName][resourceIdx];
  const activeResourceProjects = getProjectsForResource(res.name, res.projects).filter(p => !isProjectCompleted(p));

  if (activeResourceProjects.length === 0) {
    container.innerHTML = `<div style="font-size:0.8rem; color:var(--text-dim);">Nessun progetto attivo attualmente in carico a ${res.name}.</div>`;
    return;
  }

  container.innerHTML = activeResourceProjects.map(prjObj => {
    return `
      <div class="resource-project-tag">
        <span><i class="fa-solid fa-cube" style="color:var(--mp95-orange); margin-right:0.3rem;"></i> ${prjObj.progetto}</span>
        <span style="color:var(--mp95-blue); font-weight:700;">${prjObj.effort}% effort</span>
      </div>
    `;
  }).join('');
};

/* Resource Modal Handlers */
function initResourceModalEvents() {
  const closeBtn = document.getElementById('closeResourceModal');
  const cancelBtn = document.getElementById('cancelResourceBtn');
  const form = document.getElementById('resourceForm');

  if (closeBtn) closeBtn.addEventListener('click', closeResourceModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeResourceModal);
  if (form) form.addEventListener('submit', handleSaveResourceForm);
}

window.openResourceModal = function(encodedPmName, resourceIdx = null) {
  const pmName = decodeURIComponent(encodedPmName);
  document.getElementById('resourceCoordinatorInput').value = pmName;
  document.getElementById('resourceCoordinatorNameDisplay').textContent = pmName;

  const titleEl = document.getElementById('resourceModalTitle');
  const editIndexInput = document.getElementById('resourceEditIndexInput');
  const nameInput = document.getElementById('resourceNameInput');
  const roleInput = document.getElementById('resourceRoleInput');
  const projectsInput = document.getElementById('resourceProjectsInput');

  if (resourceIdx !== null && resourceIdx !== undefined && resourceIdx >= 0 && coordinatorResources[pmName] && coordinatorResources[pmName][resourceIdx]) {
    const res = coordinatorResources[pmName][resourceIdx];
    const resName = typeof res === 'string' ? res : res.name;
    const resRole = typeof res === 'object' ? (res.role || '') : '';
    const resPrjs = typeof res === 'object' && Array.isArray(res.projects) ? res.projects : [];

    if (editIndexInput) editIndexInput.value = resourceIdx;
    if (nameInput) nameInput.value = resName;
    if (roleInput) roleInput.value = resRole;
    if (projectsInput) projectsInput.value = resPrjs.join(', ');
    if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-user-pen" style="color:var(--mp95-blue); margin-right:0.5rem;"></i> Modifica Risorsa del Team`;
  } else {
    if (editIndexInput) editIndexInput.value = '-1';
    if (nameInput) nameInput.value = '';
    if (roleInput) roleInput.value = '';
    if (projectsInput) projectsInput.value = '';
    if (titleEl) titleEl.innerHTML = `<i class="fa-solid fa-user-plus" style="color:var(--mp95-blue); margin-right:0.5rem;"></i> Aggiungi Risorsa al Team`;
  }

  document.getElementById('resourceModal').classList.add('active');
};

function closeResourceModal() {
  const modal = document.getElementById('resourceModal');
  if (modal) modal.classList.remove('active');
}

async function handleSaveResourceForm(e) {
  e.preventDefault();
  const pmName = document.getElementById('resourceCoordinatorInput').value;
  const editIndexVal = document.getElementById('resourceEditIndexInput') ? parseInt(document.getElementById('resourceEditIndexInput').value, 10) : -1;
  const name = document.getElementById('resourceNameInput').value.trim();
  const role = document.getElementById('resourceRoleInput').value.trim() || 'Specialista IT';
  const projectsStr = document.getElementById('resourceProjectsInput').value.trim();

  if (!name) return;

  const projectsArr = projectsStr ? projectsStr.split(',').map(p => p.trim()).filter(Boolean) : [];

  if (!coordinatorResources[pmName]) {
    coordinatorResources[pmName] = [];
  }

  const isEdit = editIndexVal >= 0 && coordinatorResources[pmName][editIndexVal];
  let oldName = '';
  let oldProjects = [];

  if (isEdit) {
    const existingObj = coordinatorResources[pmName][editIndexVal];
    oldName = typeof existingObj === 'string' ? existingObj : existingObj.name;
    oldProjects = typeof existingObj === 'object' && Array.isArray(existingObj.projects) ? existingObj.projects : [];

    coordinatorResources[pmName][editIndexVal] = {
      name: name,
      role: role,
      projects: projectsArr
    };
  } else {
    const existingIdx = coordinatorResources[pmName].findIndex(r => (typeof r === 'string' ? r : r.name).toLowerCase() === name.toLowerCase());
    if (existingIdx >= 0) {
      const existing = coordinatorResources[pmName][existingIdx];
      const existingProjects = typeof existing === 'object' && existing.projects ? existing.projects : [];
      const combinedPrjs = [...new Set([...existingProjects, ...projectsArr])];
      coordinatorResources[pmName][existingIdx] = {
        name: name,
        role: role || (typeof existing === 'object' ? existing.role : 'Specialista IT'),
        projects: combinedPrjs
      };
    } else {
      coordinatorResources[pmName].push({ name, role, projects: projectsArr });
    }
  }

  // Find coordinator reparto
  const allCoords = getAllCoordinators();
  const coordObj = allCoords.find(c => c.name.toLowerCase() === pmName.toLowerCase());
  const reparto = coordObj ? coordObj.reparto : null;

  const normPm = pmName.trim().toLowerCase();

  // If editing and name changed, update risorsa name in projects table
  if (isEdit && oldName && oldName.toLowerCase() !== name.toLowerCase()) {
    projects.forEach(p => {
      if (sanitizeProjectPM(p.pm).toLowerCase() === normPm && p.risorsa && p.risorsa.trim().toLowerCase() === oldName.toLowerCase()) {
        p.risorsa = name;
      }
    });
  }

  // If editing, unassign projects that were in oldProjects but are no longer in projectsArr
  if (isEdit && oldProjects.length > 0) {
    const newNormProjects = new Set(projectsArr.map(p => p.toLowerCase()));
    oldProjects.forEach(oldPName => {
      if (!newNormProjects.has(oldPName.toLowerCase())) {
        projects.forEach(p => {
          if (sanitizeProjectPM(p.pm).toLowerCase() === normPm &&
              p.progetto.trim().toLowerCase() === oldPName.trim().toLowerCase() &&
              p.risorsa && (p.risorsa.trim().toLowerCase() === name.toLowerCase() || p.risorsa.trim().toLowerCase() === oldName.toLowerCase())) {
            p.risorsa = null;
          }
        });
      }
    });
  }

  let maxIdNum = 0;
  projects.forEach(p => {
    const match = (p.id || '').match(/^PRJ-(\d+)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (num > maxIdNum) maxIdNum = num;
    }
  });

  // Update or create project rows for projectsArr
  projectsArr.forEach(pName => {
    const normPName = pName.trim().toLowerCase();

    const existingPrj = projects.find(p =>
      p.progetto.trim().toLowerCase() === normPName &&
      sanitizeProjectPM(p.pm).toLowerCase() === normPm &&
      (!p.risorsa || p.risorsa.trim() === '' || p.risorsa.trim().toLowerCase() === name.toLowerCase() || (oldName && p.risorsa.trim().toLowerCase() === oldName.toLowerCase()))
    );

    if (existingPrj) {
      existingPrj.risorsa = name;
      if (!existingPrj.reparto && reparto) existingPrj.reparto = reparto;
    } else {
      maxIdNum++;
      const newId = `PRJ-${String(maxIdNum).padStart(3, '0')}`;
      const newPrj = {
        id: newId,
        progetto: pName.trim(),
        stato: 'In corso',
        pm: pmName,
        effort: 10,
        risorsa: name,
        reparto: reparto,
        descrizione: null,
        effort_previsto: 0,
        effort_residuo: 0,
        avanzamento: 0,
        data_inizio: new Date().toISOString().slice(0, 10),
        scadenza: null,
        stato_tempistiche: 'In linea',
        criticita: null
      };
      projects.push(newPrj);
    }
  });

  recordLocalAreaUpdate({
    pm: pmName,
    reparto,
    project_id: null,
    progetto: name,
    operation: 'TEAM',
    changes: [
      isEdit
        ? `Risorsa aggiornata nel team (${role})${projectsArr.length > 0 ? ' · Progetti: ' + projectsArr.join(', ') : ''}`
        : `Nuova risorsa aggiunta al team (${role})${projectsArr.length > 0 ? ' · Progetti: ' + projectsArr.join(', ') : ''}`
    ]
  });

  // saveState() handles both LocalStorage and Neon DB persistence
  saveState();
  closeResourceModal();
  showToast(isEdit ? `Risorsa ${name} aggiornata con successo!` : `Nuova risorsa ${name} ed i relativi progetti aggiunti con successo!`);
}

window.deleteTeamResource = async function(encodedPmName, resourceIdx) {
  const pmName = decodeURIComponent(encodedPmName);
  if (!coordinatorResources[pmName] || !coordinatorResources[pmName][resourceIdx]) return;

  const resObj = coordinatorResources[pmName][resourceIdx];
  const resName = typeof resObj === 'string' ? resObj : resObj.name;
  if (!confirm(`Sei sicuro di voler rimuovere ${resName} dal team di ${pmName}?`)) return;

  coordinatorResources[pmName].splice(resourceIdx, 1);

  // Clear risorsa association in projects
  projects.forEach(p => {
    if (sanitizeProjectPM(p.pm).toLowerCase() === pmName.toLowerCase() && p.risorsa && p.risorsa.trim().toLowerCase() === resName.toLowerCase()) {
      p.risorsa = null;
    }
  });

  recordLocalAreaUpdate({
    pm: pmName,
    reparto: null,
    project_id: null,
    progetto: resName,
    operation: 'TEAM',
    changes: [`Risorsa rimossa dal team di ${pmName}`]
  });

  // saveState() handles both LocalStorage and Neon DB persistence
  saveState();
  showToast(`Risorsa ${resName} rimossa dal team.`);
};

/* Add Coordinator Modal Handlers */
function initAddCoordinatorModalEvents() {
  const addBtn = document.getElementById('addCoordinatorBtn');
  const closeBtn = document.getElementById('closeAddCoordinatorModal');
  const cancelBtn = document.getElementById('cancelAddCoordinatorBtn');
  const form = document.getElementById('addCoordinatorForm');

  if (addBtn) addBtn.addEventListener('click', () => {
    document.getElementById('newCoordinatorNameInput').value = '';
    document.getElementById('addCoordinatorModal').classList.add('active');
  });

  if (closeBtn) closeBtn.addEventListener('click', closeAddCoordinatorModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeAddCoordinatorModal);

  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('newCoordinatorNameInput').value.trim();
    const reparto = document.getElementById('newCoordinatorRepartoInput').value;

    if (!name) return;

    const colorMap = {
      'Data Management': '#06B6D4',
      'IT&Digital': '#2872FA',
      'Infra': '#EC4899',
      'Corporate': '#F59E0B',
      'Support&Help Desk': '#10B981',
      'Innovation': '#A78BFA',
      'Governance': '#10B981'
    };

    customCoordinators.push({
      name,
      reparto,
      badgeColor: colorMap[reparto] || '#94A3B8'
    });

    localStorage.setItem('mp95_custom_coordinators', JSON.stringify(customCoordinators));

    if (!coordinatorResources[name]) {
      coordinatorResources[name] = [];
    }

    saveState();
    closeAddCoordinatorModal();
    showToast(`Nuovo Coordinatore ${name} (${reparto}) aggiunto!`);
  });
}

function closeAddCoordinatorModal() {
  const modal = document.getElementById('addCoordinatorModal');
  if (modal) modal.classList.remove('active');
}

/* ----------------------------------------------------
   TIMELINE & CALENDAR VIEW (GOVERNANCE TEMPORALE)
---------------------------------------------------- */
let currentCalendarDate = new Date();
let currentTimelineViewMode = 'gantt'; // 'gantt' or 'calendar'
let currentTimelineTypeFilter = 'roadmap'; // 'roadmap', 'continuous', or 'all'

/**
 * Identifies whether an activity is continuous / maintenance / ad-hoc spot support (AMS / BAU).
 */
function isContinuousActivity(p) {
  if (!p) return false;
  const st = (p.stato || '').toLowerCase().trim();
  if (st === 'manutenzione' || st === 'attività periodica' || st === 'attivita periodica' || st === 'spot' || st === 'attività spot' || st === 'attivita spot') return true;
  if (st.includes('manutenz') || st.includes('periodica') || st.includes('spot') || st.includes('supporto')) return true;
  const name = (p.progetto || '').toLowerCase();
  if (name.includes('estrazion') || name.includes('ticket') || name.includes('backlog bearit') || name.includes('support')) return true;
  return false;
}

function isRoadmapProject(p) {
  return !isContinuousActivity(p);
}

function getContinuousTaskIcon(p) {
  const name = (p.progetto || '').toLowerCase();
  const st = (p.stato || '').toLowerCase();
  if (name.includes('estrazion') || name.includes('data') || name.includes('kpi') || name.includes('survey')) {
    return 'fa-solid fa-database';
  }
  if (name.includes('ticket') || name.includes('support') || name.includes('help')) {
    return 'fa-solid fa-headset';
  }
  if (st.includes('periodica') || name.includes('fatturazion') || name.includes('chiusur')) {
    return 'fa-solid fa-rotate';
  }
  return 'fa-solid fa-wrench';
}

// Badges reflect the active Timeline filters (coordinator + states)
function updateTimelineBadges() {
  const pmFilterVal = (document.getElementById('timelinePmFilter')?.value || '').toLowerCase();
  const timelineStatuses = getSelectedStatuses('timelineStatusFilter');
  const matchingCoords = new Set(getAllCoordinators()
    .filter(c => c.name.toLowerCase().includes(pmFilterVal))
    .map(c => c.name.trim().toLowerCase()));

  const activeProjects = projects.filter(p =>
    !isProjectCompleted(p) &&
    matchesStatusSelection(p, timelineStatuses) &&
    (!pmFilterVal || matchingCoords.has(sanitizeProjectPM(p.pm).toLowerCase())));
  const roadmapPrjs = activeProjects.filter(isRoadmapProject);
  const continuousPrjs = activeProjects.filter(isContinuousActivity);

  const roadmapBadge = document.getElementById('roadmapCountBadge');
  const continuousBadge = document.getElementById('continuousCountBadge');
  const allBadge = document.getElementById('allTimelineCountBadge');
  const totalBAUBadge = document.getElementById('continuousTotalBAUEffortBadge');

  if (roadmapBadge) roadmapBadge.textContent = roadmapPrjs.length;
  if (continuousBadge) continuousBadge.textContent = continuousPrjs.length;
  if (allBadge) allBadge.textContent = activeProjects.length;

  const totalBAUEffort = continuousPrjs.reduce((sum, p) => sum + (p.effort || 0), 0);
  if (totalBAUBadge) {
    totalBAUBadge.textContent = `Totale Capacità BAU: ${totalBAUEffort}%`;
  }
}

function initTimelineView() {
  const pmFilter = document.getElementById('timelinePmFilter');

  if (pmFilter) pmFilter.addEventListener('change', refreshTimelineView);
  initStatusMultiSelect('timelineStatusFilter', refreshTimelineView);
  populateStatusFilterOptions();

  // Type Filter Tabs: Roadmap vs Continuous vs All
  const typeButtons = [
    document.getElementById('timelineFilterRoadmapBtn'),
    document.getElementById('timelineFilterContinuousBtn'),
    document.getElementById('timelineFilterAllBtn')
  ];

  typeButtons.forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      typeButtons.forEach(b => b && b.classList.remove('active'));
      btn.classList.add('active');
      currentTimelineTypeFilter = btn.getAttribute('data-type-filter') || 'roadmap';
      refreshTimelineView();
    });
  });

  const toggleGanttBtn = document.getElementById('toggleGanttViewBtn');
  const toggleCalendarBtn = document.getElementById('toggleCalendarViewBtn');

  if (toggleGanttBtn && toggleCalendarBtn) {
    toggleGanttBtn.addEventListener('click', () => {
      currentTimelineViewMode = 'gantt';
      toggleGanttBtn.className = 'btn btn-primary btn-sm active';
      toggleCalendarBtn.className = 'btn btn-secondary btn-sm';
      document.getElementById('ganttViewSection').style.display = 'block';
      document.getElementById('calendarViewSection').style.display = 'none';
      renderGanttChart();
    });

    toggleCalendarBtn.addEventListener('click', () => {
      currentTimelineViewMode = 'calendar';
      toggleCalendarBtn.className = 'btn btn-primary btn-sm active';
      toggleGanttBtn.className = 'btn btn-secondary btn-sm';
      document.getElementById('calendarViewSection').style.display = 'block';
      document.getElementById('ganttViewSection').style.display = 'none';
      renderCalendarGrid();
    });
  }

  const prevBtn = document.getElementById('prevMonthBtn');
  const todayBtn = document.getElementById('todayMonthBtn');
  const nextBtn = document.getElementById('nextMonthBtn');

  if (prevBtn) prevBtn.addEventListener('click', () => {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
    renderCalendarGrid();
  });
  if (todayBtn) todayBtn.addEventListener('click', () => {
    currentCalendarDate = new Date();
    renderCalendarGrid();
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
    renderCalendarGrid();
  });

  populateTimelinePmFilter();
  refreshTimelineView();
}

function populateTimelinePmFilter() {
  const select = document.getElementById('timelinePmFilter');
  if (!select) return;

  const curVal = select.value;
  select.innerHTML = `<option value="">Tutti i Coordinatori</option>`;
  OFFICIAL_COORDINATORS.forEach(c => {
    select.innerHTML += `<option value="${c.name}">${c.name} (${c.reparto})</option>`;
  });
  select.value = curVal;
}

function refreshTimelineView() {
  updateTimelineBadges();
  if (currentTimelineViewMode === 'gantt') {
    renderGanttChart();
  } else {
    renderCalendarGrid();
  }
}

function renderGanttChart() {

  const ganttCard = document.getElementById('ganttChartCard');
  const continuousPanel = document.getElementById('continuousPanelSection');
  const container = document.getElementById('ganttChartContainer');

  if (!container) return;

  // Control visibility according to currentTimelineTypeFilter
  if (currentTimelineTypeFilter === 'continuous') {
    if (ganttCard) ganttCard.style.display = 'none';
    if (continuousPanel) continuousPanel.style.display = 'flex';
    renderContinuousActivitiesPanel();
    return;
  } else if (currentTimelineTypeFilter === 'roadmap') {
    if (ganttCard) ganttCard.style.display = 'block';
    if (continuousPanel) continuousPanel.style.display = 'none';
  } else {
    // 'all'
    if (ganttCard) ganttCard.style.display = 'block';
    if (continuousPanel) continuousPanel.style.display = 'flex';
    renderContinuousActivitiesPanel();
  }

  const pmFilterVal = (document.getElementById('timelinePmFilter')?.value || '').toLowerCase();
  const timelineStatuses = getSelectedStatuses('timelineStatusFilter');

  const currentYear = new Date().getFullYear();
  const months = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giug', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];

  let totalTasksRendered = 0;
  const allCoordinatorsList = getAllCoordinators();

  const coordsToDisplay = allCoordinatorsList.filter(c => !pmFilterVal || c.name.toLowerCase().includes(pmFilterVal));

  let html = `
    <div class="gantt-grid">
      <div class="gantt-header-row">
        <div>Coordinatore / Progetto</div>
        ${months.map(m => `<div>${m} ${currentYear}</div>`).join('')}
      </div>
  `;

  coordsToDisplay.forEach(coord => {
    const pmName = coord.name;
    let pmProjects = getProjectsForCoordinator(pmName);

    // Only include Roadmap projects in the Gantt timeline
    pmProjects = pmProjects.filter(p => isRoadmapProject(p));

    if (timelineStatuses.length) {
      pmProjects = pmProjects.filter(p => matchesStatusSelection(p, timelineStatuses));
    }

    if (pmProjects.length === 0) return;

    totalTasksRendered += pmProjects.length;

    html += `
      <div class="gantt-coord-group">
        <div class="gantt-coord-title">
          <span><i class="fa-solid fa-user-tie"></i> ${pmName} (${coord.reparto || 'Generale'})</span>
          <span style="font-size:0.78rem; font-weight:700; color:var(--text-muted);">${pmProjects.length} progetti con roadmap</span>
        </div>
    `;

    pmProjects.forEach(p => {
      const startDate = p.data_inizio ? new Date(p.data_inizio) : new Date(currentYear, 0, 1);
      const endDate = p.scadenza ? new Date(p.scadenza) : new Date(currentYear, 11, 31);

      const yearStart = new Date(currentYear, 0, 1);
      const yearEnd = new Date(currentYear, 11, 31, 23, 59, 59);
      const totalYearMs = yearEnd - yearStart;

      let startOffsetMs = startDate - yearStart;
      if (startOffsetMs < 0) startOffsetMs = 0;
      let leftPct = (startOffsetMs / totalYearMs) * 100;
      if (leftPct > 95) leftPct = 95;

      let durationMs = endDate - startDate;
      if (durationMs <= 0) durationMs = 30 * 24 * 60 * 60 * 1000;
      let widthPct = (durationMs / totalYearMs) * 100;
      if (leftPct + widthPct > 100) widthPct = 100 - leftPct;
      if (widthPct < 5) widthPct = 5;

      const effortVal = p.effort || 0;
      const avPct = p.avanzamento || 0;

      html += `
        <div class="gantt-task-row">
          <div class="gantt-task-info">
            <div class="gantt-task-name" title="${p.progetto}">${p.progetto}</div>
            <div style="font-size:0.72rem; color:var(--text-dim);">
              <span class="badge ${getBadgeClass(p.stato)}" style="font-size:0.68rem; padding:0.1rem 0.4rem;">${p.stato}</span>
              ${p.risorsa ? ` • ${p.risorsa}` : ''}
            </div>
          </div>
          <div class="gantt-timeline-track">
            <div class="gantt-bar" style="left:${leftPct}%; width:${widthPct}%;" onclick="openEditProjectModal('${p.id}')" title="Progetto: ${p.progetto} (${effortVal}% effort, Avanzamento ${avPct}%)\nDal ${startDate.toLocaleDateString('it-IT')} al ${endDate.toLocaleDateString('it-IT')}">
              <span>${p.progetto.length > 20 ? p.progetto.slice(0, 18) + '...' : p.progetto}</span>
              <span>${effortVal}% (${avPct}%)</span>
            </div>
          </div>
        </div>
      `;
    });

    html += `</div>`;
  });

  html += `</div>`;

  if (totalTasksRendered === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:3rem 1.5rem; color:var(--text-muted);">
        <i class="fa-solid fa-route" style="font-size:2.5rem; color:var(--mp95-blue); margin-bottom:1rem;"></i>
        <h4 style="margin:0 0 0.5rem 0; font-size:1.1rem; color:var(--text-main);">Nessun progetto con roadmap trovato</h4>
        <p style="font-size:0.88rem; color:var(--text-dim); max-width:480px; margin:0 auto 1.25rem auto;">
          Nessun progetto a milestone soddisfa i filtri selezionati. Puoi visualizzare le attività continue dal pulsante "Manutenzioni & Spot".
        </p>
        <button class="btn btn-primary btn-sm" onclick="openCreateProjectModal()">
          <i class="fa-solid fa-plus"></i> Nuovo Progetto a Roadmap
        </button>
      </div>
    `;
  } else {
    container.innerHTML = html;
  }
}

/**
 * Formats a date value (string or Date) into YYYY-MM-DD using local timezone to avoid UTC offset shifts.
 */
function formatLocalDateISO(dateVal) {
  if (!dateVal) return '';
  const d = new Date(dateVal);
  if (isNaN(d.getTime())) return '';
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function renderContinuousActivitiesPanel() {
  const container = document.getElementById('continuousActivitiesContainer');
  if (!container) return;

  const pmFilterVal = (document.getElementById('timelinePmFilter')?.value || '').toLowerCase();
  const timelineStatuses = getSelectedStatuses('timelineStatusFilter');

  const allCoordinatorsList = getAllCoordinators();
  const coordsToDisplay = allCoordinatorsList.filter(c => !pmFilterVal || c.name.toLowerCase().includes(pmFilterVal));

  let html = '';
  let totalCardsCount = 0;

  coordsToDisplay.forEach(coord => {
    const pmName = coord.name;
    let pmProjects = getProjectsForCoordinator(pmName).filter(p => !isProjectCompleted(p));

    // Only include continuous/maintenance/spot activities
    let continuousTasks = pmProjects.filter(p => isContinuousActivity(p));

    if (timelineStatuses.length) {
      continuousTasks = continuousTasks.filter(p => matchesStatusSelection(p, timelineStatuses));
    }

    if (continuousTasks.length === 0) return;

    totalCardsCount++;
    const totalCoordBAUEffort = continuousTasks.reduce((sum, p) => sum + (p.effort || 0), 0);

    html += `
      <div class="continuous-coord-card">
        <div class="continuous-coord-head">
          <div class="continuous-coord-info">
            <h4><i class="fa-solid fa-user-tie" style="color:var(--mp95-blue);"></i> ${pmName}</h4>
            <p>${coord.reparto || 'Area Generale'} • ${continuousTasks.length} attività continuative</p>
          </div>
          <span class="continuous-effort-badge" title="Totale effort assorbito da manutenzioni ed attività continuative">
            Effort BAU: ${totalCoordBAUEffort}%
          </span>
        </div>

        <div class="continuous-item-list">
          ${continuousTasks.map(p => {
            const iconClass = getContinuousTaskIcon(p);
            const effortVal = p.effort || 0;
            const resName = p.risorsa || 'Team';
            return `
              <div class="continuous-task-item" onclick="openEditProjectModal('${p.id}')" title="Fai clic per modificare ${p.progetto}\nRisorsa: ${resName}\nEffort: ${effortVal}%">
                <div class="continuous-task-main">
                  <div class="continuous-task-name">
                    <i class="${iconClass}" style="color:#06B6D4; margin-right:0.35rem; font-size:0.8rem;"></i> ${p.progetto}
                  </div>
                  <div class="continuous-task-sub">
                    <span class="badge ${getBadgeClass(p.stato)}" style="font-size:0.65rem; padding:0.1rem 0.35rem;">${p.stato}</span>
                    <span><i class="fa-solid fa-user" style="font-size:0.65rem;"></i> ${resName}</span>
                  </div>
                </div>
                <div class="continuous-task-right">
                  <span class="continuous-effort-pill">${effortVal}%</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  });

  if (totalCardsCount === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align:center; padding:2.5rem 1.5rem; color:var(--text-muted); background:var(--bg-card); border:1px dashed var(--border-color); border-radius:var(--radius-lg);">
        <i class="fa-solid fa-wrench" style="font-size:2.2rem; color:#06B6D4; margin-bottom:0.75rem;"></i>
        <h4 style="margin:0 0 0.4rem 0; font-size:1.05rem; color:var(--text-main);">Nessuna attività di manutenzione o spot trovata</h4>
        <p style="font-size:0.85rem; color:var(--text-dim); margin:0 auto;">
          Nessuna attività continuativa soddisfa i filtri impostati.
        </p>
      </div>
    `;
  } else {
    container.innerHTML = html;
  }
}

function renderCalendarGrid() {
  const container = document.getElementById('calendarGridContainer');
  const titleEl = document.getElementById('calendarMonthTitle');
  const sidebarContainer = document.getElementById('calendarContinuousListContainer');
  if (!container) return;

  const year = currentCalendarDate.getFullYear();
  const month = currentCalendarDate.getMonth();
  const monthNames = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];
  
  if (titleEl) {
    titleEl.innerHTML = `<i class="fa-solid fa-calendar-days" style="color:var(--mp95-orange);"></i> Calendario Rilasci & Scadenze Progetti — ${monthNames[month]} ${year}`;
  }

  const pmFilterVal = (document.getElementById('timelinePmFilter')?.value || '').toLowerCase();
  const timelineStatuses = getSelectedStatuses('timelineStatusFilter');

  let filteredProjects = projects.filter(p => !isProjectCompleted(p));
  if (pmFilterVal) {
    filteredProjects = filteredProjects.filter(p => sanitizeProjectPM(p.pm).toLowerCase().includes(pmFilterVal));
  }
  if (timelineStatuses.length) {
    filteredProjects = filteredProjects.filter(p => matchesStatusSelection(p, timelineStatuses));
  }

  // Filter roadmap projects for the calendar day cells
  const roadmapPrjs = filteredProjects.filter(isRoadmapProject);
  const continuousPrjs = filteredProjects.filter(isContinuousActivity);

  // Render Calendar Companion Sidebar (Continuous Activities)
  if (sidebarContainer) {
    const totalBAUMonthEffort = continuousPrjs.reduce((sum, p) => sum + (p.effort || 0), 0);
    let sidebarHtml = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.25rem; font-size:0.8rem;">
        <span style="color:var(--text-dim);">${continuousPrjs.length} attività continuative</span>
        <span style="font-weight:800; color:#06B6D4;">${totalBAUMonthEffort}% effort</span>
      </div>
    `;

    if (continuousPrjs.length === 0) {
      sidebarHtml += `
        <div style="font-size:0.8rem; color:var(--text-dim); text-align:center; padding:1.5rem 0.5rem;">
          Nessuna attività continuativa attiva per i filtri selezionati.
        </div>
      `;
    } else {
      sidebarHtml += continuousPrjs.map(p => `
        <div class="continuous-task-item" style="padding:0.5rem 0.65rem;" onclick="openEditProjectModal('${p.id}')" title="${p.progetto} (${p.pm}) - ${p.effort}% effort">
          <div class="continuous-task-main">
            <div class="continuous-task-name" style="font-size:0.78rem;">
              <i class="${getContinuousTaskIcon(p)}" style="color:#06B6D4; margin-right:0.3rem;"></i> ${p.progetto}
            </div>
            <div class="continuous-task-sub" style="font-size:0.68rem;">
              <span>${p.pm}</span>
              ${p.risorsa ? `• ${p.risorsa}` : ''}
            </div>
          </div>
          <span class="continuous-effort-pill" style="font-size:0.72rem; padding:0.1rem 0.35rem;">${p.effort}%</span>
        </div>
      `).join('');
    }
    sidebarContainer.innerHTML = sidebarHtml;
  }

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = (new Date(year, month, 1).getDay() + 6) % 7;

  const dayHeaders = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'];

  let html = `
    <div class="calendar-month-grid">
      ${dayHeaders.map(d => `<div class="calendar-day-header">${d}</div>`).join('')}
  `;

  const prevMonthDays = new Date(year, month, 0).getDate();
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    const dayNum = prevMonthDays - i;
    html += `
      <div class="calendar-day-cell other-month">
        <span class="calendar-day-num">${dayNum}</span>
      </div>
    `;
  }

  const today = new Date();
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday = today.getDate() === d && today.getMonth() === month && today.getFullYear() === year;
    const dayDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

    // Only milestone/roadmap projects with dates matching this day using local timezone format
    const dayProjects = roadmapPrjs.filter(p => {
      if (!p.scadenza && !p.data_inizio) return false;
      const startStr = formatLocalDateISO(p.data_inizio);
      const endStr = formatLocalDateISO(p.scadenza);
      return startStr === dayDateStr || endStr === dayDateStr;
    });

    html += `
      <div class="calendar-day-cell ${isToday ? 'today' : ''}">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="calendar-day-num">${d}</span>
          ${isToday ? `<span style="font-size:0.65rem; font-weight:800; color:var(--mp95-orange);">OGGI</span>` : ''}
        </div>
        ${dayProjects.map(p => `
          <div class="calendar-project-pill" onclick="openEditProjectModal('${p.id}')" title="${p.progetto} (${p.pm}) - ${p.effort}% effort\nData Inizio: ${p.data_inizio ? formatLocalDateISO(p.data_inizio) : 'N/D'}\nScadenza: ${p.scadenza ? formatLocalDateISO(p.scadenza) : 'N/D'}">
            ${p.progetto.length > 14 ? p.progetto.slice(0, 12) + '..' : p.progetto} (${p.effort}%)
          </div>
        `).join('')}
      </div>
    `;
  }

  html += `</div>`;
  container.innerHTML = html;
}

window.setPresetDuration = function(mode) {
  const startEl = document.getElementById('modalDataInizio');
  const endEl = document.getElementById('modalScadenza');
  if (!startEl || !endEl) return;

  const today = new Date();
  let startDate = startEl.value ? new Date(startEl.value) : today;
  if (isNaN(startDate.getTime())) startDate = today;

  const startISO = startDate.toISOString().slice(0, 10);
  startEl.value = startISO;

  let endDate = new Date(startDate);
  if (mode === 'yearEnd') {
    endDate = new Date(startDate.getFullYear(), 11, 31);
  } else if (typeof mode === 'number') {
    endDate.setMonth(endDate.getMonth() + mode);
  }

  const endISO = endDate.toISOString().slice(0, 10);
  endEl.value = endISO;
  showToast(`Durata impostata: dal ${startISO} al ${endISO}`);
};

/* ----------------------------------------------------
   EXCEL FILE UPLOAD & IMPORT HANDLERS (.xlsx, .xls)
---------------------------------------------------- */
let pendingImportProjects = [];
let pendingImportFileName = '';

function initExcelFileHandlers() {
  const topbarBtn = document.getElementById('topbarUploadExcelBtn');
  const topbarInput = document.getElementById('topbarExcelFileInput');
  const projectsBtn = document.getElementById('projectsUploadExcelBtn');

  if (topbarBtn && topbarInput) {
    topbarBtn.addEventListener('click', () => topbarInput.click());
    topbarInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleExcelFileInput(e.target.files[0]);
      }
    });
  }

  if (projectsBtn && topbarInput) {
    projectsBtn.addEventListener('click', () => topbarInput.click());
  }

  initCoordinatorModalEvents();
}

function initCoordinatorModalEvents() {
  const closeBtn = document.getElementById('closeCoordinatorModal');
  const cancelBtn = document.getElementById('cancelCoordinatorBtn');
  const confirmBtn = document.getElementById('confirmCoordinatorBtn');
  const selectEl = document.getElementById('coordinatorSelectInput');
  const customGroup = document.getElementById('customCoordinatorGroup');

  if (closeBtn) closeBtn.addEventListener('click', closeCoordinatorModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeCoordinatorModal);

  if (selectEl) {
    selectEl.addEventListener('change', () => {
      if (selectEl.value === '__NEW__') {
        customGroup.style.display = 'block';
        const customInput = document.getElementById('customCoordinatorInput');
        if (customInput) customInput.focus();
      } else {
        customGroup.style.display = 'none';
      }
    });
  }

  if (confirmBtn) {
    confirmBtn.addEventListener('click', processCoordinatorImportConfirm);
  }
}

function openCoordinatorModal(importedList, fileName, colMapReport) {
  pendingImportProjects = importedList;
  pendingImportFileName = fileName;

  const modal = document.getElementById('coordinatorModal');
  const countEl = document.getElementById('coordinatorModalCount');
  const fileNameEl = document.getElementById('coordinatorModalFileName');
  const selectEl = document.getElementById('coordinatorSelectInput');
  const customGroup = document.getElementById('customCoordinatorGroup');
  const customInput = document.getElementById('customCoordinatorInput');

  if (countEl) countEl.textContent = importedList.length;
  if (fileNameEl) fileNameEl.textContent = fileName;
  if (customInput) customInput.value = '';
  if (customGroup) customGroup.style.display = 'none';

  // --- Render column mapping preview ---
  const previewEl = document.getElementById('colMappingPreview');
  const mappedEl = document.getElementById('colMappingMapped');
  const missingEl = document.getElementById('colMappingMissing');
  if (previewEl && colMapReport) {
    const mapped = colMapReport.mapped;   // [{field, header, score}]
    const missing = colMapReport.missing; // [fieldName]

    const FIELD_LABELS = {
      progetto: 'Progetto', stato: 'Stato', effort: 'Effort %',
      risorsa: 'Risorsa', reparto: 'Reparto', descrizione: 'Descrizione',
      criticita: 'Criticità', scadenza: 'Scadenza',
      data_inizio: 'Data Inizio', avanzamento: 'Avanzamento %'
    };

    let mappedHtml = '';
    if (mapped.length > 0) {
      mappedHtml = mapped.map(m => {
        const isExact = m.score === 'exact';
        const icon = isExact ? '✅' : (m.score === 'keyword' ? '🔍' : '🔤');
        const extra = m.header !== FIELD_LABELS[m.field] ? `&nbsp;<span style="opacity:0.6;">← "${m.header}"</span>` : '';
        return `<div style="line-height:1.8;">${icon} <strong>${FIELD_LABELS[m.field] || m.field}</strong>${extra}</div>`;
      }).join('');
    }

    let missingHtml = '';
    if (missing.length > 0) {
      const missingStr = missing.map(f => FIELD_LABELS[f] || f).join(', ');
      missingHtml = `<div style="color:var(--mp95-orange,#f59e0b); margin-top:0.3rem;">⚠️ Non rilevato: <em>${missingStr}</em> (saranno lasciati vuoti)</div>`;
    }

    if (mappedEl) mappedEl.innerHTML = mappedHtml;
    if (missingEl) missingEl.innerHTML = missingHtml;
    previewEl.style.display = 'block';
  } else if (previewEl) {
    previewEl.style.display = 'none';
  }

  // Extract list of known PMs from OFFICIAL_COORDINATORS, projects & coordinatorResources
  const pmsSet = new Set();
  getAllCoordinators().forEach(c => pmsSet.add(c.name));
  projects.forEach(p => { if (p.pm && p.pm.trim()) pmsSet.add(p.pm.trim()); });
  Object.keys(coordinatorResources).forEach(pm => {
    if (pm.trim()) pmsSet.add(pm.trim());
  });

  selectEl.innerHTML = '';
  selectEl.innerHTML += `<option value="">-- Seleziona un Coordinatore Esistente --</option>`;
  pmsSet.forEach(pm => {
    const matchOfficial = OFFICIAL_COORDINATORS.find(c => c.name.toLowerCase() === pm.toLowerCase());
    const label = matchOfficial ? `${pm} (${matchOfficial.reparto})` : pm;
    selectEl.innerHTML += `<option value="${pm}">${label}</option>`;
  });
  selectEl.innerHTML += `<option value="__NEW__">+ Inserisci Nuovo Coordinatore...</option>`;

  if (modal) modal.classList.add('active');
}

function closeCoordinatorModal() {
  const modal = document.getElementById('coordinatorModal');
  if (modal) modal.classList.remove('active');
  pendingImportProjects = [];
  pendingImportFileName = '';

  // Reset file inputs
  const topbarInput = document.getElementById('topbarExcelFileInput');
  if (topbarInput) topbarInput.value = '';
  const fileInput = document.getElementById('importFileInput');
  if (fileInput) fileInput.value = '';
}

async function processCoordinatorImportConfirm() {
  const selectEl = document.getElementById('coordinatorSelectInput');
  const customInput = document.getElementById('customCoordinatorInput');

  let chosenPm = selectEl.value;
  if (chosenPm === '__NEW__') {
    chosenPm = customInput ? customInput.value.trim() : '';
  }

  if (!chosenPm || chosenPm === '') {
    alert("Per favore seleziona un Coordinatore esistente o inserisci un nome valido.");
    return;
  }

  if (pendingImportProjects.length === 0) {
    alert("Nessun dato da importare.");
    closeCoordinatorModal();
    return;
  }

  // Set chosen PM on all imported items
  pendingImportProjects.forEach(p => {
    p.pm = chosenPm;
  });

  // Perform client-side MERGE / APPEND into projects array
  let maxIdNum = 0;
  projects.forEach(p => {
    const match = (p.id || '').match(/^PRJ-(\d+)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (num > maxIdNum) maxIdNum = num;
    }
  });

  let addedCount = 0;
  let updatedCount = 0;

  pendingImportProjects.forEach(impPrj => {
    const existingIndex = projects.findIndex(p =>
      (p.id && impPrj.id && p.id === impPrj.id) ||
      (p.progetto.trim().toLowerCase() === impPrj.progetto.trim().toLowerCase() && p.pm.trim().toLowerCase() === chosenPm.toLowerCase())
    );

    if (existingIndex >= 0) {
      // Update existing project
      projects[existingIndex] = {
        ...projects[existingIndex],
        ...impPrj,
        id: projects[existingIndex].id, // Keep existing ID
        pm: chosenPm
      };
      updatedCount++;
    } else {
      // Insert new project with unique ID
      maxIdNum++;
      const newId = `PRJ-${String(maxIdNum).padStart(3, '0')}`;
      projects.push({
        ...impPrj,
        id: newId,
        pm: chosenPm
      });
      addedCount++;
    }
  });

  // Sync to Neon PostgreSQL DB via API
  try {
    await fetch('/api/projects/batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'merge',
        projects: pendingImportProjects
      })
    });
  } catch (err) {
    console.log("Synced to LocalStorage.");
  }

  // Ensure coordinator exists in coordinatorResources
  if (!coordinatorResources[chosenPm]) {
    coordinatorResources[chosenPm] = [];
  }

  saveState();
  const fileName = pendingImportFileName;
  closeCoordinatorModal();

  const pmProjects = getProjectsForCoordinator(chosenPm);
  const totalEffort = pmProjects.reduce((acc, p) => acc + (p.effort || 0), 0);

  if (totalEffort > 100) {
    showToast(`⚠️ Importato per ${chosenPm}! Effort totale: ${totalEffort}% (In overload del +${totalEffort - 100}%)`);
  } else {
    showToast(`File '${fileName}' importato per ${chosenPm}! (${addedCount} nuovi, ${updatedCount} aggiornati)`);
  }
}

/* ----------------------------------------------------
   SMART FUZZY COLUMN DETECTION — Auto-mapper for Excel import
---------------------------------------------------- */

/**
 * Normalizes a string for fuzzy comparison:
 * lowercases, removes accents, strips special chars.
 */
function normalizeKey(str) {
  if (!str) return '';
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove accents
    .replace(/[^a-z0-9\s]/g, ' ')   // special chars -> space
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Levenshtein edit distance between two strings.
 * Returns the number of single-character edits needed.
 */
function levenshteinDistance(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}

/**
 * Semantic alias dictionary.
 * Each field maps to an array of known aliases (normalized).
 */
const COLUMN_ALIAS_MAP = {
  progetto:    ['progetto', 'nome progetto', 'nome progetto/attivita', 'project', 'nome attivita', 'attivita', 'titolo', 'project name', 'name', 'oggetto', 'nome', 'descrizione progetto', 'activity', 'task'],
  stato:       ['stato', 'status', 'fase', 'stato avanzamento', 'state', 'situazione', 'condizione'],
  effort:      ['effort', 'effort %', '% effort', 'impegno', '% impegno', 'allocazione', '% allocazione', 'carico', 'workload', 'fte %', 'percentuale', 'perc', 'occupazione', 'quota', 'effort percentuale'],
  risorsa:     ['risorsa', 'risorsa coinvolta', 'resource', 'persona', 'membro', 'utente', 'assegnatario', 'nome risorsa', 'collaboratore', 'nominativo'],
  reparto:     ['reparto', 'area', 'team', 'dipartimento', 'department', 'unit', 'business unit', 'bu', 'divisione', 'settore', 'struttura'],
  descrizione: ['descrizione', 'description', 'dettaglio', 'note', 'notes', 'commento', 'abstract', 'sommario', 'sintesi', 'info'],
  criticita:   ['criticita', 'criticita', 'blocco', 'problema', 'dipendenza', 'issue', 'risk', 'rischio', 'impedimento', 'ostacolo', 'priorita', 'priority'],
  scadenza:    ['scadenza', 'fine', 'data fine', 'deadline', 'end date', 'data scadenza', 'entro', 'data termine', 'data chiusura'],
  data_inizio: ['inizio', 'data inizio', 'start', 'start date', 'data avvio', 'dal', 'apertura', 'data apertura'],
  avanzamento: ['avanzamento', 'completamento', '% completamento', 'progress', 'done %', 'percent done', 'avanzamento %', '% avanzamento', 'completato']
};

/**
 * Given an array of raw header strings (from the file),
 * returns a colMap object: { fieldName: rawHeader, ... }
 * and a colMapReport: { mapped: [{field, header, score}], missing: [field] }
 */
function detectColumnMapping(headers) {
  const colMap = {};
  const usedHeaders = new Set();

  const normHeaders = headers.map(h => ({ raw: h, norm: normalizeKey(h) }));

  // Priority order: exact > keyword > levenshtein
  for (const [field, aliases] of Object.entries(COLUMN_ALIAS_MAP)) {
    let bestMatch = null;
    let bestScore = null;

    for (const { raw, norm } of normHeaders) {
      if (usedHeaders.has(raw)) continue;

      // 1. Exact match against any alias
      if (aliases.includes(norm)) {
        bestMatch = { raw, score: 'exact' };
        break;
      }

      // 2. Keyword containment: any alias word appears in the header
      const headerWords = norm.split(' ');
      const aliasHit = aliases.some(alias => {
        const aliasWords = alias.split(' ');
        return aliasWords.every(w => headerWords.includes(w));
      });
      if (aliasHit && (!bestScore || bestScore === 'levenshtein')) {
        bestMatch = { raw, score: 'keyword' };
        bestScore = 'keyword';
      }

      // 3. Levenshtein — only for short strings to avoid false positives
      if (!bestMatch && norm.length <= 20) {
        const minDist = Math.min(...aliases.map(a => levenshteinDistance(norm, a)));
        if (minDist <= 2) {
          if (!bestScore) {
            bestMatch = { raw, score: 'levenshtein' };
            bestScore = 'levenshtein';
          }
        }
      }
    }

    if (bestMatch) {
      colMap[field] = bestMatch.raw;
      usedHeaders.add(bestMatch.raw);
    }
  }

  // Build report
  const mapped = Object.entries(colMap).map(([field, header]) => ({
    field,
    header,
    score: (() => {
      const norm = normalizeKey(header);
      const aliases = COLUMN_ALIAS_MAP[field] || [];
      if (aliases.includes(norm)) return 'exact';
      const headerWords = norm.split(' ');
      const aliasHit = aliases.some(alias => alias.split(' ').every(w => headerWords.includes(w)));
      return aliasHit ? 'keyword' : 'levenshtein';
    })()
  }));
  const missing = Object.keys(COLUMN_ALIAS_MAP).filter(f => !colMap[f]);

  return { colMap, colMapReport: { mapped, missing } };
}

/**
 * Maps a single spreadsheet row to a project object using the detected column map.
 */
function mapRowToProject(row, colMap) {
  const get = (field, defaultVal = '') => {
    const header = colMap[field];
    if (!header) return defaultVal;
    const val = row[header];
    return (val !== undefined && val !== null) ? val : defaultVal;
  };

  const progettoVal  = String(get('progetto', '')).trim();
  const statoVal     = String(get('stato', 'In corso')).trim() || 'In corso';
  const risorsaVal   = String(get('risorsa', '')).trim();
  const repartoVal   = String(get('reparto', '')).trim();
  const descrizioneVal = String(get('descrizione', '')).trim();
  const criticitaVal = String(get('criticita', '')).trim();
  const scadenzaVal  = String(get('scadenza', '')).trim();
  const inizioVal    = String(get('data_inizio', '')).trim();
  const avanzVal     = get('avanzamento', 0);

  // Effort: strip %, parse float
  let effortRaw = get('effort', 0);
  let effortNum = 0;
  if (typeof effortRaw === 'number') {
    effortNum = Math.round(effortRaw);
  } else {
    const cleaned = String(effortRaw).replace('%', '').replace(',', '.').trim();
    effortNum = Math.round(parseFloat(cleaned)) || 0;
  }

  // Avanzamento: strip %
  let avanzNum = 0;
  if (typeof avanzVal === 'number') {
    avanzNum = Math.round(avanzVal);
  } else {
    const cleaned = String(avanzVal).replace('%', '').replace(',', '.').trim();
    avanzNum = Math.round(parseFloat(cleaned)) || 0;
  }

  return {
    progetto:     progettoVal,
    stato:        statoVal,
    effort:       effortNum,
    risorsa:      risorsaVal || null,
    reparto:      repartoVal || null,
    descrizione:  descrizioneVal || null,
    criticita:    criticitaVal || null,
    scadenza:     scadenzaVal || null,
    data_inizio:  inizioVal || null,
    avanzamento:  avanzNum
  };
}

function handleExcelFileInput(file) {
  if (!file) return;

  ensureSheetJSLoaded(() => {
    const reader = new FileReader();

    if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
      reader.onload = async function(e) {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: 'array' });

          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];

          // Read rows keeping original headers
          const rawRows = XLSX.utils.sheet_to_json(worksheet, { defval: '' });

          if (!Array.isArray(rawRows) || rawRows.length === 0) {
            alert('Il file Excel caricato risulta vuoto o non leggibile.');
            return;
          }

          // Extract headers from first row
          const headers = Object.keys(rawRows[0]);

          // Smart column detection
          const { colMap, colMapReport } = detectColumnMapping(headers);

          // Parse rows using the detected mapping
          const importedProjects = [];
          rawRows.forEach(row => {
            const project = mapRowToProject(row, colMap);
            if (project.progetto && project.progetto.length > 0) {
              importedProjects.push(project);
            }
          });

          if (importedProjects.length > 0) {
            openCoordinatorModal(importedProjects, file.name, colMapReport);
          } else {
            const foundCols = headers.join(', ');
            alert(`Nessun progetto valido trovato nel file Excel.\n\nColonne trovate nel file: ${foundCols}\n\nAssicurati che ci sia almeno una colonna con il nome del progetto (es. "Progetto", "Nome Attività", "Project").`);
          }
        } catch (err) {
          console.error('Excel import error:', err);
          alert('Errore nella lettura del file Excel: ' + err.message);
        }
      };
      reader.readAsArrayBuffer(file);
    } else {
      handleImportFileText(file);
    }
  });
}

function ensureSheetJSLoaded(callback) {
  if (typeof XLSX !== 'undefined') {
    callback();
    return;
  }
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
  script.onload = callback;
  script.onerror = () => {
    alert("Impossibile caricare la libreria XLSX per leggere i file Excel. Verificare la connessione internet.");
  };
  document.head.appendChild(script);
}

/* ----------------------------------------------------
   REPORTS & EXPORT VIEW
---------------------------------------------------- */
function initReportsView() {
  document.getElementById('exportCsvBtn').addEventListener('click', exportCSV);
  document.getElementById('exportJsonBtn').addEventListener('click', exportJSON);

  const fullDbBtn = document.getElementById('exportFullDbBtn');
  if (fullDbBtn) fullDbBtn.addEventListener('click', exportFullDB);

  const fileInput = document.getElementById('importFileInput');
  const triggerBtn = document.getElementById('triggerImportBtn');

  if (triggerBtn && fileInput) {
    triggerBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleExcelFileInput(e.target.files[0]);
      }
    });
  }
}

function exportCSV() {
  const headers = 'ID,Progetto,Reparto,Stato,PM,Risorsa,Effort %,Avanzamento %,Effort Previsto (gg/u),Effort Residuo (gg/u),Data Inizio,Scadenza,Data Ultimo Aggiornamento,Stato Tempistiche,Descrizione,Criticità';
  let csvContent = "data:text/csv;charset=utf-8," + headers + "\n";
  projects.forEach(p => {
    const start = p.data_inizio ? String(p.data_inizio).slice(0, 10) : '';
    const scad = p.scadenza ? String(p.scadenza).slice(0, 10) : '';
    const updated = p.data_ultimo_aggiornamento ? String(p.data_ultimo_aggiornamento).slice(0, 10) : '';
    csvContent += `"${p.id}","${p.progetto}","${p.reparto || ''}","${p.stato}","${p.pm}","${p.risorsa || ''}",${p.effort},${p.avanzamento || 0},${p.effort_previsto || 0},${p.effort_residuo || 0},"${start}","${scad}","${updated}","${p.stato_tempistiche || 'In linea'}","${(p.descrizione || '').replace(/"/g, "''")}","${(p.criticita || '').replace(/"/g, "''")}"\n`;
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `MP95_DIGITAL_PROGETTI_EFFORT_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('Esportazione CSV/Excel MP95 completata!');
}

function exportJSON() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(projects, null, 2));
  const link = document.createElement("a");
  link.setAttribute("href", dataStr);
  link.setAttribute("download", `MP95_DIGITAL_PROGETTI_EFFORT_${new Date().toISOString().slice(0,10)}.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('Esportazione JSON MP95 completata!');
}

/**
 * Esporta l'intero contenuto del database in un file Excel (.xlsx) multi-foglio.
 * Foglio 1 — Progetti: tutti i campi di ciascun progetto, con allocazioni esplose.
 * Foglio 2 — Risorse Allocate: una riga per ogni coppia progetto × risorsa allocata.
 * Foglio 3 — Team Coordinatori: composizione del team di ciascun coordinatore/PM.
 */
function exportFullDB() {
  if (typeof XLSX === 'undefined') {
    showToast('Libreria XLSX non disponibile. Ricarica la pagina.', 'error');
    return;
  }

  const today = new Date().toISOString().slice(0, 10);
  const wb = XLSX.utils.book_new();

  // ── Sheet 1: PROGETTI ──────────────────────────────────────────
  const prjHeaders = [
    'ID', 'Progetto', 'Reparto', 'Stato', 'PM / Coordinatore', 'Risorsa',
    'Effort %', 'Avanzamento %', 'Effort Previsto (gg/u)', 'Effort Residuo (gg/u)',
    'Data Inizio', 'Scadenza', 'Ultimo Aggiornamento', 'Stato Tempistiche',
    'Descrizione', 'Criticità / Note', 'N. Risorse Allocate', 'Dettaglio Allocazioni'
  ];
  const prjRows = projects.map(p => {
    const allocs = Array.isArray(p.allocazioni) ? p.allocazioni : [];
    const allocDetail = allocs.map(a => `${a.risorsa || '?'} (${a.effort || 0}%)`).join('; ');
    return [
      p.id,
      p.progetto,
      p.reparto || '',
      p.stato,
      p.pm,
      p.risorsa || '',
      p.effort || 0,
      p.avanzamento || 0,
      p.effort_previsto || 0,
      p.effort_residuo || 0,
      p.data_inizio ? String(p.data_inizio).slice(0, 10) : '',
      p.scadenza ? String(p.scadenza).slice(0, 10) : '',
      p.data_ultimo_aggiornamento ? String(p.data_ultimo_aggiornamento).slice(0, 10) : '',
      p.stato_tempistiche || 'In linea',
      p.descrizione || '',
      p.criticita || '',
      allocs.length,
      allocDetail
    ];
  });
  const ws1 = XLSX.utils.aoa_to_sheet([prjHeaders, ...prjRows]);
  // Auto-width columns
  ws1['!cols'] = prjHeaders.map((h, i) => {
    let maxLen = h.length;
    prjRows.forEach(r => { const v = String(r[i] || ''); if (v.length > maxLen) maxLen = v.length; });
    return { wch: Math.min(maxLen + 2, 60) };
  });
  XLSX.utils.book_append_sheet(wb, ws1, 'Progetti');

  // ── Sheet 2: RISORSE ALLOCATE ──────────────────────────────────
  const allocHeaders = [
    'ID Progetto', 'Progetto', 'PM / Coordinatore', 'Reparto', 'Stato',
    'Risorsa Allocata', 'Effort Risorsa %', 'Effort Totale Progetto %', 'Avanzamento %'
  ];
  const allocRows = [];
  projects.forEach(p => {
    const allocs = Array.isArray(p.allocazioni) ? p.allocazioni : [];
    if (allocs.length === 0) {
      // Progetto senza allocazioni: riga con dati progetto e risorsa vuota
      allocRows.push([
        p.id, p.progetto, p.pm, p.reparto || '', p.stato,
        '', '', p.effort || 0, p.avanzamento || 0
      ]);
    } else {
      allocs.forEach(a => {
        allocRows.push([
          p.id, p.progetto, p.pm, p.reparto || '', p.stato,
          a.risorsa || '', a.effort || 0, p.effort || 0, p.avanzamento || 0
        ]);
      });
    }
  });
  const ws2 = XLSX.utils.aoa_to_sheet([allocHeaders, ...allocRows]);
  ws2['!cols'] = allocHeaders.map((h, i) => {
    let maxLen = h.length;
    allocRows.forEach(r => { const v = String(r[i] || ''); if (v.length > maxLen) maxLen = v.length; });
    return { wch: Math.min(maxLen + 2, 50) };
  });
  XLSX.utils.book_append_sheet(wb, ws2, 'Risorse Allocate');

  // ── Sheet 3: TEAM COORDINATORI ─────────────────────────────────
  const teamHeaders = [
    'Coordinatore / PM', 'Reparto', 'Risorsa', 'Ruolo', 'Progetti Assegnati'
  ];
  const teamRows = [];
  const allCoords = getAllCoordinators();
  Object.keys(coordinatorResources).forEach(pmName => {
    const coordObj = allCoords.find(c => c.name.toLowerCase() === pmName.toLowerCase());
    const reparto = coordObj ? coordObj.reparto : '';
    const resList = coordinatorResources[pmName] || [];
    if (resList.length === 0) {
      teamRows.push([pmName, reparto, '', '', '']);
    } else {
      resList.forEach(r => {
        const rName = typeof r === 'string' ? r : r.name;
        const rRole = typeof r === 'object' ? (r.role || '') : '';
        const rProjects = typeof r === 'object' && Array.isArray(r.projects)
          ? r.projects.join(', ')
          : (typeof r === 'object' && typeof r.projects === 'string' ? r.projects : '');
        teamRows.push([pmName, reparto, rName, rRole, rProjects]);
      });
    }
  });
  const ws3 = XLSX.utils.aoa_to_sheet([teamHeaders, ...teamRows]);
  ws3['!cols'] = teamHeaders.map((h, i) => {
    let maxLen = h.length;
    teamRows.forEach(r => { const v = String(r[i] || ''); if (v.length > maxLen) maxLen = v.length; });
    return { wch: Math.min(maxLen + 2, 60) };
  });
  XLSX.utils.book_append_sheet(wb, ws3, 'Team Coordinatori');

  // ── Download ───────────────────────────────────────────────────
  XLSX.writeFile(wb, `MP95_DATABASE_COMPLETO_${today}.xlsx`);
  showToast(`Esportazione completa DB (.xlsx) con ${projects.length} progetti, ${allocRows.length} allocazioni e ${teamRows.length} risorse completata!`);
}

function handleImportFileText(file) {
  const reader = new FileReader();
  reader.onload = async function(evt) {
    try {
      const content = evt.target.result;
      if (file.name.endsWith('.json')) {
        const imported = JSON.parse(content);
        if (Array.isArray(imported)) {
          projects = imported;
          await syncBatchToNeon(projects);
          saveState();
          showToast('Importazione JSON eseguita con successo su DB Neon!');
        }
      } else {
        const lines = content.split('\n').filter(l => l.trim().length > 0);
        let maxIdNum = 0;
        projects.forEach(p => {
          const match = (p.id || '').match(/^PRJ-(\d+)$/);
          if (match) {
            const num = parseInt(match[1], 10);
            if (num > maxIdNum) maxIdNum = num;
          }
        });
        const imported = [];
        for (let i = 1; i < lines.length; i++) {
          const parts = lines[i].split(',').map(p => p.replace(/^"|"$/g, '').trim());
          if (parts.length >= 4) {
            let rowId = parts[0];
            if (!rowId || !rowId.startsWith('PRJ-')) {
              maxIdNum++;
              rowId = `PRJ-${String(maxIdNum).padStart(3, '0')}`;
            }
            imported.push({
              id: rowId,
              progetto: parts[1],
              stato: parts[2],
              pm: parts[3],
              effort: parseInt(parts[4]) || 0
            });
          }
        }
        if (imported.length > 0) {
          projects = imported;
          await syncBatchToNeon(projects);
          saveState();
          showToast('Importazione CSV eseguita con successo su DB Neon!');
        }
      }
    } catch (err) {
      alert('Errore nel formato del file caricato.');
    }
  };
  reader.readAsText(file);
}

async function syncBatchToNeon(projectsList) {
  try {
    await fetch('/api/projects/batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectsList)
    });
  } catch (e) {
    console.log("Synced to LocalStorage.");
  }
}

/* ----------------------------------------------------
   MODALS & CRUD
---------------------------------------------------- */
function initModals() {
  document.getElementById('addProjectBtn').addEventListener('click', openAddProjectModal);
  document.getElementById('closeProjectModal').addEventListener('click', closeProjectModal);
  document.getElementById('cancelProjectBtn').addEventListener('click', closeProjectModal);
  document.getElementById('projectForm').addEventListener('submit', handleSaveProject);
  initProjectModalDropdowns();

  const setTodayUpdateBtn = document.getElementById('setTodayUpdateDateBtn');
  if (setTodayUpdateBtn) {
    setTodayUpdateBtn.addEventListener('click', () => {
      const updateEl = document.getElementById('modalDataUltimoAggiornamento');
      if (updateEl) updateEl.value = new Date().toISOString().slice(0, 10);
    });
  }

  const closeHistoryX = document.getElementById('closeProjectHistoryModal');
  const closeHistoryBtn = document.getElementById('closeProjectHistoryBtn');
  if (closeHistoryX) closeHistoryX.addEventListener('click', closeProjectHistoryModal);
  if (closeHistoryBtn) closeHistoryBtn.addEventListener('click', closeProjectHistoryModal);

  const addRowBtn = document.getElementById('addResourceRowBtn');
  if (addRowBtn) {
    addRowBtn.addEventListener('click', () => addResourceRow('', 10));
  }
}

function initProjectModalDropdowns() {
  const pmSelect = document.getElementById('modalPm');
  const repartoSelect = document.getElementById('modalReparto');

  if (!pmSelect) return;

  pmSelect.addEventListener('change', () => {
    const selectedPm = pmSelect.value;
    const foundCoord = OFFICIAL_COORDINATORS.find(c => c.name.toLowerCase() === selectedPm.toLowerCase());
    if (foundCoord && repartoSelect) {
      const targetReparto = foundCoord.reparto;
      const options = Array.from(repartoSelect.options);
      const matchedOpt = options.find(opt => opt.value.toLowerCase() === targetReparto.toLowerCase());
      if (matchedOpt) repartoSelect.value = matchedOpt.value;
    }
    // Update all resource select dropdowns to match new PM's team
    updateAllResourceRowSelects(selectedPm);
  });
}

function populateModalPmOptions(selectedPmValue) {
  const pmSelect = document.getElementById('modalPm');
  if (!pmSelect) return;

  pmSelect.innerHTML = `<option value="">-- Seleziona Coordinatore (PM) --</option>`;

  OFFICIAL_COORDINATORS.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.name;
    opt.textContent = `${c.name} (${c.reparto})`;
    if (selectedPmValue && c.name.toLowerCase() === selectedPmValue.toLowerCase()) {
      opt.selected = true;
    }
    pmSelect.appendChild(opt);
  });

  const uniquePms = [...new Set(projects.map(p => sanitizeProjectPM(p.pm)))];
  uniquePms.forEach(pmName => {
    if (!pmName) return;
    const existsInOfficial = OFFICIAL_COORDINATORS.some(c => c.name.toLowerCase() === pmName.toLowerCase());
    if (!existsInOfficial) {
      const opt = document.createElement('option');
      opt.value = pmName;
      opt.textContent = `${pmName} (PM Esterno)`;
      if (selectedPmValue && pmName.toLowerCase() === selectedPmValue.toLowerCase()) {
        opt.selected = true;
      }
      pmSelect.appendChild(opt);
    }
  });
}

function updateAllResourceRowSelects(pmName) {
  const cleanPm = sanitizeProjectPM(pmName);
  const teamResources = coordinatorResources[cleanPm] || [];
  const rows = document.querySelectorAll('#resourceRowsContainer .resource-row');

  rows.forEach(row => {
    const selectEl = row.querySelector('.resource-select');
    if (!selectEl) return;
    const currentVal = selectEl.value;

    let html = `<option value="">-- Nessuna / Da Assegnare --</option>`;
    let isMatched = false;

    if (cleanPm) {
      const pmSelected = currentVal && cleanPm.toLowerCase() === currentVal.toLowerCase() ? 'selected' : '';
      if (pmSelected) isMatched = true;
      html += `<option value="${cleanPm}" ${pmSelected}>${cleanPm} (Coordinatore - Lavoro Diretto)</option>`;
    }

    teamResources.forEach(r => {
      const rName = typeof r === 'string' ? r : r.name;
      if (cleanPm && rName.toLowerCase() === cleanPm.toLowerCase()) return;
      const rRole = typeof r === 'object' && r.role ? ` (${r.role})` : '';
      const selected = currentVal && rName.toLowerCase() === currentVal.toLowerCase() ? 'selected' : '';
      if (selected) isMatched = true;
      html += `<option value="${rName}" ${selected}>${rName}${rRole}</option>`;
    });

    const customSelected = currentVal && !isMatched && currentVal !== '' ? 'selected' : '';
    html += `<option value="__CUSTOM__" ${customSelected}>+ Inserisci Altra Risorsa...</option>`;
    selectEl.innerHTML = html;
  });
}

function addResourceRow(selectedRisorsa = '', effortVal = 10) {
  const container = document.getElementById('resourceRowsContainer');
  if (!container) return;

  const currentPm = (document.getElementById('modalPm') || {}).value || '';
  const cleanPm = sanitizeProjectPM(currentPm);
  const teamResources = coordinatorResources[cleanPm] || [];

  const row = document.createElement('div');
  row.className = 'resource-row';
  row.style.cssText = 'display:grid; grid-template-columns: 2fr 1fr auto; gap:0.5rem; align-items:center; background:rgba(255,255,255,0.02); padding:0.4rem 0.6rem; border-radius:var(--radius-sm); border:1px solid var(--border-color);';

  let optionsHtml = `<option value="">-- Nessuna / Da Assegnare --</option>`;
  let isMatched = false;

  if (cleanPm) {
    const pmSelected = selectedRisorsa && cleanPm.toLowerCase() === selectedRisorsa.toLowerCase() ? 'selected' : '';
    if (pmSelected) isMatched = true;
    optionsHtml += `<option value="${cleanPm}" ${pmSelected}>${cleanPm} (Coordinatore - Lavoro Diretto)</option>`;
  }

  teamResources.forEach(r => {
    const rName = typeof r === 'string' ? r : r.name;
    if (cleanPm && rName.toLowerCase() === cleanPm.toLowerCase()) return;
    const rRole = typeof r === 'object' && r.role ? ` (${r.role})` : '';
    const selected = selectedRisorsa && rName.toLowerCase() === selectedRisorsa.toLowerCase() ? 'selected' : '';
    if (selected) isMatched = true;
    optionsHtml += `<option value="${rName}" ${selected}>${rName}${rRole}</option>`;
  });

  const customSelected = selectedRisorsa && !isMatched && selectedRisorsa !== '' ? 'selected' : '';
  optionsHtml += `<option value="__CUSTOM__" ${customSelected}>+ Inserisci Altra Risorsa...</option>`;

  row.innerHTML = `
    <div>
      <select class="form-control resource-select" style="font-size:0.85rem;">
        ${optionsHtml}
      </select>
      <input type="text" class="form-control resource-custom-input" placeholder="Nome risorsa custom..." style="display:${selectedRisorsa && !isMatched ? 'block' : 'none'}; margin-top:0.35rem; font-size:0.85rem;" value="${selectedRisorsa && !isMatched ? selectedRisorsa : ''}">
    </div>
    <div>
      <input type="number" class="form-control resource-effort-input" min="0" max="100" value="${effortVal}" placeholder="Effort %" style="font-size:0.85rem;">
    </div>
    <div>
      <button type="button" class="btn btn-secondary btn-sm remove-resource-row-btn" style="color:var(--danger); border-color:var(--danger); padding:0.4rem 0.6rem;" title="Rimuovi risorsa">
        <i class="fa-solid fa-trash"></i>
      </button>
    </div>
  `;

  container.appendChild(row);

  const selectEl = row.querySelector('.resource-select');
  const customEl = row.querySelector('.resource-custom-input');
  const effortEl = row.querySelector('.resource-effort-input');
  const removeBtn = row.querySelector('.remove-resource-row-btn');

  selectEl.addEventListener('change', () => {
    if (selectEl.value === '__CUSTOM__') {
      customEl.style.display = 'block';
      customEl.focus();
    } else {
      customEl.style.display = 'none';
    }
  });

  effortEl.addEventListener('input', recalculateProjectTotalEffort);

  removeBtn.addEventListener('click', () => {
    if (container.children.length > 1) {
      row.remove();
      recalculateProjectTotalEffort();
    } else {
      showToast('Attenzione: lascia almeno 1 risorsa o assegnala successivamente.');
      row.remove();
      recalculateProjectTotalEffort();
    }
  });

  recalculateProjectTotalEffort();
}

function recalculateProjectTotalEffort() {
  const inputs = document.querySelectorAll('.resource-effort-input');
  let total = 0;
  inputs.forEach(input => {
    total += parseInt(input.value || '0') || 0;
  });
  const display = document.getElementById('modalTotalProjectEffortDisplay');
  if (display) {
    display.textContent = `${total}%`;
  }
}

function renderAllResourceRowsForPm(pmName, initialAllocations = []) {
  const container = document.getElementById('resourceRowsContainer');
  if (!container) return;
  container.innerHTML = '';

  if (initialAllocations.length > 0) {
    initialAllocations.forEach(alloc => {
      addResourceRow(alloc.risorsa || '', alloc.effort || 10);
    });
  } else {
    addResourceRow('', 10);
  }
}

window.openCreateProjectModal = function() {
  openAddProjectModal();
};

function openAddProjectModal() {
  document.getElementById('modalProjectTitle').textContent = "Aggiungi Progetto MP95";
  document.getElementById('modalProjectId').value = "";
  document.getElementById('modalProgetto').value = "";
  document.getElementById('modalStato').value = "In corso";
  document.getElementById('modalAvanzamento').value = "0";

  populateModalPmOptions("");
  renderAllResourceRowsForPm("", []);

  document.getElementById('modalReparto').value = "";
  document.getElementById('modalEffortPrevisto').value = "";
  document.getElementById('modalEffortResiduo').value = "";
  const todayISO = new Date().toISOString().slice(0, 10);
  const dataInizioEl = document.getElementById('modalDataInizio');
  if (dataInizioEl) dataInizioEl.value = todayISO;
  const dataUltimoAggEl = document.getElementById('modalDataUltimoAggiornamento');
  if (dataUltimoAggEl) dataUltimoAggEl.value = todayISO;
  document.getElementById('modalScadenza').value = "";
  document.getElementById('modalStatoTempistiche').value = "In linea";
  document.getElementById('modalDescrizione').value = "";
  document.getElementById('modalCriticita').value = "";
  document.getElementById('projectModal').classList.add('active');
}

window.openEditProjectModal = function(id) {
  const prj = projects.find(p => p.id === id);
  if (!prj) return;

  document.getElementById('modalProjectTitle').textContent = "Modifica Progetto MP95";
  document.getElementById('modalProjectId').value = prj.id;
  document.getElementById('modalProgetto').value = prj.progetto;
  document.getElementById('modalStato').value = prj.stato;
  document.getElementById('modalAvanzamento').value = prj.avanzamento || 0;

  populateModalPmOptions(prj.pm);

  // Render all resource allocations for this project
  let initialAllocations = [];
  if (prj.allocazioni && Array.isArray(prj.allocazioni) && prj.allocazioni.length > 0) {
    initialAllocations = prj.allocazioni;
  } else if (prj.risorsa) {
    const names = prj.risorsa.split(',').map(s => s.trim()).filter(Boolean);
    const effPerRes = names.length > 0 ? Math.round((prj.effort || 0) / names.length) : (prj.effort || 0);
    initialAllocations = names.map(n => ({ risorsa: n, effort: effPerRes }));
  }

  renderAllResourceRowsForPm(prj.pm, initialAllocations);

  document.getElementById('modalReparto').value = prj.reparto || '';
  document.getElementById('modalEffortPrevisto').value = prj.effort_previsto || '';
  document.getElementById('modalEffortResiduo').value = prj.effort_residuo || '';
  
  const startRaw = prj.data_inizio ? String(prj.data_inizio).slice(0, 10) : '';
  const dataInizioEl = document.getElementById('modalDataInizio');
  if (dataInizioEl) dataInizioEl.value = startRaw;

  const scadRaw = prj.scadenza ? String(prj.scadenza).slice(0, 10) : '';
  document.getElementById('modalScadenza').value = scadRaw;

  const todayISO = new Date().toISOString().slice(0, 10);
  const updateRaw = prj.data_ultimo_aggiornamento ? String(prj.data_ultimo_aggiornamento).slice(0, 10) : todayISO;
  const dataUltimoAggEl = document.getElementById('modalDataUltimoAggiornamento');
  if (dataUltimoAggEl) dataUltimoAggEl.value = updateRaw;

  document.getElementById('modalStatoTempistiche').value = prj.stato_tempistiche || 'In linea';
  document.getElementById('modalDescrizione').value = prj.descrizione || '';
  document.getElementById('modalCriticita').value = prj.criticita || '';

  document.getElementById('projectModal').classList.add('active');
};

function closeProjectModal() {
  document.getElementById('projectModal').classList.remove('active');
}

/* ----------------------------------------------------
   PROJECT PROGRESS HISTORY (mp95_project_history)
---------------------------------------------------- */
async function openProjectHistoryModal(projectId) {
  const modal = document.getElementById('projectHistoryModal');
  const nameEl = document.getElementById('historyModalProjectName');
  const bodyEl = document.getElementById('historyModalBody');
  if (!modal || !bodyEl) return;

  const project = projects.find(p => p.id === projectId);
  nameEl.textContent = project ? project.progetto : projectId;
  bodyEl.innerHTML = `<div style="text-align:center; padding:2rem; color:var(--text-dim);"><i class="fa-solid fa-spinner fa-spin"></i> Caricamento storico...</div>`;
  modal.classList.add('active');

  try {
    const res = await fetch(`/api/projects/${encodeURIComponent(projectId)}/history`);
    const rows = res.ok ? await res.json() : [];
    renderProjectHistory(bodyEl, rows);
  } catch (err) {
    bodyEl.innerHTML = `<div style="text-align:center; padding:2rem; color:var(--danger);">Impossibile caricare lo storico dal DB Neon.</div>`;
  }
}

function closeProjectHistoryModal() {
  const modal = document.getElementById('projectHistoryModal');
  if (modal) modal.classList.remove('active');
}

function renderProjectHistory(container, rows) {
  if (!rows || rows.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding:2rem; color:var(--text-dim); font-style:italic;">Nessuno storico registrato ancora per questo progetto.<br>Verrà popolato automaticamente al prossimo aggiornamento di stato/avanzamento/effort.</div>`;
    return;
  }

  const chartHtml = rows.length > 1 ? buildAvanzamentoSparkline(rows) : '';

  const listHtml = rows.slice().reverse().map(r => {
    const avPct = parseInt(r.avanzamento) || 0;
    const avClass = getAvanzamentoClass(avPct);
    const badgeClass = getBadgeClass(r.stato || 'In corso');
    const dt = new Date(r.recorded_at);
    const dateLabel = dt.toLocaleDateString('it-IT', { day: '2-digit', month: 'short', year: 'numeric' }) +
      ' · ' + dt.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
    return `
      <div class="pm-project-item" style="flex-direction:column; align-items:stretch; gap:0.45rem;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:0.78rem; color:var(--text-dim);"><i class="fa-solid fa-calendar-day"></i> ${dateLabel}</span>
          <span class="badge ${badgeClass}" style="font-size:0.7rem;">${r.stato || '—'}</span>
        </div>
        <div class="avanzamento-cell">
          <div class="avanzamento-bar-bg">
            <div class="avanzamento-bar-fill ${avClass}" style="width:${avPct}%;"></div>
          </div>
          <span class="avanzamento-label">${avPct}%</span>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    ${chartHtml}
    <div style="display:flex; flex-direction:column; gap:0.5rem; margin-top:${chartHtml ? '1rem' : '0'};">
      ${listHtml}
    </div>
  `;
}

function buildAvanzamentoSparkline(rows) {
  const width = 720, height = 140, padding = 24;
  const points = rows.map(r => Math.max(0, Math.min(100, parseInt(r.avanzamento) || 0)));
  const stepX = points.length > 1 ? (width - padding * 2) / (points.length - 1) : 0;

  const coords = points.map((v, i) => {
    const x = padding + i * stepX;
    const y = height - padding - (v / 100) * (height - padding * 2);
    return [x, y];
  });

  const pathD = coords.map((c, i) => (i === 0 ? 'M' : 'L') + c[0].toFixed(1) + ',' + c[1].toFixed(1)).join(' ');
  const lastX = coords[coords.length - 1][0].toFixed(1);
  const firstX = coords[0][0].toFixed(1);
  const areaD = `${pathD} L${lastX},${height - padding} L${firstX},${height - padding} Z`;

  const dots = coords.map((c, i) =>
    `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="3.5" fill="var(--mp95-blue)" stroke="var(--bg-card)" stroke-width="1.5"><title>${points[i]}%</title></circle>`
  ).join('');

  return `
    <div style="background:rgba(255,255,255,0.03); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:0.75rem;">
      <div style="font-size:0.8rem; font-weight:700; color:var(--text-muted); margin-bottom:0.5rem;">
        <i class="fa-solid fa-chart-line" style="color:var(--mp95-blue);"></i> Andamento Avanzamento (%)
      </div>
      <svg viewBox="0 0 ${width} ${height}" style="width:100%; height:auto; display:block;">
        <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="var(--border-color)" stroke-width="1"/>
        <path d="${areaD}" fill="var(--mp95-blue)" fill-opacity="0.08" stroke="none"/>
        <path d="${pathD}" fill="none" stroke="var(--mp95-blue)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
        ${dots}
      </svg>
    </div>
  `;
}

async function handleSaveProject(e) {
  e.preventDefault();
  const id = document.getElementById('modalProjectId').value;
  const progetto = document.getElementById('modalProgetto').value.trim();
  const stato = document.getElementById('modalStato').value;
  const pm = document.getElementById('modalPm').value.trim();
  const reparto = document.getElementById('modalReparto').value || null;
  const descrizione = document.getElementById('modalDescrizione').value.trim() || null;
  const effort_previsto = parseFloat(document.getElementById('modalEffortPrevisto').value) || 0;
  const effort_residuo = parseFloat(document.getElementById('modalEffortResiduo').value) || 0;
  const avanzamento = parseInt(document.getElementById('modalAvanzamento').value) || 0;
  const dataInizioEl = document.getElementById('modalDataInizio');
  const data_inizio = dataInizioEl ? dataInizioEl.value || null : null;
  const scadenza = document.getElementById('modalScadenza').value || null;

  const dataUltimoAggEl = document.getElementById('modalDataUltimoAggiornamento');
  const todayISO = new Date().toISOString().slice(0, 10);
  const data_ultimo_aggiornamento = (dataUltimoAggEl && dataUltimoAggEl.value) ? dataUltimoAggEl.value : todayISO;

  const stato_tempistiche = document.getElementById('modalStatoTempistiche').value || 'In linea';
  const criticita = document.getElementById('modalCriticita').value.trim() || null;

  // Extract allocations from dynamic rows
  const rowEls = document.querySelectorAll('#resourceRowsContainer .resource-row');
  const allocations = [];
  rowEls.forEach(row => {
    const sel = row.querySelector('.resource-select');
    const cust = row.querySelector('.resource-custom-input');
    const eff = row.querySelector('.resource-effort-input');

    let rName = sel ? sel.value : '';
    if (rName === '__CUSTOM__' && cust) {
      rName = cust.value.trim();
    }
    const rEffort = parseInt(eff ? eff.value : '0') || 0;
    if (rName) {
      allocations.push({ risorsa: rName, effort: rEffort });
    }
  });

  const totalEffort = allocations.reduce((sum, a) => sum + (a.effort || 0), 0);
  const resourceNames = allocations.map(a => a.risorsa).join(', ') || null;

  let maxIdNum = 0;
  projects.forEach(p => {
    const match = (p.id || '').match(/^PRJ-(\d+)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (num > maxIdNum) maxIdNum = num;
    }
  });

  let savedPrj = null;

  if (id) {
    // Editing an existing project row: update single project entry in place
    const existingIndex = projects.findIndex(p => p.id === id);
    if (existingIndex >= 0) {
      const targetPrj = projects[existingIndex];
      const finalDesc = (descrizione !== null) ? descrizione : targetPrj.descrizione;
      const finalCrit = (criticita !== null) ? criticita : targetPrj.criticita;

      savedPrj = {
        ...targetPrj,
        progetto,
        stato,
        pm,
        effort: totalEffort,
        risorsa: resourceNames,
        allocazioni: allocations,
        reparto,
        descrizione: finalDesc,
        effort_previsto,
        effort_residuo,
        avanzamento,
        data_inizio,
        scadenza,
        data_ultimo_aggiornamento,
        stato_tempistiche,
        criticita: finalCrit,
        updated_at: new Date().toISOString()
      };
      const diffChanges = computeProjectDiffChanges(targetPrj, savedPrj);
      recordLocalAreaUpdate({
        pm: savedPrj.pm,
        reparto: savedPrj.reparto,
        project_id: savedPrj.id,
        progetto: savedPrj.progetto,
        operation: 'UPDATE',
        changes: diffChanges
      });
      projects[existingIndex] = savedPrj;
    }
  } else {
    // Creating a brand new single project
    maxIdNum++;
    const newId = `PRJ-${String(maxIdNum).padStart(3, '0')}`;
    savedPrj = {
      id: newId,
      progetto,
      stato,
      pm,
      effort: totalEffort,
      risorsa: resourceNames,
      allocazioni: allocations,
      reparto,
      descrizione,
      effort_previsto,
      effort_residuo,
      avanzamento,
      data_inizio,
      scadenza,
      data_ultimo_aggiornamento,
      stato_tempistiche,
      criticita,
      updated_at: new Date().toISOString()
    };
    recordLocalAreaUpdate({
      pm: savedPrj.pm,
      reparto: savedPrj.reparto,
      project_id: savedPrj.id,
      progetto: savedPrj.progetto,
      operation: 'INSERT',
      changes: computeProjectDiffChanges(null, savedPrj)
    });
    projects.push(savedPrj);
  }

  if (savedPrj) {
    try {
      await fetch('/api/projects/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify([savedPrj])
      });
    } catch (err) { console.log("Saved local."); }
  }

  // Sync resource back to coordinatorResources
  allocations.forEach(alloc => {
    if (alloc.risorsa && pm) {
      if (!coordinatorResources[pm]) {
        coordinatorResources[pm] = [];
      }
      const existingRes = coordinatorResources[pm].find(r => (typeof r === 'string' ? r : r.name).toLowerCase() === alloc.risorsa.toLowerCase());
      if (existingRes) {
        if (typeof existingRes === 'object') {
          if (!existingRes.projects) existingRes.projects = [];
          if (!existingRes.projects.includes(progetto)) existingRes.projects.push(progetto);
        }
      } else {
        coordinatorResources[pm].push({
          name: alloc.risorsa,
          role: 'Specialista IT',
          projects: [progetto]
        });
      }
    }
  });

  saveState();
  closeProjectModal();
  showToast(`Progetto "${progetto}" salvato con successo!`);
}

window.deleteProject = async function(id) {
  if (confirm('Sei sicuro di voler eliminare questo progetto?')) {
    const targetPrj = projects.find(p => p.id === id);
    if (targetPrj) {
      recordLocalAreaUpdate({
        pm: targetPrj.pm,
        reparto: targetPrj.reparto,
        project_id: targetPrj.id,
        progetto: targetPrj.progetto,
        operation: 'DELETE',
        changes: ['Attività/progetto eliminato dall\'area']
      });
    }
    projects = projects.filter(p => p.id !== id);
    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    } catch (e) { console.log("Deleted local."); }
    saveState();
    showToast('Progetto eliminato dal DB Neon.');
  }
};

/* ----------------------------------------------------

   TOAST NOTIFICATION
---------------------------------------------------- */
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--success);"></i> ${message}`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
