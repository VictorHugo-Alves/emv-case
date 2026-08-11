// Comparador de edições — sobrepõe HT 22/23/24… dia-a-dia.
// Lê /api/history.php e desenha SVGs vanilla (zero dependência).
//
// Uso:
//   <div id="meu-container"></div>
//   <script src="/comparativo-charts.js"></script>
//   <script>mountComparator(document.getElementById('meu-container'));</script>

(function () {
  const PALETTE = [
    { color: '#FF6300', soft: 'rgba(255, 99, 0, 0.12)' },   // orange
    { color: '#16a34a', soft: 'rgba(22, 163, 74, 0.12)' },  // green
    { color: '#7c3aed', soft: 'rgba(124, 58, 237, 0.12)' }, // purple
    { color: '#0d9488', soft: 'rgba(13, 148, 136, 0.12)' }, // teal
    { color: '#b45309', soft: 'rgba(180, 83, 9, 0.12)' },   // gold
    { color: '#1877f2', soft: 'rgba(24, 119, 242, 0.12)' }, // meta
  ];

  const fmtBRL = v => 'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  const fmtBRLDec = v => 'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtInt = v => Math.round(v).toLocaleString('pt-BR');
  const fmtPct = v => v.toFixed(1).replace('.', ',') + '%';
  const fmtX   = v => v.toFixed(2).replace('.', ',') + '×';

  const METRICS = [
    { key: 'vendas',       label: 'Vendas (acumuladas)',          subtitle: 'Total acumulado de vendas por dia desde o início da captação', format: fmtInt },
    { key: 'investimento', label: 'Investimento (acumulado)',     subtitle: 'Soma do investimento Meta + Google + TikTok',                  format: fmtBRL },
    { key: 'faturamento',  label: 'Faturamento (acumulado)',      subtitle: 'Receita acumulada com ingressos',                              format: fmtBRL },
    { key: 'cac',          label: 'CAC',                          subtitle: 'Custo de aquisição por cliente — quanto menor, melhor',        format: fmtBRL },
    { key: 'roas',         label: 'ROAS',                         subtitle: 'Retorno sobre o investimento (faturamento ÷ investimento)',    format: fmtX },
    { key: 'connect_rate', label: 'Connect Rate (Meta)',          subtitle: 'Taxa de conexão dos anúncios Meta — meta 85%',                 format: fmtPct },
    { key: 'tx_conv',      label: 'Tx. Conversão Página de Vendas', subtitle: 'Cliques que viram inicialização de compra',                  format: fmtPct },
  ];

  // Métricas usadas nos KPIs e na tabela "edições lado a lado".
  // higherIsBetter define cor do delta. inverse → baixo é bom (CAC).
  const RESUMO_METRICS = [
    { key: 'vendas',       label: 'Vendas',       format: fmtInt,    higherIsBetter: true,  inverse: false },
    { key: 'cac',          label: 'CAC',          format: fmtBRLDec, higherIsBetter: false, inverse: true  },
    { key: 'roas',         label: 'ROAS',         format: fmtX,      higherIsBetter: true,  inverse: false },
    { key: 'faturamento',  label: 'Faturamento',  format: fmtBRL,    higherIsBetter: true,  inverse: false },
    { key: 'investimento', label: 'Investimento', format: fmtBRL,    higherIsBetter: false, inverse: true  },
  ];

  // Métricas extras só na tabela (não viram KPI no topo).
  const TABELA_METRICS = [
    ...RESUMO_METRICS,
    { key: 'connect_rate', label: 'Connect Rate', format: fmtPct, higherIsBetter: true,  inverse: false },
    { key: 'tx_conv',      label: 'Tx. Conv.',    format: fmtPct, higherIsBetter: true,  inverse: false },
    { key: 'cpm',          label: 'CPM',          format: fmtBRLDec, higherIsBetter: false, inverse: true },
    { key: 'cpc',          label: 'CPC',          format: fmtBRLDec, higherIsBetter: false, inverse: true },
    { key: 'ctr',          label: 'CTR',          format: fmtPct, higherIsBetter: true,  inverse: false },
    { key: 'impressoes',   label: 'Impressões',   format: fmtInt, higherIsBetter: true,  inverse: false },
    { key: 'cliques',      label: 'Cliques',      format: fmtInt, higherIsBetter: true,  inverse: false },
  ];

  // Métricas da seção "Campanha de Venda de Ingressos (Performance de Tráfego)".
  const CAMPANHA_METRICS = [
    { key: 'vendas',              label: 'Ingressos Vendidos',          format: fmtInt,    higherIsBetter: true,  inverse: false, sub: 'Total acumulado de ingressos vendidos na captação' },
    { key: 'investimento',        label: 'Investimento Total',          format: fmtBRL,    higherIsBetter: false, inverse: true,  sub: 'Investimento total em Ads (Meta + Google)' },
    { key: 'investimento_meta',   label: '↳ Meta Ads',                  format: fmtBRL,    higherIsBetter: false, inverse: true,  sub: 'Investimento Meta Ads' },
    { key: 'investimento_google', label: '↳ Google Ads',                format: fmtBRL,    higherIsBetter: false, inverse: true,  sub: 'Investimento Google Ads' },
    { key: 'faturamento',         label: 'Receita de Ingressos',        format: fmtBRL,    higherIsBetter: true,  inverse: false, sub: 'Faturamento bruto com venda de ingressos' },
    { key: 'cac',                 label: 'CAC do Ingresso',             format: fmtBRLDec, higherIsBetter: false, inverse: true,  sub: 'Investimento total ÷ ingressos vendidos' },
    { key: 'tx_conv',             label: 'Conv. Página de Vendas',      format: fmtPct,    higherIsBetter: true,  inverse: false, sub: 'Taxa de conversão da página de vendas (visitantes → compradores)' },
  ];

  // Métricas da seção "Fechamento (Performance Financeira)" — todas com dado real.
  const FECHAMENTO_METRICS = [
    { key: 'vendas',          label: 'Ingressos Vendidos',        format: fmtInt,    higherIsBetter: true,  inverse: false, sub: 'Quantidade de ingressos vendidos na captação' },
    { key: 'faturamento',     label: 'Receita com Ingressos',     format: fmtBRL,    higherIsBetter: true,  inverse: false, sub: 'Receita bruta com ingressos do HT' },
    { key: 'vendas_pav',       label: 'Vendas de pav',              format: fmtInt,    higherIsBetter: true,  inverse: false, sub: 'Compradores com "Comprou pav? = SIM" (planilha de vendas), por edição da compra do HT' },
    { key: 'fat_bruto_pav',    label: 'Receita com pav (Bruto)',    format: fmtBRL,    higherIsBetter: true,  inverse: false, sub: 'Faturamento bruto com Programa Avançado (soma das transações no export Hotmart), por edição' },
    { key: 'fat_liquido_pav',  label: 'Receita com pav (Líquido)', format: fmtBRL,    higherIsBetter: true,  inverse: false, sub: 'Faturamento líquido com Programa Avançado, por edição' },
    { key: 'receita_total',   label: 'Receita Total (HT + pav)',   format: fmtBRL,    higherIsBetter: true,  inverse: false, sub: 'Faturamento total: ingressos + pav combinados' },
    { key: 'investimento',    label: 'Investimento Total',        format: fmtBRL,    higherIsBetter: false, inverse: true,  sub: 'Investimento em Ads (Meta + Google)' },
    { key: 'showup_pitch',    label: 'Show-up no Pitch',          format: fmtInt,    higherIsBetter: true,  inverse: false, sub: 'Presentes na Aula 6 (domingo 20h)' },
    { key: 'tx_conv_pitch',   label: 'Taxa de Conv. do Pitch',    format: fmtPct,    higherIsBetter: true,  inverse: false, sub: 'Vendas pav ÷ presentes no Pitch' },
    { key: 'cac_pav',          label: 'CAC do Programa Avançado',    format: fmtBRLDec, higherIsBetter: false, inverse: true,  sub: 'Investimento total ÷ pav vendidos' },
    { key: 'roas_geral',      label: 'ROAS Geral',                format: fmtX,      higherIsBetter: true,  inverse: false, sub: 'Receita total (HT + pav) ÷ investimento em Ads' },
  ];

  // CSS injetado uma vez — escopo .comparator-root
  function injectStyles() {
    if (document.getElementById('comparator-styles')) return;
    const css = `
      .comparator-root { font-family: 'Inter', sans-serif; }
      .comparator-root .editions-bar {
        display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px;
      }
      .comparator-root .edition-chip {
        font-family: inherit;
        font-size: 12px; font-weight: 600; padding: 6px 14px;
        border-radius: 999px; background: transparent; border: 1px solid rgba(255,255,255,0.13);
        color: #8fa3c0; cursor: pointer; user-select: none;
        transition: all 0.15s cubic-bezier(0.16, 1, 0.3, 1);
        display: inline-flex; align-items: center; gap: 8px;
      }
      .comparator-root .edition-chip .swatch {
        width: 10px; height: 10px; border-radius: 50%;
        background: var(--swatch, #4a5e78);
      }
      .comparator-root .edition-chip[data-active="true"] {
        background: var(--swatch-soft, rgba(255,106,0,0.12));
        border-color: var(--swatch, #ff6a00); color: #e8edf8;
      }
      .comparator-root .edition-chip[data-active="false"] { opacity: 0.45; }
      .comparator-root .charts-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
        gap: 16px;
      }
      .comparator-root .chart-card {
        background: #0f1629; border: 1px solid rgba(255,255,255,0.07); border-radius: 14px;
        padding: 20px 22px;
      }
      .comparator-root .chart-card h3 {
        font-size: 11px; font-weight: 700; text-transform: uppercase;
        letter-spacing: 0.07em; color: #4a5e78; margin-bottom: 4px;
      }
      .comparator-root .chart-card .chart-subtitle {
        font-size: 11px; color: #4a5e78; margin-bottom: 12px;
      }
      .comparator-root .chart-card svg { width: 100%; height: 220px; overflow: visible; }
      .comparator-root .chart-card .axis text {
        font-size: 10px; fill: #4a5e78; font-family: inherit;
      }
      .comparator-root .chart-card .grid-line {
        stroke: rgba(255,255,255,0.05); stroke-width: 1; stroke-dasharray: 2 3;
      }
      .comparator-root .chart-card .series-line {
        fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
      }
      .comparator-root .chart-card .series-dot { fill: #0f1629; stroke-width: 1.5; }
      .comparator-root .empty-state {
        text-align: center; padding: 60px 24px; color: #4a5e78; font-size: 14px;
      }
      .comparator-root .empty-state strong {
        display: block; font-size: 16px; color: #8fa3c0; margin-bottom: 6px;
      }
      .comparator-root .loading {
        text-align: center; padding: 60px 24px; color: #4a5e78;
      }
      .comparator-tooltip {
        position: absolute; pointer-events: none;
        background: #1a2238; color: #e8edf8; font-size: 11px;
        border: 1px solid rgba(255,255,255,0.1);
        padding: 6px 10px; border-radius: 6px; opacity: 0;
        transition: opacity 0.15s; white-space: nowrap; z-index: 20000;
        font-family: 'Inter', sans-serif;
      }
    `;
    const style = document.createElement('style');
    style.id = 'comparator-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function ensureTooltip() {
    let tip = document.getElementById('comparator-tooltip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'comparator-tooltip';
      tip.className = 'comparator-tooltip';
      document.body.appendChild(tip);
    }
    return tip;
  }

  async function fetchEditions() {
    const r = await fetch('/api/history.php?card=ht&editions=1');
    const j = await r.json();
    return j.editions || [];
  }

  async function fetchEdition(edition) {
    const r = await fetch('/api/history.php?card=ht&edition=' + encodeURIComponent(edition));
    const j = await r.json();
    return j.rows || [];
  }

  function normalizeRows(rows) {
    return rows
      .map(r => ({
        day:             Number(r.day ?? r.days_elapsed) || 0,
        date:            r.date ?? r.snapshot_date,
        vendas:          Number(r.vendas) || 0,
        cac:             Number(r.cac) || 0,
        connect_rate:    Number(r.connect_rate) || 0,
        tx_conv:         Number(r.tx_conv) || 0,
        investimento:    Number(r.investimento) || 0,
        faturamento:     Number(r.faturamento) || 0,
        roas:            Number(r.roas) || 0,
        cpm:             Number(r.cpm) || 0,
        cpc:             Number(r.cpc) || 0,
        ctr:             Number(r.ctr) || 0,
        impressoes:      Number(r.impressoes) || 0,
        cliques:         Number(r.cliques) || 0,
        investimento_meta:    Number(r.investimento_meta) || 0,
        investimento_google:  Number(r.investimento_google) || 0,
        investimento_tiktok:  Number(r.investimento_tiktok) || 0,
        // Fechamento
        fat_liquido_pav:  Number(r.fat_liquido_pav) || 0,
        fat_bruto_pav:    Number(r.fat_bruto_pav) || 0,
        receita_total:   Number(r.receita_total) || 0,
        roas_geral:      Number(r.roas_geral) || 0,
        showup_pitch:    Number(r.showup_pitch) || 0,
        tx_conv_pitch:   Number(r.tx_conv_pitch) || 0,
        vendas_pav:       Number(r.vendas_pav) || 0,
        cac_pav:          Number(r.cac_pav) || 0,
      }))
      .filter(r => r.day > 0)
      .sort((a, b) => a.day - b.day);
  }

  // Cache compartilhado entre Resumo e Performance — evita 2 fetches da mesma planilha.
  let _historyPromise = null;
  function loadHistory() {
    if (_historyPromise) return _historyPromise;
    _historyPromise = (async () => {
      const editions = await fetchEditions();
      if (!editions.length) return { editions: [], data: {} };
      const allRows = await Promise.all(editions.map(fetchEdition));
      const data = {};
      editions.forEach((ed, i) => { data[ed] = normalizeRows(allRows[i]); });
      return { editions, data };
    })();
    return _historyPromise;
  }

  function htNumber(key) {
    const m = String(key).match(/(\d+)/);
    return m ? parseInt(m[1], 10) : 0;
  }

  function pickCurrentAndPrevious(editions) {
    const sorted = [...editions].sort((a, b) => htNumber(b) - htNumber(a));
    return { current: sorted[0] || null, previous: sorted[1] || null };
  }

  function lastRow(rows) {
    return rows && rows.length ? rows[rows.length - 1] : null;
  }

  function deltaPct(current, previous, inverse) {
    if (previous == null || previous === 0) return null;
    const raw = ((current - previous) / Math.abs(previous)) * 100;
    const trend = Math.abs(raw) < 0.5 ? 'flat' : (raw > 0 ? 'up' : 'down');
    // Pra métrica inversa (CAC, investimento), "subir" é ruim.
    const isGood = inverse ? raw < 0 : raw > 0;
    return { pct: raw, trend, isGood };
  }

  function buildChart(metric, state) {
    const card = document.createElement('div');
    card.className = 'chart-card';

    const visible = [...state.active].filter(ed => state.data[ed]?.length);
    const seriesArr = visible.map(ed => ({
      edition: ed,
      color: state.colorMap[ed].color,
      points: state.data[ed].map(r => ({ x: r.day, y: r[metric.key] || 0 })),
    }));

    let allXs = [], allYs = [];
    seriesArr.forEach(s => s.points.forEach(p => { allXs.push(p.x); allYs.push(p.y); }));
    const xMax = allXs.length ? Math.max(...allXs) : 14;
    const yMax = allYs.length ? Math.max(...allYs) : 1;
    const yMin = 0;

    const W = 600, H = 220, padL = 50, padR = 16, padT = 14, padB = 28;
    const innerW = W - padL - padR, innerH = H - padT - padB;
    const xScale = x => padL + (x - 1) / Math.max(1, xMax - 1) * innerW;
    const yScale = y => padT + (1 - (y - yMin) / Math.max(1, yMax - yMin)) * innerH;

    const gridlines = [], labelsY = [];
    for (let i = 0; i <= 4; i++) {
      const y = yMin + (yMax - yMin) * (i / 4);
      const yPos = yScale(y);
      gridlines.push(`<line class="grid-line" x1="${padL}" x2="${W - padR}" y1="${yPos}" y2="${yPos}"/>`);
      labelsY.push(`<text x="${padL - 8}" y="${yPos + 3}" text-anchor="end">${metric.format(y)}</text>`);
    }

    const xLabelStep = xMax > 10 ? 2 : 1;
    const labelsX = [];
    for (let d = 1; d <= xMax; d += xLabelStep) {
      labelsX.push(`<text x="${xScale(d)}" y="${H - padB + 14}" text-anchor="middle">D${d}</text>`);
    }

    const lines = seriesArr.map(s => {
      if (!s.points.length) return '';
      const path = s.points.map((p, i) =>
        (i === 0 ? 'M' : 'L') + xScale(p.x).toFixed(1) + ' ' + yScale(p.y).toFixed(1)
      ).join(' ');
      const dots = s.points.map(p =>
        `<circle class="series-dot" cx="${xScale(p.x).toFixed(1)}" cy="${yScale(p.y).toFixed(1)}" r="3" stroke="${s.color}"
          data-edition="${s.edition}" data-day="D${p.x}" data-value="${metric.format(p.y)}"/>`
      ).join('');
      return `<path class="series-line" d="${path}" stroke="${s.color}"/>${dots}`;
    }).join('');

    card.innerHTML = `
      <h3>${metric.label}</h3>
      <div class="chart-subtitle">${metric.subtitle}</div>
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
        <g class="grid">${gridlines.join('')}</g>
        <g class="axis">${labelsY.join('')}${labelsX.join('')}</g>
        <g class="series">${lines}</g>
      </svg>
    `;

    const tip = ensureTooltip();
    card.querySelectorAll('.series-dot').forEach(dot => {
      dot.addEventListener('mouseenter', e => {
        tip.innerHTML = `<strong>${dot.dataset.edition}</strong> · ${dot.dataset.day}<br>${dot.dataset.value}`;
        tip.style.opacity = '1';
        moveTooltip(e, tip);
      });
      dot.addEventListener('mousemove', e => moveTooltip(e, tip));
      dot.addEventListener('mouseleave', () => { tip.style.opacity = '0'; });
    });

    return card;
  }

  function moveTooltip(e, tip) {
    tip.style.left = (e.pageX + 12) + 'px';
    tip.style.top  = (e.pageY - 30) + 'px';
  }

  function renderEditionsBar(state, root, onChange) {
    const bar = root.querySelector('.editions-bar');
    bar.innerHTML = state.editions.map(ed => {
      const c = state.colorMap[ed];
      const active = state.active.has(ed);
      return `<button class="edition-chip" data-edition="${ed}" data-active="${active}"
                style="--swatch: ${c.color}; --swatch-soft: ${c.soft}">
                <span class="swatch"></span>${ed}
              </button>`;
    }).join('');

    bar.querySelectorAll('.edition-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const ed = chip.dataset.edition;
        if (state.active.has(ed)) state.active.delete(ed);
        else state.active.add(ed);
        if (state.active.size === 0) state.active.add(ed);
        onChange();
      });
    });
  }

  function renderCharts(state, root) {
    const content = root.querySelector('.comparator-content');
    const visible = [...state.active].filter(ed => state.data[ed]?.length);
    if (!visible.length) {
      content.innerHTML = `
        <div class="empty-state">
          <strong>Nenhuma edição selecionada</strong>
          Clique em uma das edições acima para ver os gráficos.
        </div>`;
      return;
    }
    const grid = document.createElement('div');
    grid.className = 'charts-grid';
    METRICS.forEach(m => grid.appendChild(buildChart(m, state)));
    content.innerHTML = '';
    content.appendChild(grid);
  }

  async function mountComparator(rootEl) {
    if (!rootEl) {
      console.error('mountComparator: container element não encontrado');
      return;
    }
    injectStyles();
    rootEl.classList.add('comparator-root');
    rootEl.innerHTML = `
      <div class="editions-bar"></div>
      <div class="comparator-content">
        <div class="loading">Carregando histórico…</div>
      </div>
    `;

    const state = { editions: [], data: {}, active: new Set(), colorMap: {} };

    try {
      const history = await loadHistory();
      state.editions = history.editions;
      state.data = history.data;
      if (!state.editions.length) {
        rootEl.querySelector('.comparator-content').innerHTML = `
          <div class="empty-state">
            <strong>Sem histórico ainda</strong>
            A planilha não tem edições com dados diários. Verifique a aba "Performance das Campanhas".
          </div>`;
        return;
      }

      state.editions.forEach((ed, i) => {
        state.colorMap[ed] = PALETTE[i % PALETTE.length];
        state.active.add(ed);
      });

      const rerender = () => {
        renderEditionsBar(state, rootEl, rerender);
        renderCharts(state, rootEl);
      };
      rerender();
    } catch (err) {
      rootEl.querySelector('.comparator-content').innerHTML = `
        <div class="empty-state">
          <strong>Erro ao carregar histórico</strong>
          ${err.message}
        </div>`;
    }
  }

  // ─────────────────────── Resumo (KPIs + Tabela) ───────────────────────

  function renderKpiCard(metric, currentVal, previousVal) {
    const d = deltaPct(currentVal, previousVal, metric.inverse);
    let status = '';
    let deltaHtml = '';
    if (d) {
      status = d.trend === 'flat' ? '' : (d.isGood ? 'good' : 'bad');
      const arrow = d.trend === 'up' ? '▲' : (d.trend === 'down' ? '▼' : '·');
      const sign  = d.pct > 0 ? '+' : '';
      deltaHtml = `<div class="kpi-delta" data-trend="${d.trend}">
        <span>${arrow}</span><span>${sign}${d.pct.toFixed(1).replace('.', ',')}%</span>
        <span class="kpi-delta-ref">vs. anterior</span>
      </div>`;
    }
    return `
      <div class="kpi-card" data-status="${status}">
        <div class="kpi-label">${metric.label}</div>
        <div class="kpi-value">${metric.format(currentVal)}</div>
        ${deltaHtml}
      </div>`;
  }

  function renderTableRow(metric, editions, dataByEdition, currentKey) {
    const cells = editions.map(ed => {
      const last = lastRow(dataByEdition[ed]);
      const v = last ? (last[metric.key] ?? 0) : 0;
      const cls = ed === currentKey ? 'col-current' : '';
      return `<td class="${cls}">${last ? metric.format(v) : '—'}</td>`;
    }).join('');
    return `
      <tr>
        <td class="metric-name">${metric.label}</td>
        ${cells}
      </tr>`;
  }

  async function mountResumo(kpiEl, tableEl) {
    if (!kpiEl || !tableEl) return;
    try {
      const { editions, data } = await loadHistory();
      if (!editions.length) {
        kpiEl.innerHTML   = `<div class="empty-block"><strong>Sem dados</strong>A planilha não retornou edições.</div>`;
        tableEl.innerHTML = '';
        return;
      }

      const { current, previous } = pickCurrentAndPrevious(editions);
      const currentLast  = lastRow(data[current]);
      const previousLast = previous ? lastRow(data[previous]) : null;

      // KPIs
      kpiEl.innerHTML = RESUMO_METRICS.map(m =>
        renderKpiCard(m, currentLast ? (currentLast[m.key] ?? 0) : 0,
                         previousLast ? (previousLast[m.key] ?? 0) : null)
      ).join('');

      // Tabela: edições ordenadas crescente, current marcada
      const sortedEds = [...editions].sort((a, b) => htNumber(a) - htNumber(b));
      const headerCols = sortedEds.map(ed => {
        const cls = ed === current ? 'col-current' : '';
        return `<th class="${cls}">${ed}</th>`;
      }).join('');

      const bodyRows = TABELA_METRICS.map(m => renderTableRow(m, sortedEds, data, current)).join('');

      tableEl.innerHTML = `
        <table class="edition-table">
          <thead>
            <tr><th>Métrica</th>${headerCols}</tr>
          </thead>
          <tbody>${bodyRows}</tbody>
        </table>`;
    } catch (err) {
      kpiEl.innerHTML   = `<div class="empty-block"><strong>Erro</strong>${err.message}</div>`;
      tableEl.innerHTML = '';
    }
  }

  // ──────────── Campanha de Venda de Ingressos (Performance de Tráfego) ────

  async function mountCampanha(tableEl) {
    if (!tableEl) return;
    try {
      const { editions, data } = await loadHistory();
      if (!editions.length) {
        tableEl.innerHTML = `<div class="empty-block"><strong>Sem dados</strong>A planilha não retornou edições.</div>`;
        return;
      }
      const { current } = pickCurrentAndPrevious(editions);
      const sortedEds = [...editions].sort((a, b) => htNumber(a) - htNumber(b));
      const headerCols = sortedEds.map(ed =>
        `<th class="${ed === current ? 'col-current' : ''}">${ed}</th>`
      ).join('');
      const bodyRows = CAMPANHA_METRICS.map(m =>
        renderTableRow(m, sortedEds, data, current)
      ).join('');
      tableEl.innerHTML = `
        <table class="edition-table">
          <thead><tr><th>Métrica</th>${headerCols}</tr></thead>
          <tbody>${bodyRows}</tbody>
        </table>`;
    } catch (err) {
      tableEl.innerHTML = `<div class="empty-block"><strong>Erro</strong>${err.message}</div>`;
    }
  }

  // ─────────────────── Fechamento (Performance Financeira) ─────────────────

  function renderFechamentoCard(metric, currentVal, previousVal) {
    const d = deltaPct(currentVal, previousVal, metric.inverse);
    let status = '';
    let deltaHtml = '';
    if (d) {
      status = d.trend === 'flat' ? '' : (d.isGood ? 'good' : 'bad');
      const arrow = d.trend === 'up' ? '▲' : (d.trend === 'down' ? '▼' : '·');
      const sign  = d.pct > 0 ? '+' : '';
      deltaHtml = `<div class="kpi-delta" data-trend="${d.trend}">
        <span>${arrow}</span><span>${sign}${d.pct.toFixed(1).replace('.', ',')}%</span>
        <span class="kpi-delta-ref">vs. anterior</span>
      </div>`;
    }
    return `
      <div class="kpi-card" data-status="${status}">
        <div class="kpi-label">${metric.label}</div>
        <div class="kpi-value">${currentVal ? metric.format(currentVal) : '—'}</div>
        ${deltaHtml}
        <div class="kpi-sub">${metric.sub}</div>
      </div>`;
  }

  async function mountFechamento(tableEl) {
    if (!tableEl) return;
    try {
      const { editions, data } = await loadHistory();
      if (!editions.length) {
        tableEl.innerHTML = `<div class="empty-block"><strong>Sem dados</strong>A planilha não retornou edições.</div>`;
        return;
      }

      const { current } = pickCurrentAndPrevious(editions);
      const sortedEds = [...editions].sort((a, b) => htNumber(a) - htNumber(b));
      const headerCols = sortedEds.map(ed => {
        const cls = ed === current ? 'col-current' : '';
        return `<th class="${cls}">${ed}</th>`;
      }).join('');

      const bodyRows = FECHAMENTO_METRICS.map(m =>
        renderTableRow(m, sortedEds, data, current)
      ).join('');

      tableEl.innerHTML = `
        <table class="edition-table">
          <thead>
            <tr><th>Métrica</th>${headerCols}</tr>
          </thead>
          <tbody>${bodyRows}</tbody>
        </table>`;
    } catch (err) {
      tableEl.innerHTML = `<div class="empty-block"><strong>Erro</strong>${err.message}</div>`;
    }
  }

  // Expõe globalmente
  // ──────────────────────── Criativos / Tráfego ────────────────────────────

  const fmtK = v => v >= 1000 ? (v/1000).toFixed(1).replace('.',',') + 'k' : String(Math.round(v));

  function criativosStyles() {
    if (document.getElementById('criativos-styles')) return;
    const css = `
      .criativos-root { font-family: 'Inter', sans-serif; }
      .criativos-chips { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
      .criativos-chip {
        font-family: inherit; font-size: 12px; font-weight: 600;
        padding: 6px 16px; border-radius: 999px; cursor: pointer;
        border: 1px solid rgba(255,255,255,0.13); background: transparent; color: #8fa3c0;
        transition: all 0.15s;
      }
      .criativos-chip[data-active="true"] {
        background: rgba(255,106,0,0.15); border-color: #ff6a00; color: #e8edf8;
      }
      .criativos-search {
        width: 100%; padding: 9px 14px; font-size: 13px; font-family: inherit;
        border: 1px solid rgba(255,255,255,0.13); border-radius: 10px; outline: none;
        margin-bottom: 12px; background: #0f1629; color: #e8edf8; color-scheme: dark;
      }
      .criativos-search:focus { border-color: #ff6a00; }
      .criativos-table-wrap {
        background: var(--bg-card, #0f1629); border: 1px solid var(--border, rgba(255,255,255,0.07)); border-radius: 14px;
        overflow-x: auto; margin-bottom: 28px;
      }
      .criativos-table {
        width: 100%; border-collapse: collapse; font-size: 12px;
      }
      .criativos-table thead th {
        background: #1a2238; padding: 10px 12px; text-align: left;
        font-size: 10px; font-weight: 700; letter-spacing: 0.05em;
        text-transform: uppercase; color: #8fa3c0;
        border-bottom: 1px solid rgba(255,255,255,0.1); cursor: pointer; user-select: none;
        white-space: nowrap;
      }
      .criativos-table thead th.num { text-align: right; }
      .criativos-table thead th:hover { background: rgba(255,255,255,0.04); }
      .criativos-table thead th .sort-arrow { margin-left: 4px; opacity: 0.4; }
      .criativos-table thead th.sorted .sort-arrow { opacity: 1; color: #ff6a00; }
      .criativos-table tbody td {
        padding: 9px 12px; border-bottom: 1px solid rgba(255,255,255,0.05); color: #e8edf8;
      }
      .criativos-table tbody tr:last-child td { border-bottom: none; }
      .criativos-table tbody tr:hover { background: #1a2238; }
      .criativos-clickable-row { cursor: pointer; transition: background 0.12s; }
      .criativos-clickable-row:hover { background: rgba(255,106,0,0.07) !important; }
      .criativos-row-selected { background: rgba(255,106,0,0.13) !important; }
      .criativos-row-selected:hover { background: rgba(255,106,0,0.2) !important; }
      .criativos-table td.num { text-align: right; font-variant-numeric: tabular-nums; }
      .criativos-table td.ad-name { max-width: 320px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #8fa3c0; font-weight: 600; }
      .criativos-section-title {
        font-size: 11px; font-weight: 700; color: #4a5e78;
        text-transform: uppercase; letter-spacing: 0.07em;
        margin-bottom: 10px; margin-top: 4px;
      }
      .criativos-empty { padding: 40px 24px; text-align: center; color: #4a5e78; font-size: 13px; }
      .criativos-filters {
        display: flex; align-items: center; gap: 16px; flex-wrap: wrap;
        margin-bottom: 12px; padding: 10px 14px;
        background: #0f1629; border: 1px solid rgba(255,255,255,0.07); border-radius: 10px;
      }
      .criativos-date-label {
        font-size: 11px; font-weight: 600; color: #4a5e78;
        text-transform: uppercase; letter-spacing: 0.06em; white-space: nowrap;
      }
      .criativos-date-input {
        font-family: inherit; font-size: 12px; padding: 5px 10px; border-radius: 7px;
        border: 1px solid rgba(255,255,255,0.13); background: #1a2238; color: #e8edf8;
        color-scheme: dark; outline: none; cursor: pointer;
      }
      .criativos-date-input:focus { border-color: #ff6a00; }
      .criativos-date-sep { color: #4a5e78; font-size: 12px; }
      .criativos-active-badge {
        display: flex; align-items: center; gap: 6px; margin-left: auto;
        font-size: 12px; color: #8fa3c0;
      }
      .status-dot {
        display: inline-block; width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0;
      }
      .status-dot.active   { background: #22c55e; box-shadow: 0 0 5px rgba(34,197,94,0.7); }
      .status-dot.inactive { background: #ef4444; box-shadow: 0 0 5px rgba(239,68,68,0.5); }
      .criativos-status-cell { display: flex; align-items: center; gap: 6px; white-space: nowrap; }
      .criativos-status-label { font-size: 11px; font-weight: 600; }
      .criativos-status-label.active   { color: #22c55e; }
      .criativos-status-label.inactive { color: #ef4444; }
      .criativos-status-select {
        font-family: inherit; font-size: 12px; padding: 5px 10px; border-radius: 7px;
        border: 1px solid rgba(255,255,255,0.13); background: #1a2238; color: #e8edf8;
        outline: none; cursor: pointer;
      }
      .criativos-status-select:focus { border-color: #ff6a00; }
      .criativos-active-count { font-weight: 700; color: #22d35a; }
      .criativos-total-count  { color: #4a5e78; }
      .rate-pill {
        display: inline-block; padding: 2px 8px; border-radius: 6px;
        font-size: 11px; font-weight: 600;
      }
      .rate-pill.good { background: rgba(34,211,90,0.12);  color: #22d35a; }
      .rate-pill.mid  { background: rgba(250,204,21,0.12); color: #facc15; }
      .rate-pill.bad  { background: rgba(248,113,113,0.12);color: #f87171; }
      /* ── Modal criativo ──────────────────────────────── */
      #criativo-modal-overlay {
        position: fixed; inset: 0; z-index: 9999;
        background: rgba(0,0,0,0.72); backdrop-filter: blur(4px);
        display: flex; align-items: center; justify-content: center; padding: 20px;
      }
      .criativo-modal {
        background: #1a2238; border: 1px solid rgba(255,255,255,0.1);
        border-radius: 16px; width: 100%; max-width: 820px; max-height: 90vh;
        box-shadow: 0 24px 64px rgba(0,0,0,0.55); overflow: hidden;
        display: flex; flex-direction: column; animation: cmFadeIn 0.18s ease;
      }
      @keyframes cmFadeIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:none; } }
      .cm-header {
        display: flex; align-items: flex-start; justify-content: space-between;
        gap: 12px; padding: 18px 20px 14px;
        border-bottom: 1px solid rgba(255,255,255,0.08);
      }
      .cm-title-wrap { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
      .cm-title {
        margin: 0; font-size: 13px; font-weight: 700; color: #e8edf8;
        line-height: 1.4; word-break: break-word;
      }
      .cm-veiculacao { font-size: 10px; color: #4a5e78; }
      .cm-close {
        background: none; border: none; cursor: pointer; flex-shrink: 0;
        color: #4a5e78; font-size: 15px; padding: 2px 6px; border-radius: 6px;
        transition: color 0.15s, background 0.15s; margin-top: 1px;
      }
      .cm-close:hover { color: #e8edf8; background: rgba(255,255,255,0.08); }
      .cm-body { padding: 18px 20px 20px; display: flex; flex-direction: column; gap: 14px; overflow-y: auto; flex: 1; }
      .cm-3col { display: grid; grid-template-columns: 1fr minmax(160px,220px) 1fr; gap: 14px; align-items: start; }
      .cm-col { display: flex; flex-direction: column; gap: 8px; }
      .cm-thumb-col { display: flex; align-items: flex-start; justify-content: center; }
      .cm-thumb-link { display: block; width: 100%; border-radius: 10px; overflow: hidden; cursor: pointer; }
      .cm-thumb-link:hover { opacity: 0.88; }
      .cm-thumb { width: 100%; display: block; border-radius: 10px; }
      .cm-thumb-placeholder {
        width: 100%; min-height: 140px; border-radius: 10px;
        background: rgba(255,255,255,0.04);
        display: flex; align-items: center; justify-content: center;
        color: #2a3a52; font-size: 11px;
      }
      .cm-metric {
        background: rgba(255,255,255,0.04); border-radius: 10px;
        padding: 10px 12px; display: flex; flex-direction: column; gap: 3px;
      }
      .cm-metric-label { font-size: 9px; text-transform: uppercase; letter-spacing: 0.07em; color: #4a5e78; }
      .cm-metric-value { font-size: 14px; font-weight: 700; color: #e8edf8; }
      .cm-preview-btn {
        display: block; text-align: center; padding: 10px 16px;
        background: #ff6a00; color: #fff; border-radius: 10px;
        text-decoration: none; font-size: 13px; font-weight: 600;
        transition: background 0.15s;
      }
      .cm-preview-btn:hover { background: #e05a00; color: #fff; }
      .cm-no-preview { font-size: 12px; color: #4a5e78; text-align: center; }
      /* ── Modal compare button ────────────────────── */
      .cm-actions { display: flex; flex-direction: column; gap: 8px; }
      .cm-compare-btn {
        display: block; width: 100%; padding: 10px 16px; box-sizing: border-box;
        background: rgba(255,255,255,0.05); color: #8fa3c0;
        border: 1px solid rgba(255,255,255,0.1); border-radius: 10px;
        font-size: 13px; font-weight: 600; cursor: pointer; font-family: inherit;
        transition: background 0.15s, color 0.15s, border-color 0.15s;
      }
      .cm-compare-btn:hover { background: rgba(255,106,0,0.1); color: #ff6a00; border-color: rgba(255,106,0,0.3); }
      /* ── Modal chart ────────────────────────────── */
      .cm-chart-section { border-top: 1px solid rgba(255,255,255,0.07); padding-top: 14px; }
      .cm-chart-section-title { font-size: 10px; font-weight: 700; color: #4a5e78; text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 10px; }
      .cm-chart-pills { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 12px; }
      .cm-chart-pill {
        padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: 600;
        cursor: pointer; border: 1px solid rgba(255,255,255,0.1); color: #8fa3c0;
        background: none; font-family: inherit; transition: all 0.15s;
      }
      .cm-chart-pill.active { border-color: currentColor; background: rgba(128,128,128,0.12); }
      .cm-chart-pill:hover:not(.active) { background: rgba(255,255,255,0.06); color: #e8edf8; }
      .cm-chart-area { height: 220px; position: relative; }
      .cm-chart-loading { display: flex; align-items: center; justify-content: center; height: 220px; color: #4a5e78; font-size: 12px; }
      /* ── Comparison overlay ──────────────────────── */
      #criativo-comp-overlay {
        position: fixed; inset: 0; z-index: 10000;
        background: rgba(0,0,0,0.78); backdrop-filter: blur(6px);
        display: flex; align-items: center; justify-content: center; padding: 16px;
      }
      .cc-panel {
        background: #1a2238; border: 1px solid rgba(255,255,255,0.1);
        border-radius: 16px; width: 100%; max-width: 1300px; max-height: 88vh;
        overflow: hidden; display: flex; flex-direction: column;
        box-shadow: 0 24px 64px rgba(0,0,0,0.55); animation: cmFadeIn 0.18s ease;
      }
      .cc-header {
        display: flex; align-items: center; gap: 10px; padding: 15px 20px;
        border-bottom: 1px solid rgba(255,255,255,0.08); flex-shrink: 0;
      }
      .cc-back-btn {
        background: none; border: none; cursor: pointer; color: #8fa3c0;
        font-size: 12px; padding: 4px 8px; border-radius: 6px; font-family: inherit;
        transition: color 0.15s, background 0.15s;
      }
      .cc-back-btn:hover { color: #e8edf8; background: rgba(255,255,255,0.08); }
      .cc-header-title { flex: 1; font-size: 13px; font-weight: 700; color: #e8edf8; }
      .cc-close {
        background: none; border: none; cursor: pointer; color: #4a5e78;
        font-size: 15px; padding: 2px 6px; border-radius: 6px;
        transition: color 0.15s, background 0.15s;
      }
      .cc-close:hover { color: #e8edf8; background: rgba(255,255,255,0.08); }
      .cc-search {
        width: 100%; box-sizing: border-box; font-family: inherit;
        font-size: 13px; padding: 11px 20px;
        border: none; border-bottom: 1px solid rgba(255,255,255,0.07);
        background: #131c30; color: #e8edf8; outline: none; flex-shrink: 0;
      }
      .cc-search::placeholder { color: #4a5e78; }
      .cc-list { overflow-y: auto; flex: 1; }
      .cc-list-row {
        display: flex; align-items: center; gap: 10px; padding: 9px 20px;
        cursor: pointer; border-bottom: 1px solid rgba(255,255,255,0.04);
        transition: background 0.1s;
      }
      .cc-list-row:hover:not(.cc-row-selected) { background: rgba(255,106,0,0.07); }
      .cc-list-row.cc-row-selected { background: rgba(255,106,0,0.1); cursor: default; }
      .cc-row-name {
        flex: 1; min-width: 0; font-size: 12px; font-weight: 600; color: #8fa3c0;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .cc-row-name.cc-row-name-sel { color: #ff6a00; }
      .cc-row-spend { font-size: 11px; color: #4a5e78; font-variant-numeric: tabular-nums; white-space: nowrap; }
      .cc-row-badge {
        font-size: 10px; font-weight: 700; color: #ff6a00;
        background: rgba(255,106,0,0.15); padding: 2px 7px; border-radius: 5px; white-space: nowrap;
      }
      .cc-comp-body { display: flex; flex: 1; overflow: hidden; min-height: 0; }
      .cc-comp-side {
        width: 200px; flex-shrink: 0; display: flex; flex-direction: column; gap: 10px;
        padding: 16px 14px; overflow-y: auto;
      }
      .cc-comp-side-left  { border-right: 1px solid rgba(255,255,255,0.08); }
      .cc-comp-side-right { border-left:  1px solid rgba(255,255,255,0.08); }
      .cc-side-thumb-wrap { width: 100%; height: 260px; border-radius: 10px; overflow: hidden; background: #0f1726; flex-shrink: 0; }
      .cc-side-thumb-link { display: block; width: 100%; height: 100%; }
      .cc-side-thumb-img  { width: 100%; height: 100%; object-fit: contain; display: block; transition: opacity 0.15s; }
      .cc-side-thumb-img:hover { opacity: 0.85; }
      .cc-side-thumb-placeholder { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 11px; color: #4a5e78; }
      .cc-comp-center { flex: 1; overflow-y: auto; min-width: 0; }
      .cc-comp-metrics-hdr {
        display: grid; grid-template-columns: 150px 1fr 1fr;
        padding: 10px 20px; gap: 12px;
        border-bottom: 1px solid rgba(255,255,255,0.08);
        position: sticky; top: 0; background: var(--bg-card, #1a2238); z-index: 1;
      }
      .cc-comp-col-label { font-size: 9px; text-transform: uppercase; letter-spacing: 0.07em; color: #4a5e78; }
      .cc-comp-ab-label  { font-size: 10px; font-weight: 700; color: #ff6a00; text-transform: uppercase; letter-spacing: 0.08em; }
      .cc-comp-col-name {
        font-size: 12px; font-weight: 700; color: #e8edf8;
        white-space: normal; word-break: break-word; line-height: 1.4;
      }
      .cc-swap-btn {
        display: inline-flex; align-items: center; gap: 4px; width: fit-content;
        background: rgba(255,255,255,0.06); border: none; border-radius: 6px;
        color: #8fa3c0; font-size: 10px; padding: 3px 8px; cursor: pointer;
        font-family: inherit; white-space: nowrap; transition: background 0.15s, color 0.15s;
      }
      .cc-swap-btn:hover { background: rgba(255,106,0,0.15); color: #ff6a00; }
      .cc-comp-row {
        display: grid; grid-template-columns: 150px 1fr 1fr; gap: 12px;
        padding: 9px 20px; border-bottom: 1px solid rgba(255,255,255,0.04); align-items: center;
      }
      .cc-comp-row:last-child { border-bottom: none; }
      .cc-metric-label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em; color: #4a5e78; }
      .cc-val { font-size: 13px; font-weight: 700; color: #e8edf8; }
      .cc-val-b { font-size: 13px; font-weight: 700; color: #e8edf8; display: flex; align-items: center; gap: 8px; }
      .cc-delta { font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 5px; white-space: nowrap; }
      .cc-delta.up   { background: rgba(34,211,90,0.12);   color: #22d35a; }
      .cc-delta.down { background: rgba(248,113,113,0.12); color: #f87171; }
      .cc-delta.neu  { background: rgba(255,255,255,0.06); color: #8fa3c0; }
      .criativos-dropdowns { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
      .criativos-dd {
        flex: 1; min-width: 160px; max-width: 340px;
        background: var(--bg-card, #131d2e);
        border: 1px solid var(--border, rgba(255,255,255,0.09));
        color: var(--text, #e8edf8);
        border-radius: 8px; padding: 7px 10px;
        font-size: 12px; font-family: inherit; cursor: pointer;
        appearance: none; -webkit-appearance: none;
      }
      .criativos-dd:focus { outline: none; border-color: var(--orange, #ff6a00); }
      .criativos-dd option { background: var(--bg-card, #1a2640); color: var(--text, #e8edf8); }
      .ad-group-section { margin-top: 28px; }
      .ad-group-section-title {
        font-size: 13px; font-weight: 700; color: #e8edf8; margin: 0 0 10px 0;
        padding: 0 0 8px 0; border-bottom: 1px solid rgba(255,255,255,0.06);
        display: flex; align-items: center; gap: 8px;
      }
      .ad-group-filter-note {
        font-size: 10px; font-weight: 400; color: #ff6a00;
        background: rgba(255,106,0,0.1); padding: 2px 8px; border-radius: 10px;
      }
      .sem-gg-filter-bar {
        display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
        margin-bottom: 16px; padding: 12px 14px;
        background: var(--bg-card, #0f1629); border: 1px solid var(--border, rgba(255,255,255,0.07)); border-radius: 10px;
      }
      .sgf-group { display: flex; align-items: center; gap: 6px; }
      .sgf-label {
        font-size: 10px; font-weight: 700; color: var(--text-mute, #4a5e78);
        text-transform: uppercase; letter-spacing: 0.06em; white-space: nowrap;
      }
      .sgf-select {
        font-family: inherit; font-size: 12px; padding: 5px 10px; border-radius: 7px;
        border: 1px solid var(--border, rgba(255,255,255,0.13));
        background: var(--bg-card-2, #1a2238); color: var(--text, #e8edf8);
        outline: none; cursor: pointer; max-width: 220px;
      }
      .sgf-select option { background: var(--bg-card, #1a2238); color: var(--text, #e8edf8); }
      .sgf-select:focus { border-color: var(--orange, #ff6a00); }
      .sgf-select.active { border-color: var(--orange, #f97316); color: var(--orange, #f97316); }
      .sgf-clear-btn {
        font-family: inherit; font-size: 11px; font-weight: 600;
        padding: 5px 12px; border-radius: 7px; cursor: pointer; margin-left: auto;
        border: 1px solid var(--orange-soft, rgba(255,106,0,0.4));
        background: var(--orange-soft, rgba(255,106,0,0.1)); color: var(--orange, #ff6a00);
      }
      .sgf-clear-btn:hover { background: var(--orange-glow, rgba(255,106,0,0.2)); }
      .csv-exp-btn {
        font-family: inherit; font-size: 10px; font-weight: 600;
        padding: 3px 9px; border-radius: 5px; cursor: pointer;
        border: 1px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.05);
        color: var(--text-mute, #4a5e78); transition: background 0.15s;
      }
      .csv-exp-btn:hover { background: rgba(255,255,255,0.1); color: var(--text, #e2e8f0); }
      .sem-gg-section-hdr {
        font-size: 11px; font-weight: 700; color: var(--text-mute, #4a5e78);
        text-transform: uppercase; letter-spacing: 0.07em;
        margin-bottom: 8px; margin-top: 20px;
      }
      .criativos-table tfoot td {
        padding: 9px 12px; border-top: 2px solid rgba(255,255,255,0.1);
        background: var(--bg-card-2, #1a2238); font-weight: 700; color: var(--text, #e8edf8);
      }
      .criativos-table tfoot td.num { text-align: right; font-variant-numeric: tabular-nums; }
      .criativos-foot-label {
        font-size: 10px !important; font-weight: 700 !important;
        text-transform: uppercase; letter-spacing: 0.06em;
        color: var(--text-mute, #8fa3c0) !important;
      }
      @media (max-width: 640px) {
        .criativos-table-wrap { overflow-x: auto !important; border-radius: 10px; }
        .criativos-search { font-size: 14px; }
        .criativos-table td.ad-name { max-width: 160px; }
        .cm-3col { grid-template-columns: 1fr 1fr; }
        .cm-thumb-col { grid-column: 1 / -1; order: -1; }
        .cm-thumb { max-height: 240px; object-fit: contain; width: auto; margin: 0 auto; }
        .cc-comp-body { flex-direction: column; }
        .cc-comp-side { width: 100%; flex-direction: row; flex-wrap: wrap; gap: 8px; padding: 10px 14px; }
        .cc-comp-side-left  { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.08); }
        .cc-comp-side-right { border-left:  none; border-top:    1px solid rgba(255,255,255,0.08); }
        .cc-side-thumb-wrap { width: 100px; height: 130px; flex-shrink: 0; }
        .cc-comp-metrics-hdr, .cc-comp-row { grid-template-columns: 90px 1fr 1fr; padding-left: 14px; padding-right: 14px; }
      }
    `;
    const el = document.createElement('style');
    el.id = 'criativos-styles';
    el.textContent = css;
    document.head.appendChild(el);
  }

  function ratePill(v, good, mid) {
    const cls = v >= good ? 'good' : v >= mid ? 'mid' : 'bad';
    return `<span class="rate-pill ${cls}">${v.toFixed(1).replace('.',',')}%</span>`;
  }

  function computeFooterRow(rows) {
    const s = { spend:0, impressions:0, clicks:0, leads:0, video_3s:0, video_75:0,
                page_views:0, reach:0, surveys:0, mqls:0, leads_active:0, leads_backup:0 };
    for (const r of rows) {
      for (const k of Object.keys(s)) s[k] += (r[k] || 0);
    }
    return {
      ...s,
      cpl:          s.leads       > 0 ? s.spend / s.leads              : null,
      cpm:          s.impressions > 0 ? s.spend / s.impressions * 1000  : null,
      cpc:          s.clicks      > 0 ? s.spend / s.clicks              : null,
      ctr:          s.impressions > 0 ? s.clicks / s.impressions * 100  : null,
      hook_rate:    s.impressions > 0 ? s.video_3s / s.impressions * 100 : null,
      hold_rate:    s.video_3s    > 0 ? s.video_75 / s.video_3s * 100   : null,
      body_rate:    s.video_75    > 0 ? s.leads    / s.video_75 * 100   : null,
      surv_pct:     s.leads       > 0 ? s.surveys  / s.leads * 100      : null,
      mql_pct:      s.surveys     > 0 ? s.mqls     / s.surveys * 100    : null,
      cpmql:        s.mqls        > 0 ? s.spend    / s.mqls             : null,
      connect_rate: s.clicks      > 0 ? s.page_views / s.clicks * 100   : null,
    };
  }

  function buildCriativosTable(rows, cols, sortState, onSort, footerRow) {
    if (!rows.length) return `<div class="criativos-empty">Nenhum resultado encontrado.</div>`;

    const heads = cols.map(c => {
      const arrow = c.isAction ? '' : (sortState.key === c.key
        ? (sortState.asc ? ' ▲' : ' ▼') : ' ↕');
      const sorted = sortState.key === c.key ? ' sorted' : '';
      const numCls = (c.key !== 'ad_name' && !c.isName && !c.noNum && !c.isAction) ? ' num' : '';
      const thSt = c.thStyle ? ` style="${c.thStyle}"` : '';
      return `<th class="${sorted}${numCls}"${c.isAction ? '' : ` data-key="${c.key}"`}${thSt}>${c.label}<span class="sort-arrow">${arrow}</span></th>`;
    }).join('');

    const bodyRows = rows.map((r, i) => {
      const cells = cols.map(c => {
        if (c.isAction) {
          return `<td class="${c.noNum ? '' : 'num'}" style="text-align:center;padding:6px 8px">${c.render ? c.render(r) : ''}</td>`;
        }
        if (c.key === 'ad_name' || c.isName) {
          const v = String(r[c.key] ?? '');
          // Link opcional no nome (ex.: slug da página → abre a página). stopPropagation
          // pra o clique no link não disparar o filtro em cascata da linha.
          if (c.linkKey && r[c.linkKey]) {
            const href = String(r[c.linkKey]);
            return `<td class="ad-name" title="${v}"><a href="${href}" target="_blank" rel="noopener" class="ga4-slug-link" onclick="event.stopPropagation()">${v}</a></td>`;
          }
          return `<td class="ad-name" title="${v}">${v}</td>`;
        }
        if (c.key === 'active') {
          const cls   = r.active ? 'active' : 'inactive';
          const label = r.active ? 'Ativo' : 'Inativo';
          return `<td class="num"><div class="criativos-status-cell"><span class="status-dot ${cls}"></span><span class="criativos-status-label ${cls}">${label}</span></div></td>`;
        }
        const v = r[c.key];
        const tdCls = c.noNum ? '' : ' class="num"';
        const tdSt = c.tdStyle ? ` style="${c.tdStyle}"` : '';
        if (v === null || v === undefined) return `<td${tdCls} style="color:#4a5e78">—</td>`;
        let display = c.fmt ? c.fmt(v) : v;
        if (c.pill) display = ratePill(v, c.pill[0], c.pill[1]);
        return `<td${tdCls}${tdSt}>${display}</td>`;
      }).join('');
      return `<tr class="criativos-clickable-row" data-idx="${i}">${cells}</tr>`;
    }).join('');

    let footHtml = '';
    if (footerRow) {
      const footCells = cols.map(c => {
        if (c.isAction) return `<td></td>`;
        if (c.key === 'ad_name' || c.isName) return `<td class="criativos-foot-label">Total</td>`;
        if (c.key === 'active') return `<td></td>`;
        const v    = footerRow[c.key];
        const tdCls = c.noNum ? '' : ' class="num"';
        const baseStyle = c.tdStyle || '';
        if (v === null || v === undefined) {
          const nullSt = (baseStyle ? baseStyle + ';' : '') + 'opacity:0.45';
          return `<td${tdCls} style="${nullSt}">—</td>`;
        }
        let display = c.fmt ? c.fmt(v) : v;
        if (c.pill) display = ratePill(v, c.pill[0], c.pill[1]);
        const tdSt = baseStyle ? ` style="${baseStyle}"` : '';
        return `<td${tdCls}${tdSt}>${display}</td>`;
      }).join('');
      footHtml = `<tfoot><tr>${footCells}</tr></tfoot>`;
    }
    return `<div class="criativos-table-wrap">
      <table class="criativos-table">
        <thead><tr>${heads}</tr></thead>
        <tbody>${bodyRows}</tbody>
        ${footHtml}
      </table>
    </div>`;
  }

  async function mountCriativos(rootEl) {
    if (!rootEl) return;
    criativosStyles();
    rootEl.classList.add('criativos-root');
    rootEl.innerHTML = `<div class="criativos-empty">Carregando criativos…</div>`;

    const today = new Date().toISOString().split('T')[0];
    const ALL_KEY = '__all__';
    let editions = [], currentEdition = '', allData = {}, videosData = {}, activeCountData = {};
    let editionRanges = {};
    let filterCriativo = '';
    let filterConj     = '';
    let filterCamp     = '';
    let filterStatus   = 'all';
    let sortAll  = { key: 'spend', asc: false };
    let sortConj = { key: 'spend', asc: false };
    let sortCamp = { key: 'spend', asc: false };
    let conjData = {}, campData = {};
    let adsetMapData = {}, campMapData = {};

    const colsConj = [
      { key: 'name',        label: 'Conjunto',     isName: true, fmt: null },
      { key: 'active',      label: 'Status',       fmt: null },
      { key: 'spend',       label: 'Investimento', fmt: v => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'impressions', label: 'Impressões',   fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'clicks',      label: 'Cliques',      fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'ctr',         label: 'CTR',          fmt: v => v.toFixed(2).replace('.',',') + '%' },
      { key: 'cpm',         label: 'CPM',          fmt: v => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'cpc',         label: 'CPC',          fmt: v => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'purchase',    label: 'Vendas',       fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'cac',         label: 'CAC',          fmt: v => v === null ? '—' : 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'hook_rate',   label: 'Hook',         fmt: null, pill: [30, 15] },
      { key: 'hold_rate',   label: 'Hold',         fmt: null, pill: [40, 20] },
      { key: 'body_rate',   label: 'Body',         fmt: null, pill: [5,  2]  },
    ];
    const colsCamp = [
      { key: 'name',        label: 'Campanha',     isName: true, fmt: null },
      { key: 'active',      label: 'Status',       fmt: null },
      { key: 'spend',       label: 'Investimento', fmt: v => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'impressions', label: 'Impressões',   fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'clicks',      label: 'Cliques',      fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'ctr',         label: 'CTR',          fmt: v => v.toFixed(2).replace('.',',') + '%' },
      { key: 'cpm',         label: 'CPM',          fmt: v => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'cpc',         label: 'CPC',          fmt: v => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'purchase',    label: 'Vendas',       fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'cac',         label: 'CAC',          fmt: v => v === null ? '—' : 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'hook_rate',   label: 'Hook',         fmt: null, pill: [30, 15] },
      { key: 'hold_rate',   label: 'Hold',         fmt: null, pill: [40, 20] },
      { key: 'body_rate',   label: 'Body',         fmt: null, pill: [5,  2]  },
    ];
    let dateFrom = '2026-03-13';
    let dateTo   = today;

    const colsUnified = [
      { key: 'ad_name',          label: 'Criativo',     fmt: null },
      { key: 'active',           label: 'Status',       fmt: null },
      { key: 'data_veiculacao',  label: 'Veiculação',   noNum: true, fmt: v => { if (!v) return '—'; const [y,m,d] = v.split('-'); return (d && m && y) ? `${d}/${m}/${y}` : v; } },
      { key: 'spend',            label: 'Investimento', fmt: v => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'impressions', label: 'Impressões',   fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'views3s',     label: 'Views 3s',     fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'clicks',      label: 'Cliques',      fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'ctr',         label: 'CTR',          fmt: v => v.toFixed(2).replace('.',',') + '%' },
      { key: 'purchase',    label: 'Vendas',       fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: '_cac',        label: 'CAC',          fmt: v => v === null ? '—' : 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'hook_rate',   label: 'Hook',         fmt: null, pill: [30, 15] },
      { key: 'hold_rate',   label: 'Hold',         fmt: null, pill: [40, 20] },
      { key: 'body_rate',   label: 'Body',         fmt: null, pill: [5,  2]  },
    ];

    let lastFiltered = [];
    let allMerged    = [];

    const chartMetrics = [
      { key: 'spend',       label: 'Investimento', color: '#ff6a00', fmt: v => 'R$'+(v>=1000?(v/1000).toFixed(1)+'k':v.toFixed(0)) },
      { key: 'impressions', label: 'Impressões',   color: '#38bdf8', fmt: v => v>=1000?(v/1000).toFixed(1)+'k':String(Math.round(v)) },
      { key: 'cpm',         label: 'CPM',          color: '#a78bfa', fmt: v => 'R$'+v.toFixed(2) },
      { key: 'clicks',      label: 'Cliques',      color: '#34d399', fmt: v => String(Math.round(v)) },
      { key: 'cpc',         label: 'CPC',          color: '#f59e0b', fmt: v => 'R$'+v.toFixed(2) },
      { key: 'ctr',         label: 'CTR',          color: '#60a5fa', fmt: v => v.toFixed(2)+'%' },
      { key: 'hook_rate',   label: 'Hook',         color: '#fb923c', fmt: v => v.toFixed(1)+'%' },
      { key: 'hold_rate',   label: 'Hold',         color: '#4ade80', fmt: v => v.toFixed(1)+'%' },
      { key: 'body_rate',   label: 'Body',         color: '#e879f9', fmt: v => v.toFixed(2)+'%' },
      { key: 'purchase',    label: 'Vendas',       color: '#22d35a', fmt: v => String(Math.round(v)) },
    ];


    function openCriativoModal(row) {
      document.getElementById('criativo-modal-overlay')?.remove();

      const statusCls   = row.active ? 'active' : 'inactive';
      const statusLabel = row.active ? 'Ativo' : 'Inativo';

      const fmt = {
        brl:  v => 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2}),
        int:  v => Number(v).toLocaleString('pt-BR'),
        pct:  v => v != null ? v.toFixed(2).replace('.',',') + '%' : '—',
        pill: (v, g, m) => v != null ? ratePill(v, g, m) : '—',
      };

      const metricsLeft = [
        { label: 'Investimento', value: fmt.brl(row.spend) },
        { label: 'Impressões',   value: fmt.int(row.impressions) },
        { label: 'Cliques',      value: fmt.int(row.clicks) },
        { label: 'CTR',          value: fmt.pct(row.ctr) },
        { label: 'CPM',          value: row.cpm != null ? fmt.brl(row.cpm) : '—' },
        { label: 'CPC',          value: row.cpc != null ? fmt.brl(row.cpc) : '—' },
      ];
      const metricsRight = [
        { label: 'Vendas',       value: fmt.int(row.purchase) },
        { label: 'CAC',          value: row.purchase > 0 ? fmt.brl(row.spend / row.purchase) : '—' },
        { label: 'Views 3s',     value: row.views3s != null ? fmt.int(row.views3s) : '—' },
        { label: 'Hook Rate',    value: fmt.pill(row.hook_rate, 30, 15) },
        { label: 'Hold Rate',    value: fmt.pill(row.hold_rate, 40, 20) },
        { label: 'Body Rate',    value: fmt.pill(row.body_rate, 5, 2) },
      ];

      const mkMetrics = arr => arr.map(m =>
        `<div class="cm-metric"><span class="cm-metric-label">${m.label}</span><span class="cm-metric-value"${m.style ? ` style="${m.style}"` : ''}>${m.value}</span></div>`
      ).join('');

      const fmtDate = iso => {
        if (!iso) return null;
        const [y, m, d] = iso.split('-');
        return d && m && y ? `${d}/${m}/${y}` : null;
      };
      const veiculacao = fmtDate(row.data_veiculacao);

      const thumbHtml = row.thumb_url
        ? (row.preview_link
            ? `<a class="cm-thumb-link" href="${row.preview_link}" target="_blank" rel="noopener"><img class="cm-thumb" src="${row.thumb_url}" alt="" loading="lazy"></a>`
            : `<img class="cm-thumb" src="${row.thumb_url}" alt="" loading="lazy">`)
        : `<div class="cm-thumb-placeholder">Sem prévia</div>`;

      const previewBtn = row.preview_link
        ? `<a class="cm-preview-btn" href="${row.preview_link}" target="_blank" rel="noopener">Ver Criativo no Facebook ↗</a>`
        : `<span class="cm-no-preview">Sem link de prévia disponível</span>`;

      const overlay = document.createElement('div');
      overlay.id = 'criativo-modal-overlay';
      overlay.innerHTML = `
        <div class="criativo-modal">
          <div class="cm-header">
            <div class="cm-title-wrap">
              <div class="criativos-status-cell">
                <span class="status-dot ${statusCls}"></span>
                <span class="criativos-status-label ${statusCls}">${statusLabel}</span>
              </div>
              <h3 class="cm-title">${row.ad_name}</h3>
              ${veiculacao ? `<span class="cm-veiculacao">Veiculação: ${veiculacao}</span>` : ''}
            </div>
            <button class="cm-close" id="cm-close-btn">✕</button>
          </div>
          <div class="cm-body">
            <div class="cm-3col">
              <div class="cm-col">${mkMetrics(metricsLeft)}</div>
              <div class="cm-thumb-col">${thumbHtml}</div>
              <div class="cm-col">${mkMetrics(metricsRight)}</div>
            </div>
            <div class="cm-actions">
              ${previewBtn}
              <button class="cm-compare-btn" id="cm-compare-btn">⇄ Fazer comparação</button>
            </div>
            <div class="cm-chart-section">
              <div class="cm-chart-section-title">Evolução diária</div>
              <div class="cm-chart-pills" id="cm-chart-pills"></div>
              <div class="cm-chart-area" id="cm-chart-area">
                <div class="cm-chart-loading">Carregando…</div>
              </div>
            </div>
          </div>
        </div>`;

      const close = () => {
        overlay._destroyCmChart?.();
        overlay.remove();
        document.removeEventListener('keydown', onEsc);
      };
      const onEsc = e => { if (e.key === 'Escape') close(); };

      overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
      overlay.querySelector('#cm-close-btn').addEventListener('click', close);
      overlay.querySelector('#cm-compare-btn').addEventListener('click', () => { close(); openComparisonOverlay(row); });
      document.addEventListener('keydown', onEsc);
      document.body.appendChild(overlay);

      // Build chart pills and load daily data
      (async () => {
        const pillsEl = overlay.querySelector('#cm-chart-pills');
        const chartEl = overlay.querySelector('#cm-chart-area');
        const active  = new Set(['spend']);
        let days = [];
        let cmChart = null;

        function buildChart() {
          if (cmChart) { cmChart.destroy(); cmChart = null; }
          if (!days.length || !overlay.isConnected) return;

          chartEl.innerHTML = '<canvas></canvas>';
          const canvas  = chartEl.querySelector('canvas');
          const ordered = chartMetrics.filter(m => active.has(m.key));
          const [primary, ...secondaries] = ordered;
          const labels  = days.map(d => { const [,mo,dy] = d.date.split('-'); return `${dy}/${mo}`; });

          cmChart = new Chart(canvas, {
            type: 'line',
            data: {
              labels,
              datasets: ordered.map((m, i) => ({
                label: m.label,
                data:  days.map(d => d[m.key] ?? 0),
                borderColor: m.color, backgroundColor: 'transparent',
                fill: false, tension: 0.35,
                pointRadius: 3, pointHoverRadius: 5, pointBackgroundColor: m.color,
                spanGaps: true,
                yAxisID: i === 0 ? 'y' : 'y2',
                borderDash: i === 0 ? [] : [4, 3],
              })),
            },
            options: {
              responsive: true, maintainAspectRatio: false,
              animation: { duration: 200 },
              interaction: { mode: 'index', intersect: false },
              plugins: {
                legend: { display: false },
                tooltip: {
                  backgroundColor: '#1a2238', titleColor: '#e2e8f0', bodyColor: '#8fa3c0',
                  borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1,
                  callbacks: {
                    label: ctx => `${ctx.dataset.label}: ${ordered[ctx.datasetIndex].fmt(ctx.raw)}`,
                  },
                },
              },
              scales: {
                x: { ticks: { color: '#8fa3c0', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
                y: {
                  position: 'left', beginAtZero: false,
                  ticks: { color: primary.color, font: { size: 10 }, callback: primary.fmt },
                  grid: { color: 'rgba(255,255,255,0.05)' },
                },
                y2: {
                  position: 'right', display: secondaries.length > 0, beginAtZero: false,
                  ticks: {
                    color: secondaries[0]?.color ?? '#8fa3c0',
                    font: { size: 10 },
                    callback: secondaries[0]?.fmt ?? (v => String(v)),
                  },
                  grid: { drawOnChartArea: false },
                },
              },
            },
          });

          overlay._destroyCmChart = () => { if (cmChart) { cmChart.destroy(); cmChart = null; } };
        }

        function renderPills() {
          pillsEl.innerHTML = chartMetrics.map(m => {
            const isActive = active.has(m.key);
            return `<button class="cm-chart-pill${isActive ? ' active' : ''}" data-key="${m.key}"
              style="${isActive ? `color:${m.color}` : ''}">${m.label}</button>`;
          }).join('');
          pillsEl.querySelectorAll('.cm-chart-pill').forEach(btn => {
            btn.addEventListener('click', () => {
              const key = btn.dataset.key;
              if (active.has(key)) {
                if (active.size === 1) return;
                active.delete(key);
              } else {
                active.add(key);
              }
              renderPills();
              buildChart();
            });
          });
        }

        renderPills();

        try {
          const params = new URLSearchParams({ ad_name: row.ad_name, date_from: dateFrom, date_to: dateTo });
          const json = await fetch('/api/criativo-daily.php?' + params).then(r => r.json());
          days = json.days || [];
          if (overlay.isConnected) buildChart();
        } catch (_) {
          if (overlay.isConnected) chartEl.innerHTML = '<div class="cm-chart-loading">Erro ao carregar dados</div>';
        }
      })();
    }

    function openComparisonOverlay(rowA) {
      document.getElementById('criativo-comp-overlay')?.remove();
      document.getElementById('criativo-modal-overlay')?.remove();

      const overlay = document.createElement('div');
      overlay.id = 'criativo-comp-overlay';
      document.body.appendChild(overlay);
      overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

      function close() {
        overlay.remove();
        document.removeEventListener('keydown', onEsc);
      }
      const onEsc = e => { if (e.key === 'Escape') close(); };
      document.addEventListener('keydown', onEsc);

      function showSelector(fixedRow, onSelect, backFn) {
        let search = '';

        overlay.innerHTML = `
          <div class="cc-panel">
            <div class="cc-header">
              ${backFn ? '<button class="cc-back-btn" id="cc-back">← Voltar</button>' : ''}
              <span class="cc-header-title">Selecione um criativo para comparar</span>
              <button class="cc-close" id="cc-close-btn">✕</button>
            </div>
            <input class="cc-search" id="cc-search" type="text" placeholder="Buscar criativo…">
            <div class="cc-list" id="cc-list"></div>
          </div>`;

        overlay.querySelector('#cc-close-btn').addEventListener('click', close);
        if (backFn) overlay.querySelector('#cc-back').addEventListener('click', backFn);

        const listEl   = overlay.querySelector('#cc-list');
        const searchEl = overlay.querySelector('#cc-search');

        function renderList() {
          const rows    = allMerged.length ? allMerged : lastFiltered;
          const visible = search ? rows.filter(r => r.ad_name.toLowerCase().includes(search.toLowerCase())) : rows;

          listEl.innerHTML = visible.map((r, i) => {
            const isSel  = r.ad_name === fixedRow.ad_name;
            const sCls   = r.active ? 'active' : 'inactive';
            const spend  = 'R$ ' + Number(r.spend).toLocaleString('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2});
            return `<div class="cc-list-row${isSel ? ' cc-row-selected' : ''}" data-idx="${i}">
              <span class="status-dot ${sCls}"></span>
              <span class="cc-row-name${isSel ? ' cc-row-name-sel' : ''}">${r.ad_name}</span>
              <span class="cc-row-spend">${spend}</span>
              ${isSel ? '<span class="cc-row-badge">Selecionado</span>' : ''}
            </div>`;
          }).join('');

          listEl.querySelectorAll('.cc-list-row:not(.cc-row-selected)').forEach(el => {
            el.addEventListener('click', () => {
              const src  = allMerged.length ? allMerged : lastFiltered;
              const vis  = search ? src.filter(r => r.ad_name.toLowerCase().includes(search.toLowerCase())) : src;
              const picked = vis[+el.dataset.idx];
              if (picked) onSelect(picked);
            });
          });
        }

        searchEl.addEventListener('input', e => { search = e.target.value; renderList(); });
        renderList();
      }

      function showComparison(rA, rB) {
        const withDerived = r => ({ ...r, _cac: r.purchase > 0 ? r.spend / r.purchase : null });
        const rAd = withDerived(rA), rBd = withDerived(rB);

        const metrics = [
          { key: 'spend',       label: 'Investimento', fmt: v => v != null ? 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2}) : '—', dir: 'neu'  },
          { key: 'impressions', label: 'Impressões',   fmt: v => v != null ? Number(v).toLocaleString('pt-BR') : '—',                                      dir: 'neu'  },
          { key: 'clicks',      label: 'Cliques',      fmt: v => v != null ? Number(v).toLocaleString('pt-BR') : '—',                                      dir: 'high' },
          { key: 'ctr',         label: 'CTR',          fmt: v => v != null ? v.toFixed(2).replace('.',',') + '%' : '—',                                    dir: 'high' },
          { key: 'cpm',         label: 'CPM',          fmt: v => v != null ? 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2}) : '—',   dir: 'low'  },
          { key: 'cpc',         label: 'CPC',          fmt: v => v != null ? 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2}) : '—',   dir: 'low'  },
          { key: 'purchase',    label: 'Vendas',       fmt: v => v != null ? Number(v).toLocaleString('pt-BR') : '—',                                      dir: 'high' },
          { key: '_cac',        label: 'CAC',          fmt: v => v != null ? 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2}) : '—',   dir: 'low'  },
          { key: 'views3s',     label: 'Views 3s',     fmt: v => v != null ? Number(v).toLocaleString('pt-BR') : '—',                                      dir: 'high' },
          { key: 'hook_rate',   label: 'Hook Rate',    fmt: v => v != null ? ratePill(v, 30, 15) : '—',                                                    dir: 'high' },
          { key: 'hold_rate',   label: 'Hold Rate',    fmt: v => v != null ? ratePill(v, 40, 20) : '—',                                                    dir: 'high' },
          { key: 'body_rate',   label: 'Body Rate',    fmt: v => v != null ? ratePill(v, 5, 2)   : '—',                                                    dir: 'high' },
        ];

        function calcDelta(vA, vB, dir) {
          if (typeof vA !== 'number' || typeof vB !== 'number' || vA === 0) return null;
          const pct = ((vB - vA) / Math.abs(vA)) * 100;
          if (Math.abs(pct) < 0.5) return { cls: 'neu', label: '≈' };
          const sign = pct > 0 ? '+' : '';
          return {
            cls: dir === 'neu' ? 'neu' : (dir === 'high' ? pct > 0 : pct < 0) ? 'up' : 'down',
            label: `${sign}${Math.round(pct)}%`
          };
        }

        const rowsHtml = metrics.map(m => {
          const vA = rAd[m.key], vB = rBd[m.key];
          const d  = calcDelta(vA, vB, m.dir);
          return `<div class="cc-comp-row">
            <span class="cc-metric-label">${m.label}</span>
            <span class="cc-val">${m.fmt(vA)}</span>
            <span class="cc-val-b">${m.fmt(vB)}${d ? `<span class="cc-delta ${d.cls}">${d.label}</span>` : ''}</span>
          </div>`;
        }).join('');

        const sidePanel = (r, btnId, side) => {
          const sCls = r.active ? 'active' : 'inactive';
          const sLbl = r.active ? 'Ativo' : 'Inativo';
          const thumbInner = r.thumb_url
            ? (r.preview_link
                ? `<a class="cc-side-thumb-link" href="${r.preview_link}" target="_blank" rel="noopener"><img class="cc-side-thumb-img" src="${r.thumb_url}" alt="" loading="lazy"></a>`
                : `<img class="cc-side-thumb-img" src="${r.thumb_url}" alt="" loading="lazy">`)
            : `<div class="cc-side-thumb-placeholder">Sem prévia</div>`;
          return `<div class="cc-comp-side cc-comp-side-${side}">
            <div class="cc-side-thumb-wrap">${thumbInner}</div>
            <div class="criativos-status-cell">
              <span class="status-dot ${sCls}"></span>
              <span class="criativos-status-label ${sCls}">${sLbl}</span>
            </div>
            <span class="cc-comp-col-name">${r.ad_name}</span>
            <button class="cc-swap-btn" id="${btnId}">⇄ Trocar</button>
          </div>`;
        };

        overlay.innerHTML = `
          <div class="cc-panel">
            <div class="cc-header">
              <button class="cc-back-btn" id="cc-back">← Voltar</button>
              <span class="cc-header-title">Comparação de Criativos</span>
              <button class="cc-close" id="cc-close-btn">✕</button>
            </div>
            <div class="cc-comp-body">
              ${sidePanel(rA, 'cc-swap-a', 'left')}
              <div class="cc-comp-center">
                <div class="cc-comp-metrics-hdr">
                  <span class="cc-comp-col-label">Métrica</span>
                  <span class="cc-comp-ab-label">A</span>
                  <span class="cc-comp-ab-label">B</span>
                </div>
                ${rowsHtml}
              </div>
              ${sidePanel(rB, 'cc-swap-b', 'right')}
            </div>
          </div>`;

        overlay.querySelector('#cc-close-btn').addEventListener('click', close);
        overlay.querySelector('#cc-back').addEventListener('click', () =>
          showSelector(rA, newB => showComparison(rA, newB), null)
        );
        overlay.querySelector('#cc-swap-a').addEventListener('click', () =>
          showSelector(rB, newA => showComparison(newA, rB), () => showComparison(rA, rB))
        );
        overlay.querySelector('#cc-swap-b').addEventListener('click', () =>
          showSelector(rA, newB => showComparison(rA, newB), () => showComparison(rA, rB))
        );
      }

      showSelector(rowA, rowB => showComparison(rowA, rowB), null);
    }

    function dataKey(ed) { return ed + '|' + dateFrom + '|' + dateTo; }

    function sortRows(rows, state) {
      return [...rows].sort((a, b) => {
        const va = a[state.key] ?? 0, vb = b[state.key] ?? 0;
        if (typeof va === 'string') return state.asc ? va.localeCompare(vb) : vb.localeCompare(va);
        return state.asc ? va - vb : vb - va;
      });
    }

    function getLinkedNames(filteredRows, map) {
      const s = new Set();
      for (const r of filteredRows) for (const n of (map[r.ad_name] || [])) s.add(n);
      return s;
    }

    function adsetMapForCurrent() {
      if (currentEdition === ALL_KEY) {
        const m = {};
        for (const ed of editions) for (const [k, v] of Object.entries(adsetMapData[dataKey(ed)] || {}))
          m[k] = [...new Set([...(m[k] || []), ...v])];
        return m;
      }
      return adsetMapData[dataKey(currentEdition)] || {};
    }

    function campMapForCurrent() {
      if (currentEdition === ALL_KEY) {
        const m = {};
        for (const ed of editions) for (const [k, v] of Object.entries(campMapData[dataKey(ed)] || {}))
          m[k] = [...new Set([...(m[k] || []), ...v])];
        return m;
      }
      return campMapData[dataKey(currentEdition)] || {};
    }

    function sortAdGroup(rows, state) {
      return [...rows].sort((a, b) => {
        let va = a[state.key], vb = b[state.key];
        if (va === null && vb === null) return 0;
        if (va === null) return state.asc ? 1 : -1;
        if (vb === null) return state.asc ? -1 : 1;
        if (typeof va === 'string') return state.asc ? va.localeCompare(vb) : vb.localeCompare(va);
        return state.asc ? va - vb : vb - va;
      });
    }

    function render() {
      let all, videos, activeCnt;
      if (currentEdition === ALL_KEY) {
        all = []; videos = []; activeCnt = 0;
        for (const ed of editions) {
          const dk2 = dataKey(ed);
          all.push(...(allData[dk2] || []));
          videos.push(...(videosData[dk2] || []));
          activeCnt += activeCountData[dk2] ?? 0;
        }
      } else {
        const dk = dataKey(currentEdition);
        all      = allData[dk]    || [];
        videos   = videosData[dk] || [];
        activeCnt = activeCountData[dk] ?? 0;
      }

      // Merge criativos com métricas de vídeo
      const videoMap = {};
      videos.forEach(r => { videoMap[r.ad_name] = r; });
      const merged = all.map(r => {
        const v = videoMap[r.ad_name];
        return {
          ...r,
          views3s:   v ? v.views3s   : null,
          hook_rate: v ? v.hook_rate : null,
          hold_rate: v ? v.hold_rate : null,
          body_rate: v ? v.body_rate : null,
          _cac:      (r.purchase > 0) ? Math.round(r.spend / r.purchase * 100) / 100 : null,
        };
      });
      allMerged = merged;

      // Conjuntos e campanhas raw
      const conjAll = currentEdition === ALL_KEY
        ? editions.flatMap(ed => conjData[ed] || [])
        : conjData[currentEdition] || [];
      const campAll = currentEdition === ALL_KEY
        ? editions.flatMap(ed => campData[ed] || [])
        : campData[currentEdition] || [];

      // Reverse maps: conjunto → criativos, campanha → criativos
      const curAdsetMap = adsetMapForCurrent();
      const curCampMap  = campMapForCurrent();
      const conjToCreativos = {}, campToCreativos = {};
      for (const [ad, adsets] of Object.entries(curAdsetMap))
        for (const a of adsets) (conjToCreativos[a] = conjToCreativos[a] || []).push(ad);
      for (const [ad, camps] of Object.entries(curCampMap))
        for (const c of camps) (campToCreativos[c] = campToCreativos[c] || []).push(ad);

      // Intersect allowed criativo names from all active dropdown selections
      const anyFilter = filterCriativo || filterConj || filterCamp;
      let allowedCriativos = null; // null = all
      if (filterCriativo) allowedCriativos = new Set([filterCriativo]);
      if (filterConj) {
        const s = new Set(conjToCreativos[filterConj] || []);
        allowedCriativos = allowedCriativos ? new Set([...allowedCriativos].filter(n => s.has(n))) : s;
      }
      if (filterCamp) {
        const s = new Set(campToCreativos[filterCamp] || []);
        allowedCriativos = allowedCriativos ? new Set([...allowedCriativos].filter(n => s.has(n))) : s;
      }

      const filtered = merged.filter(r =>
        (allowedCriativos === null || allowedCriativos.has(r.ad_name)) &&
        (filterStatus === 'all' || (filterStatus === 'active' ? r.active : !r.active))
      );
      lastFiltered = sortRows(filtered, sortAll);

      let filteredConj = conjAll;
      let filteredCamp = campAll;
      if (anyFilter) {
        const allowedAdsets = getLinkedNames(lastFiltered, curAdsetMap);
        const allowedCamps  = getLinkedNames(lastFiltered, curCampMap);
        filteredConj = conjAll.filter(r => allowedAdsets.has(r.name));
        filteredCamp = campAll.filter(r => allowedCamps.has(r.name));
        if (filterConj) filteredConj = filteredConj.filter(r => r.name === filterConj);
        if (filterCamp) filteredCamp = filteredCamp.filter(r => r.name === filterCamp);
      }
      const sortedConj = sortAdGroup(filteredConj, sortConj);
      const sortedCamp = sortAdGroup(filteredCamp, sortCamp);

      const filterNote = anyFilter ? `<span class="ad-group-filter-note">filtrado</span>` : '';

      // Dropdown options
      const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/"/g,'&quot;');
      const ddCriativos = merged.map(r =>
        `<option value="${esc(r.ad_name)}"${r.ad_name===filterCriativo?' selected':''}>${esc(r.ad_name)}</option>`
      ).join('');
      const ddConj = conjAll.map(r =>
        `<option value="${esc(r.name)}"${r.name===filterConj?' selected':''}>${esc(r.name)}</option>`
      ).join('');
      const ddCamp = campAll.map(r =>
        `<option value="${esc(r.name)}"${r.name===filterCamp?' selected':''}>${esc(r.name)}</option>`
      ).join('');

      const chips = [ALL_KEY, ...editions].map(ed => {
        const label = ed === ALL_KEY ? 'Todos os DSVs' : ed;
        return `<button class="criativos-chip" data-edition="${ed}" data-active="${ed === currentEdition}">${label}</button>`;
      }).join('');

      rootEl.innerHTML = `
        <div class="criativos-chips">${chips}</div>
        <div class="criativos-filters">
          <span class="criativos-date-label">Período</span>
          <input class="criativos-date-input" id="cf-from" type="date" value="${dateFrom}">
          <span class="criativos-date-sep">até</span>
          <input class="criativos-date-input" id="cf-to" type="date" value="${dateTo}">
          <select class="criativos-status-select" id="cf-status">
            <option value="all"${filterStatus==='all'?' selected':''}>Todos</option>
            <option value="active"${filterStatus==='active'?' selected':''}>Ativos</option>
            <option value="inactive"${filterStatus==='inactive'?' selected':''}>Inativos</option>
          </select>
          <div class="criativos-active-badge">
            <span class="status-dot active"></span>
            <span class="criativos-active-count">${activeCnt}</span>
            <span class="criativos-total-count">/ ${all.length}</span>
          </div>
        </div>
        <div class="criativos-dropdowns">
          <select class="criativos-dd" id="dd-criativo">
            <option value="">Todos os Criativos</option>${ddCriativos}
          </select>
          <select class="criativos-dd" id="dd-conj">
            <option value="">Todos os Conjuntos</option>${ddConj}
          </select>
          <select class="criativos-dd" id="dd-camp">
            <option value="">Todas as Campanhas</option>${ddCamp}
          </select>
        </div>

        <div id="crit-section" class="ad-group-section">
          <h3 class="ad-group-section-title">Criativos</h3>
          ${buildCriativosTable(lastFiltered, colsUnified, sortAll, null)}
        </div>

        <div id="conj-section" class="ad-group-section">
          <h3 class="ad-group-section-title">Conjuntos ${filterNote}</h3>
          ${buildCriativosTable(sortedConj, colsConj, sortConj, null)}
        </div>

        <div id="camp-section" class="ad-group-section">
          <h3 class="ad-group-section-title">Campanhas ${filterNote}</h3>
          ${buildCriativosTable(sortedCamp, colsCamp, sortCamp, null)}
        </div>
      `;

      // Highlight selected rows in conj/camp
      if (filterConj) {
        const idx = sortedConj.findIndex(r => r.name === filterConj);
        if (idx >= 0) rootEl.querySelector(`#conj-section tr[data-idx="${idx}"]`)?.classList.add('criativos-row-selected');
      }
      if (filterCamp) {
        const idx = sortedCamp.findIndex(r => r.name === filterCamp);
        if (idx >= 0) rootEl.querySelector(`#camp-section tr[data-idx="${idx}"]`)?.classList.add('criativos-row-selected');
      }

      // Row click → modal (só criativos)
      rootEl.querySelectorAll('#crit-section .criativos-clickable-row').forEach(tr => {
        tr.addEventListener('click', () => {
          const row = lastFiltered[+tr.dataset.idx];
          if (row) openCriativoModal(row);
        });
      });

      // Row click → filtro (conjuntos)
      rootEl.querySelectorAll('#conj-section .criativos-clickable-row').forEach(tr => {
        tr.addEventListener('click', () => {
          const row = sortedConj[+tr.dataset.idx];
          if (!row) return;
          filterConj = filterConj === row.name ? '' : row.name;
          render();
        });
      });

      // Row click → filtro (campanhas)
      rootEl.querySelectorAll('#camp-section .criativos-clickable-row').forEach(tr => {
        tr.addEventListener('click', () => {
          const row = sortedCamp[+tr.dataset.idx];
          if (!row) return;
          filterCamp = filterCamp === row.name ? '' : row.name;
          render();
        });
      });

      // Chips
      rootEl.querySelectorAll('.criativos-chip').forEach(chip => {
        chip.addEventListener('click', async () => {
          currentEdition = chip.dataset.edition;
          filterCriativo = ''; filterConj = ''; filterCamp = '';
          if (currentEdition === ALL_KEY) {
            dateFrom = '2026-03-13';
            dateTo   = today;
            await Promise.all(editions.map(ed => allData[dataKey(ed)] ? null : loadEdition(ed)));
          } else {
            dateFrom = editionRanges[currentEdition]?.start || dateFrom;
            dateTo   = editionRanges[currentEdition]?.end   || dateTo;
            if (!allData[dataKey(currentEdition)]) await loadEdition(currentEdition);
          }
          render();
        });
      });

      // Date inputs
      const reloadCurrent = async () => {
        if (currentEdition === ALL_KEY) {
          await Promise.all(editions.map(ed => loadEdition(ed)));
        } else {
          await loadEdition(currentEdition);
        }
      };
      rootEl.querySelector('#cf-from').addEventListener('change', async e => {
        dateFrom = e.target.value; await reloadCurrent(); render();
      });
      rootEl.querySelector('#cf-to').addEventListener('change', async e => {
        dateTo = e.target.value; await reloadCurrent(); render();
      });

      // Status filter
      rootEl.querySelector('#cf-status').addEventListener('change', e => {
        filterStatus = e.target.value; render();
      });

      // Dropdowns cross-filter
      rootEl.querySelector('#dd-criativo').addEventListener('change', e => {
        filterCriativo = e.target.value; render();
      });
      rootEl.querySelector('#dd-conj').addEventListener('change', e => {
        filterConj = e.target.value; render();
      });
      rootEl.querySelector('#dd-camp').addEventListener('change', e => {
        filterCamp = e.target.value; render();
      });

      // Sort criativos
      rootEl.querySelectorAll('#crit-section thead th[data-key]').forEach(th => {
        th.addEventListener('click', () => {
          const key = th.dataset.key;
          sortAll = { key, asc: sortAll.key === key ? !sortAll.asc : false };
          render();
        });
      });

      // Sort conjuntos
      rootEl.querySelectorAll('#conj-section thead th[data-key]').forEach(th => {
        th.addEventListener('click', () => {
          const key = th.dataset.key;
          sortConj = { key, asc: sortConj.key === key ? !sortConj.asc : false };
          render();
        });
      });

      // Sort campanhas
      rootEl.querySelectorAll('#camp-section thead th[data-key]').forEach(th => {
        th.addEventListener('click', () => {
          const key = th.dataset.key;
          sortCamp = { key, asc: sortCamp.key === key ? !sortCamp.asc : false };
          render();
        });
      });
    }

    async function loadEdition(ed) {
      const dk = dataKey(ed);
      const params = new URLSearchParams({ edition: ed, date_from: dateFrom, date_to: dateTo });
      const [crj, conj, camp] = await Promise.all([
        fetch('/api/criativos.php?' + params).then(r => r.json()),
        fetch('/api/conjuntos.php?edition=' + encodeURIComponent(ed)).then(r => r.json()),
        fetch('/api/campanhas.php?edition=' + encodeURIComponent(ed)).then(r => r.json()),
      ]);
      allData[dk]         = crj.all          || [];
      videosData[dk]      = crj.videos        || [];
      activeCountData[dk] = crj.active_count  ?? 0;
      adsetMapData[dk]    = crj.adset_map     || {};
      campMapData[dk]     = crj.camp_map      || {};
      conjData[ed]        = conj.rows         || [];
      campData[ed]        = camp.rows         || [];
    }

    try {
      const r = await fetch('/api/criativos.php?editions=1');
      const j = await r.json();
      editions      = (j.editions || []).sort((a, b) => parseInt(a.replace(/\D/g,''),10) - parseInt(b.replace(/\D/g,''),10));
      editionRanges = j.ranges   || {};
      if (!editions.length) {
        rootEl.innerHTML = `<div class="criativos-empty">Nenhuma edição encontrada.</div>`;
        return;
      }
      currentEdition = editions[editions.length - 1]; // último = mais recente (array crescente)
      dateFrom = editionRanges[currentEdition]?.start || dateFrom;
      dateTo   = editionRanges[currentEdition]?.end   || dateTo;
      await loadEdition(currentEdition);
      render();
    } catch (err) {
      rootEl.innerHTML = `<div class="criativos-empty"><strong>Erro:</strong> ${err.message}</div>`;
    }
  }

  // ──────────────────────── Criativos Seminário ────────────────────────────

  function mountSemCriativos(rootEl, data, leadsData) {
    if (!rootEl) return;
    criativosStyles();
    rootEl.classList.add('criativos-root');

    const dateFrom    = data.from || '';
    const dateTo      = data.to   || '';
    const crStats     = data.criativo_stats || {};
    const backupFbMap = (leadsData && leadsData.backup_fb && leadsData.backup_fb.byCriativo) || {};
    let allRows    = (data.criativos || []).map(r => {
      const st      = crStats[r.ad_name] || {};
      const surveys = st.surveys || 0;
      const mqls    = st.mqls    || 0;
      return Object.assign({}, r, {
        surveys,
        mqls,
        leads_active: st.leads   || 0,
        leads_backup: backupFbMap[r.ad_name] ?? 0,
        surv_pct: r.leads > 0  ? surveys / r.leads * 100 : null,
        mql_pct:  surveys > 0  ? mqls    / surveys * 100 : null,
        cpmql:    mqls > 0 && r.spend != null ? r.spend / mqls : null,
      });
    });
    let filterText  = '';
    let filterCamp  = '';
    let filterConj  = '';
    let filterCriat = '';
    let sortStateAds  = { key: 'mqls', asc: false };
    let sortStateCamp = { key: 'leads', asc: false };
    let sortStateConj = { key: 'leads', asc: false };

    const semChartMetrics = [
      { key: 'spend',       label: 'Investimento', color: '#ff6a00', fmt: v => 'R$'+(v>=1000?(v/1000).toFixed(1)+'k':v.toFixed(0)) },
      { key: 'impressions', label: 'Impressões',   color: '#38bdf8', fmt: v => v>=1000?(v/1000).toFixed(1)+'k':String(Math.round(v)) },
      { key: 'cpm',         label: 'CPM',          color: '#a78bfa', fmt: v => 'R$'+v.toFixed(2) },
      { key: 'clicks',      label: 'Cliques',      color: '#34d399', fmt: v => String(Math.round(v)) },
      { key: 'cpc',         label: 'CPC',          color: '#f59e0b', fmt: v => 'R$'+v.toFixed(2) },
      { key: 'ctr',         label: 'CTR',          color: '#60a5fa', fmt: v => v.toFixed(2)+'%' },
      { key: 'leads',       label: 'Leads',        color: '#22d35a', fmt: v => String(Math.round(v)) },
      { key: 'cpl',         label: 'CPL',          color: '#f87171', fmt: v => 'R$'+v.toFixed(2) },
      { key: 'hook_rate',   label: 'Hook',         color: '#fb923c', fmt: v => v.toFixed(1)+'%' },
      { key: 'hold_rate',   label: 'Hold',         color: '#4ade80', fmt: v => v.toFixed(1)+'%' },
      { key: 'body_rate',   label: 'Body',         color: '#e879f9', fmt: v => v.toFixed(2)+'%' },
    ];

    function openSemCriativoModal(row) {
      document.getElementById('criativo-modal-overlay')?.remove();

      const fmt = {
        brl:  v => v != null ? 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2}) : '—',
        int:  v => v != null ? Number(v).toLocaleString('pt-BR') : '—',
        pct:  v => v != null ? v.toFixed(2).replace('.',',') + '%' : '—',
        pill: (v, g, m) => v != null ? ratePill(v, g, m) : '—',
      };

      const fmtVeic = v => { if (!v) return '—'; const [y,m,d] = v.split('-'); return (d&&m&&y) ? `${d}/${m}/${y}` : v; };
      const statusCls = row.active ? 'active' : 'inactive';
      const statusLbl = row.active ? 'Ativo' : 'Inativo';
      const metricsLeft = [
        { label: 'Status',       value: `<span class="status-dot ${statusCls}" style="display:inline-block;margin-right:4px;vertical-align:middle"></span><span class="criativos-status-label ${statusCls}">${statusLbl}</span>` },
        { label: 'Veiculação',   value: fmtVeic(row.data_veiculacao) },
        { label: 'Investimento', value: fmt.brl(row.spend) },
        { label: 'Impressões',   value: fmt.int(row.impressions) },
        { label: 'Cliques',      value: fmt.int(row.clicks) },
        { label: 'CTR',          value: fmt.pct(row.ctr) },
        { label: 'CPM',          value: fmt.brl(row.cpm) },
        { label: 'CPC',          value: fmt.brl(row.cpc) },
        { label: 'Leads',        value: fmt.int(row.leads) },
        { label: 'CPL',          value: fmt.brl(row.cpl) },
      ];
      const metricsRight = [
        { label: 'Video 3s',   value: fmt.int(row.video_3s) },
        { label: 'Hook Rate',  value: fmt.pill(row.hook_rate, 30, 15) },
        { label: 'Hold Rate',  value: fmt.pill(row.hold_rate, 40, 20) },
        { label: 'Body Rate',  value: fmt.pill(row.body_rate, 5, 2) },
        { label: 'Pesquisas',  value: fmt.int(row.surveys) },
        { label: '% Pesquisa', value: row.surv_pct != null ? row.surv_pct.toFixed(1).replace('.',',')+'%' : '—' },
        { label: 'MQLs',       value: fmt.int(row.mqls) },
        { label: '% MQL',      value: row.mql_pct  != null ? row.mql_pct.toFixed(1).replace('.',',')+'%'  : '—' },
        { label: 'CPL/MQL',    value: fmt.brl(row.cpmql) },
      ];

      const mkMetrics = arr => arr.map(m =>
        `<div class="cm-metric"><span class="cm-metric-label">${m.label}</span><span class="cm-metric-value"${m.style ? ` style="${m.style}"` : ''}>${m.value}</span></div>`
      ).join('');

      const thumbHtml = row.thumb_url
        ? (row.preview_link
            ? `<a class="cm-thumb-link" href="${row.preview_link}" target="_blank" rel="noopener"><img class="cm-thumb" src="${row.thumb_url}" alt="" loading="lazy"></a>`
            : `<img class="cm-thumb" src="${row.thumb_url}" alt="" loading="lazy">`)
        : `<div class="cm-thumb-placeholder">${row.preview_link ? `<a href="${row.preview_link}" target="_blank" rel="noopener" style="color:#ff6a00;font-size:12px;text-decoration:none">Ver no Instagram ↗</a>` : 'Sem prévia'}</div>`;

      const previewBtn = row.preview_link
        ? `<a class="cm-preview-btn" href="${row.preview_link}" target="_blank" rel="noopener">Ver Criativo no Instagram ↗</a>`
        : `<span class="cm-no-preview">Sem link de prévia disponível</span>`;

      const overlay = document.createElement('div');
      overlay.id = 'criativo-modal-overlay';
      overlay.innerHTML = `
        <div class="criativo-modal">
          <div class="cm-header">
            <div class="cm-title-wrap">
              <h3 class="cm-title">${row.ad_name}</h3>
            </div>
            <button class="cm-close" id="cm-close-btn">✕</button>
          </div>
          <div class="cm-body">
            <div class="cm-3col">
              <div class="cm-col">${mkMetrics(metricsLeft)}</div>
              <div class="cm-thumb-col">${thumbHtml}</div>
              <div class="cm-col">${mkMetrics(metricsRight)}</div>
            </div>
            <div class="cm-actions">
              ${previewBtn}
              <button class="cm-compare-btn" id="cm-compare-btn">⇄ Fazer comparação</button>
            </div>
            <div class="cm-chart-section">
              <div class="cm-chart-section-title">Evolução diária</div>
              <div class="cm-chart-pills" id="cm-chart-pills"></div>
              <div class="cm-chart-area" id="cm-chart-area">
                <div class="cm-chart-loading">Carregando…</div>
              </div>
            </div>
          </div>
        </div>`;

      const close = () => { overlay._destroyCmChart?.(); overlay.remove(); document.removeEventListener('keydown', onEsc); };
      const onEsc = e => { if (e.key === 'Escape') close(); };

      overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
      overlay.querySelector('#cm-close-btn').addEventListener('click', close);
      overlay.querySelector('#cm-compare-btn').addEventListener('click', () => { close(); openSemComparisonOverlay(row); });
      document.addEventListener('keydown', onEsc);
      document.body.appendChild(overlay);

      (async () => {
        const pillsEl = overlay.querySelector('#cm-chart-pills');
        const chartEl = overlay.querySelector('#cm-chart-area');
        const active  = new Set(['leads']);
        let days = [];
        let cmChart = null;

        function buildChart() {
          if (cmChart) { cmChart.destroy(); cmChart = null; }
          if (!days.length || !overlay.isConnected) return;
          chartEl.innerHTML = '<canvas></canvas>';
          const canvas  = chartEl.querySelector('canvas');
          const ordered = semChartMetrics.filter(m => active.has(m.key));
          const [primary, ...secondaries] = ordered;
          const labels  = days.map(d => { const [,mo,dy] = d.date.split('-'); return `${dy}/${mo}`; });
          cmChart = new Chart(canvas, {
            type: 'line',
            data: {
              labels,
              datasets: ordered.map((m, i) => ({
                label: m.label, data: days.map(d => d[m.key] ?? 0),
                borderColor: m.color, backgroundColor: 'transparent',
                fill: false, tension: 0.35, pointRadius: 3, pointHoverRadius: 5,
                pointBackgroundColor: m.color, spanGaps: true,
                yAxisID: i === 0 ? 'y' : 'y2', borderDash: i === 0 ? [] : [4, 3],
              })),
            },
            options: {
              responsive: true, maintainAspectRatio: false, animation: { duration: 200 },
              interaction: { mode: 'index', intersect: false },
              plugins: {
                legend: { display: false },
                tooltip: {
                  backgroundColor: '#1a2238', titleColor: '#e2e8f0', bodyColor: '#8fa3c0',
                  borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1,
                  callbacks: { label: ctx => `${ctx.dataset.label}: ${ordered[ctx.datasetIndex].fmt(ctx.raw)}` },
                },
              },
              scales: {
                x: { ticks: { color: '#8fa3c0', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
                y: { position: 'left', beginAtZero: false,
                  ticks: { color: primary?.color ?? '#8fa3c0', font: { size: 10 }, callback: primary?.fmt ?? (v => v) },
                  grid: { color: 'rgba(255,255,255,0.05)' } },
                y2: { position: 'right', display: secondaries.length > 0, beginAtZero: false,
                  ticks: { color: secondaries[0]?.color ?? '#8fa3c0', font: { size: 10 }, callback: secondaries[0]?.fmt ?? (v => String(v)) },
                  grid: { drawOnChartArea: false } },
              },
            },
          });
          overlay._destroyCmChart = () => { if (cmChart) { cmChart.destroy(); cmChart = null; } };
        }

        function renderPills() {
          pillsEl.innerHTML = semChartMetrics.map(m => {
            const isActive = active.has(m.key);
            return `<button class="cm-chart-pill${isActive ? ' active' : ''}" data-key="${m.key}"
              style="${isActive ? `color:${m.color}` : ''}">${m.label}</button>`;
          }).join('');
          pillsEl.querySelectorAll('.cm-chart-pill').forEach(btn => {
            btn.addEventListener('click', () => {
              const key = btn.dataset.key;
              if (active.has(key)) { if (active.size === 1) return; active.delete(key); }
              else active.add(key);
              renderPills(); buildChart();
            });
          });
        }

        renderPills();

        try {
          const params = new URLSearchParams({ ad_name: row.ad_name, date_from: dateFrom, date_to: dateTo });
          const json = await fetch('/api/sem-criativo-daily.php?' + params).then(r => r.json());
          days = json.days || [];
          if (overlay.isConnected) buildChart();
        } catch (_) {
          if (overlay.isConnected) chartEl.innerHTML = '<div class="cm-chart-loading">Erro ao carregar dados</div>';
        }
      })();
    }

    function openSemComparisonOverlay(rowA) {
      document.getElementById('criativo-comp-overlay')?.remove();
      document.getElementById('criativo-modal-overlay')?.remove();

      const overlay = document.createElement('div');
      overlay.id = 'criativo-comp-overlay';
      document.body.appendChild(overlay);
      overlay.addEventListener('click', e => { if (e.target === overlay) closeComp(); });

      function closeComp() { overlay.remove(); document.removeEventListener('keydown', onEsc); }
      const onEsc = e => { if (e.key === 'Escape') closeComp(); };
      document.addEventListener('keydown', onEsc);

      function showSelector(fixedRow, onSelect, backFn) {
        let search = '';
        const aggRows = aggregateByAdName(allRows);
        overlay.innerHTML = `
          <div class="cc-panel">
            <div class="cc-header">
              ${backFn ? '<button class="cc-back-btn" id="cc-back">← Voltar</button>' : ''}
              <span class="cc-header-title">Selecione um criativo para comparar</span>
              <button class="cc-close" id="cc-close-btn">✕</button>
            </div>
            <input class="cc-search" id="cc-search" type="text" placeholder="Buscar criativo…">
            <div class="cc-list" id="cc-list"></div>
          </div>`;
        overlay.querySelector('#cc-close-btn').addEventListener('click', closeComp);
        if (backFn) overlay.querySelector('#cc-back').addEventListener('click', backFn);
        const listEl = overlay.querySelector('#cc-list');
        const searchEl = overlay.querySelector('#cc-search');
        function renderList() {
          const visible = search ? aggRows.filter(r => r.ad_name.toLowerCase().includes(search.toLowerCase())) : aggRows;
          listEl.innerHTML = visible.map((r, i) => {
            const isSel = r.ad_name === fixedRow.ad_name;
            const spend = 'R$ ' + Number(r.spend).toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2});
            return `<div class="cc-list-row${isSel ? ' cc-row-selected' : ''}" data-idx="${i}">
              <span class="cc-row-name${isSel ? ' cc-row-name-sel' : ''}">${r.ad_name}</span>
              <span class="cc-row-spend">${spend}</span>
              ${isSel ? '<span class="cc-row-badge">Selecionado</span>' : ''}
            </div>`;
          }).join('');
          listEl.querySelectorAll('.cc-list-row:not(.cc-row-selected)').forEach(el => {
            el.addEventListener('click', () => {
              const vis    = search ? aggRows.filter(r => r.ad_name.toLowerCase().includes(search.toLowerCase())) : aggRows;
              const picked = vis[+el.dataset.idx];
              if (picked) onSelect(picked);
            });
          });
        }
        searchEl.addEventListener('input', e => { search = e.target.value; renderList(); });
        renderList();
      }

      function showComparison(rA, rB) {
        const compMetrics = [
          { key: 'spend',       label: 'Investimento', fmt: v => v != null ? 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2}) : '—', dir: 'neu'  },
          { key: 'impressions', label: 'Impressões',   fmt: v => v != null ? Number(v).toLocaleString('pt-BR') : '—',                                     dir: 'neu'  },
          { key: 'clicks',      label: 'Cliques',      fmt: v => v != null ? Number(v).toLocaleString('pt-BR') : '—',                                     dir: 'high' },
          { key: 'ctr',         label: 'CTR',          fmt: v => v != null ? v.toFixed(2).replace('.',',') + '%' : '—',                                   dir: 'high' },
          { key: 'cpm',         label: 'CPM',          fmt: v => v != null ? 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2}) : '—',  dir: 'low'  },
          { key: 'cpc',         label: 'CPC',          fmt: v => v != null ? 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2}) : '—',  dir: 'low'  },
          { key: 'leads',       label: 'Leads',        fmt: v => v != null ? Number(v).toLocaleString('pt-BR') : '—',                                     dir: 'high' },
          { key: 'cpl',         label: 'CPL',          fmt: v => v != null ? 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2}) : '—',  dir: 'low'  },
          { key: 'hook_rate',   label: 'Hook Rate',    fmt: v => v != null ? ratePill(v, 30, 15) : '—',                                                   dir: 'high' },
          { key: 'hold_rate',   label: 'Hold Rate',    fmt: v => v != null ? ratePill(v, 40, 20) : '—',                                                   dir: 'high' },
          { key: 'body_rate',   label: 'Body Rate',    fmt: v => v != null ? ratePill(v, 5, 2)   : '—',                                                   dir: 'high' },
        ];
        function calcDelta(vA, vB, dir) {
          if (typeof vA !== 'number' || typeof vB !== 'number' || vA === 0) return null;
          const pct = ((vB - vA) / Math.abs(vA)) * 100;
          if (Math.abs(pct) < 0.5) return { cls: 'neu', label: '≈' };
          return { cls: dir === 'neu' ? 'neu' : (dir === 'high' ? pct > 0 : pct < 0) ? 'up' : 'down', label: `${pct > 0 ? '+' : ''}${Math.round(pct)}%` };
        }
        const rowsHtml = compMetrics.map(m => {
          const vA = rA[m.key], vB = rB[m.key];
          const d  = calcDelta(vA, vB, m.dir);
          return `<div class="cc-comp-row">
            <span class="cc-metric-label">${m.label}</span>
            <span class="cc-val">${m.fmt(vA)}</span>
            <span class="cc-val-b">${m.fmt(vB)}${d ? `<span class="cc-delta ${d.cls}">${d.label}</span>` : ''}</span>
          </div>`;
        }).join('');
        const sidePanel = (r, btnId, side) => {
          const thumbInner = r.thumb_url
            ? (r.preview_link ? `<a class="cc-side-thumb-link" href="${r.preview_link}" target="_blank" rel="noopener"><img class="cc-side-thumb-img" src="${r.thumb_url}" alt="" loading="lazy"></a>`
                               : `<img class="cc-side-thumb-img" src="${r.thumb_url}" alt="" loading="lazy">`)
            : `<div class="cc-side-thumb-placeholder">${r.preview_link ? 'Ver ↗' : 'Sem prévia'}</div>`;
          return `<div class="cc-comp-side cc-comp-side-${side}">
            <div class="cc-side-thumb-wrap">${thumbInner}</div>
            <span class="cc-comp-col-name">${r.ad_name}</span>
            <button class="cc-swap-btn" id="${btnId}">⇄ Trocar</button>
          </div>`;
        };
        overlay.innerHTML = `
          <div class="cc-panel">
            <div class="cc-header">
              <button class="cc-back-btn" id="cc-back">← Voltar</button>
              <span class="cc-header-title">Comparação de Criativos</span>
              <button class="cc-close" id="cc-close-btn">✕</button>
            </div>
            <div class="cc-comp-body">
              ${sidePanel(rA, 'cc-swap-a', 'left')}
              <div class="cc-comp-center">
                <div class="cc-comp-metrics-hdr">
                  <span class="cc-comp-col-label">Métrica</span>
                  <span class="cc-comp-ab-label">A</span>
                  <span class="cc-comp-ab-label">B</span>
                </div>
                ${rowsHtml}
              </div>
              ${sidePanel(rB, 'cc-swap-b', 'right')}
            </div>
          </div>`;
        overlay.querySelector('#cc-close-btn').addEventListener('click', closeComp);
        overlay.querySelector('#cc-back').addEventListener('click', () => showSelector(rA, newB => showComparison(rA, newB), null));
        overlay.querySelector('#cc-swap-a').addEventListener('click', () => showSelector(rB, newA => showComparison(newA, rB), () => showComparison(rA, rB)));
        overlay.querySelector('#cc-swap-b').addEventListener('click', () => showSelector(rA, newB => showComparison(rA, newB), () => showComparison(rA, rB)));
      }

      showSelector(rowA, rowB => showComparison(rowA, rowB), null);
    }

    function getFilteredRows() {
      return allRows.filter(r =>
        (filterCamp  === '' || r.campaign_name === filterCamp) &&
        (filterConj  === '' || r.ad_group_name === filterConj) &&
        (filterCriat === '' || r.ad_name       === filterCriat)
      );
    }

    function getDropdownOptions() {
      const campOptions = [...new Set(allRows
        .filter(r => (filterConj  === '' || r.ad_group_name === filterConj) &&
                     (filterCriat === '' || r.ad_name       === filterCriat))
        .map(r => r.campaign_name).filter(Boolean))].sort();
      const conjOptions = [...new Set(allRows
        .filter(r => (filterCamp  === '' || r.campaign_name === filterCamp) &&
                     (filterCriat === '' || r.ad_name       === filterCriat))
        .map(r => r.ad_group_name).filter(Boolean))].sort();
      const criatOptions = [...new Set(allRows
        .filter(r => (filterCamp  === '' || r.campaign_name === filterCamp) &&
                     (filterConj  === '' || r.ad_group_name === filterConj))
        .map(r => r.ad_name).filter(Boolean))].sort();
      return { campOptions, conjOptions, criatOptions };
    }

    function aggregateBy(rows, key) {
      const map = {};
      const seenAdNames = {};
      for (const r of rows) {
        const k = r[key] || '';
        if (!map[k]) { map[k] = { name: k, spend: 0, impressions: 0, clicks: 0, leads: 0, leads_active: 0, leads_backup: 0, surveys: 0, mqls: 0 }; seenAdNames[k] = new Set(); }
        map[k].spend        += r.spend        || 0;
        map[k].impressions  += r.impressions  || 0;
        map[k].clicks       += r.clicks       || 0;
        map[k].leads        += r.leads        || 0;
        map[k].leads_active += r.leads_active || 0;
        map[k].leads_backup += r.leads_backup || 0;
        if (!seenAdNames[k].has(r.ad_name)) {
          seenAdNames[k].add(r.ad_name);
          map[k].surveys += r.surveys || 0;
          map[k].mqls    += r.mqls    || 0;
        }
      }
      return Object.values(map).map(m => ({
        ...m,
        cpl:   m.leads       > 0 ? m.spend / m.leads             : null,
        cpm:   m.impressions > 0 ? m.spend / m.impressions * 1000 : null,
        cpc:   m.clicks      > 0 ? m.spend / m.clicks             : null,
        ctr:   m.impressions > 0 ? m.clicks / m.impressions * 100 : null,
        cpmql: m.mqls        > 0 ? m.spend / m.mqls               : null,
      }));
    }

    function semFooterRow(rows) {
      const base = computeFooterRow(rows.map(r => ({ ...r, surveys: 0, mqls: 0 })));
      const seen = new Set();
      let surveys = 0, mqls = 0;
      for (const r of rows) {
        if (!seen.has(r.ad_name)) {
          seen.add(r.ad_name);
          surveys += (r.surveys || 0);
          mqls    += (r.mqls    || 0);
        }
      }
      const surv_pct = base.leads > 0 ? surveys / base.leads * 100 : null;
      const mql_pct  = surveys > 0 ? mqls / surveys * 100 : null;
      const cpmql    = mqls > 0 ? base.spend / mqls : null;
      return { ...base, surveys, mqls, surv_pct, mql_pct, cpmql };
    }

    function sortRows(rows, state) {
      return [...rows].sort((a, b) => {
        const va = a[state.key] ?? 0, vb = b[state.key] ?? 0;
        if (typeof va === 'string') return state.asc ? va.localeCompare(vb) : vb.localeCompare(va);
        return state.asc ? va - vb : vb - va;
      });
    }

    const campanha_stats = (leadsData || {}).campanha_stats || {};
    const conjunto_stats = (leadsData || {}).conjunto_stats || {};

    function enrichWithStats(rows, statsMap) {
      return rows.map(m => {
        const st      = statsMap[m.name] || {};
        const surveys = st.surveys || 0;
        const mqls    = st.mqls    || 0;
        return { ...m, surveys, mqls,
          surv_pct: m.leads > 0 ? surveys / m.leads * 100 : null,
          mql_pct:  surveys > 0 ? mqls / surveys * 100    : null,
          cpmql:    mqls > 0    ? m.spend / mqls           : null,
        };
      });
    }

    function aggregateByAdName(rows) {
      const map = {};
      for (const r of rows) {
        const k = r.ad_name || '';
        if (!map[k]) {
          map[k] = { ad_name: k, spend: 0, impressions: 0, clicks: 0, leads: 0,
                     video_3s: 0, video_75: 0, page_views: 0, reach: 0,
                     leads_active: 0, leads_backup: 0,
                     surveys: r.surveys || 0, mqls: r.mqls || 0,
                     preview_link: '', thumb_url: '',
                     active: r.active ?? false,
                     data_veiculacao: r.data_veiculacao ?? null };
        }
        map[k].spend        += r.spend        || 0;
        map[k].impressions  += r.impressions  || 0;
        map[k].clicks       += r.clicks       || 0;
        map[k].leads        += r.leads        || 0;
        map[k].video_3s     += r.video_3s     || 0;
        map[k].video_75     += r.video_75     || 0;
        map[k].page_views   += r.page_views   || 0;
        map[k].reach        += r.reach        || 0;
        map[k].leads_active += r.leads_active || 0;
        map[k].leads_backup += r.leads_backup || 0;
        if (!map[k].preview_link && r.preview_link) map[k].preview_link = r.preview_link;
        if (!map[k].thumb_url    && r.thumb_url)    map[k].thumb_url    = r.thumb_url;
        if (r.active) map[k].active = true;
        if (!map[k].data_veiculacao && r.data_veiculacao) map[k].data_veiculacao = r.data_veiculacao;
      }
      return Object.values(map).map(m => {
        const surveys = m.surveys, mqls = m.mqls;
        return { ...m,
          cpl:       m.leads > 0       ? m.spend / m.leads              : null,
          cpm:       m.impressions > 0 ? m.spend / m.impressions * 1000  : null,
          cpc:       m.clicks > 0      ? m.spend / m.clicks              : null,
          ctr:       m.impressions > 0 ? m.clicks / m.impressions * 100  : null,
          hook_rate: m.impressions > 0 ? m.video_3s / m.impressions * 100 : null,
          hold_rate: m.video_3s > 0    ? m.video_75 / m.video_3s * 100   : null,
          body_rate: m.video_75 > 0    ? m.leads    / m.video_75 * 100   : null,
          surv_pct:  m.leads > 0       ? surveys / m.leads * 100         : null,
          mql_pct:   surveys > 0       ? mqls / surveys * 100            : null,
          cpmql:     mqls > 0          ? m.spend / mqls                  : null,
        };
      });
    }

    const groupCols = label => [
      { key: 'name',         label,               isName: true, fmt: null },
      { key: 'spend',        label: 'Invest.',     fmt: v => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'impressions',  label: 'Impressões',  fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'clicks',       label: 'Cliques',     fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'ctr',          label: 'CTR',         fmt: v => v != null ? v.toFixed(2).replace('.',',')+'%' : '—' },
      { key: 'leads',        label: 'Conv.',       fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'cpl',          label: 'CPL',         fmt: v => v === null ? '—' : 'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'surveys',      label: 'Pesquisas',   fmt: v => v ? Number(v).toLocaleString('pt-BR') : '—' },
      { key: 'surv_pct',     label: '% Pesquisa',  fmt: v => v != null ? Number(v).toLocaleString('pt-BR', {minimumFractionDigits:1,maximumFractionDigits:1}) + '%' : '—' },
      { key: 'mqls',         label: 'MQLs',        fmt: v => v ? Number(v).toLocaleString('pt-BR') : '—' },
      { key: 'mql_pct',      label: '% MQL',       fmt: v => v != null ? Number(v).toLocaleString('pt-BR', {minimumFractionDigits:1,maximumFractionDigits:1}) + '%' : '—' },
      { key: 'cpmql',        label: 'CPL/MQL',     fmt: v => v === null ? '—' : 'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}) },
    ];

    const adCols = [
      { key: 'ad_name',         label: 'Criativo',    fmt: null },
      { key: 'active',          label: 'Status',      fmt: null },
      { key: 'data_veiculacao', label: 'Veiculação',  noNum: true, fmt: v => { if (!v) return '—'; const [y,m,d] = v.split('-'); return (d&&m&&y) ? `${d}/${m}/${y}` : v; } },
      { key: 'spend',        label: 'Invest.',     fmt: v => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'impressions',  label: 'Impressões',  fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'clicks',       label: 'Cliques',     fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'ctr',          label: 'CTR',         fmt: v => v != null ? v.toFixed(2).replace('.',',')+'%' : '—' },
      { key: 'leads',        label: 'Conv.',       fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'cpl',          label: 'CPL',         fmt: v => v === null ? '—' : 'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'hook_rate',    label: 'Hook',        fmt: null, pill: [30, 15] },
      { key: 'hold_rate',    label: 'Hold',        fmt: null, pill: [40, 20] },
      { key: 'body_rate',    label: 'Body',        fmt: null, pill: [5, 2] },
      { key: 'surveys',      label: 'Pesquisas',   fmt: v => v ? Number(v).toLocaleString('pt-BR') : '—' },
      { key: 'surv_pct',     label: '% Pesquisa',  fmt: v => v != null ? Number(v).toLocaleString('pt-BR', {minimumFractionDigits:1,maximumFractionDigits:1}) + '%' : '—' },
      { key: 'mqls',         label: 'MQLs',        fmt: v => v ? Number(v).toLocaleString('pt-BR') : '—' },
      { key: 'mql_pct',      label: '% MQL',       fmt: v => v != null ? Number(v).toLocaleString('pt-BR', {minimumFractionDigits:1,maximumFractionDigits:1}) + '%' : '—' },
      { key: 'cpmql',        label: 'CPL/MQL',     fmt: v => v === null ? '—' : 'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}) },
    ];

    function render() {
      const filteredRows = getFilteredRows();
      const { campOptions, conjOptions, criatOptions } = getDropdownOptions();
      const hasFilter = filterCamp || filterConj || filterCriat;

      const campAgg    = enrichWithStats(aggregateBy(filteredRows, 'campaign_name'), campanha_stats);
      const conjAgg    = enrichWithStats(aggregateBy(filteredRows, 'ad_group_name'), conjunto_stats);
      const campSorted = sortRows(campAgg, sortStateCamp);
      const conjSorted = sortRows(conjAgg, sortStateConj);

      const adAgg      = aggregateByAdName(filteredRows);
      const adFiltered = filterText ? adAgg.filter(r => r.ad_name.toLowerCase().includes(filterText.toLowerCase())) : adAgg;
      const adSorted   = sortRows(adFiltered, sortStateAds);

      const makeSelect = (id, val, options, placeholder) =>
        `<select class="sgf-select${val ? ' active' : ''}" id="${id}">
          <option value="">${placeholder}</option>
          ${options.map(o => `<option value="${o.replace(/"/g,'&quot;')}"${val===o?' selected':''}>${o}</option>`).join('')}
        </select>`;

      rootEl.innerHTML = `
        <div class="sem-gg-filter-bar">
          <div class="sgf-group"><span class="sgf-label">Campanha</span>${makeSelect('sfb-camp', filterCamp, campOptions, 'Todas')}</div>
          <div class="sgf-group"><span class="sgf-label">Conjunto</span>${makeSelect('sfb-conj', filterConj, conjOptions, 'Todos')}</div>
          <div class="sgf-group"><span class="sgf-label">Criativo</span>${makeSelect('sfb-criat', filterCriat, criatOptions, 'Todos')}</div>
          ${hasFilter ? '<button class="sgf-clear-btn" id="sfb-clear">Limpar filtros</button>' : ''}
        </div>
        <div class="sem-gg-section-hdr" style="display:flex;align-items:center;justify-content:space-between">Campanhas<button id="sfb-exp-camps" class="csv-exp-btn">⬇ CSV</button></div>
        <div id="sfbt-camps">${buildCriativosTable(campSorted, groupCols('Campanha'), sortStateCamp, () => render(), computeFooterRow(campSorted))}</div>
        <div class="sem-gg-section-hdr" style="display:flex;align-items:center;justify-content:space-between">Conjuntos<button id="sfb-exp-conjs" class="csv-exp-btn">⬇ CSV</button></div>
        <div id="sfbt-conjs">${buildCriativosTable(conjSorted, groupCols('Conjunto'), sortStateConj, () => render(), computeFooterRow(conjSorted))}</div>
        <div class="sem-gg-section-hdr" style="display:flex;align-items:center;justify-content:space-between">Anúncios<button id="sfb-exp-ads" class="csv-exp-btn">⬇ CSV</button></div>
        <input class="criativos-search" type="text" placeholder="Filtrar por nome do anúncio…" value="${filterText.replace(/"/g,'&quot;')}">
        <div id="sfbt-ads">${buildCriativosTable(adSorted, adCols, sortStateAds, () => render(), semFooterRow(adSorted))}</div>`;

      rootEl.querySelector('#sfb-camp').addEventListener('change', e => { filterCamp = e.target.value; render(); });
      rootEl.querySelector('#sfb-conj').addEventListener('change', e => { filterConj = e.target.value; render(); });
      rootEl.querySelector('#sfb-criat').addEventListener('change', e => { filterCriat = e.target.value; render(); });
      rootEl.querySelector('#sfb-clear')?.addEventListener('click', () => { filterCamp = ''; filterConj = ''; filterCriat = ''; render(); });
      rootEl.querySelector('.criativos-search').addEventListener('input', e => { filterText = e.target.value; render(); });

      const _gCols = groupCols('Campanha');
      rootEl.querySelector('#sfb-exp-camps').addEventListener('click', () => exportTableCSV('fb-campanhas.csv', _gCols, campSorted));
      rootEl.querySelector('#sfb-exp-conjs').addEventListener('click', () => exportTableCSV('fb-conjuntos.csv', groupCols('Conjunto'), conjSorted));
      rootEl.querySelector('#sfb-exp-ads').addEventListener('click', () => exportTableCSV('fb-anuncios.csv', adCols, adSorted));

      const campsEl = rootEl.querySelector('#sfbt-camps');
      campsEl.querySelectorAll('.criativos-clickable-row').forEach(tr => {
        const row = campSorted[+tr.dataset.idx];
        if (!row) return;
        if (filterCamp === row.name) tr.classList.add('criativos-row-selected');
        tr.addEventListener('click', () => { filterCamp = filterCamp === row.name ? '' : row.name; render(); });
      });
      campsEl.querySelectorAll('thead th[data-key]').forEach(th => {
        th.addEventListener('click', () => {
          const k = th.dataset.key;
          sortStateCamp = { key: k, asc: sortStateCamp.key === k ? !sortStateCamp.asc : false };
          render();
        });
      });

      const conjsEl = rootEl.querySelector('#sfbt-conjs');
      conjsEl.querySelectorAll('.criativos-clickable-row').forEach(tr => {
        const row = conjSorted[+tr.dataset.idx];
        if (!row) return;
        if (filterConj === row.name) tr.classList.add('criativos-row-selected');
        tr.addEventListener('click', () => { filterConj = filterConj === row.name ? '' : row.name; render(); });
      });
      conjsEl.querySelectorAll('thead th[data-key]').forEach(th => {
        th.addEventListener('click', () => {
          const k = th.dataset.key;
          sortStateConj = { key: k, asc: sortStateConj.key === k ? !sortStateConj.asc : false };
          render();
        });
      });

      const adsEl = rootEl.querySelector('#sfbt-ads');
      adsEl.querySelectorAll('.criativos-clickable-row').forEach(tr => {
        tr.addEventListener('click', () => { const row = adSorted[+tr.dataset.idx]; if (row) openSemCriativoModal(row); });
      });
      adsEl.querySelectorAll('thead th[data-key]').forEach(th => {
        th.addEventListener('click', () => {
          const k = th.dataset.key;
          sortStateAds = { key: k, asc: sortStateAds.key === k ? !sortStateAds.asc : false };
          render();
        });
      });
    }

    render();
  }

  // ─── Google Ads Criativos do Seminário ────────────────────────────────────
  function mountSemGGCriativos(rootEl, data, leadsData) {
    if (!rootEl) return;
    criativosStyles();
    rootEl.classList.add('criativos-root');

    const dateFrom = data.from || '';
    const dateTo   = data.to   || '';
    let allRows    = data.criativos_gg || [];
    let filterText = '';

    // Enriquecer com leads por criativo das abas Active e Backup
    const activeMap = (leadsData && leadsData.leads_active_by_criativo) || {};
    const backupMap = (leadsData && leadsData.backup_gg && leadsData.backup_gg.byCriativo) || {};
    allRows = allRows.map(r => ({
      ...r,
      leads_active: activeMap[r.ad_name] ?? 0,
      leads_backup: backupMap[r.ad_name] ?? 0,
    }));

    const ggChartMetrics = [
      { key: 'spend',       label: 'Investimento', color: '#ff6a00', fmt: v => 'R$'+(v>=1000?(v/1000).toFixed(1)+'k':v.toFixed(0)) },
      { key: 'impressions', label: 'Impressões',   color: '#38bdf8', fmt: v => v>=1000?(v/1000).toFixed(1)+'k':String(Math.round(v)) },
      { key: 'cpm',         label: 'CPM',          color: '#a78bfa', fmt: v => 'R$'+v.toFixed(2) },
      { key: 'clicks',      label: 'Cliques',      color: '#34d399', fmt: v => String(Math.round(v)) },
      { key: 'cpc',         label: 'CPC',          color: '#f59e0b', fmt: v => 'R$'+v.toFixed(2) },
      { key: 'ctr',         label: 'CTR',          color: '#60a5fa', fmt: v => v.toFixed(2)+'%' },
      { key: 'leads',       label: 'Conversões',   color: '#22d35a', fmt: v => String(Math.round(v)) },
      { key: 'cpl',         label: 'CPL',          color: '#f87171', fmt: v => 'R$'+v.toFixed(2) },
    ];

    let filterCamp  = '';
    let filterConj  = '';
    let filterCriat = '';
    let sortStateAds  = { key: 'leads', asc: false };
    let sortStateCamp = { key: 'leads', asc: false };
    let sortStateConj = { key: 'leads', asc: false };

    function openSemGGModal(row) {
      document.getElementById('criativo-modal-overlay')?.remove();

      const fmt = {
        brl: v => v != null ? 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2}) : '—',
        int: v => v != null ? Number(v).toLocaleString('pt-BR') : '—',
        pct: v => v != null ? v.toFixed(2).replace('.',',') + '%' : '—',
      };

      const metricsLeft = [
        { label: 'Investimento', value: fmt.brl(row.spend) },
        { label: 'Impressões',   value: fmt.int(row.impressions) },
        { label: 'Cliques',      value: fmt.int(row.clicks) },
        { label: 'CTR',          value: fmt.pct(row.ctr) },
        { label: 'CPM',          value: fmt.brl(row.cpm) },
        { label: 'CPC',          value: fmt.brl(row.cpc) },
      ];
      const metricsRight = [
        { label: 'Conversões', value: fmt.int(row.leads) },
        { label: 'CPL',        value: fmt.brl(row.cpl) },
        { label: 'Pesquisas',  value: fmt.int(row.surveys) },
        { label: '% Pesquisa', value: row.surv_pct != null ? row.surv_pct.toFixed(1).replace('.',',')+'%' : '—' },
        { label: 'MQLs',       value: fmt.int(row.mqls) },
        { label: '% MQL',      value: row.mql_pct  != null ? row.mql_pct.toFixed(1).replace('.',',')+'%'  : '—' },
        { label: 'CPL/MQL',    value: fmt.brl(row.cpmql) },
      ];

      const mkMetrics = arr => arr.map(m =>
        `<div class="cm-metric"><span class="cm-metric-label">${m.label}</span><span class="cm-metric-value"${m.style ? ` style="${m.style}"` : ''}>${m.value}</span></div>`
      ).join('');

      const ggPlaceholder = `<div class="cm-thumb-placeholder" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px">
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="8" fill="#1a73e8" opacity=".15"/><text x="24" y="33" text-anchor="middle" font-size="22" font-family="sans-serif" fill="#1a73e8">G</text></svg>
        <span style="color:#8fa3c0;font-size:11px">Google Ads</span>
      </div>`;

      const overlay = document.createElement('div');
      overlay.id = 'criativo-modal-overlay';
      overlay.innerHTML = `
        <div class="criativo-modal">
          <div class="cm-header">
            <div class="cm-title-wrap">
              <h3 class="cm-title">${row.ad_name}</h3>
            </div>
            <button class="cm-close" id="cm-close-btn">✕</button>
          </div>
          <div class="cm-body">
            <div class="cm-3col">
              <div class="cm-col">${mkMetrics(metricsLeft)}</div>
              <div class="cm-thumb-col">${ggPlaceholder}</div>
              <div class="cm-col">${mkMetrics(metricsRight)}</div>
            </div>
            <div class="cm-actions">
              <button class="cm-compare-btn" id="cm-compare-btn">⇄ Fazer comparação</button>
            </div>
            <div class="cm-chart-section">
              <div class="cm-chart-section-title">Evolução diária</div>
              <div class="cm-chart-pills" id="cm-chart-pills"></div>
              <div class="cm-chart-area" id="cm-chart-area">
                <div class="cm-chart-loading">Carregando…</div>
              </div>
            </div>
          </div>
        </div>`;

      const close = () => { overlay._destroyCmChart?.(); overlay.remove(); document.removeEventListener('keydown', onEsc); };
      const onEsc = e => { if (e.key === 'Escape') close(); };

      overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
      overlay.querySelector('#cm-close-btn').addEventListener('click', close);
      overlay.querySelector('#cm-compare-btn').addEventListener('click', () => { close(); openSemGGComparisonOverlay(row); });
      document.addEventListener('keydown', onEsc);
      document.body.appendChild(overlay);

      (async () => {
        const pillsEl = overlay.querySelector('#cm-chart-pills');
        const chartEl = overlay.querySelector('#cm-chart-area');
        const active  = new Set(['leads']);
        let days = [];
        let cmChart = null;

        function buildChart() {
          if (cmChart) { cmChart.destroy(); cmChart = null; }
          if (!days.length || !overlay.isConnected) return;
          chartEl.innerHTML = '<canvas></canvas>';
          const canvas  = chartEl.querySelector('canvas');
          const ordered = ggChartMetrics.filter(m => active.has(m.key));
          const [primary, ...secondaries] = ordered;
          const labels  = days.map(d => { const [,mo,dy] = d.date.split('-'); return `${dy}/${mo}`; });
          cmChart = new Chart(canvas, {
            type: 'line',
            data: {
              labels,
              datasets: ordered.map((m, i) => ({
                label: m.label, data: days.map(d => d[m.key] ?? 0),
                borderColor: m.color, backgroundColor: 'transparent',
                fill: false, tension: 0.35, pointRadius: 3, pointHoverRadius: 5,
                pointBackgroundColor: m.color, spanGaps: true,
                yAxisID: i === 0 ? 'y' : 'y2', borderDash: i === 0 ? [] : [4, 3],
              })),
            },
            options: {
              responsive: true, maintainAspectRatio: false, animation: { duration: 200 },
              interaction: { mode: 'index', intersect: false },
              plugins: {
                legend: { display: false },
                tooltip: {
                  backgroundColor: '#1a2238', titleColor: '#e2e8f0', bodyColor: '#8fa3c0',
                  borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1,
                  callbacks: { label: ctx => `${ctx.dataset.label}: ${ordered[ctx.datasetIndex].fmt(ctx.raw)}` },
                },
              },
              scales: {
                x: { ticks: { color: '#8fa3c0', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,0.05)' } },
                y: { position: 'left', beginAtZero: false,
                  ticks: { color: primary?.color ?? '#8fa3c0', font: { size: 10 }, callback: primary?.fmt ?? (v => v) },
                  grid: { color: 'rgba(255,255,255,0.05)' } },
                y2: { position: 'right', display: secondaries.length > 0, beginAtZero: false,
                  ticks: { color: secondaries[0]?.color ?? '#8fa3c0', font: { size: 10 }, callback: secondaries[0]?.fmt ?? (v => String(v)) },
                  grid: { drawOnChartArea: false } },
              },
            },
          });
          overlay._destroyCmChart = () => { if (cmChart) { cmChart.destroy(); cmChart = null; } };
        }

        function renderPills() {
          pillsEl.innerHTML = ggChartMetrics.map(m => {
            const isActive = active.has(m.key);
            return `<button class="cm-chart-pill${isActive ? ' active' : ''}" data-key="${m.key}"
              style="${isActive ? `color:${m.color}` : ''}">${m.label}</button>`;
          }).join('');
          pillsEl.querySelectorAll('.cm-chart-pill').forEach(btn => {
            btn.addEventListener('click', () => {
              const key = btn.dataset.key;
              if (active.has(key)) { if (active.size === 1) return; active.delete(key); }
              else active.add(key);
              renderPills(); buildChart();
            });
          });
        }

        renderPills();

        try {
          const params = new URLSearchParams({ ad_name: row.ad_name, date_from: dateFrom, date_to: dateTo });
          const json = await fetch('/api/sem-gg-criativo-daily.php?' + params).then(r => r.json());
          days = json.days || [];
          if (overlay.isConnected) buildChart();
        } catch (_) {
          if (overlay.isConnected) chartEl.innerHTML = '<div class="cm-chart-loading">Erro ao carregar dados</div>';
        }
      })();
    }

    function openSemGGComparisonOverlay(rowA) {
      document.getElementById('criativo-comp-overlay')?.remove();
      document.getElementById('criativo-modal-overlay')?.remove();

      const overlay = document.createElement('div');
      overlay.id = 'criativo-comp-overlay';
      document.body.appendChild(overlay);
      overlay.addEventListener('click', e => { if (e.target === overlay) closeComp(); });

      function closeComp() { overlay.remove(); document.removeEventListener('keydown', onEsc); }
      const onEsc = e => { if (e.key === 'Escape') closeComp(); };
      document.addEventListener('keydown', onEsc);

      function showSelector(fixedRow, onSelect, backFn) {
        let search = '';
        overlay.innerHTML = `
          <div class="cc-panel">
            <div class="cc-header">
              ${backFn ? '<button class="cc-back-btn" id="cc-back">← Voltar</button>' : ''}
              <span class="cc-header-title">Selecione um criativo para comparar</span>
              <button class="cc-close" id="cc-close-btn">✕</button>
            </div>
            <input class="cc-search" id="cc-search" type="text" placeholder="Buscar criativo…">
            <div class="cc-list" id="cc-list"></div>
          </div>`;
        overlay.querySelector('#cc-close-btn').addEventListener('click', closeComp);
        if (backFn) overlay.querySelector('#cc-back').addEventListener('click', backFn);
        const listEl   = overlay.querySelector('#cc-list');
        const searchEl = overlay.querySelector('#cc-search');
        function renderList() {
          const visible = search ? allRows.filter(r => r.ad_name.toLowerCase().includes(search.toLowerCase())) : allRows;
          listEl.innerHTML = visible.map((r, i) => {
            const isSel  = r.ad_name === fixedRow.ad_name;
            const spend  = 'R$ ' + Number(r.spend).toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2});
            return `<div class="cc-list-row${isSel ? ' cc-row-selected' : ''}" data-idx="${i}">
              <span class="cc-row-name${isSel ? ' cc-row-name-sel' : ''}">${r.ad_name}</span>
              <span class="cc-row-spend">${spend}</span>
              ${isSel ? '<span class="cc-row-badge">Selecionado</span>' : ''}
            </div>`;
          }).join('');
          listEl.querySelectorAll('.cc-list-row:not(.cc-row-selected)').forEach(el => {
            el.addEventListener('click', () => {
              const vis    = search ? allRows.filter(r => r.ad_name.toLowerCase().includes(search.toLowerCase())) : allRows;
              const picked = vis[+el.dataset.idx];
              if (picked) onSelect(picked);
            });
          });
        }
        searchEl.addEventListener('input', e => { search = e.target.value; renderList(); });
        renderList();
      }

      function showComparison(rA, rB) {
        const compMetrics = [
          { key: 'spend',       label: 'Investimento', fmt: v => v != null ? 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2}) : '—', dir: 'neu'  },
          { key: 'impressions', label: 'Impressões',   fmt: v => v != null ? Number(v).toLocaleString('pt-BR') : '—',                                     dir: 'neu'  },
          { key: 'clicks',      label: 'Cliques',      fmt: v => v != null ? Number(v).toLocaleString('pt-BR') : '—',                                     dir: 'high' },
          { key: 'ctr',         label: 'CTR',          fmt: v => v != null ? v.toFixed(2).replace('.',',') + '%' : '—',                                   dir: 'high' },
          { key: 'cpm',         label: 'CPM',          fmt: v => v != null ? 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2}) : '—',  dir: 'low'  },
          { key: 'cpc',         label: 'CPC',          fmt: v => v != null ? 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2}) : '—',  dir: 'low'  },
          { key: 'leads',       label: 'Conversões',   fmt: v => v != null ? Number(v).toLocaleString('pt-BR') : '—',                                     dir: 'high' },
          { key: 'cpl',         label: 'CPL',          fmt: v => v != null ? 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2}) : '—',  dir: 'low'  },
        ];
        function calcDelta(vA, vB, dir) {
          if (typeof vA !== 'number' || typeof vB !== 'number' || vA === 0) return null;
          const pct = ((vB - vA) / Math.abs(vA)) * 100;
          if (Math.abs(pct) < 0.5) return { cls: 'neu', label: '≈' };
          return { cls: dir === 'neu' ? 'neu' : (dir === 'high' ? pct > 0 : pct < 0) ? 'up' : 'down', label: `${pct > 0 ? '+' : ''}${Math.round(pct)}%` };
        }
        const rowsHtml = compMetrics.map(m => {
          const vA = rA[m.key], vB = rB[m.key];
          const d  = calcDelta(vA, vB, m.dir);
          return `<div class="cc-comp-row">
            <span class="cc-metric-label">${m.label}</span>
            <span class="cc-val">${m.fmt(vA)}</span>
            <span class="cc-val-b">${m.fmt(vB)}${d ? `<span class="cc-delta ${d.cls}">${d.label}</span>` : ''}</span>
          </div>`;
        }).join('');
        const ggThumb = `<div class="cc-side-thumb-placeholder">Google Ads</div>`;
        const sidePanel = (r, btnId, side) => `<div class="cc-comp-side cc-comp-side-${side}">
          <div class="cc-side-thumb-wrap">${ggThumb}</div>
          <span class="cc-comp-col-name">${r.ad_name}</span>
          <button class="cc-swap-btn" id="${btnId}">⇄ Trocar</button>
        </div>`;
        overlay.innerHTML = `
          <div class="cc-panel">
            <div class="cc-header">
              <button class="cc-back-btn" id="cc-back">← Voltar</button>
              <span class="cc-header-title">Comparação de Criativos — Google Ads</span>
              <button class="cc-close" id="cc-close-btn">✕</button>
            </div>
            <div class="cc-comp-body">
              ${sidePanel(rA, 'cc-swap-a', 'left')}
              <div class="cc-comp-center">
                <div class="cc-comp-metrics-hdr">
                  <span class="cc-comp-col-label">Métrica</span>
                  <span class="cc-comp-ab-label">A</span>
                  <span class="cc-comp-ab-label">B</span>
                </div>
                ${rowsHtml}
              </div>
              ${sidePanel(rB, 'cc-swap-b', 'right')}
            </div>
          </div>`;
        overlay.querySelector('#cc-close-btn').addEventListener('click', closeComp);
        overlay.querySelector('#cc-back').addEventListener('click', () => showSelector(rA, newB => showComparison(rA, newB), null));
        overlay.querySelector('#cc-swap-a').addEventListener('click', () => showSelector(rB, newA => showComparison(newA, rB), () => showComparison(rA, rB)));
        overlay.querySelector('#cc-swap-b').addEventListener('click', () => showSelector(rA, newB => showComparison(rA, newB), () => showComparison(rA, rB)));
      }

      showSelector(rowA, rowB => showComparison(rowA, rowB), null);
    }

    function getFilteredRows() {
      return allRows.filter(r =>
        (filterCamp  === '' || r.campaign_name === filterCamp) &&
        (filterConj  === '' || r.ad_group_name === filterConj) &&
        (filterCriat === '' || r.ad_name       === filterCriat)
      );
    }

    function getDropdownOptions() {
      const campOptions = [...new Set(allRows
        .filter(r => (filterConj  === '' || r.ad_group_name === filterConj) &&
                     (filterCriat === '' || r.ad_name       === filterCriat))
        .map(r => r.campaign_name).filter(Boolean))].sort();
      const conjOptions = [...new Set(allRows
        .filter(r => (filterCamp  === '' || r.campaign_name === filterCamp) &&
                     (filterCriat === '' || r.ad_name       === filterCriat))
        .map(r => r.ad_group_name).filter(Boolean))].sort();
      const criatOptions = [...new Set(allRows
        .filter(r => (filterCamp  === '' || r.campaign_name === filterCamp) &&
                     (filterConj  === '' || r.ad_group_name === filterConj))
        .map(r => r.ad_name).filter(Boolean))].sort();
      return { campOptions, conjOptions, criatOptions };
    }

    function aggregateBy(rows, key) {
      const map = {};
      for (const r of rows) {
        const k = r[key] || '';
        if (!map[k]) map[k] = { name: k, spend: 0, impressions: 0, clicks: 0, leads: 0, leads_active: 0, leads_backup: 0 };
        map[k].spend        += r.spend        || 0;
        map[k].impressions  += r.impressions  || 0;
        map[k].clicks       += r.clicks       || 0;
        map[k].leads        += r.leads        || 0;
        map[k].leads_active += r.leads_active || 0;
        map[k].leads_backup += r.leads_backup || 0;
      }
      return Object.values(map).map(m => ({
        ...m,
        cpl: m.leads       > 0 ? m.spend / m.leads             : null,
        cpm: m.impressions > 0 ? m.spend / m.impressions * 1000 : null,
        cpc: m.clicks      > 0 ? m.spend / m.clicks             : null,
        ctr: m.impressions > 0 ? m.clicks / m.impressions * 100 : null,
      }));
    }

    function sortRows(rows, state) {
      return [...rows].sort((a, b) => {
        const va = a[state.key] ?? 0, vb = b[state.key] ?? 0;
        if (typeof va === 'string') return state.asc ? va.localeCompare(vb) : vb.localeCompare(va);
        return state.asc ? va - vb : vb - va;
      });
    }

    const groupCols = label => [
      { key: 'name',         label,               isName: true, fmt: null },
      { key: 'spend',        label: 'Invest.',     fmt: v => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'impressions',  label: 'Impressões', fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'clicks',       label: 'Cliques',     fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'ctr',          label: 'CTR',         fmt: v => v != null ? v.toFixed(2).replace('.',',')+'%' : '—' },
      { key: 'leads',        label: 'Conv.',       fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'cpl',          label: 'CPL',         fmt: v => v === null ? '—' : 'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}) },
    ];

    const adCols = [
      { key: 'ad_name',      label: 'Criativo',    fmt: null },
      { key: 'spend',        label: 'Invest.',     fmt: v => 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits:2,maximumFractionDigits:2}) },
      { key: 'impressions',  label: 'Impressões', fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'clicks',       label: 'Cliques',     fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'ctr',          label: 'CTR',         fmt: v => v != null ? v.toFixed(2).replace('.',',')+'%' : '—' },
      { key: 'leads',        label: 'Conv.',       fmt: v => Number(v).toLocaleString('pt-BR') },
      { key: 'cpl',          label: 'CPL',         fmt: v => v === null ? '—' : 'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}) },
    ];

    function render() {
      const filteredRows = getFilteredRows();
      const { campOptions, conjOptions, criatOptions } = getDropdownOptions();
      const hasFilter = filterCamp || filterConj || filterCriat;

      const campAgg    = aggregateBy(filteredRows, 'campaign_name');
      const conjAgg    = aggregateBy(filteredRows, 'ad_group_name');
      const campSorted = sortRows(campAgg, sortStateCamp);
      const conjSorted = sortRows(conjAgg, sortStateConj);

      const adFiltered = filterText ? filteredRows.filter(r => r.ad_name.toLowerCase().includes(filterText.toLowerCase())) : filteredRows;
      const adSorted   = sortRows(adFiltered, sortStateAds);

      const makeSelect = (id, val, options, placeholder) =>
        `<select class="sgf-select${val ? ' active' : ''}" id="${id}">
          <option value="">${placeholder}</option>
          ${options.map(o => `<option value="${o.replace(/"/g,'&quot;')}"${val===o?' selected':''}>${o}</option>`).join('')}
        </select>`;

      rootEl.innerHTML = `
        <div class="sem-gg-filter-bar">
          <div class="sgf-group"><span class="sgf-label">Campanha</span>${makeSelect('sgf-camp', filterCamp, campOptions, 'Todas')}</div>
          <div class="sgf-group"><span class="sgf-label">Conjunto</span>${makeSelect('sgf-conj', filterConj, conjOptions, 'Todos')}</div>
          <div class="sgf-group"><span class="sgf-label">Criativo</span>${makeSelect('sgf-criat', filterCriat, criatOptions, 'Todos')}</div>
          ${hasFilter ? '<button class="sgf-clear-btn" id="sgf-clear">Limpar filtros</button>' : ''}
        </div>
        <div class="sem-gg-section-hdr" style="display:flex;align-items:center;justify-content:space-between">Campanhas<button id="sgg-exp-camps" class="csv-exp-btn">⬇ CSV</button></div>
        <div id="sggt-camps">${buildCriativosTable(campSorted, groupCols('Campanha'), sortStateCamp, () => render(), computeFooterRow(campSorted))}</div>
        <div class="sem-gg-section-hdr" style="display:flex;align-items:center;justify-content:space-between">Conjuntos<button id="sgg-exp-conjs" class="csv-exp-btn">⬇ CSV</button></div>
        <div id="sggt-conjs">${buildCriativosTable(conjSorted, groupCols('Conjunto'), sortStateConj, () => render(), computeFooterRow(conjSorted))}</div>
        <div class="sem-gg-section-hdr" style="display:flex;align-items:center;justify-content:space-between">Anúncios<button id="sgg-exp-ads" class="csv-exp-btn">⬇ CSV</button></div>
        <input class="criativos-search" type="text" placeholder="Filtrar por nome do anúncio…" value="${filterText.replace(/"/g,'&quot;')}">
        <div id="sggt-ads">${buildCriativosTable(adSorted, adCols, sortStateAds, () => render(), computeFooterRow(adSorted))}</div>`;

      rootEl.querySelector('#sgf-camp').addEventListener('change', e => { filterCamp = e.target.value; render(); });
      rootEl.querySelector('#sgf-conj').addEventListener('change', e => { filterConj = e.target.value; render(); });
      rootEl.querySelector('#sgf-criat').addEventListener('change', e => { filterCriat = e.target.value; render(); });
      rootEl.querySelector('#sgf-clear')?.addEventListener('click', () => { filterCamp = ''; filterConj = ''; filterCriat = ''; render(); });
      rootEl.querySelector('.criativos-search').addEventListener('input', e => { filterText = e.target.value; render(); });

      rootEl.querySelector('#sgg-exp-camps').addEventListener('click', () => exportTableCSV('gg-campanhas.csv', groupCols('Campanha'), campSorted));
      rootEl.querySelector('#sgg-exp-conjs').addEventListener('click', () => exportTableCSV('gg-conjuntos.csv', groupCols('Conjunto'), conjSorted));
      rootEl.querySelector('#sgg-exp-ads').addEventListener('click', () => exportTableCSV('gg-anuncios.csv', adCols, adSorted));

      const campsEl = rootEl.querySelector('#sggt-camps');
      campsEl.querySelectorAll('.criativos-clickable-row').forEach(tr => {
        const row = campSorted[+tr.dataset.idx];
        if (!row) return;
        if (filterCamp === row.name) tr.classList.add('criativos-row-selected');
        tr.addEventListener('click', () => { filterCamp = filterCamp === row.name ? '' : row.name; render(); });
      });
      campsEl.querySelectorAll('thead th[data-key]').forEach(th => {
        th.addEventListener('click', () => {
          const k = th.dataset.key;
          sortStateCamp = { key: k, asc: sortStateCamp.key === k ? !sortStateCamp.asc : false };
          render();
        });
      });

      const conjsEl = rootEl.querySelector('#sggt-conjs');
      conjsEl.querySelectorAll('.criativos-clickable-row').forEach(tr => {
        const row = conjSorted[+tr.dataset.idx];
        if (!row) return;
        if (filterConj === row.name) tr.classList.add('criativos-row-selected');
        tr.addEventListener('click', () => { filterConj = filterConj === row.name ? '' : row.name; render(); });
      });
      conjsEl.querySelectorAll('thead th[data-key]').forEach(th => {
        th.addEventListener('click', () => {
          const k = th.dataset.key;
          sortStateConj = { key: k, asc: sortStateConj.key === k ? !sortStateConj.asc : false };
          render();
        });
      });

      const adsEl = rootEl.querySelector('#sggt-ads');
      adsEl.querySelectorAll('.criativos-clickable-row').forEach(tr => {
        tr.addEventListener('click', () => { const row = adSorted[+tr.dataset.idx]; if (row) openSemGGModal(row); });
      });
      adsEl.querySelectorAll('thead th[data-key]').forEach(th => {
        th.addEventListener('click', () => {
          const k = th.dataset.key;
          sortStateAds = { key: k, asc: sortStateAds.key === k ? !sortStateAds.asc : false };
          render();
        });
      });
    }

    render();
  }

  function downloadCSV(filename, headers, rows) {
    const esc = v => { const s = v == null ? '' : String(v); return (s.includes(',') || s.includes('"') || s.includes('\n')) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const lines = [headers.map(esc).join(','), ...rows.map(r => r.map(esc).join(','))];
    const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement('a'), { href: url, download: filename });
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function exportTableCSV(filename, cols, rows) {
    const numFmt = v => v == null ? '' : (typeof v === 'number' ? v : +v);
    const headers = cols.map(c => c.label);
    const data = rows.map(r => cols.map(c => {
      const v = r[c.key];
      return (v == null || v === '') ? '' : (typeof v === 'number' ? v : v);
    }));
    downloadCSV(filename, headers, data);
  }

  window.mountComparator       = mountComparator;
  window.mountResumo           = mountResumo;
  window.mountCampanha         = mountCampanha;
  window.mountFechamento       = mountFechamento;
  window.mountCriativos        = mountCriativos;
  window.mountSemCriativos     = mountSemCriativos;
  window.mountSemGGCriativos   = mountSemGGCriativos;
  window.buildCriativosTable   = buildCriativosTable;
  window.criativosStyles       = criativosStyles;

})();
