// ============================================================================
// MEDARENA RPG — LÓGICA PRINCIPAL, COMBATE SINCRONIZADO, ARSENAL E ÁUDIO
// ============================================================================

(function () {
  const PROFILE_KEY = "medarena_profile_v1"; // Chave legada (migrada automaticamente)
  const PROFILES_DB_KEY = "medarena_profiles_db_v1";
  const LAST_PROFILE_KEY = "medarena_last_profile_id";
  const SESSION_PROFILE_KEY = "medarena_session_profile_id";

  // -------------------- SINTETIZADOR DE EFEITOS SONOROS (WEB AUDIO) --------------------
  class SfxEngine {
    constructor() {
      this.enabled = true;
      this.ctx = null;
    }

    _ensure() {
      if (!this.enabled) return false;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return !!this.ctx;
    }

    tone(freq, dur = 0.12, type = "triangle", vol = 0.12, delay = 0) {
      if (!this._ensure()) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur);
    }

    click() { this.tone(520, 0.06, "sine", 0.08); }
    equip() {
      this.tone(440, 0.09, "triangle", 0.12, 0);
      this.tone(660, 0.14, "triangle", 0.14, 0.07);
    }
    hit() {
      this.tone(180, 0.15, "sawtooth", 0.16, 0);
      this.tone(110, 0.22, "square", 0.14, 0.05);
    }
    crit() {
      this.tone(320, 0.1, "sawtooth", 0.18, 0);
      this.tone(640, 0.16, "triangle", 0.2, 0.06);
      this.tone(880, 0.25, "sine", 0.18, 0.12);
    }
    selfHurt() {
      this.tone(150, 0.22, "sawtooth", 0.15, 0);
      this.tone(95, 0.28, "sawtooth", 0.14, 0.08);
    }
    victory() {
      [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.24, "triangle", 0.15, i * 0.11));
    }
    defeat() {
      [392, 349, 311, 261].forEach((f, i) => this.tone(f, 0.28, "sawtooth", 0.11, i * 0.14));
    }
  }

  const sfx = new SfxEngine();
  const net = new window.ArenaNetwork();

  // -------------------- BANCO MULTI-PERFIS & AUTO-SAVE INDIVIDUAL --------------------
  function generateProfileId() {
    return "hero_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
  }

  function getDefaultProfile(overrides = {}) {
    const safeXp = Number(overrides.xp) || 0;
    const rawEquipped = {
      weapon: "w_rusty_scalpel",
      armor: "a_linen_coat",
      relic: "r_nightshift_charm",
      ...(overrides.equipped || {})
    };
    return {
      id: overrides.id || generateProfileId(),
      name: overrides.name || "Dr. Arcano",
      classId: overrides.classId || "mage",
      xp: safeXp,
      wins: Number(overrides.wins) || 0,
      losses: Number(overrides.losses) || 0,
      equipped: window.sanitizeEquippedForXp
        ? window.sanitizeEquippedForXp(rawEquipped, safeXp)
        : rawEquipped,
      history: Array.isArray(overrides.history) ? overrides.history : [],
      sfx: overrides.sfx !== false,
      updatedAt: overrides.updatedAt || Date.now()
    };
  }

  function loadAllProfiles() {
    try {
      const rawDb = localStorage.getItem(PROFILES_DB_KEY);
      if (rawDb) {
        const arr = JSON.parse(rawDb);
        if (Array.isArray(arr) && arr.length > 0) {
          return arr.map(p => getDefaultProfile(p));
        }
      }
      // Migração automática do perfil único anterior, se existir
      const legacyRaw = localStorage.getItem(PROFILE_KEY);
      if (legacyRaw) {
        const legacy = getDefaultProfile(JSON.parse(legacyRaw));
        localStorage.setItem(PROFILES_DB_KEY, JSON.stringify([legacy]));
        localStorage.setItem(LAST_PROFILE_KEY, legacy.id);
        return [legacy];
      }
    } catch (e) {
      console.warn("Erro ao ler banco de perfis:", e);
    }
    const initial = getDefaultProfile();
    localStorage.setItem(PROFILES_DB_KEY, JSON.stringify([initial]));
    localStorage.setItem(LAST_PROFILE_KEY, initial.id);
    return [initial];
  }

  function saveAllProfiles(list) {
    localStorage.setItem(PROFILES_DB_KEY, JSON.stringify(list));
  }

  function loadProfileById(targetId) {
    const all = loadAllProfiles();
    const found = all.find(p => p.id === targetId) || all[0];
    return found;
  }

  function initActiveProfile() {
    const all = loadAllProfiles();
    const sessId = sessionStorage.getItem(SESSION_PROFILE_KEY);
    const lastId = localStorage.getItem(LAST_PROFILE_KEY);
    const chosen = all.find(p => p.id === sessId) || all.find(p => p.id === lastId) || all[0];
    sessionStorage.setItem(SESSION_PROFILE_KEY, chosen.id);
    localStorage.setItem(LAST_PROFILE_KEY, chosen.id);
    return chosen;
  }

  let profile = initActiveProfile();
  sfx.enabled = profile.sfx !== false;

  function pulseAutosaveBadge() {
    const badge = document.getElementById("lblAutosaveStatus");
    if (!badge) return;
    const now = new Date();
    const hhmm = now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    badge.textContent = `✓ Salvo (${hhmm})`;
  }

  function saveProfile() {
    try {
      const all = loadAllProfiles();
      profile.updatedAt = Date.now();
      const idx = all.findIndex(p => p.id === profile.id);
      if (idx >= 0) {
        all[idx] = getDefaultProfile(profile);
      } else {
        all.push(getDefaultProfile(profile));
      }
      saveAllProfiles(all);
      sessionStorage.setItem(SESSION_PROFILE_KEY, profile.id);
      localStorage.setItem(LAST_PROFILE_KEY, profile.id);
      pulseAutosaveBadge();
    } catch (e) {
      console.warn("Erro ao salvar perfil:", e);
    }
  }

  function switchActiveProfile(profileId) {
    const target = loadProfileById(profileId);
    if (!target) return;
    profile = target;
    sfx.enabled = profile.sfx !== false;
    sessionStorage.setItem(SESSION_PROFILE_KEY, profile.id);
    localStorage.setItem(LAST_PROFILE_KEY, profile.id);
    refreshAllUI();
  }

  function createNewPlayerProfile(name, classId) {
    const cleanName = (name || "").trim() || "Novo Residente";
    const newProf = getDefaultProfile({
      id: generateProfileId(),
      name: cleanName,
      classId: classId || "mage",
      xp: 0
    });
    const all = loadAllProfiles();
    all.push(newProf);
    saveAllProfiles(all);
    switchActiveProfile(newProf.id);
    return newProf;
  }

  function deletePlayerProfile(profileId) {
    const all = loadAllProfiles();
    if (all.length <= 1) {
      showToast("⚠️ É necessário manter pelo menos 1 jogador salvo.");
      return;
    }
    const target = all.find(p => p.id === profileId);
    const remaining = all.filter(p => p.id !== profileId);
    saveAllProfiles(remaining);
    if (profile.id === profileId) {
      switchActiveProfile(remaining[0].id);
    } else {
      refreshAllUI();
    }
    if (target) showToast(`Perfil "${target.name}" removido.`);
  }

  // Exportação e Importação de Save (Arquivo .json e Código Rúnico Base64)
  function encodeProfileToCode(prof) {
    const minPayload = {
      id: prof.id,
      name: prof.name,
      classId: prof.classId,
      xp: prof.xp,
      wins: prof.wins,
      losses: prof.losses,
      equipped: prof.equipped,
      history: (prof.history || []).slice(0, 15)
    };
    const jsonStr = JSON.stringify(minPayload);
    const b64 = btoa(unescape(encodeURIComponent(jsonStr)));
    return "MEDSAVE:" + b64;
  }

  function decodeCodeToProfile(codeStr) {
    const trimmed = (codeStr || "").trim();
    const rawB64 = trimmed.startsWith("MEDSAVE:") ? trimmed.slice(8) : trimmed;
    const jsonStr = decodeURIComponent(escape(atob(rawB64)));
    return JSON.parse(jsonStr);
  }

  function importSaveData(parsed) {
    if (!parsed || typeof parsed !== "object") {
      throw new Error("Formato de save inválido.");
    }
    const all = loadAllProfiles();
    let lastImportedId = profile.id;
    let count = 0;

    const upsertOne = (rawP) => {
      if (!rawP || !rawP.name) return;
      const clean = getDefaultProfile(rawP);
      const existingIdx = all.findIndex(p => p.id === clean.id);
      if (existingIdx >= 0) {
        all[existingIdx] = clean;
      } else {
        all.push(clean);
      }
      lastImportedId = clean.id;
      count++;
    };

    if (parsed.type === "medarena_full_backup" && Array.isArray(parsed.profiles)) {
      parsed.profiles.forEach(upsertOne);
      if (Array.isArray(parsed.customQuestions) && parsed.customQuestions.length > 0) {
        window.importQuestionsArray(parsed.customQuestions);
      }
    } else if (parsed.type === "medarena_single_save" && parsed.profile) {
      upsertOne(parsed.profile);
    } else if (Array.isArray(parsed)) {
      parsed.forEach(upsertOne);
    } else if (parsed.name && typeof parsed.xp !== "undefined") {
      upsertOne(parsed);
    } else {
      throw new Error("Arquivo não reconhecido como Save do MedArena RPG.");
    }

    saveAllProfiles(all);
    switchActiveProfile(lastImportedId);
    return count;
  }

  // -------------------- ESTADO DA PARTIDA ATUAL --------------------
  let activeSlotFilter = "ALL";
  let lobbyGuestFighter = null;
  let lobbyHostFighter = null;
  let lobbyConfig = { area: "TODAS", count: 8, timer: 45 };

  let match = null; // Estado ativo da batalha
  let timerInterval = null;
  let botTimeout = null;

  // -------------------- HELPERS DE UI --------------------
  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const container = $("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3600);
  }

  function buildFighterSnapshot() {
    const stats = window.computePlayerStats(profile);
    return {
      name: profile.name || "Dr. Arcano",
      classId: profile.classId,
      xp: profile.xp,
      equipped: { ...profile.equipped },
      stats
    };
  }

  function renderEquippedIconsHtml(equippedObj) {
    return ["weapon", "armor", "relic"].map(slot => {
      const id = equippedObj && equippedObj[slot];
      const item = window.RPG_DATA.items.find(i => i.id === id);
      if (!item) return "";
      return `<span class="c-item-chip" title="${item.name}: ${item.desc}">${item.icon} ${item.name.split(" ")[0]}</span>`;
    }).join("");
  }

  // -------------------- RENDERIZAÇÃO DO HUD E LOBBY --------------------
  function refreshAllUI() {
    const stats = window.computePlayerStats(profile);
    const lvl = window.getLevelInfo(profile.xp);

    // Garante que equipamentos ativos respeitam o nível atual
    profile.equipped = window.sanitizeEquippedForXp(profile.equipped, profile.xp);

    // Topbar HUD
    $("hudAvatar").src = stats.classInfo.avatar;
    $("hudName").textContent = profile.name;
    $("hudLevel").textContent = "Nv. " + lvl.level;
    $("hudRank").textContent = lvl.rank;
    $("hudXpFill").style.width = lvl.progress + "%";
    $("hudXpText").textContent = lvl.nextXp
      ? `${lvl.xpIntoLevel} / ${lvl.xpNeededForNext} XP`
      : `NÍVEL MÁX (20)`;
    $("btnToggleSfx").textContent = sfx.enabled ? "🔊" : "🔇";

    // Lobby Fighter Preview
    $("lobbyPortrait").src = stats.classInfo.avatar;
    $("lobbyClassPill").textContent = `${stats.classInfo.icon} ${stats.classInfo.name}`;
    if (document.activeElement !== $("inputQuickName")) {
      $("inputQuickName").value = profile.name;
    }

    $("lobbyStatsGrid").innerHTML = `
      <div class="stat-chip"><span>❤️ Vida Máx</span><strong>${stats.maxHp}</strong></div>
      <div class="stat-chip"><span>⚔️ Ataque</span><strong>${stats.atk}</strong></div>
      <div class="stat-chip"><span>🛡️ Defesa</span><strong>${stats.def}</strong></div>
      <div class="stat-chip"><span>💥 Crítico</span><strong>${Math.round(stats.crit * 100)}%</strong></div>
      <div class="stat-chip"><span>⚡ Bônus Veloz</span><strong>+${stats.speedBonus}</strong></div>
      <div class="stat-chip"><span>🩸 Vamp/Cura</span><strong>${Math.round(stats.lifesteal * 100)}%</strong></div>
    `;

    $("lobbyEquippedStrip").innerHTML = ["weapon", "armor", "relic"].map(slot => {
      const item = window.RPG_DATA.items.find(i => i.id === profile.equipped[slot]);
      const slotMeta = window.RPG_DATA.slots[slot];
      return `
        <div class="mini-eq-item">
          <span>${item ? item.icon : slotMeta.icon}</span>
          <div>
            <strong>${item ? item.name : "Nenhum"}</strong>
          </div>
        </div>
      `;
    }).join("");

    renderProfilesUI();
    renderArsenal();
    renderGrimoire();
    renderChronicles();
  }

  // -------------------- SELETOR RÁPIDO DE PERFIS & MODAL SALÃO DE HERÓIS --------------------
  function renderProfilesUI() {
    const all = loadAllProfiles();
    // Ordena por XP decrescente para o ranking, mantendo seleção clara
    const sorted = [...all].sort((a, b) => b.xp - a.xp);

    const selQuick = $("selQuickProfile");
    if (selQuick) {
      selQuick.innerHTML = sorted.map(p => {
        const st = window.computePlayerStats(p);
        const selectedAttr = p.id === profile.id ? "selected" : "";
        return `<option value="${p.id}" ${selectedAttr}>${st.classInfo.icon} ${p.name} — Nv.${st.level} (${p.xp} XP)</option>`;
      }).join("");
    }

    const selNewCls = $("selNewProfileClass");
    if (selNewCls && selNewCls.options.length === 0) {
      selNewCls.innerHTML = window.RPG_DATA.classes.map(c =>
        `<option value="${c.id}">${c.icon} ${c.name} (${c.specialtyBonus})</option>`
      ).join("");
    }

    const listEl = $("savedProfilesList");
    if (listEl) {
      const medals = ["🥇", "🥈", "🥉"];
      listEl.innerHTML = sorted.map((p, idx) => {
        const st = window.computePlayerStats(p);
        const isCurrent = p.id === profile.id;
        const rankLabel = medals[idx] || `#${idx + 1}`;
        return `
          <div class="saved-profile-row ${isCurrent ? "active-profile" : ""}">
            <div class="spr-left">
              <span class="spr-rank">${rankLabel}</span>
              <img src="${st.classInfo.avatar}" alt="${p.name}" class="spr-avatar" />
              <div class="spr-info">
                <strong>${p.name} ${isCurrent ? '<span class="tier-tag easy" style="margin-left:6px;">Ativo</span>' : ""}</strong>
                <small>${st.classInfo.icon} ${st.classInfo.name} • Nv. ${st.level} (${p.xp} XP) • ${p.wins}V / ${p.losses}D</small>
              </div>
            </div>
            <div class="spr-actions">
              ${isCurrent
                ? `<button type="button" class="btn-ghost-sm" disabled style="opacity:0.7;">Jogando</button>`
                : `<button type="button" class="btn-gold btn-select-prof" data-pid="${p.id}" style="padding:6px 12px; font-size:0.8rem;">Selecionar</button>`
              }
              <button type="button" class="btn-outline btn-delete-prof" data-pid="${p.id}" title="Excluir jogador" style="padding:6px 10px; font-size:0.8rem; color:#fda4af;">🗑️</button>
            </div>
          </div>
        `;
      }).join("");

      listEl.querySelectorAll(".btn-select-prof").forEach(btn => {
        btn.addEventListener("click", () => {
          sfx.equip();
          switchActiveProfile(btn.dataset.pid);
          showToast(`🎮 Jogando agora como ${profile.name}!`);
        });
      });

      listEl.querySelectorAll(".btn-delete-prof").forEach(btn => {
        btn.addEventListener("click", () => {
          const target = loadAllProfiles().find(p => p.id === btn.dataset.pid);
          if (!target) return;
          if (!confirm(`Deseja remover o perfil de "${target.name}" (${target.xp} XP)?`)) return;
          deletePlayerProfile(target.id);
        });
      });
    }
  }

  // -------------------- ABA 2: HERÓI & ARSENAL --------------------
  function formatItemBonuses(stats) {
    const pills = [];
    if (stats.atk) pills.push(`+${stats.atk} ATQ`);
    if (stats.hp) pills.push(`+${stats.hp} HP`);
    if (stats.def) pills.push(`+${stats.def} DEF`);
    if (stats.crit) pills.push(`+${Math.round(stats.crit * 100)}% Crítico`);
    if (stats.speedBonus) pills.push(`+${stats.speedBonus} Dano Veloz`);
    if (stats.lifesteal) pills.push(`${Math.round(stats.lifesteal * 100)}% Roubo de Vida`);
    if (stats.selfDmgRed) pills.push(`-${Math.round(stats.selfDmgRed * 100)}% Autodano`);
    if (stats.xpMult) pills.push(`+${Math.round(stats.xpMult * 100)}% XP`);
    return pills.map(p => `<span class="bonus-pill">${p}</span>`).join("");
  }

  function renderArsenal() {
    const stats = window.computePlayerStats(profile);
    const lvl = window.getLevelInfo(profile.xp);
    const nextItem = window.getNextItemUnlock(lvl.level);
    $("arsenalXpBadge").textContent = `Nível ${lvl.level} • ${profile.xp} XP Total`;

    // Banner de Jornada de Nível & Próxima Recompensa
    const bannerEl = $("levelProgressionBanner");
    if (bannerEl) {
      const xpSummary = lvl.nextXp
        ? `${lvl.xpIntoLevel} / ${lvl.xpNeededForNext} XP neste nível (faltam ${lvl.xpRemaining} XP para o Nível ${lvl.nextLevel})`
        : `Nível Máximo 20 alcançado! (${profile.xp} XP Total)`;
      const nextUnlockText = nextItem
        ? `🎯 Próximo Desbloqueio no <strong>Nível ${nextItem.reqLevel}</strong>: ${nextItem.icon} ${nextItem.name}`
        : `👑 Todas as 18 relíquias do jogo já foram desbloqueadas!`;

      bannerEl.innerHTML = `
        <div class="lpb-top">
          <span class="lpb-rank-title">⭐ Nível ${lvl.level} / 20 — ${lvl.rank}</span>
          <span class="lpb-xp-nums">${xpSummary}</span>
        </div>
        <div class="lpb-bar-outer">
          <div class="lpb-bar-fill" style="width: ${lvl.progress}%"></div>
        </div>
        <div class="lpb-bottom">
          <span>Cada nível concede bônus permanentes de +HP, +ATQ e +DEF</span>
          <span class="lpb-next-item">${nextUnlockText}</span>
        </div>
      `;
    }

    // Lista de Classes
    $("classesList").innerHTML = window.RPG_DATA.classes.map(cls => {
      const sel = cls.id === profile.classId ? "selected" : "";
      return `
        <div class="class-card ${sel}" data-class-id="${cls.id}">
          <img src="${cls.avatar}" alt="${cls.name}" />
          <div class="class-card-body">
            <h4>${cls.icon} ${cls.name}</h4>
            <p><strong>Afinidade:</strong> ${cls.specialtyBonus}</p>
            <p>${cls.passiveDesc}</p>
          </div>
        </div>
      `;
    }).join("");

    document.querySelectorAll(".class-card").forEach(card => {
      card.addEventListener("click", () => {
        profile.classId = card.dataset.classId;
        sfx.equip();
        saveProfile();
        refreshAllUI();
      });
    });

    // Atributos completos
    $("arsenalFullStats").innerHTML = `
      <h4 style="font-family: var(--font-rpg); color: var(--gold-bright); margin-bottom: 8px;">
        📊 Atributos Finais de Combate
      </h4>
      <div class="stats-mini-grid" style="margin-bottom: 6px;">
        <div class="stat-chip"><span>❤️ HP Total</span><strong>${stats.maxHp}</strong></div>
        <div class="stat-chip"><span>⚔️ Poder ATQ</span><strong>${stats.atk}</strong></div>
        <div class="stat-chip"><span>🛡️ Defesa</span><strong>${stats.def}</strong></div>
        <div class="stat-chip"><span>💥 Crítico</span><strong>${Math.round(stats.crit * 100)}%</strong></div>
        <div class="stat-chip"><span>🛡️ Red. Erro</span><strong>${Math.round(stats.selfDmgRed * 100)}%</strong></div>
        <div class="stat-chip"><span>✨ Bônus XP</span><strong>${Math.round(stats.xpMult * 100)}%</strong></div>
      </div>
      <p class="muted-note">Especialidade bônus (+15% ATQ): <strong style="color:#fff">${stats.classInfo.specialtyBonus}</strong></p>
    `;

    // Barra dos 3 Slots Ativos
    $("activeLoadoutBar").innerHTML = ["weapon", "armor", "relic"].map(slotKey => {
      const slotInfo = window.RPG_DATA.slots[slotKey];
      const eqItem = window.RPG_DATA.items.find(i => i.id === profile.equipped[slotKey]);
      return `
        <div class="loadout-slot-box">
          <div class="loadout-icon">${eqItem ? eqItem.icon : slotInfo.icon}</div>
          <div class="loadout-meta">
            <small>${slotInfo.label}</small>
            <strong>${eqItem ? eqItem.name : "Vazio"}</strong>
          </div>
        </div>
      `;
    }).join("");

    // Catálogo de Itens filtrados
    // Ordena catálogo por Nível exigido (reqLevel) para visualizar claramente a escada de progressão
    const items = window.RPG_DATA.items
      .filter(it => (activeSlotFilter === "ALL" ? true : it.slot === activeSlotFilter))
      .sort((a, b) => a.reqLevel - b.reqLevel);

    $("itemsCatalogGrid").innerHTML = items.map(item => {
      const unlocked = lvl.level >= item.reqLevel;
      const isEquipped = profile.equipped[item.slot] === item.id;
      const slotLabel = window.RPG_DATA.slots[item.slot].label;
      const missingLvls = Math.max(0, item.reqLevel - lvl.level);

      let actionBtn = "";
      if (isEquipped) {
        actionBtn = `<span class="tier-tag easy">✓ Equipado</span>`;
      } else if (unlocked) {
        actionBtn = `<button class="btn-gold btn-equip-item" data-item-id="${item.id}" style="padding:6px 14px; font-size:0.8rem;">Equipar</button>`;
      } else {
        actionBtn = `<span class="muted-note">🔒 Falta${missingLvls > 1 ? "m" : ""} ${missingLvls} níve${missingLvls > 1 ? "is" : "l"}</span>`;
      }

      return `
        <div class="item-card rarity-${item.rarity} ${isEquipped ? "equipped" : ""} ${!unlocked ? "locked" : ""}">
          <div>
            <div class="item-top">
              <div class="item-emoji">${item.icon}</div>
              <div class="item-title-box">
                <span class="rarity-tag ${item.rarity}">${item.rarity} • ${slotLabel}</span>
                <h4>${item.name}</h4>
              </div>
            </div>
            <p class="item-desc" style="margin: 8px 0;">${item.desc}</p>
            <div class="item-bonuses">${formatItemBonuses(item.stats)}</div>
          </div>
          <div class="item-footer">
            <span class="req-xp-label">${item.reqLevel <= 1 ? "Nível 1 (Inicial)" : `Requer Nível ${item.reqLevel}`}</span>
            ${actionBtn}
          </div>
        </div>
      `;
    }).join("");

    document.querySelectorAll(".btn-equip-item").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = window.RPG_DATA.items.find(i => i.id === btn.dataset.itemId);
        const curLvl = window.getLevelInfo(profile.xp).level;
        if (!item || curLvl < item.reqLevel) return;
        profile.equipped[item.slot] = item.id;
        sfx.equip();
        saveProfile();
        refreshAllUI();
        showToast(`${item.icon} ${item.name} equipado com sucesso!`);
      });
    });
  }

  // -------------------- FILTRAGEM UNIFICADA POR FRENTE OU ESPECIALIDADE --------------------
  function filterQuestionsBySelection(list, filterVal) {
    if (!filterVal || filterVal === "TODAS") return [...list];
    if (filterVal.startsWith("CAT:")) {
      const cat = filterVal.slice(4);
      return list.filter(q => q.category === cat);
    }
    if (filterVal.startsWith("AREA:")) {
      const ar = filterVal.slice(5);
      return list.filter(q => q.area === ar);
    }
    return list.filter(q => q.area === filterVal || q.category === filterVal);
  }

  // -------------------- ABA 3: GRIMÓRIO DE QUESTÕES --------------------
  function renderGrimoire() {
    const allQ = window.getQuestionBank();
    $("lblTotalQuestions").textContent = allQ.length;
    const filterVal = $("filterBankArea").value;
    const filtered = filterQuestionsBySelection(allQ, filterVal);
    const letters = ["A", "B", "C", "D"];

    $("questionBankList").innerHTML = filtered.map(q => `
      <div class="q-bank-item">
        <div class="q-bank-top">
          <span style="color: var(--gold-bright); font-weight:700;">[${q.category || "Módulo"}] ${q.topic || q.area} • <small style="color:var(--text-muted)">${q.area} | ${q.banca}</small></span>
          ${q.isCustom ? `<button class="btn-ghost-sm btn-del-q" data-qid="${q.id}" style="color:#fda4af; border-color:rgba(225,29,72,0.4);">Excluir</button>` : `<span class="muted-note">${q.difficulty}</span>`}
        </div>
        <p class="q-bank-stem">${q.stem}</p>
        <div class="q-bank-ans">✓ Gabarito (${letters[q.correct]}): ${q.options[q.correct]}</div>
      </div>
    `).join("");

    document.querySelectorAll(".btn-del-q").forEach(btn => {
      btn.addEventListener("click", () => {
        window.deleteCustomQuestion(btn.dataset.qid);
        refreshAllUI();
        showToast("Questão removida do grimório.");
      });
    });
  }

  // -------------------- ABA 4: CRÔNICAS --------------------
  function renderChronicles() {
    const total = profile.wins + profile.losses;
    const wr = total > 0 ? Math.round((profile.wins / total) * 100) : 0;
    $("chroniclesSummary").innerHTML = `
      <div class="counter-box"><strong>${profile.wins}</strong><span>Vitórias</span></div>
      <div class="counter-box"><strong>${profile.losses}</strong><span>Derrotas</span></div>
      <div class="counter-box"><strong>${wr}%</strong><span>Aproveitamento</span></div>
    `;

    if (!profile.history || profile.history.length === 0) {
      $("matchHistoryList").innerHTML = `<p class="muted-note">Nenhuma batalha registrada ainda. Entre na Arena para fazer história!</p>`;
      return;
    }

    $("matchHistoryList").innerHTML = profile.history.slice(0, 20).map(h => `
      <div class="history-row ${h.won ? "win" : "loss"}">
        <div>
          <strong>${h.won ? "🏆 Vitória" : "💀 Derrota"} vs ${h.opponent}</strong>
          <div class="muted-note">${h.mode} • Acertos: ${h.correct}/${h.total} • ${h.date}</div>
        </div>
        <strong style="color: var(--gold-bright);">+${h.xpEarned} XP</strong>
      </div>
    `).join("");
  }

  // -------------------- SELEÇÃO DE PROVA --------------------
  function pickExamQuestions(filterVal, count) {
    const bank = window.getQuestionBank();
    let pool = filterQuestionsBySelection(bank, filterVal);
    if (pool.length === 0) pool = [...bank];

    // Embaralha Fisher-Yates
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    // Se pedir mais questões que o pool da área específica, completa ciclicamente
    const selected = [];
    for (let i = 0; i < count; i++) {
      selected.push(pool[i % pool.length]);
    }
    return selected;
  }

  // -------------------- MOTOR DE COMBATE & CÁLCULO DE DANO --------------------
  function calculateFighterTurn(attacker, defender, question, answerObj, roundSeconds) {
    const isCorrect = answerObj && answerObj.optionIdx === question.correct;
    const elapsed = answerObj ? Math.min(roundSeconds, Math.max(0.5, answerObj.elapsedSec)) : roundSeconds;

    if (!isCorrect) {
      // Erro ou timeout -> Autodano (Iatrogenia)
      const baseSelf = 22;
      const selfDmg = Math.max(7, Math.round(baseSelf * (1 - attacker.stats.selfDmgRed)));
      return {
        isCorrect: false,
        timedOut: !answerObj || answerObj.optionIdx === -1,
        optionIdx: answerObj ? answerObj.optionIdx : -1,
        elapsed,
        damageToOpponent: 0,
        selfDamage: selfDmg,
        heal: 0,
        isCrit: false,
        speedDmg: 0,
        affinity: false,
        newStreak: 0
      };
    }

    // Acertou! Calcula dano contra a vida do rival
    const newStreak = (attacker.streak || 0) + 1;
    let rawAtk = attacker.stats.atk;
    const affinity = attacker.stats.classInfo.specialtyBonus === question.area;
    if (affinity) {
      rawAtk *= 1.15;
    }

    // Bônus de velocidade
    let speedRatio = Math.max(0, (roundSeconds - elapsed) / roundSeconds);
    if (attacker.classId === "oracle" && elapsed <= 15) {
      speedRatio = 1.0;
    }
    let speedDmg = Math.round(speedRatio * (10 + attacker.stats.speedBonus));
    if (attacker.classId === "mage" && elapsed <= 12) {
      speedDmg += 4;
    }

    const streakBonus = Math.min(8, (newStreak - 1) * 2);
    const isCrit = Math.random() < attacker.stats.crit;
    const critMult = isCrit ? 1.5 : 1.0;

    // Redução pela defesa do oponente ( mais proteção extra se rival for Templário Sanitarista )
    const defMitigation = Math.round(defender.stats.def * 0.55);
    let finalDmg = Math.round((rawAtk + speedDmg + streakBonus) * critMult - defMitigation);
    if (defender.classId === "guardian") {
      finalDmg = Math.round(finalDmg * 0.85);
    }
    finalDmg = Math.max(9, finalDmg);

    // Roubo de vida e passiva de cura do Alquimista
    let heal = Math.round(finalDmg * attacker.stats.lifesteal);
    if (attacker.classId === "alchemist") {
      heal += 6;
    }

    return {
      isCorrect: true,
      timedOut: false,
      optionIdx: answerObj.optionIdx,
      elapsed,
      damageToOpponent: finalDmg,
      selfDamage: 0,
      heal,
      isCrit,
      speedDmg,
      affinity,
      newStreak
    };
  }

  // Executado pelo Host (no PvP) ou localmente (no modo Bot)
  function resolveAuthoritativeRound() {
    if (!match || match.roundResolved) return;
    match.roundResolved = true;
    clearInterval(timerInterval);
    clearTimeout(botTimeout);

    const q = match.questions[match.roundIndex];
    const pHost = match.host;
    const pGuest = match.guest;

    const hostTurn = calculateFighterTurn(pHost, pGuest, q, match.answers.host, match.roundSeconds);
    const guestTurn = calculateFighterTurn(pGuest, pHost, q, match.answers.guest, match.roundSeconds);

    pHost.streak = hostTurn.newStreak;
    pGuest.streak = guestTurn.newStreak;

    if (hostTurn.isCorrect) pHost.correctCount++;
    if (guestTurn.isCorrect) pGuest.correctCount++;
    pHost.totalTime += hostTurn.elapsed;
    pGuest.totalTime += guestTurn.elapsed;

    // Aplica danos cruzados + autodanos + curas
    const hostNetDelta = hostTurn.heal - guestTurn.damageToOpponent - hostTurn.selfDamage;
    const guestNetDelta = guestTurn.heal - hostTurn.damageToOpponent - guestTurn.selfDamage;

    pHost.hp = Math.max(0, Math.min(pHost.stats.maxHp, pHost.hp + hostNetDelta));
    pGuest.hp = Math.max(0, Math.min(pGuest.stats.maxHp, pGuest.hp + guestNetDelta));

    const someoneDied = pHost.hp <= 0 || pGuest.hp <= 0;
    const lastQuestion = match.roundIndex + 1 >= match.questions.length;
    const isMatchOver = someoneDied || lastQuestion;

    let winnerRole = null; // 'host' | 'guest'
    let winReason = "";

    if (isMatchOver) {
      if (pHost.hp > 0 && pGuest.hp <= 0) {
        winnerRole = "host";
        winReason = "Nocaute Clínico (oponente tombou a 0 HP)!";
      } else if (pGuest.hp > 0 && pHost.hp <= 0) {
        winnerRole = "guest";
        winReason = "Nocaute Clínico (0 HP)!";
      } else {
        const hostPct = pHost.hp / pHost.stats.maxHp;
        const guestPct = pGuest.hp / pGuest.stats.maxHp;
        if (Math.abs(hostPct - guestPct) > 0.005) {
          winnerRole = hostPct > guestPct ? "host" : "guest";
          winReason = "Maior vitalidade sobrevivente ao final da prova!";
        } else if (pHost.correctCount !== pGuest.correctCount) {
          winnerRole = pHost.correctCount > pGuest.correctCount ? "host" : "guest";
          winReason = "Desempate por maior número de diagnósticos corretos!";
        } else {
          winnerRole = pHost.totalTime <= pGuest.totalTime ? "host" : "guest";
          winReason = "Desempate por velocidade diagnóstica superior!";
        }
      }
    }

    const resolutionPayload = {
      roundIndex: match.roundIndex,
      hostTurn,
      guestTurn,
      hostHp: pHost.hp,
      guestHp: pGuest.hp,
      hostCorrectCount: pHost.correctCount,
      guestCorrectCount: pGuest.correctCount,
      isMatchOver,
      winnerRole,
      winReason
    };

    if (match.mode === "pvp" && net.mode === "host") {
      net.send("ROUND_RESOLVED", resolutionPayload);
    }

    applyRoundResolutionUI(resolutionPayload);
  }

  // -------------------- UI DA ARENA DE COMBATE --------------------
  function startMatchUI(matchInit) {
    match = {
      mode: matchInit.mode, // 'pvp' | 'bot'
      myRole: matchInit.myRole, // 'host' | 'guest'
      botTier: matchInit.botTier || null,
      questions: matchInit.questions,
      roundSeconds: Number(matchInit.roundSeconds) || 45,
      roundIndex: 0,
      roundResolved: false,
      matchOver: false,
      winnerRole: null,
      winReason: "",
      answers: { host: null, guest: null },
      host: {
        ...matchInit.host,
        hp: matchInit.host.stats.maxHp,
        streak: 0,
        correctCount: 0,
        totalTime: 0
      },
      guest: {
        ...matchInit.guest,
        hp: matchInit.guest.stats.maxHp,
        streak: 0,
        correctCount: 0,
        totalTime: 0
      }
    };

    $("pvpWaitingBox").classList.add("hidden");
    $("pvpIdleBox").classList.remove("hidden");
    $("battleArena").classList.remove("hidden");
    document.body.classList.add("battle-open");
    $("lblBattleMode").textContent = match.mode === "pvp" ? `DUELO PVP (${net.roomCode || "ONLINE"})` : "DUELO CONTRA IA";
    $("lblRoundTotal").textContent = match.questions.length;

    updateCombatantsHeaderUI();
    startRoundUI(0);
  }

  function getSelfAndOpp() {
    const isHost = match.myRole === "host";
    return {
      self: isHost ? match.host : match.guest,
      opp: isHost ? match.guest : match.host,
      selfKey: isHost ? "host" : "guest",
      oppKey: isHost ? "guest" : "host"
    };
  }

  function updateCombatantsHeaderUI() {
    const { self, opp } = getSelfAndOpp();
    const selfLvl = window.getLevelInfo(self.xp);
    const oppLvl = window.getLevelInfo(opp.xp);

    $("battleSelfAvatar").src = self.stats.classInfo.avatar;
    $("battleSelfName").textContent = self.name;
    $("battleSelfLvl").textContent = "Nv. " + selfLvl.level;
    $("battleSelfClass").textContent = `${self.stats.classInfo.icon} ${self.stats.classInfo.name}`;
    $("battleSelfItems").innerHTML = renderEquippedIconsHtml(self.equipped);

    $("battleOppAvatar").src = opp.stats.classInfo.avatar;
    $("battleOppName").textContent = opp.name;
    $("battleOppLvl").textContent = "Nv. " + oppLvl.level;
    $("battleOppClass").textContent = `${opp.stats.classInfo.icon} ${opp.stats.classInfo.name}`;
    $("battleOppItems").innerHTML = renderEquippedIconsHtml(opp.equipped);

    updateHpBarsUI();
  }

  function updateHpBarsUI() {
    const { self, opp } = getSelfAndOpp();
    const selfPct = Math.max(0, Math.round((self.hp / self.stats.maxHp) * 100));
    const oppPct = Math.max(0, Math.round((opp.hp / opp.stats.maxHp) * 100));

    $("hpBarSelf").style.width = selfPct + "%";
    $("hpTextSelf").textContent = `${self.hp} / ${self.stats.maxHp} HP`;

    $("hpBarOpp").style.width = oppPct + "%";
    $("hpTextOpp").textContent = `${opp.hp} / ${opp.stats.maxHp} HP`;

    if (self.streak >= 2) {
      $("selfStreakBadge").textContent = `🔥 ${self.streak}x`;
      $("selfStreakBadge").classList.remove("hidden");
    } else {
      $("selfStreakBadge").classList.add("hidden");
    }

    if (opp.streak >= 2) {
      $("oppStreakBadge").textContent = `🔥 ${opp.streak}x`;
      $("oppStreakBadge").classList.remove("hidden");
    } else {
      $("oppStreakBadge").classList.add("hidden");
    }
  }

  function spawnFloatingFx(targetLayerId, text, cssType) {
    const layer = $(targetLayerId);
    const span = document.createElement("span");
    span.className = `float-dmg ${cssType}`;
    span.textContent = text;
    layer.appendChild(span);
    setTimeout(() => span.remove(), 1600);
  }

  function triggerCardShake(cardId) {
    const el = $(cardId);
    el.classList.remove("shake-hit");
    void el.offsetWidth;
    el.classList.add("shake-hit");
  }

  function startRoundUI(index) {
    if (!match) return;
    match.roundIndex = index;
    match.roundResolved = false;
    match.answers = { host: null, guest: null };
    match.roundStartMs = Date.now();

    clearInterval(timerInterval);
    clearTimeout(botTimeout);

    const q = match.questions[index];
    const { self } = getSelfAndOpp();

    $("lblRoundIndex").textContent = index + 1;
    $("roundResolutionBox").classList.add("hidden");

    $("statusSelf").textContent = "⏳ Analisando caso clínico...";
    $("statusSelf").classList.remove("locked");
    $("statusOpp").textContent = "⏳ Analisando caso clínico...";
    $("statusOpp").classList.remove("locked");

    $("battleQArea").textContent = q.category && q.topic
      ? `${q.category} • ${q.topic}`
      : q.area;
    $("battleQBanca").textContent = `${q.area} • ${q.banca}`;
    $("battleQDiff").textContent = q.difficulty;

    if (self.stats.classInfo.specialtyBonus === q.area) {
      $("battleAffinityTag").classList.remove("hidden");
    } else {
      $("battleAffinityTag").classList.add("hidden");
    }

    $("battleQStem").textContent = q.stem;

    const letters = ["A", "B", "C", "D"];
    $("battleOptionsGrid").innerHTML = q.options.map((optText, idx) => `
      <button class="opt-btn" data-opt-idx="${idx}">
        <span class="opt-letter">${letters[idx]}</span>
        <span>${optText}</span>
      </button>
    `).join("");

    document.querySelectorAll("#battleOptionsGrid .opt-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        submitMyAnswer(Number(btn.dataset.optIdx));
      });
    });

    // Inicia cronômetro
    let remaining = match.roundSeconds;
    $("lblTimer").textContent = remaining;
    $("timerOrb").classList.remove("urgent");

    timerInterval = setInterval(() => {
      const elapsedSec = Math.floor((Date.now() - match.roundStartMs) / 1000);
      remaining = Math.max(0, match.roundSeconds - elapsedSec);
      $("lblTimer").textContent = remaining;
      if (remaining <= 10) {
        $("timerOrb").classList.add("urgent");
      }
      if (remaining <= 0) {
        clearInterval(timerInterval);
        // Host ou Bot mode resolve timeout
        if (match.mode === "bot" || net.mode === "host") {
          resolveAuthoritativeRound();
        }
      }
    }, 250);

    // Se for modo contra Bot, agenda a jogada do Bot
    if (match.mode === "bot") {
      const botCfg = window.BOT_OPPONENTS[match.botTier] || window.BOT_OPPONENTS.medium;
      const thinkSec = botCfg.minTime + Math.random() * (botCfg.maxTime - botCfg.minTime);
      const clampedSec = Math.min(match.roundSeconds - 2, Math.max(2.5, thinkSec));

      botTimeout = setTimeout(() => {
        if (!match || match.roundResolved || match.roundIndex !== index) return;
        const hitsCorrect = Math.random() < botCfg.accuracy;
        let chosen = q.correct;
        if (!hitsCorrect) {
          const wrongOpts = [0, 1, 2, 3].filter(o => o !== q.correct);
          chosen = wrongOpts[Math.floor(Math.random() * wrongOpts.length)];
        }
        match.answers.guest = { optionIdx: chosen, elapsedSec: Number(clampedSec.toFixed(1)) };
        $("statusOpp").textContent = "⚡ Diagnóstico selado pelo rival!";
        $("statusOpp").classList.add("locked");

        if (match.answers.host) {
          resolveAuthoritativeRound();
        }
      }, clampedSec * 1000);
    }
  }

  function submitMyAnswer(optionIdx) {
    if (!match || match.roundResolved) return;
    const { selfKey } = getSelfAndOpp();
    if (match.answers[selfKey]) return; // Já respondeu

    const elapsedSec = Number(((Date.now() - match.roundStartMs) / 1000).toFixed(1));
    const answerPayload = { roundIndex: match.roundIndex, optionIdx, elapsedSec };
    match.answers[selfKey] = answerPayload;

    sfx.click();

    document.querySelectorAll("#battleOptionsGrid .opt-btn").forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === optionIdx) btn.classList.add("selected");
    });

    $("statusSelf").textContent = `⚡ Resposta cravada em ${elapsedSec}s!`;
    $("statusSelf").classList.add("locked");

    if (match.mode === "bot") {
      if (match.answers.guest) {
        resolveAuthoritativeRound();
      }
    } else if (match.mode === "pvp") {
      if (net.mode === "host") {
        net.send("OPPONENT_LOCKED", { roundIndex: match.roundIndex });
        if (match.answers.guest) {
          resolveAuthoritativeRound();
        }
      } else {
        net.send("GUEST_ANSWER", answerPayload);
      }
    }
  }

  function applyRoundResolutionUI(res) {
    if (!match) return;
    match.roundResolved = true;
    clearInterval(timerInterval);
    clearTimeout(botTimeout);

    match.host.hp = res.hostHp;
    match.guest.hp = res.guestHp;
    match.host.correctCount = res.hostCorrectCount;
    match.guest.correctCount = res.guestCorrectCount;
    match.host.streak = res.hostTurn.newStreak;
    match.guest.streak = res.guestTurn.newStreak;
    match.matchOver = res.isMatchOver;
    match.winnerRole = res.winnerRole;
    match.winReason = res.winReason;

    const isHost = match.myRole === "host";
    const myTurn = isHost ? res.hostTurn : res.guestTurn;
    const oppTurn = isHost ? res.guestTurn : res.hostTurn;
    const q = match.questions[match.roundIndex];
    const letters = ["A", "B", "C", "D"];

    // Marca visualmente o gabarito e escolhas
    document.querySelectorAll("#battleOptionsGrid .opt-btn").forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correct) {
        btn.classList.add("correct");
      } else if (idx === myTurn.optionIdx) {
        btn.classList.add("wrong");
      }
    });

    $("statusSelf").textContent = myTurn.isCorrect
      ? `✅ Acertou (${letters[myTurn.optionIdx]}) em ${myTurn.elapsed.toFixed(1)}s!`
      : (myTurn.timedOut ? "⌛ Tempo esgotado!" : `❌ Errou (${letters[myTurn.optionIdx]})`);

    $("statusOpp").textContent = oppTurn.isCorrect
      ? `✅ Rival acertou (${letters[oppTurn.optionIdx]}) em ${oppTurn.elapsed.toFixed(1)}s`
      : (oppTurn.timedOut ? "⌛ Rival não respondeu a tempo" : `❌ Rival marcou (${letters[oppTurn.optionIdx]})`);

    // Efeitos visuais e sonoros de dano / cura
    const totalDmgToOpp = myTurn.damageToOpponent + oppTurn.selfDamage;
    const totalDmgToSelf = oppTurn.damageToOpponent + myTurn.selfDamage;

    if (myTurn.damageToOpponent > 0) {
      const label = myTurn.isCrit
        ? `💥 -${myTurn.damageToOpponent} CRÍTICO!`
        : `⚔️ -${myTurn.damageToOpponent}`;
      spawnFloatingFx("fxOpp", label, myTurn.isCrit ? "crit" : "dmg");
      triggerCardShake("cardOpp");
      myTurn.isCrit ? sfx.crit() : sfx.hit();
    }
    if (oppTurn.selfDamage > 0) {
      setTimeout(() => {
        spawnFloatingFx("fxOpp", `🩸 -${oppTurn.selfDamage} ERRO`, "dmg");
        triggerCardShake("cardOpp");
      }, 220);
    }
    if (myTurn.heal > 0) {
      spawnFloatingFx("fxSelf", `✨ +${myTurn.heal} HP`, "heal");
    }

    if (oppTurn.damageToOpponent > 0) {
      const label = oppTurn.isCrit
        ? `💥 -${oppTurn.damageToOpponent} CRÍTICO!`
        : `⚔️ -${oppTurn.damageToOpponent}`;
      spawnFloatingFx("fxSelf", label, oppTurn.isCrit ? "crit" : "dmg");
      triggerCardShake("cardSelf");
      if (myTurn.damageToOpponent === 0) sfx.selfHurt();
    }
    if (myTurn.selfDamage > 0) {
      setTimeout(() => {
        spawnFloatingFx("fxSelf", `🩸 -${myTurn.selfDamage} AUTODANO`, "dmg");
        triggerCardShake("cardSelf");
        sfx.selfHurt();
      }, 180);
    }
    if (oppTurn.heal > 0) {
      spawnFloatingFx("fxOpp", `✨ +${oppTurn.heal} HP`, "heal");
    }

    updateHpBarsUI();

    // Monta resumo textual do turno
    const logParts = [];
    if (myTurn.isCorrect) {
      logParts.push(`Você acertou e causou <strong>${myTurn.damageToOpponent} de dano</strong>${myTurn.speedDmg > 0 ? ` (+${myTurn.speedDmg} veloz)` : ""}${myTurn.isCrit ? " <em>(CRÍTICO!)</em>" : ""}${myTurn.heal > 0 ? ` e regenerou +${myTurn.heal} HP` : ""}.`);
    } else {
      logParts.push(`Você errou o diagnóstico e sofreu <strong>${myTurn.selfDamage} de autodano</strong>.`);
    }

    if (oppTurn.isCorrect) {
      logParts.push(`O rival acertou e desferiu <strong>${oppTurn.damageToOpponent} de dano</strong>.`);
    } else {
      logParts.push(`O rival errou e sofreu <strong>${oppTurn.selfDamage} de autodano</strong>.`);
    }

    $("combatLogBanner").innerHTML = logParts.join(" ");
    $("lblExplanation").textContent = q.explanation;
    $("roundResolutionBox").classList.remove("hidden");

    if (res.isMatchOver) {
      $("btnNextRound").textContent = "🏆 Ver Resultado Final & XP";
      $("lblNextHint").textContent = res.winReason;
    } else {
      if (match.mode === "pvp" && net.mode === "guest") {
        $("btnNextRound").textContent = "Aguardando Anfitrião avançar...";
        $("btnNextRound").disabled = true;
        $("lblNextHint").textContent = "O anfitrião chamará a próxima questão";
      } else {
        $("btnNextRound").textContent = "Próxima Questão ⚔️";
        $("btnNextRound").disabled = false;
        $("lblNextHint").textContent = `Questão ${match.roundIndex + 1} concluída`;
      }
    }
  }

  // -------------------- FIM DA PARTIDA & RECOMPENSA DE XP / ITENS --------------------
  function finishMatchAndReward() {
    if (!match) return;
    const { self, opp, selfKey } = getSelfAndOpp();
    const won = match.winnerRole === selfKey;
    const isKO = self.hp <= 0 || opp.hp <= 0;

    // Recarrega este perfil específico do disco antes de somar para preservar o XP exato do jogador
    const latestDisk = loadProfileById(profile.id);
    const oldXp = Math.max(profile.xp, latestDisk ? latestDisk.xp : 0);
    const oldLvlInfo = window.getLevelInfo(oldXp);

    // XP rebalanceado: progressão cadenciada de RPG (exige várias lutas para subir níveis altos)
    let baseXp = 16;
    let perCorrectXp = 5;
    let koBonus = 0;

    if (won) {
      if (match.mode === "pvp") {
        baseXp = 85;
        perCorrectXp = 9;
        koBonus = isKO ? 15 : 0;
      } else {
        const tierBase = { easy: 40, medium: 65, hard: 100 };
        const tierAns = { easy: 6, medium: 8, hard: 10 };
        const tierKo = { easy: 8, medium: 12, hard: 18 };
        baseXp = tierBase[match.botTier] || 55;
        perCorrectXp = tierAns[match.botTier] || 7;
        koBonus = isKO ? (tierKo[match.botTier] || 10) : 0;
      }
    }

    const answerXp = self.correctCount * perCorrectXp;
    const xpEarned = Math.round((baseXp + answerXp + koBonus) * self.stats.xpMult);
    const newXp = oldXp + xpEarned;
    const newLvlInfo = window.getLevelInfo(newXp);
    const leveledUp = newLvlInfo.level > oldLvlInfo.level;

    // Verifica itens desbloqueados pelos novos NÍVEIS atingidos!
    const newlyUnlocked = window.RPG_DATA.items.filter(
      it => it.reqLevel > oldLvlInfo.level && it.reqLevel <= newLvlInfo.level
    );

    profile.xp = newXp;
    if (won) profile.wins = (latestDisk.wins || 0) + 1;
    else profile.losses = (latestDisk.losses || 0) + 1;

    profile.history = [
      {
        won,
        opponent: opp.name,
        mode: match.mode === "pvp" ? "PvP Online" : "Contra Bot",
        correct: self.correctCount,
        total: match.roundIndex + 1,
        xpEarned,
        date: new Date().toLocaleDateString("pt-BR")
      },
      ...(latestDisk.history || [])
    ].slice(0, 30);

    saveProfile();
    refreshAllUI();

    if (newlyUnlocked.length > 0) {
      $("arsenalUnlockBadge").classList.remove("hidden");
    }

    // Preenche Modal de Resultado
    $("battleArena").classList.add("hidden");
    document.body.classList.remove("battle-open");
    $("resultModal").classList.remove("hidden");

    if (won) {
      sfx.victory();
      $("resCrest").textContent = "🏆";
      $("resTitle").textContent = "VITÓRIA NA ARENA!";
      $("resTitle").style.color = "var(--gold-bright)";
    } else {
      sfx.defeat();
      $("resCrest").textContent = "💀";
      $("resTitle").textContent = "DERROTA EM COMBATE";
      $("resTitle").style.color = "#fda4af";
    }
    $("resSubtitle").textContent = match.winReason;

    $("resScoreboard").innerHTML = `
      <div class="score-col">
        <strong>${self.name} (Você)</strong>
        <div>HP Final: ${self.hp} / ${self.stats.maxHp}</div>
        <div>Acertos: ${self.correctCount} / ${match.roundIndex + 1}</div>
      </div>
      <div class="score-col">
        <strong>${opp.name}</strong>
        <div>HP Final: ${opp.hp} / ${opp.stats.maxHp}</div>
        <div>Acertos: ${opp.correctCount} / ${match.roundIndex + 1}</div>
      </div>
    `;

    const lvlInfo = window.getLevelInfo(profile.xp);
    $("resXpGain").textContent = `+${xpEarned} XP`;
    $("resXpBarFill").style.width = lvlInfo.progress + "%";
    $("resLevelCaption").textContent = lvlInfo.nextXp
      ? `Nível ${lvlInfo.level} • ${lvlInfo.rank} (${lvlInfo.xpIntoLevel} / ${lvlInfo.xpNeededForNext} XP p/ Nv. ${lvlInfo.nextLevel})`
      : `Nível Máximo ${lvlInfo.level} • ${lvlInfo.rank} (${profile.xp} XP Total)`;

    if (leveledUp) {
      const gainedLvls = newLvlInfo.level - oldLvlInfo.level;
      $("resLevelUpBox").classList.remove("hidden");
      $("resLevelUpTitle").textContent = `🎉 SUBIU DE NÍVEL! (Nv. ${oldLvlInfo.level} → Nv. ${newLvlInfo.level} • ${newLvlInfo.rank})`;
      $("resLevelUpStats").textContent = `+${gainedLvls * 6} HP Máx e bônus de Ataque/Defesa adicionados permanentemente ao seu herói!`;
    } else {
      $("resLevelUpBox").classList.add("hidden");
    }

    if (newlyUnlocked.length > 0) {
      $("resUnlockedBox").classList.remove("hidden");
      $("resUnlockedList").innerHTML = newlyUnlocked.map(it =>
        `<div>${it.icon} <strong>${it.name}</strong> (${window.RPG_DATA.slots[it.slot].label} • Nv. ${it.reqLevel}) liberado!</div>`
      ).join("");
    } else {
      $("resUnlockedBox").classList.add("hidden");
    }

    match = null;
  }

  // -------------------- EVENTOS DE REDE (PVP ONLINE / MULTI-ABA) --------------------
  function getLobbyConfig() {
    return {
      area: $("selArea").value,
      count: Number($("selCount").value),
      timer: Number($("selTimer").value)
    };
  }

  net.on("signaling_ready", ({ roomCode, online }) => {
    $("lblRoomStatus").textContent = online
      ? "🟢 Sala PvP Online ativa! Compartilhe o código ou link com seu adversário."
      : "🟡 Sala Local Multi-Aba ativa! Abra outra aba neste navegador e digite o código.";
  });

  net.on("join_error", ({ message }) => {
    showToast(message);
    $("pvpWaitingBox").classList.add("hidden");
    $("pvpIdleBox").classList.remove("hidden");
  });

  net.on("peer_disconnected", () => {
    showToast("⚠️ O adversário desconectou da sala.");
    if (!match) {
      $("stageGuest").classList.add("waiting");
      $("stageGuestName").textContent = "Aguardando rival...";
      $("stageGuestClass").textContent = "Rival desconectou";
      $("btnStartPvpMatch").classList.add("hidden");
    }
  });

  net.on("message", ({ type, payload }) => {
    if (type === "GUEST_JOIN" && net.mode === "host") {
      lobbyGuestFighter = payload.fighter;
      // Evita nomes idênticos se testar em 2 abas sem renomear
      if (lobbyGuestFighter.name === profile.name) {
        lobbyGuestFighter.name = lobbyGuestFighter.name + " (Desafiante)";
      }
      lobbyHostFighter = buildFighterSnapshot();
      lobbyConfig = getLobbyConfig();

      $("stageGuest").classList.remove("waiting");
      $("stageGuestName").textContent = lobbyGuestFighter.name;
      $("stageGuestClass").textContent = `${lobbyGuestFighter.stats.classInfo.icon} ${lobbyGuestFighter.stats.classInfo.name} (Nv.${lobbyGuestFighter.stats.level})`;
      $("lblRoomStatus").textContent = "⚔️ Desafiante conectado! Clique em Iniciar Prova & Luta!";
      $("btnStartPvpMatch").classList.remove("hidden");

      sfx.equip();
      net.send("HOST_WELCOME", {
        hostFighter: lobbyHostFighter,
        guestAssignedName: lobbyGuestFighter.name,
        config: lobbyConfig
      });
    }

    if (type === "HOST_WELCOME" && net.mode === "guest") {
      lobbyHostFighter = payload.hostFighter;
      if (payload.guestAssignedName && payload.guestAssignedName !== profile.name) {
        // Apenas exibe o sufixo visual na arena se os dois tiverem o mesmo nome, sem sobrescrever o perfil salvo
      }
      $("pvpIdleBox").classList.add("hidden");
      $("pvpWaitingBox").classList.remove("hidden");
      $("lblRoomCode").textContent = net.roomCode;

      $("stageHostName").textContent = lobbyHostFighter.name;
      $("stageHostClass").textContent = `${lobbyHostFighter.stats.classInfo.icon} ${lobbyHostFighter.stats.classInfo.name} (Nv.${lobbyHostFighter.stats.level})`;

      const me = buildFighterSnapshot();
      $("stageGuest").classList.remove("waiting");
      $("stageGuestName").textContent = me.name + " (Você)";
      $("stageGuestClass").textContent = `${me.stats.classInfo.icon} ${me.stats.classInfo.name}`;

      const prettyArea = (payload.config.area || "TODAS").replace(/^(CAT|AREA):/, "");
      $("lblRoomStatus").textContent = `📜 Prova configurada (${prettyArea}, ${payload.config.count} questões). Aguardando anfitrião iniciar...`;
      $("btnStartPvpMatch").classList.add("hidden");
      sfx.equip();
    }

    if (type === "MATCH_START" && net.mode === "guest") {
      startMatchUI({
        mode: "pvp",
        myRole: "guest",
        questions: payload.questions,
        roundSeconds: payload.roundSeconds,
        host: payload.host,
        guest: payload.guest
      });
    }

    if (type === "GUEST_ANSWER" && net.mode === "host" && match) {
      if (payload.roundIndex === match.roundIndex && !match.answers.guest) {
        match.answers.guest = payload;
        $("statusOpp").textContent = "⚡ Rival já cravou a resposta!";
        $("statusOpp").classList.add("locked");
        if (match.answers.host) {
          resolveAuthoritativeRound();
        }
      }
    }

    if (type === "OPPONENT_LOCKED" && net.mode === "guest" && match) {
      if (payload.roundIndex === match.roundIndex) {
        $("statusOpp").textContent = "⚡ Rival já cravou a resposta!";
        $("statusOpp").classList.add("locked");
      }
    }

    if (type === "ROUND_RESOLVED" && net.mode === "guest" && match) {
      applyRoundResolutionUI(payload);
    }

    if (type === "NEXT_ROUND" && net.mode === "guest" && match) {
      startRoundUI(payload.roundIndex);
    }
  });

  // -------------------- BINDINGS DE BOTÕES E NAVEGAÇÃO --------------------
  function initEvents() {
    // Navegação por abas
    document.querySelectorAll("#mainNav .nav-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        sfx.click();
        const tab = btn.dataset.tab;
        if (tab === "arsenal") {
          $("arsenalUnlockBadge").classList.add("hidden");
        }
        document.querySelectorAll("#mainNav .nav-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
        $("tab-" + tab).classList.add("active");
      });
    });

    $("btnQuickArsenal").addEventListener("click", () => {
      document.querySelector('#mainNav .nav-btn[data-tab="arsenal"]').click();
    });

    $("btnToggleSfx").addEventListener("click", () => {
      sfx.enabled = !sfx.enabled;
      profile.sfx = sfx.enabled;
      saveProfile();
      $("btnToggleSfx").textContent = sfx.enabled ? "🔊" : "🔇";
      if (sfx.enabled) sfx.click();
    });

    // Nome rápido do jogador
    $("inputQuickName").addEventListener("input", (e) => {
      const val = e.target.value.trim() || "Dr. Arcano";
      profile.name = val;
      saveProfile();
      $("hudName").textContent = val;
      renderProfilesUI();
    });

    // Troca rápida de jogador na tela inicial
    $("selQuickProfile").addEventListener("change", (e) => {
      sfx.equip();
      switchActiveProfile(e.target.value);
      showToast(`🎮 Perfil alterado para ${profile.name} (${profile.xp} XP)`);
    });

    // Abrir modal Salão de Heróis & Saves
    const openProfilesModal = () => {
      sfx.click();
      renderProfilesUI();
      $("inputSaveCode").value = "";
      $("profilesModal").classList.remove("hidden");
    };

    $("btnTopProfiles").addEventListener("click", openProfilesModal);
    $("hudOpenProfiles").addEventListener("click", openProfilesModal);
    $("btnOpenSaveModal").addEventListener("click", openProfilesModal);
    $("btnQuickNewPlayer").addEventListener("click", () => {
      openProfilesModal();
      setTimeout(() => $("inputNewProfileName").focus(), 80);
    });

    $("btnCloseProfilesModal").addEventListener("click", () => {
      $("profilesModal").classList.add("hidden");
    });

    // Criar novo perfil no modal
    $("formCreateProfile").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("inputNewProfileName").value.trim();
      const cls = $("selNewProfileClass").value;
      if (!name) return;
      const created = createNewPlayerProfile(name, cls);
      $("inputNewProfileName").value = "";
      sfx.equip();
      showToast(`✨ Novo herói "${created.name}" criado e selecionado!`);
    });

    // Exportar Save Individual (.json)
    $("btnExportActiveSave").addEventListener("click", () => {
      const payload = {
        type: "medarena_single_save",
        version: 1,
        exportedAt: new Date().toISOString(),
        profile
      };
      const slug = (profile.name || "heroi").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `save-${slug}-medarena.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`💾 Save de ${profile.name} baixado!`);
    });

    // Exportar Backup Completo de Todos os Jogadores (.json)
    $("btnExportAllSaves").addEventListener("click", () => {
      const all = loadAllProfiles();
      const payload = {
        type: "medarena_full_backup",
        version: 1,
        exportedAt: new Date().toISOString(),
        profiles: all,
        customQuestions: window.getCustomQuestions()
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "backup-jogadores-medarena.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast(`📦 Backup com ${all.length} jogador(es) exportado!`);
    });

    // Importar Arquivo de Save (.json)
    $("inputImportSaveFile").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          const count = importSaveData(parsed);
          sfx.equip();
          showToast(`✅ ${count} perfil(is) restaurado(s) com sucesso! Ativo: ${profile.name}`);
        } catch (err) {
          showToast("❌ Erro ao importar save: " + err.message);
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // Copiar Código Rúnico de Save
    $("btnCopySaveCode").addEventListener("click", () => {
      const code = encodeProfileToCode(profile);
      $("inputSaveCode").value = code;
      navigator.clipboard.writeText(code);
      showToast(`📋 Código de Save de ${profile.name} copiado!`);
    });

    // Restaurar Código Rúnico de Save
    $("btnImportSaveCode").addEventListener("click", () => {
      const code = $("inputSaveCode").value.trim();
      if (!code) {
        showToast("Cole um Código de Save (MEDSAVE:...) no campo primeiro.");
        return;
      }
      try {
        const decoded = decodeCodeToProfile(code);
        importSaveData(decoded);
        $("inputSaveCode").value = "";
        sfx.equip();
        showToast(`✅ Progresso de "${profile.name}" (${profile.xp} XP) restaurado pelo código!`);
      } catch (err) {
        showToast("❌ Código de Save inválido ou corrompido.");
      }
    });

    // Sincroniza lista de perfis caso outra aba atualize o XP ou crie um jogador
    window.addEventListener("storage", (ev) => {
      if (ev.key === PROFILES_DB_KEY && !match) {
        const refreshed = loadProfileById(profile.id);
        if (refreshed) profile = refreshed;
        refreshAllUI();
      }
    });

    // Filtros de slot no Arsenal
    document.querySelectorAll("#slotFilterTabs .slot-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        sfx.click();
        activeSlotFilter = btn.dataset.slot;
        document.querySelectorAll("#slotFilterTabs .slot-tab").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderArsenal();
      });
    });

    // Criar Sala PvP
    $("btnCreateRoom").addEventListener("click", () => {
      sfx.click();
      lobbyHostFighter = buildFighterSnapshot();
      lobbyGuestFighter = null;
      lobbyConfig = getLobbyConfig();

      const code = net.createRoom(lobbyHostFighter, lobbyConfig);
      $("pvpIdleBox").classList.add("hidden");
      $("pvpWaitingBox").classList.remove("hidden");
      $("lblRoomCode").textContent = code;
      $("stageHostName").textContent = lobbyHostFighter.name + " (Você)";
      $("stageHostClass").textContent = `${lobbyHostFighter.stats.classInfo.icon} ${lobbyHostFighter.stats.classInfo.name}`;
      $("stageGuest").classList.add("waiting");
      $("stageGuestName").textContent = "Aguardando rival...";
      $("stageGuestClass").textContent = "Envie o código ou abra outra aba";
      $("lblRoomStatus").textContent = "Preparando ritual de conexão...";
      $("btnStartPvpMatch").classList.add("hidden");
    });

    // Entrar em Sala PvP
    $("btnJoinRoom").addEventListener("click", () => {
      const code = $("inputRoomCode").value.trim().toUpperCase();
      if (!code) {
        showToast("Digite o código de 6 letras da sala!");
        return;
      }
      sfx.click();
      showToast(`Buscando sala ${code}...`);
      net.joinRoom(code, buildFighterSnapshot());
    });

    $("btnCopyCode").addEventListener("click", () => {
      if (!net.roomCode) return;
      navigator.clipboard.writeText(net.roomCode);
      showToast(`Código ${net.roomCode} copiado!`);
    });

    $("btnCopyLink").addEventListener("click", () => {
      if (!net.roomCode) return;
      const url = `${window.location.origin}${window.location.pathname}?sala=${net.roomCode}`;
      navigator.clipboard.writeText(url);
      showToast("Link direto do duelo copiado! Abra em outra aba ou envie a um amigo.");
    });

    $("btnCancelRoom").addEventListener("click", () => {
      net.cleanup();
      $("pvpWaitingBox").classList.add("hidden");
      $("pvpIdleBox").classList.remove("hidden");
    });

    // Host Inicia a Partida PvP
    $("btnStartPvpMatch").addEventListener("click", () => {
      if (net.mode !== "host" || !lobbyGuestFighter) return;
      const cfg = getLobbyConfig();
      const questions = pickExamQuestions(cfg.area, cfg.count);
      const hostSnap = buildFighterSnapshot();

      net.send("MATCH_START", {
        questions,
        roundSeconds: cfg.timer,
        host: hostSnap,
        guest: lobbyGuestFighter
      });

      startMatchUI({
        mode: "pvp",
        myRole: "host",
        questions,
        roundSeconds: cfg.timer,
        host: hostSnap,
        guest: lobbyGuestFighter
      });
    });

    // Iniciar Partida Contra Bot
    $("btnStartBotMatch").addEventListener("click", () => {
      sfx.equip();
      const cfg = getLobbyConfig();
      const tierEl = document.querySelector('input[name="botDifficulty"]:checked');
      const botTier = tierEl ? tierEl.value : "medium";
      const botProfile = window.BOT_OPPONENTS[botTier];
      const botStats = window.computePlayerStats(botProfile);

      const questions = pickExamQuestions(cfg.area, cfg.count);
      startMatchUI({
        mode: "bot",
        myRole: "host",
        botTier,
        questions,
        roundSeconds: cfg.timer,
        host: buildFighterSnapshot(),
        guest: {
          name: botProfile.name,
          classId: botProfile.classId,
          xp: botProfile.xp,
          equipped: { ...botProfile.equipped },
          stats: botStats
        }
      });
    });

    // Botão Próxima Questão / Ver Resultado
    $("btnNextRound").addEventListener("click", () => {
      if (!match) return;
      sfx.click();
      if (match.matchOver) {
        finishMatchAndReward();
        return;
      }
      const nextIdx = match.roundIndex + 1;
      if (match.mode === "pvp" && net.mode === "host") {
        net.send("NEXT_ROUND", { roundIndex: nextIdx });
      }
      startRoundUI(nextIdx);
    });

    // Abandonar luta
    $("btnLeaveBattle").addEventListener("click", () => {
      clearInterval(timerInterval);
      clearTimeout(botTimeout);
      match = null;
      net.cleanup();
      $("battleArena").classList.add("hidden");
      document.body.classList.remove("battle-open");
      showToast("Você deixou a arena de combate.");
    });

    // Atalhos de teclado 1-4 / A-D durante a luta
    window.addEventListener("keydown", (e) => {
      if (!match || match.roundResolved) return;
      const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, "a": 0, "b": 1, "c": 2, "d": 3 };
      const k = e.key.toLowerCase();
      if (k in keyMap) {
        submitMyAnswer(keyMap[k]);
      }
    });

    // Botões do Modal de Resultado
    $("btnResultClose").addEventListener("click", () => {
      $("resultModal").classList.add("hidden");
    });

    $("btnResultToArsenal").addEventListener("click", () => {
      $("resultModal").classList.add("hidden");
      document.querySelector('#mainNav .nav-btn[data-tab="arsenal"]').click();
    });

    // Cadastro de Nova Questão no Grimório
    $("formAddQuestion").addEventListener("submit", (e) => {
      e.preventDefault();
      window.addCustomQuestion({
        category: $("qCategory").value,
        topic: $("qTopic").value.trim() || "Tema Personalizado",
        area: $("qArea").value,
        banca: $("qBanca").value.trim() || "Autoral",
        difficulty: $("qDiff").value,
        stem: $("qStem").value.trim(),
        options: [
          $("qOpt0").value.trim(),
          $("qOpt1").value.trim(),
          $("qOpt2").value.trim(),
          $("qOpt3").value.trim()
        ],
        correct: Number($("qCorrect").value),
        explanation: $("qExplanation").value.trim()
      });
      e.target.reset();
      sfx.equip();
      refreshAllUI();
      showToast("📜 Nova questão inscrita no Grimório!");
    });

    $("filterBankArea").addEventListener("change", renderGrimoire);

    // Exportar JSON
    $("btnExportJson").addEventListener("click", () => {
      const bank = window.getQuestionBank();
      const blob = new Blob([JSON.stringify(bank, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "medarena-questoes-residencia.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Banco de questões exportado!");
    });

    // Importar JSON
    $("inputImportJson").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          const count = window.importQuestionsArray(parsed);
          refreshAllUI();
          showToast(`✅ ${count} questões importadas com sucesso!`);
        } catch (err) {
          showToast("Erro ao importar JSON: " + err.message);
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // Resetar Perfil Atual
    $("btnResetProfile").addEventListener("click", () => {
      if (!confirm(`Deseja zerar o XP, histórico e equipamentos de "${profile.name}"? (Os outros jogadores salvos não serão afetados)`)) return;
      profile = getDefaultProfile({
        id: profile.id,
        name: profile.name,
        classId: profile.classId
      });
      saveProfile();
      refreshAllUI();
      showToast(`Perfil de ${profile.name} reiniciado para Nível 1.`);
    });

    // Auto-join via link ?sala=CODIGO
    const params = new URLSearchParams(window.location.search);
    const urlRoom = params.get("sala");
    if (urlRoom) {
      const clean = urlRoom.trim().toUpperCase();
      $("inputRoomCode").value = clean;
      // Se abriu uma segunda aba via link de convite e ainda não escolheu perfil nesta aba,
      // seleciona automaticamente o 2º jogador salvo (ou cria "Dr. Desafiante") para cada aba salvar seu próprio progresso!
      if (!sessionStorage.getItem("medarena_joined_tab_assigned")) {
        sessionStorage.setItem("medarena_joined_tab_assigned", "1");
        const all = loadAllProfiles();
        const lastGlobalId = localStorage.getItem(LAST_PROFILE_KEY);
        if (profile.id === lastGlobalId) {
          const second = all.find(p => p.id !== lastGlobalId);
          if (second) {
            switchActiveProfile(second.id);
          } else {
            createNewPlayerProfile("Dr. Desafiante", "surgeon");
          }
        }
      }
      refreshAllUI();
      setTimeout(() => {
        showToast(`Conectando automaticamente à sala ${clean} como ${profile.name}...`);
        net.joinRoom(clean, buildFighterSnapshot());
      }, 450);
    }
  }

  // Inicialização
  document.addEventListener("DOMContentLoaded", () => {
    initEvents();
    refreshAllUI();
  });
})();
