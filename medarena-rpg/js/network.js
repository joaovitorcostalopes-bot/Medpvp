// ============================================================================
// MEDARENA RPG - MOTOR MULTIPLAYER EM TEMPO REAL (WebRTC PeerJS + BroadcastChannel)
// ============================================================================

class ArenaNetwork {
  constructor() {
    this.mode = null; // 'host' | 'guest' | 'bot'
    this.roomCode = null;
    this.peer = null;
    this.conn = null;
    this.bc = null;
    this.transport = null; // 'broadcast' | 'webrtc'
    this.seenMsgIds = new Set();
    this.handlers = {};
    this.connected = false;
  }

  on(event, fn) {
    this.handlers[event] = fn;
  }

  emitLocal(event, data) {
    if (this.handlers[event]) {
      this.handlers[event](data);
    }
  }

  generateRoomCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
  }

  cleanup() {
    this.connected = false;
    this.transport = null;
    if (this.conn) {
      try { this.conn.close(); } catch (e) {}
      this.conn = null;
    }
    if (this.peer) {
      try { this.peer.destroy(); } catch (e) {}
      this.peer = null;
    }
    if (this.bc) {
      try { this.bc.close(); } catch (e) {}
      this.bc = null;
    }
    this.seenMsgIds.clear();
  }

  // Cria sala como Host (escuta simultaneamente BroadcastChannel local e WebRTC PeerJS online)
  createRoom(hostFighter, config) {
    this.cleanup();
    this.mode = "host";
    this.roomCode = this.generateRoomCode();

    // 1. Canal instantâneo entre abas do mesmo navegador (zero latência, funciona até offline)
    if (typeof BroadcastChannel !== "undefined") {
      this.bc = new BroadcastChannel("medarena_pvp_" + this.roomCode);
      this.bc.onmessage = (ev) => {
        this._handleIncomingPacket(ev.data, "broadcast");
      };
    }

    // 2. Canal online global WebRTC via PeerJS (para jogar entre computadores/celulares diferentes)
    if (typeof Peer !== "undefined") {
      const peerId = "medarena-rpg-room-" + this.roomCode;
      try {
        this.peer = new Peer(peerId, { debug: 0 });
        this.peer.on("open", () => {
          this.emitLocal("signaling_ready", { roomCode: this.roomCode, online: true });
        });
        this.peer.on("connection", (conn) => {
          this.conn = conn;
          conn.on("open", () => {
            if (!this.transport) this.transport = "webrtc";
          });
          conn.on("data", (data) => {
            this._handleIncomingPacket(data, "webrtc");
          });
          conn.on("close", () => {
            if (this.transport === "webrtc") {
              this.connected = false;
              this.emitLocal("peer_disconnected", {});
            }
          });
        });
        this.peer.on("error", (err) => {
          console.warn("Aviso PeerJS (modo local multi-aba segue ativo):", err.type || err);
          this.emitLocal("signaling_ready", { roomCode: this.roomCode, online: false });
        });
      } catch (err) {
        this.emitLocal("signaling_ready", { roomCode: this.roomCode, online: false });
      }
    } else {
      this.emitLocal("signaling_ready", { roomCode: this.roomCode, online: false });
    }

    return this.roomCode;
  }

  // Entra em uma sala existente como Desafiante (Guest)
  joinRoom(rawCode, guestFighter) {
    this.cleanup();
    this.mode = "guest";
    this.roomCode = (rawCode || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (!this.roomCode) {
      this.emitLocal("join_error", { message: "Digite um código de sala válido." });
      return;
    }

    let joined = false;
    const sendHello = () => {
      this.send("GUEST_JOIN", { fighter: guestFighter });
    };

    // 1. Tenta via BroadcastChannel imediatamente (caso seja outra aba no mesmo PC)
    if (typeof BroadcastChannel !== "undefined") {
      this.bc = new BroadcastChannel("medarena_pvp_" + this.roomCode);
      this.bc.onmessage = (ev) => {
        if (!joined && ev.data && ev.data.sender !== this.mode) {
          joined = true;
          this.connected = true;
          if (!this.transport) this.transport = "broadcast";
        }
        this._handleIncomingPacket(ev.data, "broadcast");
      };
      // Dispara ping inicial no BroadcastChannel
      this._sendRaw({
        id: "init_bc_" + Date.now() + "_" + Math.random(),
        sender: "guest",
        type: "GUEST_JOIN",
        payload: { fighter: guestFighter }
      }, "broadcast");
    }

    // 2. Tenta via WebRTC PeerJS (caso esteja em dispositivos/redes diferentes)
    if (typeof Peer !== "undefined") {
      try {
        this.peer = new Peer(undefined, { debug: 0 });
        this.peer.on("open", () => {
          if (joined && this.transport === "broadcast") return;
          const hostPeerId = "medarena-rpg-room-" + this.roomCode;
          const conn = this.peer.connect(hostPeerId, { reliable: true });
          this.conn = conn;

          conn.on("open", () => {
            if (!joined) {
              joined = true;
              this.connected = true;
              this.transport = "webrtc";
              sendHello();
            }
          });

          conn.on("data", (data) => {
            this._handleIncomingPacket(data, "webrtc");
          });

          conn.on("close", () => {
            if (this.transport === "webrtc") {
              this.connected = false;
              this.emitLocal("peer_disconnected", {});
            }
          });

          conn.on("error", (err) => {
            console.warn("Erro conexão WebRTC:", err);
          });
        });

        this.peer.on("error", (err) => {
          if (!joined) {
            this.emitLocal("join_error", {
              message: "Não foi possível localizar a sala " + this.roomCode + ". Verifique o código com o anfitrião."
            });
          }
        });
      } catch (e) {
        console.warn("Falha ao inicializar PeerJS:", e);
      }
    }

    // Timeout de segurança caso ninguém responda em 9 segundos
    setTimeout(() => {
      if (!this.connected && this.mode === "guest") {
        this.emitLocal("join_error", {
          message: "Tempo esgotado ao buscar a sala " + this.roomCode + ". Confira se a sala está aberta."
        });
      }
    }, 9000);
  }

  send(type, payload = {}) {
    const packet = {
      id: Date.now() + "_" + Math.random().toString(36).slice(2, 9),
      sender: this.mode,
      type,
      payload
    };
    this._sendRaw(packet, this.transport);
  }

  _sendRaw(packet, preferredTransport) {
    if (preferredTransport === "webrtc" && this.conn && this.conn.open) {
      this.conn.send(packet);
      return;
    }
    if (preferredTransport === "broadcast" && this.bc) {
      this.bc.postMessage(packet);
      return;
    }
    // Se ainda negociando transporte, envia em ambos
    if (this.bc) {
      try { this.bc.postMessage(packet); } catch (e) {}
    }
    if (this.conn && this.conn.open) {
      try { this.conn.send(packet); } catch (e) {}
    }
  }

  _handleIncomingPacket(packet, sourceTransport) {
    if (!packet || !packet.id || !packet.type) return;
    if (packet.sender === this.mode) return; // Ignora próprio eco
    if (this.seenMsgIds.has(packet.id)) return;
    this.seenMsgIds.add(packet.id);

    if (!this.transport) {
      this.transport = sourceTransport;
    }
    this.connected = true;

    this.emitLocal("message", {
      type: packet.type,
      payload: packet.payload,
      transport: sourceTransport
    });
  }
}

// Perfis de Bots para treino solo (escalados para o sistema de 20 níveis)
window.BOT_OPPONENTS = {
  easy: {
    id: "bot_easy",
    name: "Golem Interno R1",
    classId: "guardian",
    xp: 120, // Nível 2
    accuracy: 0.48,
    minTime: 11,
    maxTime: 25,
    equipped: {
      weapon: "w_rusty_scalpel",
      armor: "a_scrub_tunic",
      relic: "r_nightshift_charm"
    }
  },
  medium: {
    id: "bot_medium",
    name: "Dr. Malakor (R2 Sombrio)",
    classId: "surgeon",
    xp: 1700, // Nível 7
    accuracy: 0.70,
    minTime: 7,
    maxTime: 18,
    equipped: {
      weapon: "w_runic_stetho",
      armor: "a_anatomist_leather",
      relic: "r_adrenaline_hourglass"
    }
  },
  hard: {
    id: "bot_hard",
    name: "Arquimago Preceptor",
    classId: "mage",
    xp: 6500, // Nível 13
    accuracy: 0.86,
    minTime: 4,
    maxTime: 13,
    equipped: {
      weapon: "w_obsidian_blade",
      armor: "a_chief_cuirass",
      relic: "r_harrison_tome"
    }
  }
};

window.ArenaNetwork = ArenaNetwork;
