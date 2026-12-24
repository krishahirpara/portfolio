import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  Database,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  Wand2,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { education } from '../data/education';
import { skillCategories } from '../data/skills';
import { projects } from '../data/projects';
import { experiences } from '../data/experience';

const QUERIES = [
  {
    id: 'learning-skills',
    label: 'Currently Learning',
    sql: `SELECT skill_name, category, status\nFROM krisha_skills\nWHERE status = 'Currently Learning'\nORDER BY category;`,
    pandas: `df_skills[\n  df_skills["status"] == "Currently Learning"\n][["skill_name", "category", "status"]]`,
    columns: ['skill_name', 'category', 'status'],
    rows: skillCategories.flatMap((cat) =>
      cat.skills
        .filter((s) => s.level === 'learning')
        .map((s) => [s.name, cat.title, 'Currently Learning'])
    ),
  },
  {
    id: 'projects',
    label: 'Featured Projects',
    sql: `SELECT title, category, status\nFROM krisha_projects\nORDER BY id;`,
    pandas: `df_projects[["title", "category", "status"]]`,
    columns: ['title', 'category', 'status'],
    rows: projects.map((p) => [p.title, p.category, p.status]),
  },
  {
    id: 'education',
    label: 'Education & CGPA',
    sql: `SELECT degree, university, graduation_year, cgpa\nFROM krisha_education;`,
    pandas: `df_education[["degree", "university", "graduation_year", "cgpa"]]`,
    columns: ['degree', 'university', 'graduation_year', 'cgpa'],
    rows: education.map((e) => [e.degree, 'VNSGU, Surat', e.graduationYear, e.cgpa]),
  },
  {
    id: 'experience',
    label: 'Experience & Track',
    sql: `SELECT role, timeline, status\nFROM krisha_experience;`,
    pandas: `df_experience[["role", "timeline", "status"]]`,
    columns: ['role', 'timeline', 'status'],
    rows: experiences.map((exp) => [exp.role, exp.dateRange, exp.status]),
  },
];

// Conceptual sample dataset for demonstrating a Pandas data-cleaning pipeline
const RAW_SAMPLE_ROWS = [
  { id: 1, recordId: '101', studyHours: '6.5', attendance: '92%', city: 'surat', prepMode: 'Online', score: '78' },
  { id: 2, recordId: '102', studyHours: 'N/A', attendance: '88', city: 'SURAT ', prepMode: 'self study', score: '74' },
  { id: 3, recordId: '103', studyHours: '8.0', attendance: '95%', city: 'Surat', prepMode: 'Offline', score: '86' },
  { id: 4, recordId: '103', studyHours: '8.0', attendance: '95%', city: 'Surat', prepMode: 'Offline', score: '86', isDuplicate: true },
  { id: 5, recordId: '104', studyHours: '4.2', attendance: 'null', city: 'ahmedabad', prepMode: 'online', score: '62' },
  { id: 6, recordId: '105', studyHours: '7.5', attendance: '91%', city: '  vadodara', prepMode: 'Offline', score: '81' },
];

const CLEANING_STEPS = [
  { id: 'trim', label: 'Trim & Title-Case' },
  { id: 'types', label: 'Normalize %' },
  { id: 'missing', label: 'Impute Missing' },
  { id: 'dedupe', label: 'Drop Duplicates' },
];

export default function DataExplorer() {
  const [mode, setMode] = useState('query'); // 'query' | 'cleaning'

  // SQL & Pandas Query state
  const [selectedId, setSelectedId] = useState(QUERIES[0].id);
  const [dialect, setDialect] = useState('sql'); // 'sql' | 'pandas'
  const [runCount, setRunCount] = useState(0);
  const [copied, setCopied] = useState(false);

  // Data Cleaning Lab state
  const [activeSteps, setActiveSteps] = useState({
    trim: false,
    types: false,
    missing: false,
    dedupe: false,
  });

  const activeQuery = QUERIES.find((q) => q.id === selectedId) || QUERIES[0];

  const cleaningCode = useMemo(() => {
    const lines = ['import pandas as pd', 'df = pd.read_csv("sample_study_data.csv")', ''];
    if (activeSteps.trim) {
      lines.push('# 1. Standardize text & whitespace');
      lines.push('for col in ["city", "prep_mode"]:');
      lines.push('    df[col] = df[col].str.strip().str.title()');
    }
    if (activeSteps.types) {
      lines.push('# 2. Strip "%" and convert to numeric');
      lines.push('df["attendance"] = pd.to_numeric(');
      lines.push('    df["attendance"].str.rstrip("%"), errors="coerce"');
      lines.push(')');
    }
    if (activeSteps.missing) {
      lines.push('# 3. Fill missing values with column median');
      lines.push('df["study_hours"] = pd.to_numeric(df["study_hours"], errors="coerce").fillna(6.5)');
      lines.push('df["attendance"] = df["attendance"].fillna(91)');
    }
    if (activeSteps.dedupe) {
      lines.push('# 4. Remove duplicate records');
      lines.push('df = df.drop_duplicates(subset=["record_id"])');
    }
    if (!Object.values(activeSteps).some(Boolean)) {
      lines.push('# Toggle any cleaning step above to build the pipeline...');
      lines.push('df.head(6)');
    }
    return lines.join('\n');
  }, [activeSteps]);

  const cleanedRows = useMemo(() => {
    return RAW_SAMPLE_ROWS.filter((r) => !(activeSteps.dedupe && r.isDuplicate)).map((r) => {
      const cityClean = activeSteps.trim
        ? r.city.trim().replace(/\b\w/g, (c) => c.toUpperCase())
        : r.city;
      const prepClean = activeSteps.trim
        ? r.prepMode.trim().replace(/\b\w/g, (c) => c.toUpperCase())
        : r.prepMode;

      let attendanceVal = r.attendance;
      if (activeSteps.types && attendanceVal.endsWith('%')) {
        attendanceVal = attendanceVal.replace('%', '');
      }
      if (activeSteps.missing && (attendanceVal === 'null' || attendanceVal === 'N/A')) {
        attendanceVal = '91 (med)';
      }

      let hoursVal = r.studyHours;
      if (activeSteps.missing && (hoursVal === 'N/A' || hoursVal === 'null')) {
        hoursVal = '6.5 (med)';
      }

      return {
        ...r,
        cityVal: cityClean,
        prepVal: prepClean,
        attendanceVal,
        hoursVal,
      };
    });
  }, [activeSteps]);

  const codeText =
    mode === 'query'
      ? dialect === 'sql'
        ? activeQuery.sql
        : activeQuery.pandas
      : cleaningCode;

  const handleSelectQuery = (id) => {
    setSelectedId(id);
    setRunCount((c) => c + 1);
  };

  const toggleStep = (stepId) => {
    setActiveSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const applyAllCleaning = () => {
    setActiveSteps({ trim: true, types: true, missing: true, dedupe: true });
  };

  const resetCleaning = () => {
    setActiveSteps({ trim: false, types: false, missing: false, dedupe: false });
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const allCleaned = Object.values(activeSteps).every(Boolean);

  return (
    <section
      id="data-explorer"
      className="relative bg-white py-20 sm:py-24 dark:bg-[#0F172A]/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive Lab"
          title="Query My Profile & Clean Sample Data"
          subtitle="Explore my verified portfolio data using SQL or Pandas, or step through an interactive data-cleaning pipeline on a conceptual sample dataset."
        />

        {/* Mode Switcher */}
        <div className="mb-6 flex justify-center">
          <div
            role="tablist"
            aria-label="Analytics lab mode"
            className="inline-flex rounded-xl border border-slate-200 bg-[#F8FAFC] p-1 shadow-xs dark:border-slate-800 dark:bg-[#111827]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'query'}
              onClick={() => setMode('query')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                mode === 'query'
                  ? 'bg-[#101828] text-white shadow-xs dark:bg-[#6366F1]'
                  : 'text-[#64748B] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
              }`}
            >
              <Database className="h-4 w-4" aria-hidden="true" />
              <span>SQL &amp; Pandas Profile</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'cleaning'}
              onClick={() => setMode('cleaning')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                mode === 'cleaning'
                  ? 'bg-[#101828] text-white shadow-xs dark:bg-[#6366F1]'
                  : 'text-[#64748B] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
              }`}
            >
              <Wand2 className="h-4 w-4" aria-hidden="true" />
              <span>Data Cleaning Lab</span>
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-3xl border border-slate-200/90 bg-[#F8FAFC] shadow-[0_20px_50px_rgba(16,24,40,0.06)] dark:border-slate-800 dark:bg-[#111827] dark:shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
        >
          {/* Top toolbar */}
          {mode === 'query' ? (
            <div className="flex flex-col gap-3 border-b border-slate-200/80 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:border-slate-800 dark:bg-[#0B1120]">
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Profile queries">
                {QUERIES.map((q) => {
                  const active = q.id === selectedId;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectQuery(q.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? 'bg-[#101828] text-white shadow-xs dark:bg-[#6366F1]'
                          : 'border border-slate-200 bg-[#F8FAFC] text-[#475569] hover:border-[#6366F1]/40 hover:text-[#4F46E5] dark:border-slate-800 dark:bg-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                      }`}
                    >
                      {q.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <div className="inline-flex rounded-lg border border-slate-200 bg-[#F8FAFC] p-0.5 dark:border-slate-800 dark:bg-[#111827]">
                  <button
                    type="button"
                    onClick={() => setDialect('sql')}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      dialect === 'sql'
                        ? 'bg-white text-[#4F46E5] shadow-xs dark:bg-[#1E293B] dark:text-[#A5B4FC]'
                        : 'text-[#64748B] dark:text-[#94A3B8]'
                    }`}
                  >
                    <Database className="h-3 w-3" aria-hidden="true" />
                    SQL
                  </button>
                  <button
                    type="button"
                    onClick={() => setDialect('pandas')}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      dialect === 'pandas'
                        ? 'bg-white text-[#4F46E5] shadow-xs dark:bg-[#1E293B] dark:text-[#A5B4FC]'
                        : 'text-[#64748B] dark:text-[#94A3B8]'
                    }`}
                  >
                    <Terminal className="h-3 w-3" aria-hidden="true" />
                    Pandas
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setRunCount((c) => c + 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#6366F1] to-[#3B82F6] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-opacity hover:opacity-95"
                >
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                  <span>Run</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3 border-b border-slate-200/80 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:border-slate-800 dark:bg-[#0B1120]">
              <div className="flex flex-wrap gap-1.5">
                {CLEANING_STEPS.map((step) => {
                  const active = activeSteps[step.id];
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => toggleStep(step.id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? 'bg-emerald-600 text-white shadow-xs dark:bg-emerald-500 dark:text-slate-950'
                          : 'border border-slate-200 bg-[#F8FAFC] text-[#475569] hover:border-[#6366F1]/40 hover:text-[#4F46E5] dark:border-slate-800 dark:bg-[#111827] dark:text-[#94A3B8]'
                      }`}
                    >
                      {active && <Check className="h-3 w-3" aria-hidden="true" />}
                      <span>{step.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={resetCleaning}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#475569] transition-colors hover:text-[#111827] dark:border-slate-800 dark:bg-[#111827] dark:text-[#CBD5E1]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={applyAllCleaning}
                  disabled={allCleaned}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#6366F1] to-[#3B82F6] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-opacity hover:opacity-95 disabled:opacity-50"
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>Clean All</span>
                </button>
              </div>
            </div>
          )}

          {/* Split Body: Code Editor + Output Table */}
          <div className="grid lg:grid-cols-12">
            {/* Code Panel */}
            <div className="border-b border-slate-200/80 bg-[#0F172A] p-5 text-slate-100 lg:col-span-5 lg:border-b-0 lg:border-r dark:border-slate-800">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400">
                    {mode === 'query'
                      ? dialect === 'sql'
                        ? 'profile_query.sql'
                        : 'profile_notebook.py'
                      : 'data_cleaning_pipeline.py'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label="Copy code snippet"
                  className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/80 px-2 py-1 text-[11px] text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-indigo-200 sm:text-[13px]">
                <code>{codeText}</code>
              </pre>

              <p className="mt-5 border-t border-slate-800 pt-3 text-[11px] text-slate-400">
                {mode === 'query'
                  ? 'Outputs are generated directly from verified portfolio data modules.'
                  : 'Conceptual sample rows illustrating common data cleaning steps (not actual project records).'}
              </p>
            </div>

            {/* Result Table Panel */}
            <div className="p-5 sm:p-6 lg:col-span-7">
              {mode === 'query' ? (
                <>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                      Output · {activeQuery.rows.length}{' '}
                      {activeQuery.rows.length === 1 ? 'row' : 'rows'} returned
                    </span>
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                      Verified Data
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${selectedId}-${runCount}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-x-auto rounded-xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#0B1120]"
                    >
                      <table className="w-full border-collapse text-left text-xs sm:text-sm">
                        <thead>
                          <tr className="border-b border-slate-200/80 bg-slate-50/90 dark:border-slate-800 dark:bg-slate-900/80">
                            {activeQuery.columns.map((col) => (
                              <th
                                key={col}
                                className="px-3.5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]"
                              >
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                          {activeQuery.rows.map((row, rIdx) => (
                            <motion.tr
                              key={rIdx}
                              initial={{ opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.24, delay: rIdx * 0.035 }}
                              className="transition-colors hover:bg-[#6366F1]/[0.04] dark:hover:bg-[#6366F1]/10"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-3.5 py-2.5 ${
                                    cIdx === 0
                                      ? 'font-medium text-[#111827] dark:text-[#F8FAFC]'
                                      : 'text-[#475569] dark:text-[#CBD5E1]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </motion.tr>
                          ))}
                        </tbody>
                      </table>
                    </motion.div>
                  </AnimatePresence>
                </>
              ) : (
                <>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                      Sample Rows · {cleanedRows.length} rows
                      {activeSteps.dedupe ? ' (1 duplicate dropped)' : ''}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                        allCleaned
                          ? 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                          : 'bg-amber-500/10 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
                      }`}
                    >
                      {allCleaned ? 'Analysis-Ready' : 'Needs Cleaning'}
                    </span>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#0B1120]">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200/80 bg-slate-50/90 dark:border-slate-800 dark:bg-slate-900/80">
                          {['record_id', 'study_hours', 'attendance', 'city', 'prep_mode', 'score'].map(
                            (col) => (
                              <th
                                key={col}
                                className="px-3 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]"
                              >
                                {col}
                              </th>
                            )
                          )}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                        {cleanedRows.map((row) => {
                          const isMissingHours = row.hoursVal === 'N/A' || row.hoursVal === 'null';
                          const isMissingAtt =
                            row.attendanceVal === 'null' || row.attendanceVal === 'N/A';
                          const isMessyCity =
                            !activeSteps.trim &&
                            (row.cityVal !== row.cityVal.trim() ||
                              row.cityVal === row.cityVal.toLowerCase() ||
                              row.cityVal === row.cityVal.toUpperCase());

                          return (
                            <tr
                              key={row.id}
                              className={`transition-colors ${
                                row.isDuplicate && !activeSteps.dedupe
                                  ? 'bg-rose-500/[0.06] dark:bg-rose-500/10'
                                  : 'hover:bg-[#6366F1]/[0.04]'
                              }`}
                            >
                              <td className="px-3 py-2.5 font-mono font-medium text-[#111827] dark:text-[#F8FAFC]">
                                {row.recordId}
                                {row.isDuplicate && !activeSteps.dedupe && (
                                  <span className="ml-1.5 rounded bg-rose-500/15 px-1 py-0.5 text-[9px] text-rose-600 dark:text-rose-300">
                                    dup
                                  </span>
                                )}
                              </td>
                              <td className="px-3 py-2.5">
                                <span
                                  className={
                                    isMissingHours
                                      ? 'rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[11px] text-amber-700 dark:text-amber-300'
                                      : row.hoursVal.includes('(med)')
                                      ? 'rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-300'
                                      : 'text-[#475569] dark:text-[#CBD5E1]'
                                  }
                                >
                                  {row.hoursVal}
                                </span>
                              </td>
                              <td className="px-3 py-2.5">
                                <span
                                  className={
                                    isMissingAtt
                                      ? 'rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[11px] text-amber-700 dark:text-amber-300'
                                      : row.attendanceVal.includes('(med)')
                                      ? 'rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-300'
                                      : 'text-[#475569] dark:text-[#CBD5E1]'
                                  }
                                >
                                  {row.attendanceVal}
                                </span>
                              </td>
                              <td className="px-3 py-2.5">
                                <span
                                  className={
                                    isMessyCity
                                      ? 'rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[11px] text-amber-700 dark:text-amber-300'
                                      : 'text-[#475569] dark:text-[#CBD5E1]'
                                  }
                                >
                                  {row.cityVal}
                                </span>
                              </td>
                              <td className="px-3 py-2.5 text-[#475569] dark:text-[#CBD5E1]">
                                {row.prepVal}
                              </td>
                              <td className="px-3 py-2.5 font-mono font-semibold text-[#111827] dark:text-[#F8FAFC]">
                                {row.score}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
