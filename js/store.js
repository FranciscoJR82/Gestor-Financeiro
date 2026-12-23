/* ==========================================================================
   FinLar — State Store, LocalStorage Persistence & Seed Data
   ========================================================================== */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'finlar_finance_app_v1';

  const MONTH_NAMES = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const MONTH_SHORT = [
    'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
    'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
  ];

  const COLOR_PALETTE = [
    '#6366F1', '#10B981', '#F43F5E', '#F59E0B', '#06B6D4',
    '#8B5CF6', '#EC4899', '#14B8A6', '#F97316', '#3B82F6',
    '#84CC16', '#A855F7', '#EF4444', '#64748B'
  ];

  const DEFAULT_INCOME_CATEGORIES = [
    { id: 'inc-salario', name: 'Salário', color: '#10B981' },
    { id: 'inc-comissao', name: 'Comissão', color: '#06B6D4' },
    { id: 'inc-extras', name: 'Extras', color: '#6366F1' }
  ];

  const DEFAULT_EXPENSE_CATEGORIES = [
    { id: 'exp-oferta', name: 'Oferta', color: '#8B5CF6' },
    { id: 'exp-agua', name: 'Água', color: '#06B6D4' },
    { id: 'exp-luz', name: 'Luz', color: '#F59E0B' },
    { id: 'exp-telefone', name: 'Telefone', color: '#3B82F6' },
    { id: 'exp-internet', name: 'Internet', color: '#6366F1' },
    { id: 'exp-tv', name: 'TV', color: '#EC4899' },
    { id: 'exp-cartao', name: 'Cartão de Crédito', color: '#F43F5E' },
    { id: 'exp-combustivel', name: 'Combustível', color: '#F97316' },
    { id: 'exp-mercado', name: 'Mercado / Alimentação', color: '#10B981' },
    { id: 'exp-outros', name: 'Outros', color: '#64748B' }
  ];

  function uid(prefix) {
    return (prefix || 'id') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function formatDateISO(year, monthIndex, day) {
    const maxDay = new Date(year, monthIndex + 1, 0).getDate();
    const safeDay = Math.min(Math.max(1, day), maxDay);
    return `${year}-${pad2(monthIndex + 1)}-${pad2(safeDay)}`;
  }

  function shiftMonth(year, monthIndex, delta) {
    const d = new Date(year, monthIndex + delta, 1);
    return { year: d.getFullYear(), month: d.getMonth() };
  }

  function buildDemoTransactions() {
    const now = new Date();
    const curY = now.getFullYear();
    const curM = now.getMonth();
    const prev1 = shiftMonth(curY, curM, -1);
    const prev2 = shiftMonth(curY, curM, -2);
    const prev3 = shiftMonth(curY, curM, -3);
    const prev4 = shiftMonth(curY, curM, -4);
    const prev5 = shiftMonth(curY, curM, -5);

    const list = [
      // Mês Atual — Receitas
      {
        id: 'demo-inc-1',
        type: 'income',
        description: 'Salário Mensal',
        categoryId: 'inc-salario',
        amount: 6400.00,
        date: formatDateISO(curY, curM, 5),
        status: 'received'
      },
      {
        id: 'demo-inc-2',
        type: 'income',
        description: 'Comissão de Vendas',
        categoryId: 'inc-comissao',
        amount: 1250.00,
        date: formatDateISO(curY, curM, 15),
        status: 'received'
      },
      {
        id: 'demo-inc-3',
        type: 'income',
        description: 'Consultoria / Freela',
        categoryId: 'inc-extras',
        amount: 750.00,
        date: formatDateISO(curY, curM, 26),
        status: 'pending'
      },

      // Mês Atual — Despesas
      {
        id: 'demo-exp-1',
        type: 'expense',
        description: 'Oferta Mensal',
        categoryId: 'exp-oferta',
        amount: 640.00,
        date: formatDateISO(curY, curM, 6),
        status: 'paid'
      },
      {
        id: 'demo-exp-2',
        type: 'expense',
        description: 'Conta de Água (Sabesp)',
        categoryId: 'exp-agua',
        amount: 118.40,
        date: formatDateISO(curY, curM, 10),
        status: 'paid'
      },
      {
        id: 'demo-exp-3',
        type: 'expense',
        description: 'Energia Elétrica',
        categoryId: 'exp-luz',
        amount: 268.90,
        date: formatDateISO(curY, curM, 12),
        status: 'paid'
      },
      {
        id: 'demo-exp-4',
        type: 'expense',
        description: 'Internet Fibra 500Mb',
        categoryId: 'exp-internet',
        amount: 129.90,
        date: formatDateISO(curY, curM, 14),
        status: 'paid'
      },
      {
        id: 'demo-exp-5',
        type: 'expense',
        description: 'Plano Celular Família',
        categoryId: 'exp-telefone',
        amount: 94.90,
        date: formatDateISO(curY, curM, 18),
        status: 'paid'
      },
      {
        id: 'demo-exp-6',
        type: 'expense',
        description: 'Streaming & TV por Assinatura',
        categoryId: 'exp-tv',
        amount: 89.90,
        date: formatDateISO(curY, curM, 20),
        status: 'pending'
      },
      {
        id: 'demo-exp-7',
        type: 'expense',
        description: 'Fatura Cartão Principal',
        categoryId: 'exp-cartao',
        amount: 1640.50,
        date: formatDateISO(curY, curM, 24),
        status: 'pending'
      },
      {
        id: 'demo-exp-8',
        type: 'expense',
        description: 'Supermercado do Mês',
        categoryId: 'exp-mercado',
        amount: 1420.00,
        date: formatDateISO(curY, curM, 9),
        status: 'paid'
      },
      {
        id: 'demo-exp-9',
        type: 'expense',
        description: 'Abastecimento Posto',
        categoryId: 'exp-combustivel',
        amount: 460.00,
        date: formatDateISO(curY, curM, 16),
        status: 'paid'
      },
      {
        id: 'demo-exp-10',
        type: 'expense',
        description: 'Farmácia e Manutenção Casa',
        categoryId: 'exp-outros',
        amount: 215.00,
        date: formatDateISO(curY, curM, 27),
        status: 'pending'
      },

      // Mês Anterior (-1) — para enriquecer o gráfico comparativo
      {
        id: 'demo-p1-inc-1',
        type: 'income',
        description: 'Salário Mensal',
        categoryId: 'inc-salario',
        amount: 6400.00,
        date: formatDateISO(prev1.year, prev1.month, 5),
        status: 'received'
      },
      {
        id: 'demo-p1-inc-2',
        type: 'income',
        description: 'Comissão de Vendas',
        categoryId: 'inc-comissao',
        amount: 980.00,
        date: formatDateISO(prev1.year, prev1.month, 15),
        status: 'received'
      },
      {
        id: 'demo-p1-exp-1',
        type: 'expense',
        description: 'Supermercado',
        categoryId: 'exp-mercado',
        amount: 1510.00,
        date: formatDateISO(prev1.year, prev1.month, 8),
        status: 'paid'
      },
      {
        id: 'demo-p1-exp-2',
        type: 'expense',
        description: 'Cartão de Crédito',
        categoryId: 'exp-cartao',
        amount: 1920.00,
        date: formatDateISO(prev1.year, prev1.month, 22),
        status: 'paid'
      },
      {
        id: 'demo-p1-exp-3',
        type: 'expense',
        description: 'Contas Fixas (Luz/Água/Net)',
        categoryId: 'exp-luz',
        amount: 590.00,
        date: formatDateISO(prev1.year, prev1.month, 12),
        status: 'paid'
      },
      {
        id: 'demo-p1-exp-4',
        type: 'expense',
        description: 'Oferta Mensal',
        categoryId: 'exp-oferta',
        amount: 640.00,
        date: formatDateISO(prev1.year, prev1.month, 6),
        status: 'paid'
      },
      {
        id: 'demo-p1-exp-5',
        type: 'expense',
        description: 'Combustível',
        categoryId: 'exp-combustivel',
        amount: 510.00,
        date: formatDateISO(prev1.year, prev1.month, 17),
        status: 'paid'
      },

      // 2 Meses Atrás (-2)
      {
        id: 'demo-p2-inc-1',
        type: 'income',
        description: 'Salário Mensal',
        categoryId: 'inc-salario',
        amount: 6200.00,
        date: formatDateISO(prev2.year, prev2.month, 5),
        status: 'received'
      },
      {
        id: 'demo-p2-inc-2',
        type: 'income',
        description: 'Serviços Extras',
        categoryId: 'inc-extras',
        amount: 1400.00,
        date: formatDateISO(prev2.year, prev2.month, 19),
        status: 'received'
      },
      {
        id: 'demo-p2-exp-1',
        type: 'expense',
        description: 'Mercado & Feira',
        categoryId: 'exp-mercado',
        amount: 1380.00,
        date: formatDateISO(prev2.year, prev2.month, 10),
        status: 'paid'
      },
      {
        id: 'demo-p2-exp-2',
        type: 'expense',
        description: 'Fatura Cartão',
        categoryId: 'exp-cartao',
        amount: 2150.00,
        date: formatDateISO(prev2.year, prev2.month, 23),
        status: 'paid'
      },
      {
        id: 'demo-p2-exp-3',
        type: 'expense',
        description: 'Utilidades & Casa',
        categoryId: 'exp-outros',
        amount: 1290.00,
        date: formatDateISO(prev2.year, prev2.month, 14),
        status: 'paid'
      },

      // 3 Meses Atrás (-3)
      {
        id: 'demo-p3-inc-1',
        type: 'income',
        description: 'Salário Mensal',
        categoryId: 'inc-salario',
        amount: 6200.00,
        date: formatDateISO(prev3.year, prev3.month, 5),
        status: 'received'
      },
      {
        id: 'demo-p3-inc-2',
        type: 'income',
        description: 'Comissão',
        categoryId: 'inc-comissao',
        amount: 720.00,
        date: formatDateISO(prev3.year, prev3.month, 18),
        status: 'received'
      },
      {
        id: 'demo-p3-exp-1',
        type: 'expense',
        description: 'Despesas Gerais do Mês',
        categoryId: 'exp-mercado',
        amount: 4650.00,
        date: formatDateISO(prev3.year, prev3.month, 15),
        status: 'paid'
      },

      // 4 Meses Atrás (-4)
      {
        id: 'demo-p4-inc-1',
        type: 'income',
        description: 'Salário Mensal',
        categoryId: 'inc-salario',
        amount: 6200.00,
        date: formatDateISO(prev4.year, prev4.month, 5),
        status: 'received'
      },
      {
        id: 'demo-p4-inc-2',
        type: 'income',
        description: 'Comissão de Vendas',
        categoryId: 'inc-comissao',
        amount: 1100.00,
        date: formatDateISO(prev4.year, prev4.month, 16),
        status: 'received'
      },
      {
        id: 'demo-p4-exp-1',
        type: 'expense',
        description: 'Contas e Cartão do Mês',
        categoryId: 'exp-cartao',
        amount: 5280.00,
        date: formatDateISO(prev4.year, prev4.month, 20),
        status: 'paid'
      },

      // 5 Meses Atrás (-5)
      {
        id: 'demo-p5-inc-1',
        type: 'income',
        description: 'Salário Mensal',
        categoryId: 'inc-salario',
        amount: 6000.00,
        date: formatDateISO(prev5.year, prev5.month, 5),
        status: 'received'
      },
      {
        id: 'demo-p5-inc-2',
        type: 'income',
        description: 'Extras',
        categoryId: 'inc-extras',
        amount: 850.00,
        date: formatDateISO(prev5.year, prev5.month, 21),
        status: 'received'
      },
      {
        id: 'demo-p5-exp-1',
        type: 'expense',
        description: 'Despesas Mensais',
        categoryId: 'exp-mercado',
        amount: 4890.00,
        date: formatDateISO(prev5.year, prev5.month, 15),
        status: 'paid'
      }
    ];

    return list;
  }

  function cloneDefaults(arr) {
    return arr.map((c) => ({ ...c }));
  }

  function createInitialState(withDemo) {
    const now = new Date();
    return {
      activeView: 'dashboard',
      selectedYear: now.getFullYear(),
      selectedMonth: now.getMonth(),
      categories: {
        income: cloneDefaults(DEFAULT_INCOME_CATEGORIES),
        expense: cloneDefaults(DEFAULT_EXPENSE_CATEGORIES)
      },
      transactions: withDemo ? buildDemoTransactions() : [],
      filters: {
        income: { status: 'all', categoryId: 'all', search: '' },
        expense: { status: 'all', categoryId: 'all', search: '' }
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = createInitialState(true);
        saveState(fresh);
        return fresh;
      }
      const parsed = JSON.parse(raw);
      const now = new Date();
      return {
        activeView: parsed.activeView || 'dashboard',
        selectedYear: Number.isInteger(parsed.selectedYear) ? parsed.selectedYear : now.getFullYear(),
        selectedMonth: Number.isInteger(parsed.selectedMonth) ? parsed.selectedMonth : now.getMonth(),
        categories: {
          income: Array.isArray(parsed.categories?.income) && parsed.categories.income.length
            ? parsed.categories.income
            : cloneDefaults(DEFAULT_INCOME_CATEGORIES),
          expense: Array.isArray(parsed.categories?.expense) && parsed.categories.expense.length
            ? parsed.categories.expense
            : cloneDefaults(DEFAULT_EXPENSE_CATEGORIES)
        },
        transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
        filters: {
          income: { status: 'all', categoryId: 'all', search: '' },
          expense: { status: 'all', categoryId: 'all', search: '' }
        }
      };
    } catch (err) {
      console.warn('Falha ao ler LocalStorage, iniciando estado padrão:', err);
      return createInitialState(true);
    }
  }

  function saveState(state) {
    try {
      const payload = {
        activeView: state.activeView,
        selectedYear: state.selectedYear,
        selectedMonth: state.selectedMonth,
        categories: state.categories,
        transactions: state.transactions
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.error('Erro ao salvar no LocalStorage:', err);
    }
  }

  // Formatters & Parsers
  const brlFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });

  function formatBRL(value) {
    const num = Number(value) || 0;
    return brlFormatter.format(num);
  }

  function formatCompactBRL(value) {
    const abs = Math.abs(value);
    const sign = value < 0 ? '-' : '';
    if (abs >= 1000) {
      return `${sign}R$ ${(abs / 1000).toFixed(abs % 1000 === 0 ? 0 : 1).replace('.', ',')}k`;
    }
    return `${sign}R$ ${Math.round(abs)}`;
  }

  function parseCurrencyInput(raw) {
    if (typeof raw === 'number') return raw;
    let str = String(raw || '').trim().replace(/[R$\s]/g, '');
    if (!str) return NaN;
    // If contains both dot and comma, assume Brazilian format 1.234,56
    if (str.includes(',') && str.includes('.')) {
      str = str.replace(/\./g, '').replace(',', '.');
    } else if (str.includes(',')) {
      str = str.replace(',', '.');
    }
    const parsed = parseFloat(str);
    return Number.isFinite(parsed) ? Math.round(parsed * 100) / 100 : NaN;
  }

  function formatDateBR(isoDate) {
    if (!isoDate || !isoDate.includes('-')) return '—';
    const [y, m, d] = isoDate.split('-');
    return `${d}/${m}/${y}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Store API
  let state = loadState();
  const listeners = new Set();

  function notify() {
    saveState(state);
    listeners.forEach((fn) => fn(state));
  }

  function getCategory(type, categoryId) {
    const list = state.categories[type] || [];
    return list.find((c) => c.id === categoryId) || {
      id: categoryId || 'unknown',
      name: 'Sem categoria',
      color: '#64748B'
    };
  }

  function getTransactionsForPeriod(year, month, type) {
    const prefix = `${year}-${pad2(month + 1)}-`;
    return state.transactions
      .filter((tx) => tx.date && tx.date.startsWith(prefix) && (!type || tx.type === type))
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  function getMonthSummary(year, month) {
    const txs = getTransactionsForPeriod(year, month);
    let totalIncome = 0;
    let receivedIncome = 0;
    let pendingIncome = 0;
    let totalExpense = 0;
    let paidExpense = 0;
    let pendingExpense = 0;
    let incomeCount = 0;
    let expenseCount = 0;

    const expenseByCatMap = new Map();

    for (const tx of txs) {
      const amt = Number(tx.amount) || 0;
      if (tx.type === 'income') {
        incomeCount++;
        totalIncome += amt;
        if (tx.status === 'received') receivedIncome += amt;
        else pendingIncome += amt;
      } else {
        expenseCount++;
        totalExpense += amt;
        if (tx.status === 'paid') paidExpense += amt;
        else pendingExpense += amt;

        const prev = expenseByCatMap.get(tx.categoryId) || 0;
        expenseByCatMap.set(tx.categoryId, prev + amt);
      }
    }

    const balance = totalIncome - totalExpense;
    const realizedBalance = receivedIncome - paidExpense;
    const commitmentPct = totalIncome > 0
      ? (totalExpense / totalIncome) * 100
      : (totalExpense > 0 ? 100 : 0);

    const expenseByCategory = Array.from(expenseByCatMap.entries())
      .map(([catId, amount]) => {
        const cat = getCategory('expense', catId);
        return {
          id: catId,
          name: cat.name,
          color: cat.color,
          amount,
          pct: totalExpense > 0 ? (amount / totalExpense) * 100 : 0
        };
      })
      .sort((a, b) => b.amount - a.amount);

    return {
      totalIncome,
      receivedIncome,
      pendingIncome,
      totalExpense,
      paidExpense,
      pendingExpense,
      incomeCount,
      expenseCount,
      balance,
      realizedBalance,
      commitmentPct,
      expenseByCategory
    };
  }

  function getMultiMonthSeries(endYear, endMonth, count) {
    const n = count || 6;
    const series = [];
    for (let i = n - 1; i >= 0; i--) {
      const { year, month } = shiftMonth(endYear, endMonth, -i);
      const sum = getMonthSummary(year, month);
      series.push({
        year,
        month,
        label: `${MONTH_SHORT[month]}/${String(year).slice(2)}`,
        fullLabel: `${MONTH_NAMES[month]} ${year}`,
        income: sum.totalIncome,
        expense: sum.totalExpense,
        balance: sum.balance,
        isCurrent: i === 0
      });
    }
    return series;
  }

  const Store = {
    MONTH_NAMES,
    MONTH_SHORT,
    COLOR_PALETTE,
    formatBRL,
    formatCompactBRL,
    parseCurrencyInput,
    formatDateBR,
    formatDateISO,
    escapeHtml,

    getState: () => state,

    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    setView(view) {
      state.activeView = view;
      notify();
    },

    setPeriod(year, month) {
      state.selectedYear = Number(year);
      state.selectedMonth = Number(month);
      notify();
    },

    stepMonth(delta) {
      const next = shiftMonth(state.selectedYear, state.selectedMonth, delta);
      state.selectedYear = next.year;
      state.selectedMonth = next.month;
      notify();
    },

    goToToday() {
      const now = new Date();
      state.selectedYear = now.getFullYear();
      state.selectedMonth = now.getMonth();
      notify();
    },

    setFilter(type, patch) {
      state.filters[type] = { ...state.filters[type], ...patch };
      listeners.forEach((fn) => fn(state));
    },

    getCategory,
    getTransactionsForPeriod,
    getMonthSummary,
    getMultiMonthSeries,

    addTransaction(data) {
      const tx = {
        id: uid(data.type === 'income' ? 'inc' : 'exp'),
        type: data.type,
        description: data.description.trim(),
        categoryId: data.categoryId,
        amount: Math.abs(Number(data.amount)),
        date: data.date,
        status: data.status
      };
      state.transactions.push(tx);
      // Sync selected period to the newly added item's month if desired? Keep current if same month, or switch if different.
      const parts = tx.date.split('-');
      if (parts.length === 3) {
        const y = parseInt(parts[0], 10);
        const m = parseInt(parts[1], 10) - 1;
        if (!Number.isNaN(y) && !Number.isNaN(m)) {
          state.selectedYear = y;
          state.selectedMonth = m;
        }
      }
      notify();
      return tx;
    },

    updateTransaction(id, patch) {
      const idx = state.transactions.findIndex((t) => t.id === id);
      if (idx === -1) return null;
      state.transactions[idx] = {
        ...state.transactions[idx],
        ...patch,
        description: patch.description !== undefined ? patch.description.trim() : state.transactions[idx].description,
        amount: patch.amount !== undefined ? Math.abs(Number(patch.amount)) : state.transactions[idx].amount
      };
      notify();
      return state.transactions[idx];
    },

    toggleTransactionStatus(id) {
      const tx = state.transactions.find((t) => t.id === id);
      if (!tx) return null;
      if (tx.type === 'income') {
        tx.status = tx.status === 'received' ? 'pending' : 'received';
      } else {
        tx.status = tx.status === 'paid' ? 'pending' : 'paid';
      }
      notify();
      return tx;
    },

    deleteTransaction(id) {
      state.transactions = state.transactions.filter((t) => t.id !== id);
      notify();
    },

    addCategory(type, name, color) {
      const cleanName = name.trim();
      if (!cleanName) return null;
      const list = state.categories[type];
      const chosenColor = color || COLOR_PALETTE[list.length % COLOR_PALETTE.length];
      const cat = {
        id: uid(type === 'income' ? 'cat-inc' : 'cat-exp'),
        name: cleanName,
        color: chosenColor
      };
      list.push(cat);
      notify();
      return cat;
    },

    updateCategory(type, id, name, color) {
      const list = state.categories[type];
      const cat = list.find((c) => c.id === id);
      if (!cat) return null;
      if (name && name.trim()) cat.name = name.trim();
      if (color) cat.color = color;
      notify();
      return cat;
    },

    deleteCategory(type, id) {
      const list = state.categories[type];
      if (list.length <= 1) return { ok: false, reason: 'Mantenha ao menos uma categoria.' };
      const remaining = list.filter((c) => c.id !== id);
      const fallback = remaining.find((c) => c.name.toLowerCase() === 'outros') || remaining[0];
      state.categories[type] = remaining;
      // Reassign orphaned transactions to fallback category
      state.transactions.forEach((tx) => {
        if (tx.type === type && tx.categoryId === id) {
          tx.categoryId = fallback.id;
        }
      });
      notify();
      return { ok: true, fallbackName: fallback.name };
    },

    countTransactionsByCategory(type, categoryId) {
      return state.transactions.filter((tx) => tx.type === type && tx.categoryId === categoryId).length;
    },

    clearAllTransactions() {
      state.transactions = [];
      notify();
    },

    resetToDemoData() {
      const fresh = createInitialState(true);
      state.categories = fresh.categories;
      state.transactions = fresh.transactions;
      state.selectedYear = fresh.selectedYear;
      state.selectedMonth = fresh.selectedMonth;
      notify();
    },

    exportJSON() {
      return JSON.stringify({
        app: 'Gestor Financeiro',
        version: 1,
        exportedAt: new Date().toISOString(),
        categories: state.categories,
        transactions: state.transactions
      }, null, 2);
    },

    importJSON(jsonString) {
      const data = JSON.parse(jsonString);
      if (!data || !Array.isArray(data.transactions) || !data.categories) {
        throw new Error('Formato de arquivo inválido.');
      }
      if (!Array.isArray(data.categories.income) || !Array.isArray(data.categories.expense)) {
        throw new Error('Categorias ausentes no backup.');
      }
      state.categories = data.categories;
      state.transactions = data.transactions;
      notify();
    }
  };

  global.FinStore = Store;
})(window);
