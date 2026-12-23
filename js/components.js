/* ==========================================================================
   FinLar — UI View Renderers, Modals & Toasts
   ========================================================================== */

(function (global) {
  'use strict';

  const ICONS = {
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    arrowDownRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>`,
    wallet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>`,
    gauge: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
    inbox: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>`
  };

  function getDefaultDateForSelectedPeriod(state) {
    const now = new Date();
    const day = (now.getFullYear() === state.selectedYear && now.getMonth() === state.selectedMonth)
      ? now.getDate()
      : 10;
    return global.FinStore.formatDateISO(state.selectedYear, state.selectedMonth, day);
  }

  function getCommitmentMeta(pct) {
    if (pct <= 70) {
      return {
        label: 'Saudável',
        pillClass: 'pill-income',
        barColor: 'linear-gradient(90deg, #10B981, #34D399)'
      };
    }
    if (pct <= 90) {
      return {
        label: 'Atenção',
        pillClass: 'pill-warning',
        barColor: 'linear-gradient(90deg, #F59E0B, #FBBF24)'
      };
    }
    return {
      label: 'Crítico',
      pillClass: 'pill-expense',
      barColor: 'linear-gradient(90deg, #F43F5E, #FB7185)'
    };
  }

  const UI = {
    ICONS,

    /**
     * Toast Notification
     */
    showToast(message, variant) {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const toast = document.createElement('div');
      toast.className = `toast toast-${variant || 'info'}`;
      toast.textContent = message;
      container.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-8px)';
        toast.style.transition = 'all 0.2s ease';
        setTimeout(() => toast.remove(), 220);
      }, 2800);
    },

    /**
     * Render Dashboard View
     */
    renderDashboard(container, state) {
      const Store = global.FinStore;
      const Charts = global.FinCharts;
      const summary = Store.getMonthSummary(state.selectedYear, state.selectedMonth);
      const series = Store.getMultiMonthSeries(state.selectedYear, state.selectedMonth, 6);
      const periodName = `${Store.MONTH_NAMES[state.selectedMonth]} de ${state.selectedYear}`;
      const commitMeta = getCommitmentMeta(summary.commitmentPct);
      const isPositive = summary.balance >= 0;

      // Pending expenses for this month
      const pendingExpenses = Store.getTransactionsForPeriod(state.selectedYear, state.selectedMonth, 'expense')
        .filter((tx) => tx.status === 'pending')
        .sort((a, b) => a.date.localeCompare(b.date));

      // Recent transactions for this month
      const monthTxs = Store.getTransactionsForPeriod(state.selectedYear, state.selectedMonth)
        .slice()
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 6);

      container.innerHTML = `
        <div class="mobile-view-header">
          <div>
            <h2>Dashboard Mensal</h2>
            <p>${Store.escapeHtml(periodName)}</p>
          </div>
        </div>

        <!-- 4 KPI Cards -->
        <section class="kpi-grid" aria-label="Resumo financeiro do mês">
          <article class="kpi-card kpi-income">
            <div class="kpi-top">
              <span class="kpi-label">Total de Receitas</span>
              <div class="kpi-icon kpi-icon-income">${ICONS.arrowUpRight}</div>
            </div>
            <div class="kpi-value text-income tabular-nums">${Store.formatBRL(summary.totalIncome)}</div>
            <div class="kpi-foot">
              <span>Recebido: <strong class="tabular-nums" style="color:var(--text-primary)">${Store.formatBRL(summary.receivedIncome)}</strong></span>
              <span>Pend.: <strong class="tabular-nums">${Store.formatBRL(summary.pendingIncome)}</strong></span>
            </div>
          </article>

          <article class="kpi-card kpi-expense">
            <div class="kpi-top">
              <span class="kpi-label">Total de Despesas</span>
              <div class="kpi-icon kpi-icon-expense">${ICONS.arrowDownRight}</div>
            </div>
            <div class="kpi-value text-expense tabular-nums">${Store.formatBRL(summary.totalExpense)}</div>
            <div class="kpi-foot">
              <span>Pago: <strong class="tabular-nums" style="color:var(--text-primary)">${Store.formatBRL(summary.paidExpense)}</strong></span>
              <span>Pend.: <strong class="tabular-nums">${Store.formatBRL(summary.pendingExpense)}</strong></span>
            </div>
          </article>

          <article class="kpi-card ${isPositive ? 'kpi-balance-pos' : 'kpi-balance-neg'}">
            <div class="kpi-top">
              <span class="kpi-label">Saldo Atual</span>
              <div class="kpi-icon ${isPositive ? 'kpi-icon-income' : 'kpi-icon-expense'}">${ICONS.wallet}</div>
            </div>
            <div class="kpi-value ${isPositive ? 'text-income' : 'text-expense'} tabular-nums">
              ${Store.formatBRL(summary.balance)}
            </div>
            <div class="kpi-foot">
              <span>Em caixa (realizado): <strong class="tabular-nums" style="color:var(--text-primary)">${Store.formatBRL(summary.realizedBalance)}</strong></span>
            </div>
          </article>

          <article class="kpi-card kpi-ratio">
            <div class="kpi-top">
              <span class="kpi-label">Comprometimento da Renda</span>
              <div class="kpi-icon kpi-icon-accent">${ICONS.gauge}</div>
            </div>
            <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px;">
              <div class="kpi-value tabular-nums">${summary.commitmentPct.toFixed(1).replace('.', ',')}%</div>
              <span class="pill ${commitMeta.pillClass}"><span class="pill-dot"></span>${commitMeta.label}</span>
            </div>
            <div>
              <div class="kpi-progress">
                <div class="kpi-progress-bar" style="width:${Math.min(100, summary.commitmentPct).toFixed(1)}%;background:${commitMeta.barColor};"></div>
              </div>
              <div class="kpi-foot" style="margin-top:6px;">
                <span>Despesas sobre receitas do mês</span>
              </div>
            </div>
          </article>
        </section>

        <!-- Charts -->
        <section class="charts-grid" aria-label="Gráficos financeiros">
          <article class="card chart-card">
            <div class="card-header">
              <div>
                <h2 class="card-title">Despesas por Categoria</h2>
                <p class="card-subtitle">Distribuição percentual em ${Store.escapeHtml(Store.MONTH_NAMES[state.selectedMonth])}</p>
              </div>
              <button class="btn-ghost-sm" data-action="go-view" data-view="despesas" type="button">Ver despesas</button>
            </div>
            <div id="chart-donut-host"></div>
          </article>

          <article class="card chart-card">
            <div class="card-header">
              <div>
                <h2 class="card-title">Receitas vs. Despesas</h2>
                <p class="card-subtitle">Comparativo dos últimos 6 meses (clique no mês para navegar)</p>
              </div>
              <span class="pill pill-accent">${Store.escapeHtml(Store.MONTH_SHORT[state.selectedMonth])}/${state.selectedYear}</span>
            </div>
            <div id="chart-bar-host"></div>
          </article>
        </section>

        <!-- Bottom Actionable Lists -->
        <section class="dashboard-lists-grid">
          <article class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">Contas Pendentes</h2>
                <p class="card-subtitle">Marque como paga com um clique</p>
              </div>
              <span class="pill ${pendingExpenses.length ? 'pill-warning' : 'pill-income'}">
                ${pendingExpenses.length} ${pendingExpenses.length === 1 ? 'pendente' : 'pendentes'}
              </span>
            </div>
            <div class="mini-tx-list">
              ${pendingExpenses.length ? pendingExpenses.map((tx) => {
                const cat = Store.getCategory('expense', tx.categoryId);
                return `
                  <div class="mini-tx-item">
                    <div class="mini-tx-main">
                      <div class="cat-dot-badge" style="background:${Store.escapeHtml(cat.color)}22;color:${Store.escapeHtml(cat.color)};border:1px solid ${Store.escapeHtml(cat.color)}44;">
                        ${Store.escapeHtml(cat.name.charAt(0).toUpperCase())}
                      </div>
                      <div class="mini-tx-info">
                        <span class="mini-tx-desc">${Store.escapeHtml(tx.description)}</span>
                        <span class="mini-tx-meta">
                          <span>${Store.escapeHtml(cat.name)}</span>
                          <span>·</span>
                          <span>Venc. ${Store.formatDateBR(tx.date)}</span>
                        </span>
                      </div>
                    </div>
                    <div class="mini-tx-right">
                      <span class="mini-tx-amount text-expense tabular-nums">${Store.formatBRL(tx.amount)}</span>
                      <button class="status-toggle is-pending" data-action="toggle-status" data-id="${Store.escapeHtml(tx.id)}" type="button" title="Marcar como paga">
                        ${ICONS.check}
                        <span>Pagar</span>
                      </button>
                    </div>
                  </div>
                `;
              }).join('') : `
                <div class="empty-state" style="padding: 28px 12px;">
                  <div class="empty-icon" style="color:var(--income-light);background:var(--income-soft);border-color:var(--income-border);">${ICONS.check}</div>
                  <h3>Tudo em dia!</h3>
                  <p>Nenhuma despesa pendente para ${Store.escapeHtml(Store.MONTH_NAMES[state.selectedMonth])}.</p>
                </div>
              `}
            </div>
          </article>

          <article class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">Lançamentos do Período</h2>
                <p class="card-subtitle">Últimas movimentações registradas</p>
              </div>
              <button class="btn-ghost-sm" data-action="open-tx-modal" data-type="expense" type="button">+ Lançar</button>
            </div>
            <div class="mini-tx-list">
              ${monthTxs.length ? monthTxs.map((tx) => {
                const isInc = tx.type === 'income';
                const cat = Store.getCategory(tx.type, tx.categoryId);
                const isDone = tx.status === 'paid' || tx.status === 'received';
                return `
                  <div class="mini-tx-item">
                    <div class="mini-tx-main">
                      <div class="cat-dot-badge" style="background:${Store.escapeHtml(cat.color)}22;color:${Store.escapeHtml(cat.color)};border:1px solid ${Store.escapeHtml(cat.color)}44;">
                        ${Store.escapeHtml(cat.name.charAt(0).toUpperCase())}
                      </div>
                      <div class="mini-tx-info">
                        <span class="mini-tx-desc">${Store.escapeHtml(tx.description)}</span>
                        <span class="mini-tx-meta">
                          <span>${Store.escapeHtml(cat.name)}</span>
                          <span>·</span>
                          <span>${Store.formatDateBR(tx.date)}</span>
                          <span>·</span>
                          <span style="color:${isDone ? 'var(--income-light)' : 'var(--warning-light)'}">
                            ${isInc ? (isDone ? 'Recebido' : 'Pendente') : (isDone ? 'Pago' : 'Pendente')}
                          </span>
                        </span>
                      </div>
                    </div>
                    <div class="mini-tx-right">
                      <span class="mini-tx-amount ${isInc ? 'text-income' : 'text-expense'} tabular-nums">
                        ${isInc ? '+' : '-'} ${Store.formatBRL(tx.amount)}
                      </span>
                      <button class="action-btn" data-action="edit-tx" data-id="${Store.escapeHtml(tx.id)}" type="button" aria-label="Editar lançamento" title="Editar">
                        ${ICONS.edit}
                      </button>
                    </div>
                  </div>
                `;
              }).join('') : `
                <div class="empty-state" style="padding: 28px 12px;">
                  <div class="empty-icon">${ICONS.inbox}</div>
                  <h3>Nenhum lançamento</h3>
                  <p>Use o botão + para registrar sua primeira receita ou despesa neste mês.</p>
                </div>
              `}
            </div>
          </article>
        </section>
      `;

      Charts.renderDonutChart(
        container.querySelector('#chart-donut-host'),
        summary.expenseByCategory,
        summary.totalExpense
      );
      Charts.renderBarChart(
        container.querySelector('#chart-bar-host'),
        series
      );
    },

    /**
     * Render Income or Expense Management View
     */
    renderTransactionsView(container, state, type) {
      const Store = global.FinStore;
      const isIncome = type === 'income';
      const title = isIncome ? 'Receitas' : 'Despesas';
      const subtitle = isIncome
        ? 'Gerencie salários, comissões e entradas extras do mês'
        : 'Controle suas contas domésticas e marque pagamentos com um clique';
      const doneStatus = isIncome ? 'received' : 'paid';
      const doneLabel = isIncome ? 'Recebido' : 'Pago';
      const donePlural = isIncome ? 'Recebidos' : 'Pagos';
      const dateLabel = isIncome ? 'Data de recebimento' : 'Vencimento';

      const categories = state.categories[type] || [];
      const filter = state.filters[type];
      const allMonthTxs = Store.getTransactionsForPeriod(state.selectedYear, state.selectedMonth, type);

      // Summary numbers for the month
      const total = allMonthTxs.reduce((acc, t) => acc + t.amount, 0);
      const totalDone = allMonthTxs.filter((t) => t.status === doneStatus).reduce((acc, t) => acc + t.amount, 0);
      const totalPending = total - totalDone;

      // Filtered transactions
      const q = (filter.search || '').trim().toLowerCase();
      const filtered = allMonthTxs.filter((tx) => {
        if (filter.status === 'done' && tx.status !== doneStatus) return false;
        if (filter.status === 'pending' && tx.status !== 'pending') return false;
        if (filter.categoryId !== 'all' && tx.categoryId !== filter.categoryId) return false;
        if (q) {
          const cat = Store.getCategory(type, tx.categoryId);
          const hay = `${tx.description} ${cat.name}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const defaultDate = getDefaultDateForSelectedPeriod(state);

      container.innerHTML = `
        <div class="mobile-view-header">
          <div>
            <h2>${title}</h2>
            <p>${Store.escapeHtml(Store.MONTH_NAMES[state.selectedMonth])} de ${state.selectedYear}</p>
          </div>
          <button class="${isIncome ? 'btn-income' : 'btn-expense'}" data-action="open-tx-modal" data-type="${type}" type="button" style="padding:9px 14px;min-height:40px;">
            ${ICONS.plus}
            <span>Nova</span>
          </button>
        </div>

        <!-- Summary Strip -->
        <section class="view-summary-strip">
          <div class="strip-box">
            <span class="strip-label">Total de ${title}</span>
            <strong class="strip-value ${isIncome ? 'text-income' : 'text-expense'} tabular-nums">${Store.formatBRL(total)}</strong>
          </div>
          <div class="strip-box">
            <span class="strip-label">${donePlural}</span>
            <strong class="strip-value text-income tabular-nums">${Store.formatBRL(totalDone)}</strong>
          </div>
          <div class="strip-box">
            <span class="strip-label">Pendentes</span>
            <strong class="strip-value text-warning tabular-nums">${Store.formatBRL(totalPending)}</strong>
          </div>
        </section>

        <!-- Quick Inline Add Form -->
        <section class="quick-form-card">
          <div class="card-header" style="margin-bottom:12px;">
            <div>
              <h3 class="card-title">Lançamento Rápido de ${isIncome ? 'Receita' : 'Despesa'}</h3>
              <p class="card-subtitle">${subtitle}</p>
            </div>
            <button class="btn-ghost-sm" data-action="go-view" data-view="categorias" type="button">Editar categorias</button>
          </div>
          <form class="quick-form-grid" id="inline-tx-form" data-type="${type}">
            <div class="form-field">
              <label class="form-label" for="inline-desc">Descrição</label>
              <input class="form-input" id="inline-desc" name="description" type="text" placeholder="${isIncome ? 'Ex: Salário, Freela...' : 'Ex: Conta de Luz, Mercado...'}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="inline-cat">Categoria</label>
              <select class="form-select" id="inline-cat" name="categoryId" required>
                ${categories.map((c) => `<option value="${Store.escapeHtml(c.id)}">${Store.escapeHtml(c.name)}</option>`).join('')}
              </select>
            </div>
            <div class="form-field">
              <label class="form-label" for="inline-amount">Valor (R$)</label>
              <input class="form-input tabular-nums" id="inline-amount" name="amount" type="text" inputmode="decimal" placeholder="0,00" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="inline-date">${dateLabel}</label>
              <input class="form-input" id="inline-date" name="date" type="date" value="${defaultDate}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="inline-status">Status</label>
              <select class="form-select" id="inline-status" name="status">
                <option value="${doneStatus}">${doneLabel}</option>
                <option value="pending">Pendente</option>
              </select>
            </div>
            <button class="${isIncome ? 'btn-income' : 'btn-expense'}" type="submit">
              ${ICONS.plus}
              <span>Adicionar</span>
            </button>
          </form>
        </section>

        <!-- Filters & Search -->
        <section class="toolbar" aria-label="Filtros e busca">
          <div class="search-box">
            ${ICONS.search}
            <input
              class="search-input"
              id="tx-search-input"
              data-filter-type="${type}"
              type="search"
              placeholder="Buscar por descrição ou categoria..."
              value="${Store.escapeHtml(filter.search)}"
            />
          </div>

          <div class="toolbar-filters">
            <div class="segmented-control" role="group" aria-label="Filtrar por status">
              <button class="seg-btn ${filter.status === 'all' ? 'active' : ''}" data-action="filter-status" data-type="${type}" data-status="all" type="button">Todos</button>
              <button class="seg-btn ${filter.status === 'done' ? 'active' : ''}" data-action="filter-status" data-type="${type}" data-status="done" type="button">${donePlural}</button>
              <button class="seg-btn ${filter.status === 'pending' ? 'active' : ''}" data-action="filter-status" data-type="${type}" data-status="pending" type="button">Pendentes</button>
            </div>

            <select class="filter-select" id="tx-cat-filter" data-filter-type="${type}" aria-label="Filtrar por categoria">
              <option value="all">Todas as categorias</option>
              ${categories.map((c) => `
                <option value="${Store.escapeHtml(c.id)}" ${filter.categoryId === c.id ? 'selected' : ''}>
                  ${Store.escapeHtml(c.name)}
                </option>
              `).join('')}
            </select>
          </div>
        </section>

        ${filtered.length ? `
          <!-- Desktop Table -->
          <section class="tx-table-wrap">
            <table class="tx-table">
              <thead>
                <tr>
                  <th>Descrição</th>
                  <th>Categoria</th>
                  <th>${dateLabel}</th>
                  <th>Status</th>
                  <th class="col-right">Valor</th>
                  <th class="col-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map((tx) => {
                  const cat = Store.getCategory(type, tx.categoryId);
                  const isDone = tx.status === doneStatus;
                  return `
                    <tr>
                      <td>
                        <strong style="color:var(--text-primary);font-weight:600;">${Store.escapeHtml(tx.description)}</strong>
                      </td>
                      <td>
                        <span class="cat-tag">
                          <span class="cat-tag-dot" style="background:${Store.escapeHtml(cat.color)}"></span>
                          ${Store.escapeHtml(cat.name)}
                        </span>
                      </td>
                      <td class="tabular-nums" style="color:var(--text-secondary);">${Store.formatDateBR(tx.date)}</td>
                      <td>
                        <button
                          class="status-toggle ${isDone ? 'is-done' : 'is-pending'}"
                          data-action="toggle-status"
                          data-id="${Store.escapeHtml(tx.id)}"
                          type="button"
                          title="Clique para alternar status"
                        >
                          ${isDone ? ICONS.check : ICONS.clock}
                          <span>${isDone ? doneLabel : 'Pendente'}</span>
                        </button>
                      </td>
                      <td class="col-right tabular-nums" style="font-weight:700;color:${isIncome ? 'var(--income-light)' : 'var(--expense-light)'};">
                        ${Store.formatBRL(tx.amount)}
                      </td>
                      <td class="col-right">
                        <div class="row-actions">
                          <button class="action-btn" data-action="edit-tx" data-id="${Store.escapeHtml(tx.id)}" type="button" aria-label="Editar" title="Editar">
                            ${ICONS.edit}
                          </button>
                          <button class="action-btn action-delete" data-action="delete-tx" data-id="${Store.escapeHtml(tx.id)}" type="button" aria-label="Excluir" title="Excluir">
                            ${ICONS.trash}
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </section>

          <!-- Mobile Compact Cards -->
          <section class="tx-cards-list" aria-label="Lista de ${title}">
            ${filtered.map((tx) => {
              const cat = Store.getCategory(type, tx.categoryId);
              const isDone = tx.status === doneStatus;
              return `
                <article class="tx-card">
                  <div class="tx-card-top">
                    <span class="tx-card-title">${Store.escapeHtml(tx.description)}</span>
                    <span class="tx-card-amount ${isIncome ? 'text-income' : 'text-expense'} tabular-nums">
                      ${Store.formatBRL(tx.amount)}
                    </span>
                  </div>
                  <div class="tx-card-mid">
                    <span class="cat-tag">
                      <span class="cat-tag-dot" style="background:${Store.escapeHtml(cat.color)}"></span>
                      ${Store.escapeHtml(cat.name)}
                    </span>
                    <span class="tx-card-date tabular-nums">
                      ${ICONS.calendar}
                      ${Store.formatDateBR(tx.date)}
                    </span>
                  </div>
                  <div class="tx-card-bottom">
                    <button
                      class="status-toggle ${isDone ? 'is-done' : 'is-pending'}"
                      data-action="toggle-status"
                      data-id="${Store.escapeHtml(tx.id)}"
                      type="button"
                    >
                      ${isDone ? ICONS.check : ICONS.clock}
                      <span>${isDone ? doneLabel : (isIncome ? 'Marcar Recebido' : 'Marcar Pago')}</span>
                    </button>
                    <div class="row-actions">
                      <button class="action-btn" data-action="edit-tx" data-id="${Store.escapeHtml(tx.id)}" type="button" aria-label="Editar">
                        ${ICONS.edit}
                      </button>
                      <button class="action-btn action-delete" data-action="delete-tx" data-id="${Store.escapeHtml(tx.id)}" type="button" aria-label="Excluir">
                        ${ICONS.trash}
                      </button>
                    </div>
                  </div>
                </article>
              `;
            }).join('')}
          </section>
        ` : `
          <section class="card">
            <div class="empty-state">
              <div class="empty-icon">${ICONS.inbox}</div>
              <h3>Nenhuma ${isIncome ? 'receita' : 'despesa'} encontrada</h3>
              <p>${allMonthTxs.length ? 'Tente ajustar os filtros ou a busca para ver seus lançamentos.' : `Adicione sua primeira ${isIncome ? 'receita' : 'despesa'} de ${Store.MONTH_NAMES[state.selectedMonth]} usando o formulário acima ou o botão +.`}</p>
            </div>
          </section>
        `}
      `;
    },

    /**
     * Render Categories Management View
     */
    renderCategoriesView(container, state) {
      const Store = global.FinStore;

      function renderCategoryPanel(type, heading, subtitle, badgeClass, defaultColor) {
        const list = state.categories[type] || [];
        return `
          <article class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">${heading}</h2>
                <p class="card-subtitle">${subtitle}</p>
              </div>
              <span class="pill ${badgeClass}">${list.length} ${list.length === 1 ? 'item' : 'itens'}</span>
            </div>

            <form class="cat-add-form" data-cat-add-form="${type}">
              <input class="color-picker-btn" type="color" name="color" value="${defaultColor}" title="Cor da categoria" aria-label="Cor da categoria" />
              <input class="form-input" type="text" name="name" placeholder="Nova categoria..." required maxlength="40" />
              <button class="btn-primary" type="submit" style="padding:10px 14px;">
                ${ICONS.plus}
                <span>Criar</span>
              </button>
            </form>

            <div class="cat-list">
              ${list.map((cat) => {
                const usageCount = Store.countTransactionsByCategory(type, cat.id);
                return `
                  <div class="cat-item">
                    <div class="cat-item-left">
                      <span class="cat-color-pill" style="background:${Store.escapeHtml(cat.color)}"></span>
                      <div style="min-width:0;">
                        <div class="cat-item-name">${Store.escapeHtml(cat.name)}</div>
                        <div class="cat-item-count">${usageCount} ${usageCount === 1 ? 'lançamento' : 'lançamentos'}</div>
                      </div>
                    </div>
                    <div class="row-actions">
                      <button class="action-btn" data-action="edit-cat" data-type="${type}" data-id="${Store.escapeHtml(cat.id)}" type="button" aria-label="Editar categoria" title="Editar nome ou cor">
                        ${ICONS.edit}
                      </button>
                      <button class="action-btn action-delete" data-action="delete-cat" data-type="${type}" data-id="${Store.escapeHtml(cat.id)}" type="button" aria-label="Excluir categoria" title="Excluir categoria">
                        ${ICONS.trash}
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </article>
        `;
      }

      container.innerHTML = `
        <div class="mobile-view-header">
          <div>
            <h2>Categorias</h2>
            <p>Personalize categorias de receitas e despesas</p>
          </div>
        </div>

        <section class="categories-grid">
          ${renderCategoryPanel('income', 'Categorias de Receitas', 'Classifique suas fontes de entrada mensal', 'pill-income', '#10B981')}
          ${renderCategoryPanel('expense', 'Categorias de Despesas', 'Organize suas contas e gastos da casa', 'pill-expense', '#6366F1')}
        </section>
      `;
    },

    /**
     * Modal Helpers
     */
    openModal(html) {
      const backdrop = document.getElementById('modal-backdrop');
      const dialog = document.getElementById('modal-dialog');
      if (!backdrop || !dialog) return;
      dialog.innerHTML = html;
      backdrop.hidden = false;
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      const firstInput = dialog.querySelector('input:not([type="hidden"]), select');
      if (firstInput) setTimeout(() => firstInput.focus(), 40);
    },

    closeModal() {
      const backdrop = document.getElementById('modal-backdrop');
      if (!backdrop) return;
      backdrop.hidden = true;
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    },

    /**
     * Open Add / Edit Transaction Modal
     */
    openTransactionModal(state, opts) {
      const Store = global.FinStore;
      const editing = opts?.tx || null;
      const activeType = editing ? editing.type : (opts?.type || 'expense');
      const isIncome = activeType === 'income';
      const categories = state.categories[activeType] || [];
      const defaultDate = editing ? editing.date : getDefaultDateForSelectedPeriod(state);
      const amountVal = editing ? editing.amount.toFixed(2).replace('.', ',') : '';
      const statusVal = editing ? editing.status : (isIncome ? 'received' : 'paid');

      const html = `
        <div class="modal-header">
          <h2 class="modal-title" id="modal-title">${editing ? 'Editar Lançamento' : 'Novo Lançamento'}</h2>
          <button class="modal-close" data-action="close-modal" type="button" aria-label="Fechar">${ICONS.close}</button>
        </div>

        ${!editing ? `
          <div class="type-switch" role="tablist">
            <button type="button" class="type-switch-btn ${!isIncome ? 'active-expense' : ''}" data-action="switch-modal-type" data-type="expense">
              Despesa
            </button>
            <button type="button" class="type-switch-btn ${isIncome ? 'active-income' : ''}" data-action="switch-modal-type" data-type="income">
              Receita
            </button>
          </div>
        ` : ''}

        <form class="modal-form" id="modal-tx-form" data-edit-id="${editing ? Store.escapeHtml(editing.id) : ''}" data-type="${activeType}">
          <div class="form-field">
            <label class="form-label" for="m-desc">Descrição</label>
            <input class="form-input" id="m-desc" name="description" type="text" required
              placeholder="${isIncome ? 'Ex: Salário, Bônus, Freela' : 'Ex: Conta de Luz, Supermercado'}"
              value="${editing ? Store.escapeHtml(editing.description) : ''}" />
          </div>

          <div class="form-row-2">
            <div class="form-field">
              <label class="form-label" for="m-amount">Valor (R$)</label>
              <input class="form-input tabular-nums" id="m-amount" name="amount" type="text" inputmode="decimal" required
                placeholder="0,00" value="${amountVal}" />
            </div>

            <div class="form-field">
              <label class="form-label" for="m-date">${isIncome ? 'Data de recebimento' : 'Data de vencimento'}</label>
              <input class="form-input" id="m-date" name="date" type="date" required value="${defaultDate}" />
            </div>
          </div>

          <div class="form-row-2">
            <div class="form-field">
              <label class="form-label" for="m-category">Categoria</label>
              <select class="form-select" id="m-category" name="categoryId" required>
                ${categories.map((c) => `
                  <option value="${Store.escapeHtml(c.id)}" ${editing && editing.categoryId === c.id ? 'selected' : ''}>
                    ${Store.escapeHtml(c.name)}
                  </option>
                `).join('')}
              </select>
            </div>

            <div class="form-field">
              <label class="form-label" for="m-status">Status</label>
              <select class="form-select" id="m-status" name="status">
                <option value="${isIncome ? 'received' : 'paid'}" ${statusVal !== 'pending' ? 'selected' : ''}>
                  ${isIncome ? 'Recebido' : 'Pago'}
                </option>
                <option value="pending" ${statusVal === 'pending' ? 'selected' : ''}>Pendente</option>
              </select>
            </div>
          </div>

          <div class="modal-actions">
            <button class="btn-secondary" data-action="close-modal" type="button">Cancelar</button>
            <button class="${isIncome ? 'btn-income' : 'btn-expense'}" type="submit">
              ${ICONS.check}
              <span>${editing ? 'Salvar Alterações' : (isIncome ? 'Salvar Receita' : 'Salvar Despesa')}</span>
            </button>
          </div>
        </form>
      `;

      UI.openModal(html);
    },

    /**
     * Open Edit Category Modal
     */
    openCategoryEditModal(type, category) {
      const Store = global.FinStore;
      const html = `
        <div class="modal-header">
          <h2 class="modal-title" id="modal-title">Editar Categoria</h2>
          <button class="modal-close" data-action="close-modal" type="button" aria-label="Fechar">${ICONS.close}</button>
        </div>

        <form class="modal-form" id="modal-cat-form" data-type="${type}" data-id="${Store.escapeHtml(category.id)}">
          <div class="form-field">
            <label class="form-label" for="m-cat-name">Nome da categoria</label>
            <input class="form-input" id="m-cat-name" name="name" type="text" required maxlength="40"
              value="${Store.escapeHtml(category.name)}" />
          </div>

          <div class="form-field">
            <label class="form-label">Cor de identificação</label>
            <input type="hidden" name="color" id="m-cat-color" value="${Store.escapeHtml(category.color)}" />
            <div class="color-swatches">
              ${Store.COLOR_PALETTE.map((hex) => `
                <button
                  type="button"
                  class="color-swatch-opt ${hex.toLowerCase() === category.color.toLowerCase() ? 'selected' : ''}"
                  data-action="pick-swatch"
                  data-color="${hex}"
                  style="background:${hex};"
                  aria-label="Selecionar cor ${hex}"
                ></button>
              `).join('')}
            </div>
          </div>

          <div class="modal-actions">
            <button class="btn-secondary" data-action="close-modal" type="button">Cancelar</button>
            <button class="btn-primary" type="submit">Salvar Categoria</button>
          </div>
        </form>
      `;

      UI.openModal(html);
    },

    /**
     * Open Data Management Modal (Backup, Restore Demo, Clear Data)
     */
    openDataModal() {
      const html = `
        <div class="modal-header">
          <h2 class="modal-title" id="modal-title">Gerenciar Dados</h2>
          <button class="modal-close" data-action="close-modal" type="button" aria-label="Fechar">${ICONS.close}</button>
        </div>
        <p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:16px;">
          Todos os seus lançamentos e categorias são salvos automaticamente no navegador (LocalStorage).
        </p>

        <div class="data-modal-list">
          <button class="data-option-btn" data-action="export-json" type="button">
            <div class="data-option-icon kpi-icon-accent">${ICONS.download}</div>
            <div class="data-option-text">
              <strong>Exportar Backup (JSON)</strong>
              <span>Baixe uma cópia de segurança dos seus dados financeiros</span>
            </div>
          </button>

          <button class="data-option-btn" data-action="import-json" type="button">
            <div class="data-option-icon kpi-icon-income">${ICONS.upload}</div>
            <div class="data-option-text">
              <strong>Importar Backup (JSON)</strong>
              <span>Restaure um arquivo de backup exportado anteriormente</span>
            </div>
          </button>

          <button class="data-option-btn" data-action="reset-demo" type="button">
            <div class="data-option-icon kpi-icon-warning">${ICONS.refresh}</div>
            <div class="data-option-text">
              <strong>Restaurar Dados de Demonstração</strong>
              <span>Recarrega lançamentos fictícios e categorias padrão</span>
            </div>
          </button>

          <button class="data-option-btn is-danger" data-action="clear-all" type="button">
            <div class="data-option-icon kpi-icon-expense">${ICONS.trash}</div>
            <div class="data-option-text">
              <strong>Limpar Todos os Lançamentos</strong>
              <span>Remove todas as receitas e despesas para começar do zero</span>
            </div>
          </button>
        </div>
      `;

      UI.openModal(html);
    },

    /**
     * Open Custom Confirmation Modal
     */
    openConfirmModal(opts) {
      const Store = global.FinStore;
      const html = `
        <div class="modal-header">
          <h2 class="modal-title" id="modal-title">${Store.escapeHtml(opts.title)}</h2>
          <button class="modal-close" data-action="close-modal" type="button" aria-label="Fechar">${ICONS.close}</button>
        </div>
        <p style="font-size:0.9rem;color:var(--text-secondary);line-height:1.6;margin-bottom:14px;">
          ${Store.escapeHtml(opts.message)}
        </p>
        <div class="modal-actions">
          <button class="btn-secondary" data-action="close-modal" type="button">Cancelar</button>
          <button class="${opts.danger ? 'btn-danger' : 'btn-primary'}" id="btn-confirm-ok" type="button">
            ${Store.escapeHtml(opts.confirmLabel || 'Confirmar')}
          </button>
        </div>
      `;

      UI.openModal(html);
      const okBtn = document.getElementById('btn-confirm-ok');
      if (okBtn) {
        okBtn.addEventListener('click', () => {
          UI.closeModal();
          if (typeof opts.onConfirm === 'function') opts.onConfirm();
        }, { once: true });
      }
    }
  };

  global.FinUI = UI;
})(window);
