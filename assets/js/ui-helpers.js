window.StudyMate = window.StudyMate || {};

/**
 * Shared UI utilities, SVG icon library, offline math formatting fallback,
 * native SVG analytics charts, and interactive Physics SVG laboratories.
 */
(function () {
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderMath(container) {
    if (!container) return;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false
        });
        return;
      } catch (_) {}
    }
    // Offline fallback: clean readable mathematical symbols if KaTeX CDN is unavailable
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && n.nodeValue.includes('$')) nodes.push(n);
    }
    for (const node of nodes) {
      node.nodeValue = node.nodeValue
        .replace(/\$\$/g, '')
        .replace(/\$/g, '')
        .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
        .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
        .replace(/\\implies/g, '⇒')
        .replace(/\\neq/g, '≠')
        .replace(/\\le/g, '≤')
        .replace(/\\ge/g, '≥')
        .replace(/\\pm/g, '±')
        .replace(/\\times/g, '×')
        .replace(/\\cdot/g, '·')
        .replace(/\\theta/g, 'θ')
        .replace(/\\Delta/g, 'Δ')
        .replace(/\\lambda/g, 'λ')
        .replace(/\\pi/g, 'π')
        .replace(/\\omega/g, 'ω')
        .replace(/\\sin/g, 'sin')
        .replace(/\\cos/g, 'cos')
        .replace(/\\tan/g, 'tan')
        .replace(/\\int/g, '∫')
        .replace(/\\text\{([^}]+)\}/g, '$1')
        .replace(/\^\\circ/g, '°');
    }
  }

  function showToast(message) {
    const host = document.getElementById('toast-container');
    if (!host) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    host.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function statusBadgeClass(status) {
    if (status === 'Strong') return 'badge-sage';
    if (status === 'Improving' || status === 'Average') return 'badge-sand';
    if (status === 'Needs Practice') return 'badge-danger';
    return '';
  }

  function speakGerman(text) {
    if (!('speechSynthesis' in window)) {
      showToast('Speech synthesis is not supported in this browser.');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'de-DE';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  }

  const ICONS = {
    dashboard: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>',
    mathematics: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19h16M4 15l4-4 4 4 8-8"/><circle cx="8" cy="11" r="1"/><circle cx="20" cy="7" r="1"/></svg>',
    physics: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(35 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-35 12 12)"/></svg>',
    german: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16M4 12h10M4 18h7"/><path d="m14 16 3 4 4-8"/></svg>',
    practice: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    tutor: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    progress: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3v18h18"/><path d="M7 15l4-4 4 3 5-7"/></svg>',
    settings: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    speaker: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
    flame: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>'
  };

  function renderWeeklyActivityChart(weekly) {
    if (!Array.isArray(weekly) || weekly.length === 0) {
      return '<div class="empty-state">No weekly activity recorded yet.</div>';
    }
    const width = 560, height = 210, padL = 36, padR = 16, padT = 18, padB = 32;
    const plotW = width - padL - padR, plotH = height - padT - padB;
    const maxAtt = Math.max(5, ...weekly.map((d) => d.attempted || 0));
    const slotW = plotW / weekly.length;
    const barW = Math.min(34, slotW * 0.48);

    const bars = weekly.map((d, i) => {
      const cx = padL + i * slotW + slotW / 2;
      const attH = ((d.attempted || 0) / maxAtt) * plotH;
      const corH = ((d.correct || 0) / maxAtt) * plotH;
      const x = cx - barW / 2;
      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${(padT + plotH - attH).toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(attH, 1).toFixed(1)}" rx="4" fill="#E7E4DD"></rect>
          <rect x="${x.toFixed(1)}" y="${(padT + plotH - corH).toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(corH, 0).toFixed(1)}" rx="4" fill="#A5B89A"></rect>
          <text x="${cx.toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="#777777">${escapeHtml(d.label)}</text>
          ${d.attempted > 0 ? `<text x="${cx.toFixed(1)}" y="${Math.max(12, padT + plotH - attH - 5).toFixed(1)}" text-anchor="middle" font-size="10" fill="#252525">${d.attempted}</text>` : ''}
        </g>`;
    }).join('');

    return `
      <svg viewBox="0 0 ${width} ${height}" width="100%" height="210" role="img" aria-label="Weekly learning activity chart">
        <line x1="${padL}" y1="${padT + plotH}" x2="${width - padR}" y2="${padT + plotH}" stroke="#E7E4DD" stroke-width="1"/>
        <line x1="${padL}" y1="${padT + plotH / 2}" x2="${width - padR}" y2="${padT + plotH / 2}" stroke="#F0EDE7" stroke-dasharray="3 3" stroke-width="1"/>
        <text x="${padL - 8}" y="${padT + 4}" text-anchor="end" font-size="10" fill="#777777">${maxAtt}</text>
        <text x="${padL - 8}" y="${padT + plotH + 4}" text-anchor="end" font-size="10" fill="#777777">0</text>
        ${bars}
      </svg>
      <div style="display:flex;gap:16px;font-size:0.78rem;color:#777777;margin-top:6px;">
        <span><span style="display:inline-block;width:10px;height:10px;background:#A5B89A;border-radius:2px;margin-right:5px;"></span>Correct</span>
        <span><span style="display:inline-block;width:10px;height:10px;background:#E7E4DD;border-radius:2px;margin-right:5px;"></span>Total Attempted</span>
      </div>`;
  }

  function renderSubjectComparisonChart(subjectStats) {
    return (subjectStats || []).map((s) => {
      const acc = s.exercises_completed > 0 ? s.accuracy : 0;
      return `
        <div style="margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:5px;">
            <strong>${escapeHtml(s.subject_name)}</strong>
            <span class="muted">${s.exercises_completed > 0 ? `${acc}% (${s.correct_answers}/${s.exercises_completed})` : 'No attempts yet'}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${s.slug === 'physics' ? 'sand' : ''}" style="width:${acc}%"></div>
          </div>
        </div>`;
    }).join('');
  }

  // Interactive Physics SVG Labs
  function mountPhysicsVisual(container, visualKey) {
    if (!container || !visualKey) return;
    if (visualKey === 'projectile') renderProjectileLab(container);
    else if (visualKey === 'inclined-plane' || visualKey === 'force-diagram') renderInclinedPlaneLab(container);
    else if (visualKey === 'circuit') renderCircuitLab(container);
    else if (visualKey === 'wave') renderWaveLab(container);
    else if (visualKey === 'ray-diagram') renderRayDiagramLab(container);
    else if (visualKey === 'kinematics-1d') renderKinematics1DLab(container);
  }

  function renderProjectileLab(container) {
    container.innerHTML = `
      <div class="visual-lab-card">
        <div class="card-header" style="margin-bottom:8px;">
          <strong>Interactive Projectile Motion Lab</strong>
          <span id="proj-readout" class="badge"></span>
        </div>
        <svg id="proj-svg" viewBox="0 0 520 200" width="100%" height="190" style="background:#FFFFFF;border:1px solid #E7E4DD;border-radius:8px;"></svg>
        <div class="visual-controls">
          <label>Launch Speed $v_0$: <span id="proj-v-val">22 m/s</span><input id="proj-v" type="range" min="10" max="32" value="22"></label>
          <label>Launch Angle $\\theta$: <span id="proj-a-val">45°</span><input id="proj-a" type="range" min="15" max="75" value="45"></label>
        </div>
      </div>`;
    const svg = container.querySelector('#proj-svg'), vIn = container.querySelector('#proj-v'), aIn = container.querySelector('#proj-a');
    function draw() {
      const v0 = Number(vIn.value), deg = Number(aIn.value), rad = (deg * Math.PI) / 180, g = 9.8;
      const tFlight = (2 * v0 * Math.sin(rad)) / g, range = (v0 * v0 * Math.sin(2 * rad)) / g, maxH = (v0 * v0 * Math.sin(rad) ** 2) / (2 * g);
      container.querySelector('#proj-v-val').textContent = `${v0} m/s`;
      container.querySelector('#proj-a-val').textContent = `${deg}°`;
      container.querySelector('#proj-readout').textContent = `Range: ${range.toFixed(1)} m · Max H: ${maxH.toFixed(1)} m · T: ${tFlight.toFixed(2)} s`;
      const ox = 40, gy = 172, sc = 4.2;
      let path = `M ${ox} ${gy}`;
      for (let i = 1; i <= 28; i++) {
        const t = (tFlight * i) / 28;
        path += ` L ${(ox + v0 * Math.cos(rad) * t * sc).toFixed(1)} ${(gy - (v0 * Math.sin(rad) * t - 0.5 * g * t * t) * sc).toFixed(1)}`;
      }
      const px = ox + (range / 2) * sc, py = gy - maxH * sc, lx = Math.min(495, ox + range * sc);
      svg.innerHTML = `<line x1="20" y1="${gy}" x2="500" y2="${gy}" stroke="#777777" stroke-width="1.5"/>
        <path d="${path}" fill="none" stroke="#7B936E" stroke-width="2.5" stroke-dasharray="5 3"/>
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" fill="#B68F5A"/>
        <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${gy}" stroke="#D9B98C" stroke-dasharray="3 3"/>
        <circle cx="${lx.toFixed(1)}" cy="${gy}" r="4.5" fill="#292929"/>
        <text x="${px.toFixed(1)}" y="${Math.max(16, py - 10).toFixed(1)}" text-anchor="middle" font-size="11" fill="#252525">Peak (vy = 0)</text>
        <text x="${Math.min(475, lx).toFixed(1)}" y="${gy + 16}" text-anchor="middle" font-size="11" fill="#777777">R = ${range.toFixed(1)} m</text>`;
    }
    vIn.addEventListener('input', draw); aIn.addEventListener('input', draw); draw();
  }

  function renderInclinedPlaneLab(container) {
    container.innerHTML = `
      <div class="visual-lab-card">
        <div class="card-header" style="margin-bottom:8px;"><strong>Force & Inclined Plane Diagram</strong><span id="inc-readout" class="badge"></span></div>
        <svg id="inc-svg" viewBox="0 0 520 200" width="100%" height="190" style="background:#FFFFFF;border:1px solid #E7E4DD;border-radius:8px;"></svg>
        <div class="visual-controls">
          <label>Slope Angle $\\theta$: <span id="inc-a-val">30°</span><input id="inc-a" type="range" min="10" max="50" value="30"></label>
          <label>Mass $m$: <span id="inc-m-val">5 kg</span><input id="inc-m" type="range" min="1" max="15" value="5"></label>
        </div>
      </div>`;
    const svg = container.querySelector('#inc-svg'), aIn = container.querySelector('#inc-a'), mIn = container.querySelector('#inc-m');
    function draw() {
      const deg = Number(aIn.value), mass = Number(mIn.value), rad = (deg * Math.PI) / 180, g = 9.8;
      container.querySelector('#inc-a-val').textContent = `${deg}°`;
      container.querySelector('#inc-m-val').textContent = `${mass} kg`;
      container.querySelector('#inc-readout').textContent = `mg sinθ = ${(mass * g * Math.sin(rad)).toFixed(1)} N · Normal N = ${(mass * g * Math.cos(rad)).toFixed(1)} N`;
      const br = 400, bl = 110, by = 175, ty = by - (br - bl) * Math.tan(rad) * 0.48, mx = 250, my = by - (br - mx) * Math.tan(rad) * 0.48;
      svg.innerHTML = `<polygon points="${bl},${by} ${br},${by} ${bl},${ty.toFixed(1)}" fill="#F5F3EE" stroke="#292929" stroke-width="1.8"/>
        <g transform="translate(${mx}, ${my.toFixed(1)}) rotate(${deg * 0.48})">
          <rect x="-20" y="-28" width="40" height="28" rx="4" fill="#A5B89A" stroke="#292929" stroke-width="1.5"/>
          <line x1="0" y1="-14" x2="48" y2="-14" stroke="#C4635A" stroke-width="2.2"/>
          <line x1="0" y1="-14" x2="0" y2="-56" stroke="#5D8254" stroke-width="2.2"/>
        </g>
        <line x1="${mx}" y1="${(my - 12).toFixed(1)}" x2="${mx}" y2="${Math.min(194, my + 46).toFixed(1)}" stroke="#292929" stroke-width="2"/>
        <text x="${mx + 8}" y="${Math.min(194, my + 44).toFixed(1)}" font-size="11" fill="#252525">mg = ${(mass * g).toFixed(1)} N</text>
        <text x="24" y="28" font-size="11" fill="#5D8254">Green: Normal Force (N)</text>
        <text x="24" y="45" font-size="11" fill="#C4635A">Red: Parallel Gravity (mg sinθ)</text>`;
    }
    aIn.addEventListener('input', draw); mIn.addEventListener('input', draw); draw();
  }

  function renderCircuitLab(container) {
    container.innerHTML = `
      <div class="visual-lab-card">
        <div class="card-header" style="margin-bottom:8px;"><strong>Interactive Ohm's Law Circuit ($V = IR$)</strong><span id="cir-readout" class="badge"></span></div>
        <svg id="cir-svg" viewBox="0 0 520 180" width="100%" height="170" style="background:#FFFFFF;border:1px solid #E7E4DD;border-radius:8px;"></svg>
        <div class="visual-controls">
          <label>Voltage $V$: <span id="cir-v-val">12 V</span><input id="cir-v" type="range" min="3" max="24" value="12"></label>
          <label>Resistance $R$: <span id="cir-r-val">4 Ω</span><input id="cir-r" type="range" min="1" max="12" value="4"></label>
        </div>
      </div>`;
    const svg = container.querySelector('#cir-svg'), vIn = container.querySelector('#cir-v'), rIn = container.querySelector('#cir-r');
    function draw() {
      const v = Number(vIn.value), r = Number(rIn.value), i = v / r;
      container.querySelector('#cir-v-val').textContent = `${v} V`;
      container.querySelector('#cir-r-val').textContent = `${r} Ω`;
      container.querySelector('#cir-readout').textContent = `Current I = ${i.toFixed(2)} A · Power P = ${(v * i).toFixed(1)} W`;
      svg.innerHTML = `<rect x="90" y="34" width="340" height="112" rx="8" fill="none" stroke="#292929" stroke-width="2"/>
        <rect x="65" y="70" width="50" height="40" rx="6" fill="#FAF8F4" stroke="#292929" stroke-width="1.5"/>
        <text x="90" y="94" text-anchor="middle" font-size="12" font-weight="600" fill="#252525">${v} V</text>
        <rect x="215" y="20" width="90" height="28" rx="6" fill="#D9B98C" stroke="#292929" stroke-width="1.5"/>
        <text x="260" y="38" text-anchor="middle" font-size="12" font-weight="600" fill="#252525">R = ${r} Ω</text>
        <circle cx="260" cy="146" r="18" fill="#A5B89A" stroke="#292929" stroke-width="1.5"/>
        <text x="260" y="150" text-anchor="middle" font-size="11" font-weight="600" fill="#1F291C">${i.toFixed(1)}A</text>`;
    }
    vIn.addEventListener('input', draw); rIn.addEventListener('input', draw); draw();
  }

  function renderWaveLab(container) {
    container.innerHTML = `
      <div class="visual-lab-card">
        <div class="card-header" style="margin-bottom:8px;"><strong>Interactive Wave Propagation ($v = f\\lambda$)</strong><span id="wave-readout" class="badge"></span></div>
        <svg id="wave-svg" viewBox="0 0 520 160" width="100%" height="150" style="background:#FFFFFF;border:1px solid #E7E4DD;border-radius:8px;"></svg>
        <div class="visual-controls">
          <label>Frequency $f$: <span id="wave-f-val">2 Hz</span><input id="wave-f" type="range" min="1" max="5" step="0.5" value="2"></label>
          <label>Amplitude $A$: <span id="wave-a-val">36</span><input id="wave-a" type="range" min="12" max="55" value="36"></label>
        </div>
      </div>`;
    const svg = container.querySelector('#wave-svg'), fIn = container.querySelector('#wave-f'), aIn = container.querySelector('#wave-a');
    function draw() {
      const f = Number(fIn.value), amp = Number(aIn.value);
      container.querySelector('#wave-f-val').textContent = `${f} Hz`;
      container.querySelector('#wave-a-val').textContent = `${amp} units`;
      container.querySelector('#wave-readout').textContent = `Period T = ${(1 / f).toFixed(2)} s · λ = ${(12 / f).toFixed(1)} m (v = 12 m/s)`;
      let d = 'M 20 80';
      for (let x = 20; x <= 500; x += 4) d += ` L ${x} ${(80 - amp * Math.sin(((x - 20) / 480) * Math.PI * 2 * f)).toFixed(1)}`;
      svg.innerHTML = `<line x1="20" y1="80" x2="500" y2="80" stroke="#E7E4DD" stroke-dasharray="4 4"/><path d="${d}" fill="none" stroke="#7B936E" stroke-width="2.5"/>`;
    }
    fIn.addEventListener('input', draw); aIn.addEventListener('input', draw); draw();
  }

  function renderRayDiagramLab(container) {
    container.innerHTML = `
      <div class="visual-lab-card">
        <div class="card-header" style="margin-bottom:8px;"><strong>Converging Lens Ray Diagram ($f = 10\\text{ cm}$)</strong><span id="ray-readout" class="badge"></span></div>
        <svg id="ray-svg" viewBox="0 0 520 180" width="100%" height="170" style="background:#FFFFFF;border:1px solid #E7E4DD;border-radius:8px;"></svg>
        <div class="visual-controls">
          <label>Object Distance $d_o$: <span id="ray-do-val">25 cm</span><input id="ray-do" type="range" min="14" max="38" value="25"></label>
        </div>
      </div>`;
    const svg = container.querySelector('#ray-svg'), doIn = container.querySelector('#ray-do');
    function draw() {
      const f = 10, dObj = Number(doIn.value), dImg = (f * dObj) / (dObj - f), mag = -dImg / dObj;
      container.querySelector('#ray-do-val').textContent = `${dObj} cm`;
      container.querySelector('#ray-readout').textContent = `Image di = ${dImg.toFixed(1)} cm · Magnification = ${mag.toFixed(2)}x`;
      const cx = 260, cy = 90, sc = 5.5, ox = cx - dObj * sc, oty = cy - 36, ix = cx + dImg * sc, ity = cy - 36 * mag;
      svg.innerHTML = `<line x1="15" y1="${cy}" x2="505" y2="${cy}" stroke="#777777" stroke-dasharray="4 3"/>
        <ellipse cx="${cx}" cy="${cy}" rx="8" ry="66" fill="#E9EFE6" stroke="#292929" stroke-width="1.6"/>
        <line x1="${ox}" y1="${cy}" x2="${ox}" y2="${oty}" stroke="#292929" stroke-width="3"/>
        <line x1="${ox}" y1="${oty}" x2="${cx}" y2="${oty}" stroke="#7B936E" stroke-width="1.8"/>
        <line x1="${cx}" y1="${oty}" x2="${Math.min(505, ix)}" y2="${ity}" stroke="#7B936E" stroke-width="1.8"/>
        <line x1="${ox}" y1="${oty}" x2="${Math.min(505, ix)}" y2="${ity}" stroke="#D9B98C" stroke-width="1.8"/>
        ${ix < 505 ? `<line x1="${ix}" y1="${cy}" x2="${ix}" y2="${ity}" stroke="#C4635A" stroke-width="3"/>` : ''}`;
    }
    doIn.addEventListener('input', draw); draw();
  }

  function renderKinematics1DLab(container) {
    container.innerHTML = `
      <div class="visual-lab-card">
        <div class="card-header" style="margin-bottom:8px;"><strong>Velocity-Time Graph ($v = u + at$)</strong><span id="k1d-readout" class="badge"></span></div>
        <svg id="k1d-svg" viewBox="0 0 520 170" width="100%" height="160" style="background:#FFFFFF;border:1px solid #E7E4DD;border-radius:8px;"></svg>
        <div class="visual-controls">
          <label>Initial Velocity $u$: <span id="k1d-u-val">2 m/s</span><input id="k1d-u" type="range" min="0" max="10" value="2"></label>
          <label>Acceleration $a$: <span id="k1d-a-val">2 m/s²</span><input id="k1d-a" type="range" min="0" max="5" step="0.5" value="2"></label>
        </div>
      </div>`;
    const svg = container.querySelector('#k1d-svg'), uIn = container.querySelector('#k1d-u'), aIn = container.querySelector('#k1d-a');
    function draw() {
      const u = Number(uIn.value), a = Number(aIn.value), vF = u + a * 6, dist = u * 6 + 0.5 * a * 36;
      container.querySelector('#k1d-u-val').textContent = `${u} m/s`;
      container.querySelector('#k1d-a-val').textContent = `${a} m/s²`;
      container.querySelector('#k1d-readout').textContent = `Final v(6s) = ${vF.toFixed(1)} m/s · Displacement = ${dist.toFixed(1)} m`;
      const yB = 140, yS = yB - u * 2.6, yE = yB - vF * 2.6;
      svg.innerHTML = `<polygon points="50,${yB} 50,${yS} 480,${yE} 480,${yB}" fill="#E9EFE6"/>
        <line x1="50" y1="20" x2="50" y2="${yB}" stroke="#292929" stroke-width="1.5"/>
        <line x1="50" y1="${yB}" x2="495" y2="${yB}" stroke="#292929" stroke-width="1.5"/>
        <line x1="50" y1="${yS}" x2="480" y2="${yE}" stroke="#5D8254" stroke-width="2.6"/>`;
    }
    uIn.addEventListener('input', draw); aIn.addEventListener('input', draw); draw();
  }

  window.StudyMate.ui = {
    escapeHtml,
    renderMath,
    showToast,
    statusBadgeClass,
    speakGerman,
    ICONS,
    renderWeeklyActivityChart,
    renderSubjectComparisonChart,
    mountPhysicsVisual
  };
})();
