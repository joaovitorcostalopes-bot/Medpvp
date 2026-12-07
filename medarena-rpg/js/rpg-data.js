// ============================================================================
// MEDARENA RPG - CLASSES, PROGRESSÃO DE 20 NÍVEIS POR XP E ITENS POR NÍVEL
// ============================================================================

window.RPG_DATA = {
  classes: [
    {
      id: "mage",
      name: "Mago Neuroclínico",
      title: "Arcanista das Sinapses",
      avatar: "assets/class-mage.jpg",
      icon: "🔮",
      specialtyBonus: "Neurologia",
      baseHp: 115,
      baseAtk: 24,
      baseDef: 5,
      baseCrit: 0.10,
      passiveName: "Semiologia Neural",
      passiveDesc: "+15% de dano em Neurologia (AVE, Epilepsia, Parkinson, SGB, Demências) e +4 de dano extra até 12s."
    },
    {
      id: "surgeon",
      name: "Cirurgião Guerreiro",
      title: "Lâmina de Aulas CC",
      avatar: "assets/class-surgeon.jpg",
      icon: "⚔️",
      specialtyBonus: "Clínica Cirúrgica",
      baseHp: 125,
      baseAtk: 26,
      baseDef: 6,
      baseCrit: 0.20,
      passiveName: "Incisão Oncológica & Vascular",
      passiveDesc: "+15% de dano em Clínica Cirúrgica (Vascular, Uro e Gastro-Onco) e 20% de chance base de Crítico (1.5x)."
    },
    {
      id: "alchemist",
      name: "Alquimista Nefrologista",
      title: "Mestre do Equilíbrio Renal e K+",
      avatar: "assets/class-alchemist.jpg",
      icon: "⚗️",
      specialtyBonus: "Nefrologia & Potássio",
      baseHp: 120,
      baseAtk: 23,
      baseDef: 6,
      baseCrit: 0.12,
      passiveName: "Homeostase Vital",
      passiveDesc: "+15% de dano em Nefrologia, Litíase & Distúrbios do K+, regenerando +6 HP a cada acerto."
    },
    {
      id: "oracle",
      name: "Oráculo Reumatologista",
      title: "Vidente dos Autoanticorpos",
      avatar: "assets/class-alchemist.jpg",
      icon: "🌙",
      specialtyBonus: "Reumatologia",
      baseHp: 118,
      baseAtk: 25,
      baseDef: 5,
      baseCrit: 0.14,
      passiveName: "Pulso Imunológico",
      passiveDesc: "+15% de dano em Reumatologia (LES, AR, Gota, Espondilite, Fibromialgia) e velocidade máxima até 15s."
    },
    {
      id: "guardian",
      name: "Templário Dermato-Hemato",
      title: "Bastião Cutâneo & Sangue",
      avatar: "assets/class-surgeon.jpg",
      icon: "🛡️",
      specialtyBonus: "Dermato & Hemato",
      baseHp: 138,
      baseAtk: 22,
      baseDef: 9,
      baseCrit: 0.10,
      passiveName: "Barreira Epitelial",
      passiveDesc: "+15% de dano em Dermato, Hanseníase, Linfomas & Hemoterapia e reduz em 30% o dano sofrido."
    }
  ],

  // Curva progressiva de 20 Níveis (cada nível exige mais XP que o anterior)
  levels: [
    { level: 1,  minXp: 0,     rank: "Calouro do Internato" },
    { level: 2,  minXp: 120,   rank: "Interno Plantonista" },
    { level: 3,  minXp: 290,   rank: "Interno Sênior" },
    { level: 4,  minXp: 520,   rank: "Médico Generalista" },
    { level: 5,  minXp: 820,   rank: "Residente R1 Iniciado" },
    { level: 6,  minXp: 1200,  rank: "Residente R1 Chefe" },
    { level: 7,  minXp: 1660,  rank: "Residente R2 Clínico" },
    { level: 8,  minXp: 2200,  rank: "Residente R2 Cirúrgico" },
    { level: 9,  minXp: 2850,  rank: "Residente R3 Especialista" },
    { level: 10, minXp: 3600,  rank: "Chefe de Plantão (R4)" },
    { level: 11, minXp: 4450,  rank: "Fellow das Sombras" },
    { level: 12, minXp: 5400,  rank: "Preceptor Adjunto" },
    { level: 13, minXp: 6450,  rank: "Preceptor Titular" },
    { level: 14, minXp: 7650,  rank: "Mestre de Enfermaria" },
    { level: 15, minXp: 9000,  rank: "Doutor da Cidadela" },
    { level: 16, minXp: 10500, rank: "Livre-Docente Arcano" },
    { level: 17, minXp: 12200, rank: "Chefe de Cátedra" },
    { level: 18, minXp: 14100, rank: "Catedrático Imortal" },
    { level: 19, minXp: 16200, rank: "Arconte da Medicina" },
    { level: 20, minXp: 18500, rank: "Grão-Mestre de Hipócrates" }
  ],

  slots: {
    weapon: { label: "Arma Médica", icon: "🗡️", starterId: "w_rusty_scalpel" },
    armor:  { label: "Vestimenta",  icon: "🧥", starterId: "a_linen_coat" },
    relic:  { label: "Relíquia",    icon: "📿", starterId: "r_nightshift_charm" }
  },

  // 18 Itens desbloqueados estritamente ao atingir o NÍVEL exigido (reqLevel)
  items: [
    // ================= ARMAS MÉDICAS (weapon — 6 tiers) =================
    {
      id: "w_rusty_scalpel",
      name: "Bisturi de Aprendiz",
      slot: "weapon",
      rarity: "comum",
      reqLevel: 1,
      icon: "🔪",
      stats: { atk: 3, hp: 0, def: 0, crit: 0, speedBonus: 0, lifesteal: 0, xpMult: 0, selfDmgRed: 0 },
      desc: "Lâmina básica entregue a todo interno no Nível 1 ao cruzar os portões da arena."
    },
    {
      id: "w_percussion_hammer",
      name: "Martelo Neurológico de Babinski",
      slot: "weapon",
      rarity: "incomum",
      reqLevel: 3,
      icon: "🔨",
      stats: { atk: 6, hp: 0, def: 0, crit: 0.03, speedBonus: 1, lifesteal: 0, xpMult: 0, selfDmgRed: 0 },
      desc: "Testa reflexos profundos e desfere golpes contundentes em brechas diagnósticas."
    },
    {
      id: "w_runic_stetho",
      name: "Estetoscópio Rúnico de Laennec",
      slot: "weapon",
      rarity: "raro",
      reqLevel: 6,
      icon: "🩺",
      stats: { atk: 10, hp: 0, def: 0, crit: 0.06, speedBonus: 2, lifesteal: 0, xpMult: 0, selfDmgRed: 0 },
      desc: "Amplifica sopros ocultos no peito do adversário, expondo pontos críticos."
    },
    {
      id: "w_obsidian_blade",
      name: "Lâmina Cirúrgica de Obsidiana",
      slot: "weapon",
      rarity: "epico",
      reqLevel: 10,
      icon: "⚔️",
      stats: { atk: 15, hp: 0, def: 0, crit: 0.12, speedBonus: 3, lifesteal: 0, xpMult: 0, selfDmgRed: 0 },
      desc: "Forjada em fogo vulcânico estéril; corta defesas pesadas com precisão letal."
    },
    {
      id: "w_asclepius_staff",
      name: "Cajado Flamejante de Asclépio",
      slot: "weapon",
      rarity: "epico",
      reqLevel: 14,
      icon: "🐍",
      stats: { atk: 20, hp: 18, def: 0, crit: 0.12, speedBonus: 4, lifesteal: 0.12, xpMult: 0, selfDmgRed: 0 },
      desc: "A serpente dourada drena a vitalidade do oponente a cada diagnóstico certeiro."
    },
    {
      id: "w_astral_defib",
      name: "Desfibrilador Astral de Éter",
      slot: "weapon",
      rarity: "lendario",
      reqLevel: 18,
      icon: "⚡",
      stats: { atk: 28, hp: 25, def: 0, crit: 0.18, speedBonus: 7, lifesteal: 0.15, xpMult: 0, selfDmgRed: 0 },
      desc: "Relíquia lendária: descarrega 360 Joules de trovão arcano diretamente na alma do rival."
    },

    // ================= VESTIMENTAS / ARMADURAS (armor — 6 tiers) =================
    {
      id: "a_linen_coat",
      name: "Jaleco de Linho Gasto",
      slot: "armor",
      rarity: "comum",
      reqLevel: 1,
      icon: "🥼",
      stats: { atk: 0, hp: 10, def: 2, crit: 0, speedBonus: 0, lifesteal: 0, xpMult: 0, selfDmgRed: 0 },
      desc: "Manchado por inúmeros plantões noturnos, oferece proteção inicial modesta."
    },
    {
      id: "a_scrub_tunic",
      name: "Pijama Cirúrgico Encantado",
      slot: "armor",
      rarity: "incomum",
      reqLevel: 2,
      icon: "👕",
      stats: { atk: 0, hp: 20, def: 3, crit: 0, speedBonus: 1, lifesteal: 0, xpMult: 0, selfDmgRed: 0.05 },
      desc: "Tecido leve de plantonista veterano que reduz a fadiga sob pressão."
    },
    {
      id: "a_anatomist_leather",
      name: "Avental de Couro do Anatomista",
      slot: "armor",
      rarity: "raro",
      reqLevel: 5,
      icon: "🦺",
      stats: { atk: 0, hp: 35, def: 6, crit: 0, speedBonus: 0, lifesteal: 0, xpMult: 0, selfDmgRed: 0.12 },
      desc: "Couro reforçado dos residentes R1 com runas protetoras contra contragolpes."
    },
    {
      id: "a_silver_plague",
      name: "Manto Prateado da Peste",
      slot: "armor",
      rarity: "epico",
      reqLevel: 9,
      icon: "🦅",
      stats: { atk: 3, hp: 55, def: 9, crit: 0, speedBonus: 0, lifesteal: 0, xpMult: 0, selfDmgRed: 0.22 },
      desc: "Impede que miasmas e erros diagnósticos drenem sua força vital."
    },
    {
      id: "a_chief_cuirass",
      name: "Couraça Real do Cirurgião-Mor",
      slot: "armor",
      rarity: "epico",
      reqLevel: 13,
      icon: "🛡️",
      stats: { atk: 6, hp: 82, def: 13, crit: 0, speedBonus: 0, lifesteal: 0, xpMult: 0, selfDmgRed: 0.28 },
      desc: "Placas de aço cirúrgico encantado usadas apenas pelos preceptores titulares."
    },
    {
      id: "a_hippocrates_aegis",
      name: "Égide Celestial de Hipócrates",
      slot: "armor",
      rarity: "lendario",
      reqLevel: 16,
      icon: "👑",
      stats: { atk: 9, hp: 120, def: 17, crit: 0.05, speedBonus: 0, lifesteal: 0.10, xpMult: 0, selfDmgRed: 0.35 },
      desc: "Armadura sagrada do pai da medicina. Quase impenetrável em simulados longos."
    },

    // ================= RELÍQUIAS ARCANAS (relic — 6 tiers) =================
    {
      id: "r_nightshift_charm",
      name: "Amuleto do Plantão Noturno",
      slot: "relic",
      rarity: "comum",
      reqLevel: 1,
      icon: "☕",
      stats: { atk: 2, hp: 5, def: 0, crit: 0, speedBonus: 1, lifesteal: 0, xpMult: 0.05, selfDmgRed: 0 },
      desc: "Infundido com essência de cafeína negra; +5% de XP ganho em batalha."
    },
    {
      id: "r_pocket_otoscope",
      name: "Lanterna Clínica da Clareza",
      slot: "relic",
      rarity: "incomum",
      reqLevel: 4,
      icon: "🔦",
      stats: { atk: 4, hp: 10, def: 1, crit: 0.03, speedBonus: 2, lifesteal: 0, xpMult: 0.08, selfDmgRed: 0 },
      desc: "Revela sinais semiológicos sutis na penumbra (+8% de XP ganho)."
    },
    {
      id: "r_adrenaline_hourglass",
      name: "Ampulheta de Adrenalina Pura",
      slot: "relic",
      rarity: "raro",
      reqLevel: 7,
      icon: "⏳",
      stats: { atk: 5, hp: 0, def: 0, crit: 0.05, speedBonus: 7, lifesteal: 0, xpMult: 0.10, selfDmgRed: 0 },
      desc: "Acelera as sinapses sob pressão, concedendo alto dano bônus por resposta rápida."
    },
    {
      id: "r_harrison_tome",
      name: "Grimório Proibido de Harrison",
      slot: "relic",
      rarity: "epico",
      reqLevel: 11,
      icon: "📖",
      stats: { atk: 10, hp: 24, def: 2, crit: 0.06, speedBonus: 3, lifesteal: 0, xpMult: 0.18, selfDmgRed: 0 },
      desc: "Dois volumes ancestrais levitando ao seu redor (+18% de XP ganho)."
    },
    {
      id: "r_immortal_blood_ring",
      name: "Anel da Transfusão Sombria",
      slot: "relic",
      rarity: "epico",
      reqLevel: 15,
      icon: "🩸",
      stats: { atk: 12, hp: 30, def: 0, crit: 0.08, speedBonus: 0, lifesteal: 0.25, xpMult: 0.20, selfDmgRed: 0 },
      desc: "Converte 25% de todo dano causado ao rival em regeneração imediata de HP."
    },
    {
      id: "r_crown_approval",
      name: "Selo Supremo da Aprovação R1",
      slot: "relic",
      rarity: "lendario",
      reqLevel: 20,
      icon: "🌟",
      stats: { atk: 18, hp: 55, def: 6, crit: 0.14, speedBonus: 6, lifesteal: 0.18, xpMult: 0.35, selfDmgRed: 0.15 },
      desc: "Relíquia máxima do Nível 20: amplifica todos os atributos dos primeiros colocados."
    }
  ]
};

window.getLevelInfo = function(xp) {
  const safeXp = Math.max(0, Number(xp) || 0);
  const levels = window.RPG_DATA.levels;
  let current = levels[0];
  let next = null;
  for (let i = 0; i < levels.length; i++) {
    if (safeXp >= levels[i].minXp) {
      current = levels[i];
      next = levels[i + 1] || null;
    }
  }
  const xpIntoLevel = safeXp - current.minXp;
  const xpNeededForNext = next ? (next.minXp - current.minXp) : 0;
  const xpRemaining = next ? Math.max(0, next.minXp - safeXp) : 0;
  const progress = next
    ? Math.min(100, Math.round((xpIntoLevel / xpNeededForNext) * 100))
    : 100;

  return {
    level: current.level,
    rank: current.rank,
    minXp: current.minXp,
    nextXp: next ? next.minXp : null,
    nextLevel: next ? next.level : null,
    nextRank: next ? next.rank : null,
    xpIntoLevel,
    xpNeededForNext,
    xpRemaining,
    progress
  };
};

// Retorna o próximo item a ser desbloqueado acima do nível atual
window.getNextItemUnlock = function(currentLevel) {
  const upcoming = window.RPG_DATA.items
    .filter(it => it.reqLevel > currentLevel)
    .sort((a, b) => a.reqLevel - b.reqLevel);
  return upcoming[0] || null;
};

// Garante que apenas itens cujo reqLevel <= nível do jogador permaneçam equipados
window.sanitizeEquippedForXp = function(equippedObj, xp) {
  const lvl = window.getLevelInfo(xp).level;
  const clean = {};
  ["weapon", "armor", "relic"].forEach(slot => {
    const wantedId = equippedObj && equippedObj[slot];
    const item = window.RPG_DATA.items.find(i => i.id === wantedId && i.slot === slot);
    if (item && lvl >= item.reqLevel) {
      clean[slot] = item.id;
    } else {
      clean[slot] = window.RPG_DATA.slots[slot].starterId;
    }
  });
  return clean;
};

window.computePlayerStats = function(profile) {
  const cls = window.RPG_DATA.classes.find(c => c.id === profile.classId) || window.RPG_DATA.classes[0];
  const lvlObj = window.getLevelInfo(profile.xp);
  const validEquipped = window.sanitizeEquippedForXp(profile.equipped, profile.xp);

  let hp = cls.baseHp + (lvlObj.level - 1) * 6;
  let atk = cls.baseAtk + Math.floor((lvlObj.level - 1) * 1.5);
  let def = cls.baseDef + Math.floor((lvlObj.level - 1) * 0.8);
  let crit = cls.baseCrit;
  let speedBonus = 0;
  let lifesteal = 0;
  let xpMult = 1.0;
  let selfDmgRed = cls.id === "guardian" ? 0.30 : 0;

  Object.values(validEquipped).forEach(itemId => {
    const item = window.RPG_DATA.items.find(i => i.id === itemId);
    if (item && lvlObj.level >= item.reqLevel) {
      hp += item.stats.hp || 0;
      atk += item.stats.atk || 0;
      def += item.stats.def || 0;
      crit += item.stats.crit || 0;
      speedBonus += item.stats.speedBonus || 0;
      lifesteal += item.stats.lifesteal || 0;
      xpMult += item.stats.xpMult || 0;
      selfDmgRed = Math.min(0.70, selfDmgRed + (item.stats.selfDmgRed || 0));
    }
  });

  return {
    classInfo: cls,
    level: lvlObj.level,
    rank: lvlObj.rank,
    maxHp: Math.round(hp),
    atk: Math.round(atk),
    def: Math.round(def),
    crit: Math.min(0.75, crit),
    speedBonus: Math.round(speedBonus),
    lifesteal: Math.min(0.60, lifesteal),
    xpMult: xpMult,
    selfDmgRed: selfDmgRed
  };
};
