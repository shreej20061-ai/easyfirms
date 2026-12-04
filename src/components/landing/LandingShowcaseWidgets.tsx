import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileSpreadsheet,
  FolderLock,
  Lock,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

type HeroTab = 'tasks' | 'todo' | 'timers';
type CategoryFilter = 'All' | 'GST' | 'Income Tax' | 'MCA' | 'Other';

interface HeroTaskRow {
  id: string;
  client: string;
  task: string;
  category: Exclude<CategoryFilter, 'All'>;
  due: string;
  assignee: string;
  bucket: 'week' | 'later' | 'overdue';
  status: 'Ready' | 'In Review' | 'Overdue';
}

const HERO_TASKS: HeroTaskRow[] = [
  {
    id: 't1',
    client: 'Apex Textiles Pvt Ltd',
    task: 'GSTR-1 Monthly Return',
    category: 'GST',
    due: '11th',
    assignee: 'Priya S.',
    bucket: 'week',
    status: 'Ready',
  },
  {
    id: 't2',
    client: 'Deshmukh Agro Traders',
    task: 'GSTR-1 IFF (QRMP)',
    category: 'GST',
    due: '13th',
    assignee: 'Rohan K.',
    bucket: 'week',
    status: 'In Review',
  },
  {
    id: 't3',
    client: 'Sterling Logistics LLP',
    task: 'Form 26Q Quarterly TDS',
    category: 'Income Tax',
    due: '31st',
    assignee: 'CA Shree J',
    bucket: 'later',
    status: 'Ready',
  },
  {
    id: 't4',
    client: 'Horizon Infra Ventures',
    task: 'Form AOC-4 Annual Filing',
    category: 'MCA',
    due: 'Overdue 2d',
    assignee: 'Neha M.',
    bucket: 'overdue',
    status: 'Overdue',
  },
  {
    id: 't5',
    client: 'Kaveri Precision Castings',
    task: 'Advance Tax Sec 211 Note',
    category: 'Income Tax',
    due: '15th',
    assignee: 'Priya S.',
    bucket: 'week',
    status: 'In Review',
  },
  {
    id: 't6',
    client: 'Navkar Pharma Exports',
    task: 'LUT Renewal FY Notice',
    category: 'Other',
    due: '28th',
    assignee: 'Rohan K.',
    bucket: 'later',
    status: 'Ready',
  },
];

const HERO_TODOS = [
  { id: 'td1', title: 'Collect signed MGT-7 balance sheet from Sterling LLP', owner: 'CA Shree J', done: false, tag: 'MCA' },
  { id: 'td2', title: 'Verify 2B ITC mismatch for Apex Textiles before GSTR-3B', owner: 'Priya S.', done: true, tag: 'GST' },
  { id: 'td3', title: 'Dispatch DSC Class-3 renewal reminder for 4 directors', owner: 'Neha M.', done: false, tag: 'Vault' },
  { id: 'td4', title: 'Approve challan 281 batch for Q3 non-salary TDS', owner: 'CA Shree J', done: true, tag: 'TDS' },
];

const HERO_TIMERS = [
  { id: 'tm1', staff: 'Priya Sharma', client: 'Apex Textiles Pvt Ltd', task: 'GSTR-2B Reconciliation', duration: '01:42:18', active: true },
  { id: 'tm2', staff: 'Rohan Kulkarni', client: 'Deshmukh Agro Traders', task: 'QRMP IFF Working', duration: '00:54:10', active: true },
  { id: 'tm3', staff: 'Neha Mehta', client: 'Horizon Infra Ventures', task: 'MCA AOC-4 XBRL', duration: '02:15:00', active: false },
];

export function HeroDashboardPreview() {
  const [activeTab, setActiveTab] = useState<HeroTab>('tasks');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [todos, setTodos] = useState(HERO_TODOS);
  const reduced = useReducedMotion();

  const filteredTasks = useMemo(() => {
    if (category === 'All') return HERO_TASKS;
    return HERO_TASKS.filter((t) => t.category === category);
  }, [category]);

  const kpiCounts = useMemo(() => {
    const mult = category === 'All' ? 14 : category === 'GST' ? 6 : category === 'Income Tax' ? 4 : category === 'MCA' ? 2 : 1;
    const dueWeek = filteredTasks.filter((t) => t.bucket === 'week').length * mult + (category === 'All' ? 6 : 2);
    const dueLater = filteredTasks.filter((t) => t.bucket === 'later').length * mult + (category === 'All' ? 38 : 9);
    const overdue = filteredTasks.filter((t) => t.bucket === 'overdue').length * (category === 'All' ? 3 : 1);
    const openTotal = dueWeek + dueLater + overdue;
    return { dueWeek, dueLater, overdue, openTotal };
  }, [category, filteredTasks]);

  const toggleTodo = (id: string) => {
    setTodos((prev) => prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl shadow-indigo-950/[0.06] dark:shadow-black/40 overflow-hidden">
      {/* Browser Top Chrome */}
      <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>
        <div className="flex-1 max-w-[260px] mx-auto px-3 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400 text-center truncate">
          app.easyfirms.in/pms/dashboard
        </div>
        <span className="text-[11px] font-medium text-teal-700 dark:text-teal-400 whitespace-nowrap shrink-0">
          Live Preview
        </span>
      </div>

      {/* Workspace Sub-header & View Switcher */}
      <div className="px-4 sm:px-5 pt-4 pb-3 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-slate-900 dark:text-white">Shree AMS &amp; Associates</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">FY 2025-26 · Multi-Branch Compliance Desk</div>
        </div>
        <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700">
          {(
            [
              { id: 'tasks', label: 'Tasks' },
              { id: 'todo', label: 'Todo' },
              { id: 'timers', label: 'Time Logs' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-indigo-800 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5">
        <AnimatePresence mode="wait">
          {activeTab === 'tasks' && (
            <motion.div
              key="tasks"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
            >
              {/* Category Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-3">
                {(['All', 'GST', 'Income Tax', 'MCA', 'Other'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      category === cat
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-900 dark:text-indigo-200 font-semibold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* 4 KPI Summary Tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
                <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Due this week</div>
                  <div className="font-mono-tabular text-xl font-bold text-indigo-800 dark:text-indigo-300 mt-0.5">
                    {kpiCounts.dueWeek}
                  </div>
                </div>
                <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Due after 7d</div>
                  <div className="font-mono-tabular text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                    {kpiCounts.dueLater}
                  </div>
                </div>
                <div className="p-3 rounded-xl border border-rose-200/80 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/20">
                  <div className="text-[11px] text-rose-700 dark:text-rose-300">Overdue</div>
                  <div className="font-mono-tabular text-xl font-bold text-rose-700 dark:text-rose-400 mt-0.5">
                    {kpiCounts.overdue}
                  </div>
                </div>
                <div className="p-3 rounded-xl border border-teal-200/80 dark:border-teal-900/50 bg-teal-50/60 dark:bg-teal-950/25">
                  <div className="text-[11px] text-teal-800 dark:text-teal-300">Open total</div>
                  <div className="font-mono-tabular text-xl font-bold text-teal-700 dark:text-teal-300 mt-0.5">
                    {kpiCounts.openTotal}
                  </div>
                </div>
              </div>

              {/* Compact Queue Rows */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
                {filteredTasks.slice(0, 4).map((row) => (
                  <div
                    key={row.id}
                    className="px-3.5 py-2.5 flex items-center justify-between gap-3 bg-white dark:bg-slate-900 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        {row.client}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {row.task} · <span className="text-slate-600 dark:text-slate-300">{row.assignee}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0 flex items-center gap-3">
                      <div>
                        <div className="font-mono-tabular text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                          {row.due}
                        </div>
                        <div
                          className={`text-[10px] font-semibold ${
                            row.status === 'Overdue'
                              ? 'text-rose-600 dark:text-rose-400'
                              : row.status === 'In Review'
                                ? 'text-amber-700 dark:text-amber-400'
                                : 'text-teal-700 dark:text-teal-400'
                          }`}
                        >
                          {row.status}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'todo' && (
            <motion.div
              key="todo"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="space-y-2.5"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                <span>Partner Action Checklist · Today</span>
                <span className="font-mono-tabular font-semibold text-teal-700 dark:text-teal-400">
                  {todos.filter((t) => t.done).length}/{todos.length} Done
                </span>
              </div>
              {todos.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleTodo(item.id)}
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 hover:border-indigo-300 dark:hover:border-indigo-700 flex items-start gap-3 text-left transition-colors"
                >
                  <span
                    className={`w-4 h-4 mt-0.5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                      item.done
                        ? 'bg-teal-600 border-teal-600 text-white'
                        : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900'
                    }`}
                  >
                    {item.done && <Check className="w-3 h-3" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-xs font-medium ${
                        item.done
                          ? 'line-through text-slate-400 dark:text-slate-500'
                          : 'text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {item.owner} · {item.tag}
                    </div>
                  </div>
                </button>
              ))}
            </motion.div>
          )}

          {activeTab === 'timers' && (
            <motion.div
              key="timers"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="space-y-2.5"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                <span>Live Billable Practice Timers</span>
                <span className="font-mono-tabular font-semibold text-indigo-800 dark:text-indigo-300">
                  2 Active Sessions
                </span>
              </div>
              {HERO_TIMERS.map((timer) => (
                <div
                  key={timer.id}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                      {timer.staff} · {timer.client}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {timer.task}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono-tabular text-xs font-bold text-indigo-800 dark:text-indigo-300">
                      {timer.duration}
                    </div>
                    <div
                      className={`text-[10px] font-semibold ${
                        timer.active ? 'text-teal-700 dark:text-teal-400' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {timer.active ? 'Running' : 'Logged'}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Callout Strip */}
      <div className="px-4 sm:px-5 py-3 bg-indigo-950 text-white flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-indigo-100">
          <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
          <span>Every partner&apos;s workload &amp; filing risk on one screen</span>
        </div>
        <Link
          to="/register"
          className="text-xs font-semibold text-teal-300 hover:text-teal-200 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          Try Free <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

export function TaskQueueCapabilityPreview() {
  const [filter, setFilter] = useState<'All' | 'Monthly' | 'QRMP' | 'Audit'>('All');
  const rows = [
    { client: 'Apex Textiles Pvt Ltd', work: 'GSTR-1 & GSTR-3B', freq: 'Monthly', due: '11 & 20', staff: 'Priya S.', state: 'Working Ready' },
    { client: 'Deshmukh Agro Traders', work: 'IFF + PMT-06 Challan', freq: 'QRMP', due: '13 & 25', staff: 'Rohan K.', state: 'Due in 2d' },
    { client: 'Kaveri Agro Exports', work: 'Form 3CB Tax Audit', freq: 'Audit', due: '30 Sep', staff: 'CA Shree J', state: 'Checklist 85%' },
    { client: 'Sterling Logistics LLP', work: 'CMP-08 Composition', freq: 'QRMP', due: '18th', staff: 'Neha M.', state: 'Filed' },
  ];
  const visible = filter === 'All' ? rows : rows.filter((r) => r.freq === filter);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg shadow-slate-900/[0.04] overflow-hidden">
      <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
          app.easyfirms.in/pms/tasks
        </span>
        <span className="text-[11px] font-semibold text-indigo-800 dark:text-indigo-300">
          Auto-Recurring Engine
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            {(['All', 'Monthly', 'QRMP', 'Audit'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab
                    ? 'bg-white dark:bg-slate-900 text-indigo-800 dark:text-indigo-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <span className="text-[11px] font-mono-tabular text-teal-700 dark:text-teal-400 font-semibold">
            Duplicate Guard ON
          </span>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          {visible.map((r) => (
            <div key={r.client} className="p-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">{r.client}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {r.work} · {r.freq} · {r.staff}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-mono-tabular text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                  Due {r.due}
                </div>
                <div className="text-[10px] font-semibold text-teal-700 dark:text-teal-400">{r.state}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ClientVaultCapabilityPreview() {
  const [query, setQuery] = useState('');
  const [revealId, setRevealId] = useState<string | null>(null);

  const clients = [
    { id: 'c1', fileNo: 'F-104', name: 'Apex Textiles Pvt Ltd', pan: 'AABCA4812F', gstin: '27AABCA4812F1Z5', portalUser: 'apex_gst27', secret: 'Tx#9482!Ap' },
    { id: 'c2', fileNo: 'F-118', name: 'Deshmukh Agro Traders', pan: 'ADMPD9120K', gstin: '27ADMPD9120K1Z2', portalUser: 'deshmukh_agro', secret: 'Ag*7721@Dm' },
    { id: 'c3', fileNo: 'F-132', name: 'Sterling Logistics LLP', pan: 'AACFS3301L', gstin: '24AACFS3301L1Z9', portalUser: 'sterling_llp', secret: 'St$5190#Lg' },
  ];

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return clients;
    return clients.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.pan.toLowerCase().includes(q) ||
        c.fileNo.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg shadow-slate-900/[0.04] overflow-hidden">
      <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
          app.easyfirms.in/pms/clients
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 dark:text-teal-400">
          <Lock className="w-3 h-3" /> AES-256 Vault
        </span>
      </div>
      <div className="p-4 sm:p-5 space-y-3">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search client name, PAN, or File No..."
            aria-label="Search sample clients"
            className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-700"
          />
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          {matches.map((c) => {
            const shown = revealId === c.id;
            return (
              <div key={c.id} className="p-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                    {c.fileNo} · {c.name}
                  </div>
                  <div className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    PAN {c.pan} · User: {c.portalUser}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setRevealId(shown ? null : c.id)}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px] font-mono-tabular font-semibold text-indigo-800 dark:text-indigo-300 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  {shown ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                  {shown ? c.secret : '••••••••'}
                </button>
              </div>
            );
          })}
          {matches.length === 0 && (
            <div className="p-4 text-center text-xs text-slate-500 dark:text-slate-400">
              No matching client record for &ldquo;{query}&rdquo;
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function TeamWorkloadCapabilityPreview() {
  const members = [
    { name: 'CA Shree J', role: 'Managing Partner', active: 14, capacity: 72, hours: '38.5h' },
    { name: 'Priya Sharma', role: 'Senior Tax Manager', active: 22, capacity: 88, hours: '42.0h' },
    { name: 'Rohan Kulkarni', role: 'Article Assistant', active: 16, capacity: 64, hours: '34.5h' },
  ];

  const feed = [
    { time: '10:42 AM', text: 'Priya S. marked GSTR-1 Ready for Apex Textiles' },
    { time: '10:15 AM', text: 'Rohan K. uploaded ITR-6 computation PDF to Vault' },
    { time: '09:30 AM', text: 'CA Shree J approved Q3 TDS challan batch (₹1.48L)' },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg shadow-slate-900/[0.04] overflow-hidden">
      <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
          app.easyfirms.in/pms/team
        </span>
        <span className="text-[11px] font-semibold text-indigo-800 dark:text-indigo-300">
          RBAC &amp; Activity Log
        </span>
      </div>
      <div className="p-4 sm:p-5 space-y-4">
        <div className="space-y-3">
          {members.map((m) => (
            <div key={m.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-slate-900 dark:text-white">{m.name}</span>
                  <span className="text-slate-500 dark:text-slate-400"> · {m.role}</span>
                </div>
                <span className="font-mono-tabular text-[11px] font-semibold text-indigo-800 dark:text-indigo-300">
                  {m.active} tasks · {m.hours}
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-700 to-teal-500"
                  style={{ width: `${m.capacity}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            Live Firm Audit Feed
          </div>
          {feed.map((item) => (
            <div key={item.time} className="flex items-baseline gap-2.5 text-[11px]">
              <span className="font-mono-tabular text-slate-400 shrink-0">{item.time}</span>
              <span className="text-slate-700 dark:text-slate-300 truncate">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PillarVectorDiagram({ kind }: { kind: 'security' | 'accuracy' | 'practical' | 'fast' }) {
  if (kind === 'security') {
    return (
      <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800/60 flex items-center justify-center text-indigo-800 dark:text-indigo-300">
        <ShieldCheck className="w-5 h-5" />
      </div>
    );
  }
  if (kind === 'accuracy') {
    return (
      <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-800/60 flex items-center justify-center text-teal-700 dark:text-teal-300">
        <Calendar className="w-5 h-5" />
      </div>
    );
  }
  if (kind === 'practical') {
    return (
      <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800/60 flex items-center justify-center text-indigo-800 dark:text-indigo-300">
        <FolderLock className="w-5 h-5" />
      </div>
    );
  }
  return (
    <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-800/60 flex items-center justify-center text-teal-700 dark:text-teal-300">
      <Clock className="w-5 h-5" />
    </div>
  );
}

export function TrustedFirmMonogram({ code, name, city }: { code: string; name: string; city: string }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3.5 flex items-center gap-3">
      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-800 to-teal-600 text-white font-display text-xs font-bold flex items-center justify-center shrink-0">
        {code}
      </div>
      <div className="min-w-0">
        <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">{name}</div>
        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{city}</div>
      </div>
    </div>
  );
}

export { FileSpreadsheet, Users };
