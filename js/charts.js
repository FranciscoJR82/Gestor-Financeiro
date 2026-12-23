/* ==========================================================================
   FinLar — Crisp Interactive SVG Charts (Donut & Bar Comparison)
   ========================================================================== */

(function (global) {
  'use strict';

  const Charts = {
    /**
     * Render interactive SVG Donut chart for Expenses by Category
     */
    renderDonutChart(containerEl, items, totalExpense) {
      if (!containerEl) return;
      const Store = global.FinStore;

      if (!items.length || totalExpense <= 0) {
        containerEl.innerHTML = `
          <div class="empty-state" style="padding: 36px 12px;">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                <path d="M22 12A10 10 0 0 0 12 2v10z" />
              </svg>
            </div>
            <h3>Sem despesas neste mês</h3>
            <p>Adicione uma despesa para visualizar a distribuição por categoria.</p>
          </div>
        `;
        return;
      }

      const size = 210;
      const cx = size / 2;
      const cy = size / 2;
      const radius = 76;
      const strokeWidth = 25;
      const circumference = 2 * Math.PI * radius;

      // Build stroke-dasharray segments inside a rotated <g> so no CSS transform-origin conflict occurs
      let cumulativePct = 0;
      const gap = items.length > 1 ? 2.2 : 0;

      const slicesSvg = items.map((item, idx) => {
        const segLen = Math.max(0, (item.pct / 100) * circumference - gap);
        const dashArray = `${segLen.toFixed(2)} ${(circumference - segLen).toFixed(2)}`;
        const dashOffset = -((cumulativePct / 100) * circumference);
        cumulativePct += item.pct;

        return `
          <circle
            class="donut-slice"
            data-slice-idx="${idx}"
            cx="${cx}" cy="${cy}" r="${radius}"
            fill="none"
            stroke="${Store.escapeHtml(item.color)}"
            stroke-width="${strokeWidth}"
            stroke-dasharray="${dashArray}"
            stroke-dashoffset="${dashOffset.toFixed(2)}"
            stroke-linecap="butt"
          />
        `;
      }).join('');

      const legendHtml = items.map((item, idx) => `
        <div class="legend-row" data-legend-idx="${idx}">
          <div class="legend-left">
            <span class="legend-swatch" style="background: ${Store.escapeHtml(item.color)}"></span>
            <span class="legend-name" title="${Store.escapeHtml(item.name)}">${Store.escapeHtml(item.name)}</span>
          </div>
          <div class="legend-right">
            <span class="legend-amount tabular-nums">${Store.formatBRL(item.amount)}</span>
            <span class="legend-pct tabular-nums">${item.pct.toFixed(1)}%</span>
          </div>
        </div>
      `).join('');

      containerEl.innerHTML = `
        <div class="donut-layout">
          <div class="donut-svg-wrap">
            <svg class="donut-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="Gráfico de rosca de despesas por categoria">
              <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="${strokeWidth}" />
              <g transform="rotate(-90 ${cx} ${cy})">
                ${slicesSvg}
              </g>
            </svg>
            <div class="donut-center">
              <span class="donut-center-label" id="donut-center-label">Total</span>
              <span class="donut-center-value tabular-nums" id="donut-center-value">${Store.formatBRL(totalExpense)}</span>
            </div>
          </div>
          <div class="donut-legend">${legendHtml}</div>
        </div>
      `;

      // Interactive hover sync between slices, legend, center text, and floating tooltip
      const centerLabel = containerEl.querySelector('#donut-center-label');
      const centerValue = containerEl.querySelector('#donut-center-value');
      const slices = containerEl.querySelectorAll('.donut-slice');
      const rows = containerEl.querySelectorAll('.legend-row');

      function highlight(idx, event) {
        const item = items[idx];
        slices.forEach((el, i) => {
          el.classList.toggle('is-highlighted', i === idx);
          el.style.opacity = i === idx ? '1' : '0.45';
        });
        rows.forEach((el, i) => el.classList.toggle('is-highlighted', i === idx));

        if (centerLabel && centerValue && item) {
          centerLabel.textContent = item.name.length > 14 ? item.name.slice(0, 13) + '…' : item.name;
          centerValue.textContent = `${item.pct.toFixed(1)}%`;
        }
        if (event && item) {
          Charts.showTooltip(event, `
            <div class="tooltip-title" style="display:flex;align-items:center;gap:6px;">
              <span style="width:9px;height:9px;border-radius:3px;background:${Store.escapeHtml(item.color)};display:inline-block;"></span>
              ${Store.escapeHtml(item.name)}
            </div>
            <div class="tooltip-row"><span>Valor</span><strong>${Store.formatBRL(item.amount)}</strong></div>
            <div class="tooltip-row"><span>Participação</span><strong>${item.pct.toFixed(1)}%</strong></div>
          `);
        }
      }

      function clearHighlight() {
        slices.forEach((el) => {
          el.classList.remove('is-highlighted');
          el.style.opacity = '1';
        });
        rows.forEach((el) => el.classList.remove('is-highlighted'));
        if (centerLabel && centerValue) {
          centerLabel.textContent = 'Total';
          centerValue.textContent = Store.formatBRL(totalExpense);
        }
        Charts.hideTooltip();
      }

      slices.forEach((el) => {
        const idx = Number(el.dataset.sliceIdx);
        el.addEventListener('mouseenter', (e) => highlight(idx, e));
        el.addEventListener('mousemove', (e) => highlight(idx, e));
        el.addEventListener('mouseleave', clearHighlight);
      });

      rows.forEach((el) => {
        const idx = Number(el.dataset.legendIdx);
        el.addEventListener('mouseenter', () => highlight(idx, null));
        el.addEventListener('mouseleave', clearHighlight);
      });
    },

    /**
     * Render interactive SVG Bar Chart comparing Receitas vs Despesas
     */
    renderBarChart(containerEl, series) {
      if (!containerEl) return;
      const Store = global.FinStore;

      const maxVal = Math.max(
        100,
        ...series.map((d) => Math.max(d.income, d.expense))
      );

      // Compute clean rounded Y-axis top value
      const magnitude = Math.pow(10, Math.floor(Math.log10(maxVal)));
      const niceMax = Math.ceil(maxVal / (magnitude / 2)) * (magnitude / 2);

      const width = 430;
      const height = 225;
      const padLeft = 58;
      const padRight = 10;
      const padTop = 16;
      const padBottom = 30;
      const plotW = width - padLeft - padRight;
      const plotH = height - padTop - padBottom;

      const ticks = 4;
      let gridSvg = '';
      for (let i = 0; i <= ticks; i++) {
        const ratio = i / ticks;
        const y = padTop + plotH - ratio * plotH;
        const val = niceMax * ratio;
        gridSvg += `
          <line class="bar-grid-line" x1="${padLeft}" y1="${y.toFixed(1)}" x2="${width - padRight}" y2="${y.toFixed(1)}" />
          <text class="bar-axis-label" x="${padLeft - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end">${Store.formatCompactBRL(val)}</text>
        `;
      }

      const groupW = plotW / series.length;
      const barW = Math.min(19, Math.max(11, groupW * 0.28));
      const barGap = 4;

      let barsSvg = '';
      series.forEach((d, i) => {
        const groupCenter = padLeft + i * groupW + groupW / 2;
        const incH = d.income > 0 ? Math.max(3, (d.income / niceMax) * plotH) : 0;
        const expH = d.expense > 0 ? Math.max(3, (d.expense / niceMax) * plotH) : 0;

        const incX = groupCenter - barW - barGap / 2;
        const expX = groupCenter + barGap / 2;
        const incY = padTop + plotH - incH;
        const expY = padTop + plotH - expH;

        const highlightBg = d.isCurrent
          ? `<rect x="${(groupCenter - groupW * 0.42).toFixed(1)}" y="${padTop - 4}" width="${(groupW * 0.84).toFixed(1)}" height="${plotH + 8}" rx="8" fill="rgba(99, 102, 241, 0.08)" stroke="rgba(99, 102, 241, 0.22)" stroke-width="1" />`
          : '';

        barsSvg += `
          <g class="bar-group" data-bar-idx="${i}">
            ${highlightBg}
            <rect
              class="bar-rect"
              x="${incX.toFixed(1)}" y="${incY.toFixed(1)}"
              width="${barW.toFixed(1)}" height="${incH.toFixed(1)}"
              rx="4" fill="url(#grad-income)"
            />
            <rect
              class="bar-rect"
              x="${expX.toFixed(1)}" y="${expY.toFixed(1)}"
              width="${barW.toFixed(1)}" height="${expH.toFixed(1)}"
              rx="4" fill="url(#grad-expense)"
            />
            <text
              class="bar-axis-label ${d.isCurrent ? 'is-current' : ''}"
              x="${groupCenter.toFixed(1)}" y="${height - 10}"
              text-anchor="middle"
            >${Store.escapeHtml(d.label)}</text>
            <!-- Invisible hover target for the entire column -->
            <rect
              class="bar-hit-area"
              data-bar-idx="${i}"
              x="${(padLeft + i * groupW).toFixed(1)}" y="${padTop}"
              width="${groupW.toFixed(1)}" height="${plotH + padBottom}"
              fill="transparent"
              style="cursor: pointer;"
            />
          </g>
        `;
      });

      containerEl.innerHTML = `
        <div class="bar-chart-wrap">
          <div class="bar-legend">
            <span class="bar-legend-item">
              <span class="legend-swatch" style="background: #10B981;"></span>
              Receitas
            </span>
            <span class="bar-legend-item">
              <span class="legend-swatch" style="background: #F43F5E;"></span>
              Despesas
            </span>
          </div>
          <div class="bar-svg-container">
            <svg class="bar-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Gráfico de barras comparando receitas e despesas">
              <defs>
                <linearGradient id="grad-income" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#34D399" />
                  <stop offset="100%" stop-color="#059669" />
                </linearGradient>
                <linearGradient id="grad-expense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#FB7185" />
                  <stop offset="100%" stop-color="#E11D48" />
                </linearGradient>
              </defs>
              ${gridSvg}
              ${barsSvg}
            </svg>
          </div>
        </div>
      `;

      // Interactive tooltips & click to navigate to that month
      containerEl.querySelectorAll('.bar-hit-area').forEach((area) => {
        const idx = Number(area.dataset.barIdx);
        const item = series[idx];

        const show = (e) => {
          const balClass = item.balance >= 0 ? 'color:#34D399' : 'color:#FB7185';
          Charts.showTooltip(e, `
            <div class="tooltip-title">${Store.escapeHtml(item.fullLabel)}</div>
            <div class="tooltip-row"><span>Receitas</span><strong style="color:#34D399">${Store.formatBRL(item.income)}</strong></div>
            <div class="tooltip-row"><span>Despesas</span><strong style="color:#FB7185">${Store.formatBRL(item.expense)}</strong></div>
            <div class="tooltip-row" style="border-top:1px solid #334155;padding-top:4px;margin-top:5px;">
              <span>Saldo</span><strong style="${balClass}">${Store.formatBRL(item.balance)}</strong>
            </div>
          `);
        };

        area.addEventListener('mouseenter', show);
        area.addEventListener('mousemove', show);
        area.addEventListener('mouseleave', () => Charts.hideTooltip());
        area.addEventListener('click', () => {
          Charts.hideTooltip();
          Store.setPeriod(item.year, item.month);
        });
      });
    },

    showTooltip(event, html) {
      const el = document.getElementById('chart-tooltip');
      if (!el) return;
      el.innerHTML = html;
      el.hidden = false;

      const pad = 14;
      const rect = el.getBoundingClientRect();
      let left = event.clientX + pad;
      let top = event.clientY - rect.height / 2;

      if (left + rect.width > window.innerWidth - 10) {
        left = event.clientX - rect.width - pad;
      }
      if (top < 10) top = 10;
      if (top + rect.height > window.innerHeight - 10) {
        top = window.innerHeight - rect.height - 10;
      }

      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
    },

    hideTooltip() {
      const el = document.getElementById('chart-tooltip');
      if (el) el.hidden = true;
    }
  };

  global.FinCharts = Charts;
})(window);
