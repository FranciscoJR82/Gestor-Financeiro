/* ==========================================================================
   FinLar — Main Application Controller & Event Delegation
   ========================================================================== */

(function (global) {
  'use strict';

  const Store = global.FinStore;
  const UI = global.FinUI;

  const VIEW_META = {
    dashboard: {
      title: 'Dashboard Mensal',
      subtitle: 'Visão geral das suas finanças domésticas'
    },
    receitas: {
      title: 'Gestão de Receitas',
      subtitle: 'Controle de salários, comissões e entradas extras'
    },
    despesas: {
      title: 'Gestão de Despesas',
      subtitle: 'Contas domésticas, cartões e gastos mensais'
    },
    categorias: {
      title: 'Categorias',
      subtitle: 'Adicione, renomeie ou personalize cores das categorias'
    }
  };

  function populateYearOptions(selectedYear) {
    const selectYear = document.getElementById('select-year');
    if (!selectYear) return;
    const nowYear = new Date().getFullYear();
    const minY = Math.min(nowYear - 4, selectedYear - 1);
    const maxY = Math.max(nowYear + 4, selectedYear + 1);
    let html = '';
    for (let y = minY; y <= maxY; y++) {
      html += `<option value="${y}" ${y === selectedYear ? 'selected' : ''}>${y}</option>`;
    }
    selectYear.innerHTML = html;
  }

  function updateChrome(state) {
    // Active nav states (sidebar + bottom nav)
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === state.activeView);
    });

    // Page headings
    const meta = VIEW_META[state.activeView] || VIEW_META.dashboard;
    const titleEl = document.getElementById('page-title');
    const subEl = document.getElementById('page-subtitle');
    if (titleEl) titleEl.textContent = meta.title;
    if (subEl) subEl.textContent = meta.subtitle;

    // Period pickers
    const selectMonth = document.getElementById('select-month');
    if (selectMonth) selectMonth.value = String(state.selectedMonth);
    populateYearOptions(state.selectedYear);

    // Highlight "Hoje" button visibility if not on current month
    const now = new Date();
    const isToday = now.getFullYear() === state.selectedYear && now.getMonth() === state.selectedMonth;
    const todayBtn = document.getElementById('btn-today-month');
    if (todayBtn) {
      todayBtn.style.opacity = isToday ? '0.5' : '1';
    }

    // Sidebar badges & balance card
    const summary = Store.getMonthSummary(state.selectedYear, state.selectedMonth);
    const incBadge = document.getElementById('sidebar-income-count');
    const expBadge = document.getElementById('sidebar-expense-count');
    const balVal = document.getElementById('sidebar-balance-val');
    const fillEl = document.getElementById('sidebar-commitment-fill');
    const metaEl = document.getElementById('sidebar-commitment-meta');

    if (incBadge) incBadge.textContent = String(summary.incomeCount);
    if (expBadge) expBadge.textContent = String(summary.expenseCount);

    if (balVal) {
      balVal.textContent = Store.formatBRL(summary.balance);
      balVal.classList.toggle('is-negative', summary.balance < 0);
    }

    if (fillEl) {
      fillEl.style.width = `${Math.min(100, summary.commitmentPct).toFixed(1)}%`;
      fillEl.style.background = summary.commitmentPct > 90
        ? '#F43F5E'
        : (summary.commitmentPct > 70 ? '#F59E0B' : '#10B981');
    }

    if (metaEl) {
      metaEl.textContent = `${summary.commitmentPct.toFixed(0)}% da renda comprometida`;
    }
  }

  function renderApp(state) {
    // Preserve search input focus/caret if user is typing in search box
    const activeEl = document.activeElement;
    const wasSearchFocused = activeEl && activeEl.id === 'tx-search-input';
    const caretPos = wasSearchFocused ? activeEl.selectionStart : null;

    updateChrome(state);

    const main = document.getElementById('main-content');
    if (!main) return;

    switch (state.activeView) {
      case 'receitas':
        UI.renderTransactionsView(main, state, 'income');
        break;
      case 'despesas':
        UI.renderTransactionsView(main, state, 'expense');
        break;
      case 'categorias':
        UI.renderCategoriesView(main, state);
        break;
      case 'dashboard':
      default:
        UI.renderDashboard(main, state);
        break;
    }

    if (wasSearchFocused) {
      const nextSearch = document.getElementById('tx-search-input');
      if (nextSearch) {
        nextSearch.focus();
        if (caretPos !== null) {
          nextSearch.setSelectionRange(caretPos, caretPos);
        }
      }
    }
  }

  function triggerExportJSON() {
    const json = Store.exportJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `gestor-financeiro-backup-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    UI.showToast('Backup exportado com sucesso!', 'info');
  }

  function bindGlobalEvents() {
    // Navigation buttons (sidebar + bottom nav)
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        Store.setView(btn.dataset.nav);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Period Controls
    document.getElementById('btn-prev-month')?.addEventListener('click', () => Store.stepMonth(-1));
    document.getElementById('btn-next-month')?.addEventListener('click', () => Store.stepMonth(1));
    document.getElementById('btn-today-month')?.addEventListener('click', () => Store.goToToday());

    document.getElementById('select-month')?.addEventListener('change', (e) => {
      const st = Store.getState();
      Store.setPeriod(st.selectedYear, Number(e.target.value));
    });

    document.getElementById('select-year')?.addEventListener('change', (e) => {
      const st = Store.getState();
      Store.setPeriod(Number(e.target.value), st.selectedMonth);
    });

    // FAB & Topbar New button
    const openNewTx = () => {
      const st = Store.getState();
      const defaultType = st.activeView === 'receitas' ? 'income' : 'expense';
      UI.openTransactionModal(st, { type: defaultType });
    };

    document.getElementById('btn-fab')?.addEventListener('click', openNewTx);
    document.getElementById('btn-topbar-new')?.addEventListener('click', openNewTx);

    // Sidebar / Mobile data controls
    document.getElementById('btn-export-data')?.addEventListener('click', triggerExportJSON);
    document.getElementById('btn-data-menu')?.addEventListener('click', () => UI.openDataModal());
    document.getElementById('btn-data-menu-mobile')?.addEventListener('click', () => UI.openDataModal());

    // Hidden file input for JSON import
    const importInput = document.getElementById('import-file-input');
    importInput?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          Store.importJSON(String(reader.result || ''));
          UI.closeModal();
          UI.showToast('Backup importado com sucesso!', 'income');
        } catch (err) {
          UI.showToast(err.message || 'Erro ao importar arquivo.', 'expense');
        } finally {
          importInput.value = '';
        }
      };
      reader.readAsText(file);
    });

    // Modal Backdrop click to close
    const backdrop = document.getElementById('modal-backdrop');
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) UI.closeModal();
    });

    // Keyboard shortcuts (Esc to close modal, N for new transaction when not typing)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop && !backdrop.hidden) {
        UI.closeModal();
        return;
      }
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (e.key.toLowerCase() === 'n' && !e.ctrlKey && !e.metaKey && !e.altKey && tag !== 'input' && tag !== 'textarea' && tag !== 'select' && backdrop?.hidden) {
        e.preventDefault();
        openNewTx();
      }
    });

    // Delegated Click Events across main content and modal dialog
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const action = target.dataset.action;
      const state = Store.getState();

      switch (action) {
        case 'close-modal':
          UI.closeModal();
          break;

        case 'go-view':
          Store.setView(target.dataset.view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          break;

        case 'open-tx-modal':
          UI.openTransactionModal(state, { type: target.dataset.type || 'expense' });
          break;

        case 'switch-modal-type':
          UI.openTransactionModal(state, { type: target.dataset.type });
          break;

        case 'toggle-status': {
          const updated = Store.toggleTransactionStatus(target.dataset.id);
          if (updated) {
            const label = updated.type === 'income'
              ? (updated.status === 'received' ? 'Receita marcada como recebida!' : 'Receita marcada como pendente.')
              : (updated.status === 'paid' ? 'Conta marcada como paga!' : 'Despesa marcada como pendente.');
            UI.showToast(label, updated.status === 'pending' ? 'info' : 'income');
          }
          break;
        }

        case 'edit-tx': {
          const tx = state.transactions.find((t) => t.id === target.dataset.id);
          if (tx) UI.openTransactionModal(state, { tx });
          break;
        }

        case 'delete-tx': {
          const tx = state.transactions.find((t) => t.id === target.dataset.id);
          if (!tx) return;
          UI.openConfirmModal({
            title: 'Excluir Lançamento',
            message: `Deseja excluir "${tx.description}" no valor de ${Store.formatBRL(tx.amount)}? Essa ação não pode ser desfeita.`,
            confirmLabel: 'Excluir',
            danger: true,
            onConfirm: () => {
              Store.deleteTransaction(tx.id);
              UI.showToast('Lançamento excluído.', 'expense');
            }
          });
          break;
        }

        case 'filter-status':
          Store.setFilter(target.dataset.type, { status: target.dataset.status });
          break;

        case 'edit-cat': {
          const type = target.dataset.type;
          const cat = (state.categories[type] || []).find((c) => c.id === target.dataset.id);
          if (cat) UI.openCategoryEditModal(type, cat);
          break;
        }

        case 'pick-swatch': {
          const hex = target.dataset.color;
          const hidden = document.getElementById('m-cat-color');
          if (hidden) hidden.value = hex;
          document.querySelectorAll('.color-swatch-opt').forEach((el) => {
            el.classList.toggle('selected', el === target);
          });
          break;
        }

        case 'delete-cat': {
          const type = target.dataset.type;
          const list = state.categories[type] || [];
          const cat = list.find((c) => c.id === target.dataset.id);
          if (!cat) return;
          if (list.length <= 1) {
            UI.showToast('Mantenha pelo menos uma categoria cadastrada.', 'expense');
            return;
          }
          const usage = Store.countTransactionsByCategory(type, cat.id);
          const extraMsg = usage > 0
            ? ` Ela possui ${usage} lançamento(s), que serão movidos automaticamente para outra categoria.`
            : '';
          UI.openConfirmModal({
            title: 'Excluir Categoria',
            message: `Tem certeza que deseja excluir a categoria "${cat.name}"?${extraMsg}`,
            confirmLabel: 'Excluir Categoria',
            danger: true,
            onConfirm: () => {
              const res = Store.deleteCategory(type, cat.id);
              if (res.ok) {
                UI.showToast(
                  usage > 0
                    ? `Categoria excluída. Lançamentos movidos para "${res.fallbackName}".`
                    : 'Categoria excluída.',
                  'info'
                );
              } else {
                UI.showToast(res.reason, 'expense');
              }
            }
          });
          break;
        }

        case 'export-json':
          UI.closeModal();
          triggerExportJSON();
          break;

        case 'import-json':
          importInput?.click();
          break;

        case 'reset-demo':
          UI.openConfirmModal({
            title: 'Restaurar Dados de Demonstração',
            message: 'Isso substituirá seus lançamentos e categorias atuais pelos dados fictícios iniciais.',
            confirmLabel: 'Restaurar Demo',
            danger: false,
            onConfirm: () => {
              Store.resetToDemoData();
              UI.showToast('Dados de demonstração restaurados!', 'info');
            }
          });
          break;

        case 'clear-all':
          UI.openConfirmModal({
            title: 'Limpar Todos os Lançamentos',
            message: 'Todos os lançamentos de receitas e despesas serão apagados (suas categorias serão mantidas). Deseja continuar?',
            confirmLabel: 'Limpar Tudo',
            danger: true,
            onConfirm: () => {
              Store.clearAllTransactions();
              UI.showToast('Todos os lançamentos foram limpos.', 'expense');
            }
          });
          break;
      }
    });

    // Delegated Input & Change Events (Search & Category Filter)
    document.addEventListener('input', (e) => {
      if (e.target.id === 'tx-search-input') {
        Store.setFilter(e.target.dataset.filterType, { search: e.target.value });
      }
    });

    document.addEventListener('change', (e) => {
      if (e.target.id === 'tx-cat-filter') {
        Store.setFilter(e.target.dataset.filterType, { categoryId: e.target.value });
      }
    });

    // Delegated Form Submissions (Inline Tx, Modal Tx, Add Category, Edit Category)
    document.addEventListener('submit', (e) => {
      const form = e.target;

      // 1. Inline Quick Add Transaction
      if (form.id === 'inline-tx-form') {
        e.preventDefault();
        const type = form.dataset.type;
        const fd = new FormData(form);
        const amount = Store.parseCurrencyInput(fd.get('amount'));
        if (!Number.isFinite(amount) || amount <= 0) {
          UI.showToast('Informe um valor válido maior que zero.', 'expense');
          form.querySelector('[name="amount"]')?.focus();
          return;
        }
        Store.addTransaction({
          type,
          description: String(fd.get('description') || ''),
          categoryId: String(fd.get('categoryId') || ''),
          amount,
          date: String(fd.get('date') || ''),
          status: String(fd.get('status') || 'pending')
        });
        UI.showToast(type === 'income' ? 'Receita adicionada!' : 'Despesa adicionada!', type === 'income' ? 'income' : 'info');
        return;
      }

      // 2. Modal Add / Edit Transaction
      if (form.id === 'modal-tx-form') {
        e.preventDefault();
        const editId = form.dataset.editId;
        const type = form.dataset.type;
        const fd = new FormData(form);
        const amount = Store.parseCurrencyInput(fd.get('amount'));
        if (!Number.isFinite(amount) || amount <= 0) {
          UI.showToast('Informe um valor válido maior que zero.', 'expense');
          form.querySelector('[name="amount"]')?.focus();
          return;
        }
        const payload = {
          type,
          description: String(fd.get('description') || ''),
          categoryId: String(fd.get('categoryId') || ''),
          amount,
          date: String(fd.get('date') || ''),
          status: String(fd.get('status') || 'pending')
        };

        if (editId) {
          Store.updateTransaction(editId, payload);
          UI.closeModal();
          UI.showToast('Lançamento atualizado!', 'info');
        } else {
          Store.addTransaction(payload);
          UI.closeModal();
          UI.showToast(type === 'income' ? 'Receita adicionada!' : 'Despesa adicionada!', type === 'income' ? 'income' : 'info');
        }
        return;
      }

      // 3. Inline Add Category
      if (form.hasAttribute('data-cat-add-form')) {
        e.preventDefault();
        const type = form.getAttribute('data-cat-add-form');
        const fd = new FormData(form);
        const name = String(fd.get('name') || '').trim();
        const color = String(fd.get('color') || '');
        if (!name) return;
        Store.addCategory(type, name, color);
        UI.showToast(`Categoria "${name}" criada!`, 'income');
        return;
      }

      // 4. Modal Edit Category
      if (form.id === 'modal-cat-form') {
        e.preventDefault();
        const type = form.dataset.type;
        const id = form.dataset.id;
        const fd = new FormData(form);
        const name = String(fd.get('name') || '').trim();
        const color = String(fd.get('color') || '');
        if (!name) return;
        Store.updateCategory(type, id, name, color);
        UI.closeModal();
        UI.showToast('Categoria atualizada!', 'info');
      }
    });
  }

  function init() {
    bindGlobalEvents();
    Store.subscribe(renderApp);
    renderApp(Store.getState());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
