// مشغل اللعبة المستقل - استوديو فورج للألعاب (ForgeEngine Studio)
const PROJECT_DATA = {"id":"proj3d_ha8d9xp","name":"مضمار الأبطال 3D","description":"لعبة تحدي مضمار عوائق ثلاثية الأبعاد","mode":"3d","activeSceneId":"scene_3d_arena","version":"1.0.0","updatedAt":"2026-12-02T15:08:55.739Z","scenes":[{"id":"scene_3d_arena","name":"المضمار الرئيسي 3D","settings":{"gravity":22,"backgroundColor":"#0c1322","fogColor":"#0c1322","fogDensity":0.018,"ambientIntensity":0.75,"sunIntensity":1.65,"cameraMode":"follow","physics2DMode":"platformer","gridSnap":true,"gridSize":1,"showGrid":true},"entities":[{"id":"ent_player_3d","name":"المركبة الكروية","kind":"player","visible":true,"locked":false,"position":{"x":0,"y":1.8,"z":7},"rotation":{"x":0,"y":0,"z":0},"scale":{"x":1,"y":1,"z":1},"material":{"color":"#38bdf8","roughness":0.22,"metalness":0.72,"opacity":1},"physics":{"enabled":true,"bodyType":"dynamic","collider":"sphere","mass":1,"friction":0.85,"restitution":0.2,"useGravity":true},"gameplay":{"tag":"player","isPlayer":true,"moveSpeed":8.5,"jumpForce":9.5,"pointsValue":0,"damageValue":0},"logicBlocks":[],"script":"function onStart(ctx) {\n  ctx.log('انطلق في المضمار الثلاثي الأبعاد واجمع الجواهر الذهبية!');\n}"},{"id":"ent_start_deck","name":"ساحة الانطلاق","kind":"platform","visible":true,"locked":false,"position":{"x":0,"y":0,"z":6},"rotation":{"x":0,"y":0,"z":0},"scale":{"x":9,"y":0.8,"z":8},"material":{"color":"#1e293b","roughness":0.7,"metalness":0.25,"opacity":1},"physics":{"enabled":true,"bodyType":"static","collider":"box","mass":0,"friction":0.85,"restitution":0,"useGravity":false},"gameplay":{"tag":"ground","isPlayer":false,"moveSpeed":0,"jumpForce":0,"pointsValue":0,"damageValue":0},"logicBlocks":[],"script":""},{"id":"ent_bridge_3d","name":"الجسر الأوسط","kind":"platform","visible":true,"locked":false,"position":{"x":0,"y":0.3,"z":-2.5},"rotation":{"x":0,"y":0,"z":0},"scale":{"x":4.5,"y":0.7,"z":8},"material":{"color":"#334155","roughness":0.65,"metalness":0.3,"opacity":1},"physics":{"enabled":true,"bodyType":"static","collider":"box","mass":0,"friction":0.85,"restitution":0,"useGravity":false},"gameplay":{"tag":"ground","isPlayer":false,"moveSpeed":0,"jumpForce":0,"pointsValue":0,"damageValue":0},"logicBlocks":[],"script":""},{"id":"ent_moving_plat_3d","name":"المنصة العائمة المتحركة","kind":"platform","visible":true,"locked":false,"position":{"x":0,"y":0.2,"z":-10.5},"rotation":{"x":0,"y":0,"z":0},"scale":{"x":3.1,"y":0.65,"z":2.5},"material":{"color":"#0284c7","roughness":0.35,"metalness":0.5,"opacity":1},"physics":{"enabled":true,"bodyType":"kinematic","collider":"box","mass":0,"friction":0.9,"restitution":0,"useGravity":false},"gameplay":{"tag":"ground","isPlayer":false,"moveSpeed":0,"jumpForce":0,"pointsValue":0,"damageValue":0,"patrolAxis":"x","patrolRange":2.4,"patrolSpeed":1.5},"logicBlocks":[],"script":""},{"id":"ent_finish_deck","name":"منصة النهاية","kind":"platform","visible":true,"locked":false,"position":{"x":0,"y":1,"z":-18.5},"rotation":{"x":0,"y":0,"z":0},"scale":{"x":8,"y":0.8,"z":7},"material":{"color":"#1e293b","roughness":0.65,"metalness":0.25,"opacity":1},"physics":{"enabled":true,"bodyType":"static","collider":"box","mass":0,"friction":0.85,"restitution":0,"useGravity":false},"gameplay":{"tag":"ground","isPlayer":false,"moveSpeed":0,"jumpForce":0,"pointsValue":0,"damageValue":0},"logicBlocks":[],"script":""},{"id":"ent_hazard_3d_1","name":"العائق الدوّار","kind":"hazard","visible":true,"locked":false,"position":{"x":0,"y":1.4,"z":-2.5},"rotation":{"x":0,"y":0,"z":0},"scale":{"x":1.1,"y":1.1,"z":1.1},"material":{"color":"#ef4444","roughness":0.25,"metalness":0.6,"opacity":1,"emissive":"#dc2626","emissiveIntensity":0.5},"physics":{"enabled":true,"bodyType":"kinematic","collider":"box","mass":0,"friction":0.4,"restitution":0.5,"useGravity":false},"gameplay":{"tag":"hazard","isPlayer":false,"moveSpeed":0,"jumpForce":0,"pointsValue":0,"damageValue":30,"patrolAxis":"x","patrolRange":1.6,"patrolSpeed":2.4},"logicBlocks":[],"script":""},{"id":"gem3d_s7y4huv","name":"جوهرة الانطلاق","kind":"collectible","visible":true,"locked":false,"position":{"x":0.02,"y":1.37,"z":3.22},"rotation":{"x":0,"y":0,"z":0},"scale":{"x":0.9,"y":0.9,"z":0.9},"material":{"color":"#fbbf24","roughness":0.15,"metalness":0.9,"opacity":1,"emissive":"#f59e0b","emissiveIntensity":0.45},"physics":{"enabled":true,"bodyType":"kinematic","collider":"sphere","mass":0,"friction":0,"restitution":0,"useGravity":false},"gameplay":{"tag":"collectible","isPlayer":false,"moveSpeed":0,"jumpForce":0,"pointsValue":10,"damageValue":0,"patrolAxis":"y","patrolRange":0.25,"patrolSpeed":2.6},"logicBlocks":[{"id":"blk_kf2xaov","enabled":true,"trigger":"onUpdate","action":"rotate","actionParams":{"x":0,"y":2.2,"z":0}},{"id":"blk_2a7gswl","enabled":true,"trigger":"onCollide","triggerTargetTag":"player","action":"addScore","actionParams":{"value":10}},{"id":"blk_kygt7m0","enabled":true,"trigger":"onCollide","triggerTargetTag":"player","action":"playSound","actionParams":{"sound":"coin"}},{"id":"blk_pbi4vsj","enabled":true,"trigger":"onCollide","triggerTargetTag":"player","action":"destroySelf","actionParams":{}}],"script":""},{"id":"gem3d_2g7iidi","name":"جوهرة الجسر 1","kind":"collectible","visible":true,"locked":false,"position":{"x":-1.2,"y":1.6,"z":-0.5},"rotation":{"x":0,"y":0,"z":0},"scale":{"x":0.9,"y":0.9,"z":0.9},"material":{"color":"#fbbf24","roughness":0.15,"metalness":0.9,"opacity":1,"emissive":"#f59e0b","emissiveIntensity":0.45},"physics":{"enabled":true,"bodyType":"kinematic","collider":"sphere","mass":0,"friction":0,"restitution":0,"useGravity":false},"gameplay":{"tag":"collectible","isPlayer":false,"moveSpeed":0,"jumpForce":0,"pointsValue":10,"damageValue":0,"patrolAxis":"y","patrolRange":0.25,"patrolSpeed":2.6},"logicBlocks":[{"id":"blk_fluocdw","enabled":true,"trigger":"onUpdate","action":"rotate","actionParams":{"x":0,"y":2.2,"z":0}},{"id":"blk_evtw0pb","enabled":true,"trigger":"onCollide","triggerTargetTag":"player","action":"addScore","actionParams":{"value":10}},{"id":"blk_ko8pcvl","enabled":true,"trigger":"onCollide","triggerTargetTag":"player","action":"playSound","actionParams":{"sound":"coin"}},{"id":"blk_05xysa1","enabled":true,"trigger":"onCollide","triggerTargetTag":"player","action":"destroySelf","actionParams":{}}],"script":""},{"id":"gem3d_2g4lxgx","name":"جوهرة الجسر 2","kind":"collectible","visible":true,"locked":false,"position":{"x":1.2,"y":1.6,"z":-4.5},"rotation":{"x":0,"y":0,"z":0},"scale":{"x":0.9,"y":0.9,"z":0.9},"material":{"color":"#fbbf24","roughness":0.15,"metalness":0.9,"opacity":1,"emissive":"#f59e0b","emissiveIntensity":0.45},"physics":{"enabled":true,"bodyType":"kinematic","collider":"sphere","mass":0,"friction":0,"restitution":0,"useGravity":false},"gameplay":{"tag":"collectible","isPlayer":false,"moveSpeed":0,"jumpForce":0,"pointsValue":10,"damageValue":0,"patrolAxis":"y","patrolRange":0.25,"patrolSpeed":2.6},"logicBlocks":[{"id":"blk_ly4cgjx","enabled":true,"trigger":"onUpdate","action":"rotate","actionParams":{"x":0,"y":2.2,"z":0}},{"id":"blk_2y883cc","enabled":true,"trigger":"onCollide","triggerTargetTag":"player","action":"addScore","actionParams":{"value":10}},{"id":"blk_vhr2odf","enabled":true,"trigger":"onCollide","triggerTargetTag":"player","action":"playSound","actionParams":{"sound":"coin"}},{"id":"blk_ypmk3cz","enabled":true,"trigger":"onCollide","triggerTargetTag":"player","action":"destroySelf","actionParams":{}}],"script":""},{"id":"gem3d_11e4ep9","name":"جوهرة العبور","kind":"collectible","visible":true,"locked":false,"position":{"x":0,"y":2.1,"z":-10.5},"rotation":{"x":0,"y":0,"z":0},"scale":{"x":0.9,"y":0.9,"z":0.9},"material":{"color":"#fbbf24","roughness":0.15,"metalness":0.9,"opacity":1,"emissive":"#f59e0b","emissiveIntensity":0.45},"physics":{"enabled":true,"bodyType":"kinematic","collider":"sphere","mass":0,"friction":0,"restitution":0,"useGravity":false},"gameplay":{"tag":"collectible","isPlayer":false,"moveSpeed":0,"jumpForce":0,"pointsValue":10,"damageValue":0,"patrolAxis":"y","patrolRange":0.25,"patrolSpeed":2.6},"logicBlocks":[{"id":"blk_ohjcgc8","enabled":true,"trigger":"onUpdate","action":"rotate","actionParams":{"x":0,"y":2.2,"z":0}},{"id":"blk_wty50jo","enabled":true,"trigger":"onCollide","triggerTargetTag":"player","action":"addScore","actionParams":{"value":10}},{"id":"blk_ofnm9bz","enabled":true,"trigger":"onCollide","triggerTargetTag":"player","action":"playSound","actionParams":{"sound":"coin"}},{"id":"blk_enow44g","enabled":true,"trigger":"onCollide","triggerTargetTag":"player","action":"destroySelf","actionParams":{}}],"script":""},{"id":"ent_goal_3d","name":"بوابة النصر 3D","kind":"goal","visible":true,"locked":false,"position":{"x":0,"y":2.7,"z":-20.2},"rotation":{"x":0,"y":0,"z":0},"scale":{"x":1.8,"y":2.5,"z":1.2},"material":{"color":"#10b981","roughness":0.18,"metalness":0.75,"opacity":1,"emissive":"#10b981","emissiveIntensity":0.6},"physics":{"enabled":true,"bodyType":"kinematic","collider":"box","mass":0,"friction":0,"restitution":0,"useGravity":false},"gameplay":{"tag":"goal","isPlayer":false,"moveSpeed":0,"jumpForce":0,"pointsValue":50,"damageValue":0},"logicBlocks":[],"script":""},{"id":"ent_light_accent","name":"إضاءة البوابة","kind":"light","visible":true,"locked":false,"position":{"x":0,"y":4.5,"z":-19},"rotation":{"x":0,"y":0,"z":0},"scale":{"x":1,"y":1,"z":1},"material":{"color":"#34d399","roughness":0.1,"metalness":0,"opacity":1,"emissive":"#10b981","emissiveIntensity":1.6},"physics":{"enabled":false,"bodyType":"static","collider":"sphere","mass":0,"friction":0,"restitution":0,"useGravity":false},"gameplay":{"tag":"light","isPlayer":false,"moveSpeed":0,"jumpForce":0,"pointsValue":0,"damageValue":0},"logicBlocks":[],"script":""}]}]};

const AudioSynth = (() => {
  let ctx = null;
  function getCtx() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (C) ctx = new C();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  return {
    play(type) {
      const c = getCtx();
      if (!c) return;
      const now = c.currentTime;
      const o = c.createOscillator();
      const g = c.createGain();
      o.connect(g);
      g.connect(c.destination);
      if (type === 'jump') {
        o.type = 'sine';
        o.frequency.setValueAtTime(240, now);
        o.frequency.exponentialRampToValueAtTime(560, now + 0.14);
        g.gain.setValueAtTime(0.15, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        o.start(now); o.stop(now + 0.17);
      } else if (type === 'coin') {
        o.type = 'triangle';
        o.frequency.setValueAtTime(660, now);
        o.frequency.setValueAtTime(990, now + 0.06);
        g.gain.setValueAtTime(0.16, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        o.start(now); o.stop(now + 0.23);
      } else if (type === 'hit') {
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(160, now);
        o.frequency.exponentialRampToValueAtTime(55, now + 0.18);
        g.gain.setValueAtTime(0.18, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        o.start(now); o.stop(now + 0.21);
      } else {
        o.type = 'triangle';
        o.frequency.setValueAtTime(523, now);
        o.frequency.setValueAtTime(784, now + 0.09);
        o.frequency.setValueAtTime(1046, now + 0.18);
        g.gain.setValueAtTime(0.16, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        o.start(now); o.stop(now + 0.36);
      }
    }
  };
})();

const hudScore = document.getElementById('hud-score');
const hudHealth = document.getElementById('hud-health');
const overlayEl = document.getElementById('game-overlay');
const overlayTitle = document.getElementById('overlay-title');
const overlaySub = document.getElementById('overlay-sub');
const restartBtn = document.getElementById('restart-btn');

const keys = {};
window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
    e.preventDefault();
  }
});
window.addEventListener('keyup', (e) => { keys[e.code] = false; });

function compileScript(code) {
  if (!code || !code.trim()) return {};
  try {
    const fn = new Function('"use strict"; let onStart, onUpdate, onCollide; ' + code + '; return { onStart: typeof onStart==="function"?onStart:undefined, onUpdate: typeof onUpdate==="function"?onUpdate:undefined, onCollide: typeof onCollide==="function"?onCollide:undefined };');
    return fn();
  } catch { return {}; }
}

function getScene() {
  return PROJECT_DATA.scenes.find((s) => s.id === PROJECT_DATA.activeSceneId) || PROJECT_DATA.scenes[0];
}

if (PROJECT_DATA.mode === '2d') {
  start2DRuntime();
} else {
  start3DRuntime();
}

function start2DRuntime() {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  let state = null;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function init() {
    const scene = getScene();
    const entities = scene.entities.map((e) => ({
      ...JSON.parse(JSON.stringify(e)),
      vx: 0, vy: 0, grounded: false, active: e.visible !== false,
      originX: e.position.x, originY: e.position.y,
      compiled: compileScript(e.script),
      timerAccum: {}
    }));
    state = {
      scene, entities, score: 0, health: 100, status: 'playing', time: 0,
      camX: 0, camY: 0, particles: [], invuln: 0
    };
    overlayEl.classList.remove('visible');
    hudScore.textContent = '0';
    hudHealth.textContent = '100%';
    entities.forEach((ent) => {
      if (ent.compiled.onStart) {
        try { ent.compiled.onStart(makeCtx(ent)); } catch {}
      }
    });
  }

  function spawnParticles(x, y, color) {
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12;
      const sp = 60 + Math.random() * 140;
      state.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.45, color: color || '#facc15' });
    }
  }

  function makeCtx(ent) {
    return {
      entity: { id: ent.id, name: ent.name, tag: ent.gameplay.tag, x: ent.position.x, y: ent.position.y, vx: ent.vx, vy: ent.vy },
      input: { left: !!(keys.ArrowLeft||keys.KeyA), right: !!(keys.ArrowRight||keys.KeyD), up: !!(keys.ArrowUp||keys.KeyW), down: !!(keys.ArrowDown||keys.KeyS), jump: !!(keys.Space||keys.ArrowUp||keys.KeyW) },
      move: (dx, dy) => { ent.position.x += dx; ent.position.y += dy; },
      applyForce: (fx, fy) => { ent.vx += fx; ent.vy += fy; },
      addScore: (v) => { state.score += v; hudScore.textContent = String(state.score); },
      damage: (v) => {
        if (state.invuln > 0) return;
        state.health = Math.max(0, state.health - v);
        state.invuln = 0.7;
        hudHealth.textContent = state.health + '%';
        AudioSynth.play('hit');
        if (state.health <= 0) endGame('lost');
      },
      playSound: (s) => AudioSynth.play(s),
      spawnParticle: (c) => spawnParticles(ent.position.x, ent.position.y, c),
      destroySelf: () => { ent.active = false; },
      winGame: () => endGame('won'),
      log: () => {}
    };
  }

  function endGame(res) {
    if (state.status !== 'playing') return;
    state.status = res;
    if (res === 'won') { AudioSynth.play('win'); overlayTitle.textContent = 'أحسنت! فزت بالمرحلة'; }
    else { overlayTitle.textContent = 'انتهت المحاولة!'; }
    overlaySub.textContent = 'النتيجة النهائية: ' + state.score + ' نقطة';
    overlayEl.classList.add('visible');
  }

  restartBtn.addEventListener('click', init);
  init();

  let last = performance.now();
  function tick(now) {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    if (state.status === 'playing') {
      state.time += dt;
      if (state.invuln > 0) state.invuln -= dt;
      const isTopDown = state.scene.settings.physics2DMode === 'topdown';
      const grav = isTopDown ? 0 : state.scene.settings.gravity;
      const statics = state.entities.filter((e) => e.active && e.physics.enabled && e.physics.bodyType !== 'dynamic');

      state.entities.forEach((ent) => {
        if (!ent.active) return;
        if (ent.gameplay.patrolAxis && ent.gameplay.patrolAxis !== 'none') {
          const range = ent.gameplay.patrolRange || 80;
          const speed = ent.gameplay.patrolSpeed || 2;
          const offset = Math.sin(state.time * speed) * range;
          if (ent.gameplay.patrolAxis === 'x') ent.position.x = ent.originX + offset;
          if (ent.gameplay.patrolAxis === 'y') ent.position.y = ent.originY + offset;
        }
        if (ent.gameplay.isPlayer) {
          const spd = ent.gameplay.moveSpeed || 280;
          if (keys.ArrowLeft || keys.KeyA) ent.vx = -spd;
          else if (keys.ArrowRight || keys.KeyD) ent.vx = spd;
          else ent.vx *= 0.78;
          if (isTopDown) {
            if (keys.ArrowUp || keys.KeyW) ent.vy = spd;
            else if (keys.ArrowDown || keys.KeyS) ent.vy = -spd;
            else ent.vy *= 0.78;
          } else if ((keys.Space || keys.ArrowUp || keys.KeyW) && ent.grounded) {
            ent.vy = ent.gameplay.jumpForce || 540;
            ent.grounded = false;
            AudioSynth.play('jump');
          }
        }
        if (ent.physics.enabled && ent.physics.bodyType === 'dynamic') {
          if (ent.physics.useGravity && !isTopDown) ent.vy -= grav * dt;
          ent.position.x += ent.vx * dt;
          ent.position.y += ent.vy * dt;
          ent.grounded = false;
          statics.forEach((s) => {
            if (s.kind === 'collectible' || s.kind === 'goal' || s.kind === 'hazard') return;
            const dx = ent.position.x - s.position.x;
            const dy = ent.position.y - s.position.y;
            const px = (ent.scale.x + s.scale.x) / 2 - Math.abs(dx);
            const py = (ent.scale.y + s.scale.y) / 2 - Math.abs(dy);
            if (px > 0 && py > 0) {
              if (px < py) {
                ent.position.x += dx > 0 ? px : -px;
                ent.vx = 0;
              } else {
                if (dy > 0) { ent.position.y += py; ent.grounded = true; }
                else { ent.position.y -= py; }
                ent.vy = 0;
              }
            }
          });
          if (!isTopDown && ent.position.y < -650 && ent.gameplay.isPlayer) endGame('lost');
        }
        if (ent.compiled.onUpdate) { try { ent.compiled.onUpdate(makeCtx(ent), dt); } catch {} }
      });

      const player = state.entities.find((e) => e.active && e.gameplay.isPlayer);
      if (player) {
        state.entities.forEach((other) => {
          if (!other.active || other.id === player.id) return;
          const overlap = Math.abs(player.position.x - other.position.x) < (player.scale.x + other.scale.x) / 2 &&
                          Math.abs(player.position.y - other.position.y) < (player.scale.y + other.scale.y) / 2;
          if (!overlap) return;
          if (other.kind === 'collectible') {
            other.active = false;
            state.score += other.gameplay.pointsValue || 10;
            hudScore.textContent = String(state.score);
            AudioSynth.play('coin');
            spawnParticles(other.position.x, other.position.y, other.material.color);
          } else if (other.kind === 'hazard') {
            makeCtx(player).damage(other.gameplay.damageValue || 25);
          } else if (other.kind === 'goal') {
            state.score += other.gameplay.pointsValue || 50;
            hudScore.textContent = String(state.score);
            endGame('won');
          }
        });
        state.camX += (player.position.x - state.camX) * 0.1;
        state.camY += (player.position.y - state.camY) * 0.1;
      }
      state.particles = state.particles.filter((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; return p.life > 0; });
    }

    ctx.fillStyle = state.scene.settings.backgroundColor || '#0b0e14';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(canvas.width / 2 - state.camX, canvas.height / 2 + state.camY);

    state.entities.forEach((ent) => {
      if (!ent.active) return;
      ctx.save();
      ctx.translate(ent.position.x, -ent.position.y);
      ctx.rotate(-ent.rotation.z);
      ctx.fillStyle = ent.material.color;
      if (ent.material.spriteShape === 'circle') {
        ctx.beginPath(); ctx.arc(0, 0, ent.scale.x / 2, 0, Math.PI * 2); ctx.fill();
      } else if (ent.material.spriteShape === 'diamond') {
        ctx.beginPath(); ctx.moveTo(0, -ent.scale.y/2); ctx.lineTo(ent.scale.x/2, 0); ctx.lineTo(0, ent.scale.y/2); ctx.lineTo(-ent.scale.x/2, 0); ctx.closePath(); ctx.fill();
      } else if (ent.material.spriteShape === 'triangle') {
        ctx.beginPath(); ctx.moveTo(0, -ent.scale.y/2); ctx.lineTo(ent.scale.x/2, ent.scale.y/2); ctx.lineTo(-ent.scale.x/2, ent.scale.y/2); ctx.closePath(); ctx.fill();
      } else {
        ctx.fillRect(-ent.scale.x/2, -ent.scale.y/2, ent.scale.x, ent.scale.y);
      }
      ctx.restore();
    });

    state.particles.forEach((p) => {
      ctx.globalAlpha = Math.max(0, p.life * 2);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, -p.y, 4, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.restore();
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

async function start3DRuntime() {
  const THREE = await import('https://unpkg.com/three@0.175.0/build/three.module.js');
  const canvas = document.getElementById('game-canvas');
  const sceneCfg = getScene();

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(sceneCfg.settings.backgroundColor || '#0c1322');
  scene.fog = new THREE.FogExp2(sceneCfg.settings.fogColor || '#0c1322', sceneCfg.settings.fogDensity || 0.015);

  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 300);
  camera.position.set(0, 7, 14);

  scene.add(new THREE.HemisphereLight(0x93c5fd, 0x1e293b, sceneCfg.settings.ambientIntensity || 0.75));
  const sun = new THREE.DirectionalLight(0xfffbeb, sceneCfg.settings.sunIntensity || 1.6);
  sun.position.set(12, 20, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);

  let runtimeList = [];
  let score = 0;
  let health = 100;
  let status = 'playing';
  let elapsed = 0;
  let invuln = 0;

  function buildEntities() {
    runtimeList.forEach((r) => scene.remove(r.mesh));
    runtimeList = [];
    score = 0; health = 100; status = 'playing'; elapsed = 0; invuln = 0;
    hudScore.textContent = '0';
    hudHealth.textContent = '100%';
    overlayEl.classList.remove('visible');

    sceneCfg.entities.forEach((ent) => {
      if (ent.kind === 'light') {
        const pl = new THREE.PointLight(ent.material.color, 2.5, 25);
        pl.position.set(ent.position.x, ent.position.y, ent.position.z);
        scene.add(pl);
        runtimeList.push({ ent: JSON.parse(JSON.stringify(ent)), mesh: pl, vx: 0, vy: 0, vz: 0, grounded: false, active: true, origin: { ...ent.position } });
        return;
      }
      let geo;
      if (ent.kind === 'player' || ent.kind === 'sphere') geo = new THREE.SphereGeometry(0.55, 24, 24);
      else if (ent.kind === 'collectible') geo = new THREE.OctahedronGeometry(0.45, 0);
      else if (ent.kind === 'hazard') geo = new THREE.ConeGeometry(0.55, 1.1, 6);
      else geo = new THREE.BoxGeometry(1, 1, 1);

      const mat = new THREE.MeshStandardMaterial({
        color: ent.material.color,
        roughness: ent.material.roughness ?? 0.5,
        metalness: ent.material.metalness ?? 0.2,
        emissive: ent.material.emissive || '#000000',
        emissiveIntensity: ent.material.emissiveIntensity || 0
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(ent.position.x, ent.position.y, ent.position.z);
      if (ent.kind !== 'player' && ent.kind !== 'collectible' && ent.kind !== 'hazard') {
        mesh.scale.set(ent.scale.x, ent.scale.y, ent.scale.z);
      } else {
        mesh.scale.setScalar(ent.scale.x);
      }
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      runtimeList.push({
        ent: JSON.parse(JSON.stringify(ent)),
        mesh,
        vx: 0, vy: 0, vz: 0, grounded: false, active: ent.visible !== false,
        origin: { ...ent.position }
      });
    });
  }

  function finish(res) {
    if (status !== 'playing') return;
    status = res;
    if (res === 'won') { AudioSynth.play('win'); overlayTitle.textContent = 'مبروك! أكملت المضمار الثلاثي الأبعاد'; }
    else { overlayTitle.textContent = 'انتهت المحاولة!'; }
    overlaySub.textContent = 'النتيجة: ' + score + ' نقطة';
    overlayEl.classList.add('visible');
  }

  restartBtn.addEventListener('click', buildEntities);
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  buildEntities();
  let last = performance.now();
  function animate(now) {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    if (status === 'playing') {
      elapsed += dt;
      if (invuln > 0) invuln -= dt;
      const grav = sceneCfg.settings.gravity || 20;
      const statics = runtimeList.filter((r) => r.active && r.ent.kind === 'platform');

      runtimeList.forEach((r) => {
        if (!r.active) return;
        const e = r.ent;
        if (e.gameplay.patrolAxis && e.gameplay.patrolAxis !== 'none') {
          const off = Math.sin(elapsed * (e.gameplay.patrolSpeed || 2)) * (e.gameplay.patrolRange || 2);
          if (e.gameplay.patrolAxis === 'x') r.mesh.position.x = r.origin.x + off;
          if (e.gameplay.patrolAxis === 'y') r.mesh.position.y = r.origin.y + off;
          if (e.gameplay.patrolAxis === 'z') r.mesh.position.z = r.origin.z + off;
        }
        if (e.kind === 'collectible') r.mesh.rotation.y += dt * 2.2;
        if (e.gameplay.isPlayer) {
          const spd = e.gameplay.moveSpeed || 8;
          let mx = 0, mz = 0;
          if (keys.ArrowLeft || keys.KeyA) mx -= 1;
          if (keys.ArrowRight || keys.KeyD) mx += 1;
          if (keys.ArrowUp || keys.KeyW) mz -= 1;
          if (keys.ArrowDown || keys.KeyS) mz += 1;
          r.vx = mx * spd;
          r.vz = mz * spd;
          if (keys.Space && r.grounded) { r.vy = e.gameplay.jumpForce || 9; r.grounded = false; AudioSynth.play('jump'); }
        }
        if (e.physics.enabled && e.physics.bodyType === 'dynamic') {
          if (e.physics.useGravity) r.vy -= grav * dt;
          r.mesh.position.x += r.vx * dt;
          r.mesh.position.y += r.vy * dt;
          r.mesh.position.z += r.vz * dt;
          r.grounded = false;
          statics.forEach((s) => {
            const hx = s.ent.scale.x / 2 + 0.5;
            const hz = s.ent.scale.z / 2 + 0.5;
            const top = s.mesh.position.y + s.ent.scale.y / 2;
            const bot = s.mesh.position.y - s.ent.scale.y / 2;
            if (Math.abs(r.mesh.position.x - s.mesh.position.x) < hx && Math.abs(r.mesh.position.z - s.mesh.position.z) < hz) {
              if (r.mesh.position.y - 0.55 <= top && r.mesh.position.y > bot && r.vy <= 0) {
                r.mesh.position.y = top + 0.55;
                r.vy = 0;
                r.grounded = true;
              }
            }
          });
          if (e.gameplay.isPlayer && r.mesh.position.y < -12) finish('lost');
        }
      });

      const player = runtimeList.find((r) => r.active && r.ent.gameplay.isPlayer);
      if (player) {
        runtimeList.forEach((other) => {
          if (!other.active || other === player || other.ent.kind === 'platform' || other.ent.kind === 'light') return;
          if (player.mesh.position.distanceTo(other.mesh.position) < 1.25) {
            if (other.ent.kind === 'collectible') {
              other.active = false; other.mesh.visible = false;
              score += other.ent.gameplay.pointsValue || 10;
              hudScore.textContent = String(score);
              AudioSynth.play('coin');
            } else if (other.ent.kind === 'hazard' && invuln <= 0) {
              health = Math.max(0, health - (other.ent.gameplay.damageValue || 25));
              invuln = 0.8;
              hudHealth.textContent = health + '%';
              AudioSynth.play('hit');
              if (health <= 0) finish('lost');
            } else if (other.ent.kind === 'goal') {
              score += other.ent.gameplay.pointsValue || 50;
              hudScore.textContent = String(score);
              finish('won');
            }
          }
        });
        const targetCam = new THREE.Vector3(player.mesh.position.x, player.mesh.position.y + 5.5, player.mesh.position.z + 8.5);
        camera.position.lerp(targetCam, 0.08);
        camera.lookAt(player.mesh.position.x, player.mesh.position.y + 0.5, player.mesh.position.z - 2);
      }
    }
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}
