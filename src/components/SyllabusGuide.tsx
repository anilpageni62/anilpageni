import React, { useState } from 'react';
import { CONSTRUCTION_SURVEY_SYLLABUS } from '../data/syllabusData';
import { ChapterModule } from '../types/courseTypes';
import { exportChapterDeckToPptx } from '../utils/pptxExport';
import { exportChapterBookToPdf } from '../utils/pdfExport';
import {
  ChevronDown,
  ChevronUp,
  Presentation,
  BookOpen,
  FlaskConical,
  BookMarked,
  ClipboardCheck,
  FileDown,
} from 'lucide-react';

interface SyllabusGuideProps {
  chapters: ChapterModule[];
  onOpenDeck: (chapterId: string) => void;
  onOpenBook: (chapterId: string) => void;
  onOpenLab: () => void;
}

type SyllabusFilter = 'all' | 'chapters' | 'labs' | 'evaluation';

export const SyllabusGuide: React.FC<SyllabusGuideProps> = ({
  chapters,
  onOpenDeck,
  onOpenBook,
  onOpenLab,
}) => {
  const [filter, setFilter] = useState<SyllabusFilter>('all');
  const [busyExport, setBusyExport] = useState<'pptx' | 'pdf' | null>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    CONSTRUCTION_SURVEY_SYLLABUS.chapters.forEach((c) => {
      init[c.chapterNumber] = true;
    });
    return init;
  });

  const s = CONSTRUCTION_SURVEY_SYLLABUS;

  const toggleAll = (open: boolean) => {
    const next: Record<string, boolean> = {};
    s.chapters.forEach((c) => {
      next[c.chapterNumber] = open;
    });
    setExpanded(next);
  };

  return (
    <section className="space-y-8">
      {/* Official Course Header */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 space-y-6">
        <div className="space-y-2 border-b border-slate-200 pb-6">
          <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 text-xs sm:text-sm text-indigo-700 font-semibold">
            <span>{s.courseLevel}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="text-slate-600">{s.yearPart}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            {s.courseTitle}
          </h1>
          <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-600 pt-1 tabular-nums">
            <span>
              <strong className="text-slate-900">Lecture:</strong> {s.lectureHours}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>
              <strong className="text-slate-900">Tutorial:</strong> {s.tutorialHours}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>
              <strong className="text-slate-900">Practical:</strong> {s.practicalHours}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>
              <strong className="text-slate-900">Total:</strong> {s.totalHours} · {s.totalMarks} Marks
            </span>
          </div>
        </div>

        {/* Filter Segmented Control */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200 flex-wrap">
            {(
              [
                { id: 'all', label: 'Complete Syllabus' },
                { id: 'chapters', label: 'Chapters 1–9 (45 hrs)' },
                { id: 'labs', label: 'Tutorials & Labs' },
                { id: 'evaluation', label: 'Evaluation & References' },
              ] as { id: SyllabusFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {(filter === 'all' || filter === 'chapters') && (
            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => toggleAll(true)}
                className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 font-semibold text-slate-700 cursor-pointer"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={() => toggleAll(false)}
                className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 font-semibold text-slate-700 cursor-pointer"
              >
                Collapse All
              </button>
            </div>
          )}
        </div>

        {/* Objective Block */}
        {filter === 'all' && (
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-2">
            <h2 className="text-sm sm:text-base font-bold text-slate-900">Course Objective</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{s.objective}</p>
          </div>
        )}
      </div>

      {/* Chapters 1-9 Outlines */}
      {(filter === 'all' || filter === 'chapters') && (
        <div className="space-y-4">
          <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 pb-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Course Outlines (Chapters 1–9)
            </h2>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              45 Lecture Hours Total
            </span>
          </div>

          <div className="space-y-3">
            {s.chapters.map((ch, idx) => {
              const isOpen = !!expanded[ch.chapterNumber];
              const mod = chapters[idx];
              const isReady = mod?.status === 'ready';

              return (
                <div
                  key={ch.chapterNumber}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
                >
                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExpanded((prev) => ({
                          ...prev,
                          [ch.chapterNumber]: !prev[ch.chapterNumber],
                        }))
                      }
                      className="text-left flex items-center gap-3 flex-1 min-w-0 cursor-pointer"
                    >
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 tabular-nums">
                          <span className="font-bold text-indigo-700">{ch.chapterNumber}</span>
                          <span aria-hidden="true">·</span>
                          <span>{ch.hours}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              isReady ? 'text-emerald-700 font-semibold' : 'text-slate-400'
                            }
                          >
                            {isReady ? 'Interactive Content Ready' : 'Syllabus Indexed'}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                          {ch.title}
                        </h3>
                      </div>
                    </button>

                    {isReady && mod && (
                      <div className="flex items-center gap-2 shrink-0 flex-wrap">
                        <button
                          type="button"
                          onClick={() => onOpenDeck(mod.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
                        >
                          <Presentation className="w-3.5 h-3.5" />
                          <span>Slide Deck</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenBook(mod.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Textbook</span>
                        </button>
                        <button
                          type="button"
                          onClick={onOpenLab}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold cursor-pointer"
                        >
                          <FlaskConical className="w-3.5 h-3.5 text-amber-600" />
                          <span>Field Lab</span>
                        </button>
                        <button
                          type="button"
                          disabled={busyExport !== null}
                          onClick={async () => {
                            setBusyExport('pptx');
                            try {
                              await exportChapterDeckToPptx(mod);
                            } finally {
                              setBusyExport(null);
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold cursor-pointer disabled:opacity-50"
                        >
                          <FileDown className="w-3.5 h-3.5" />
                          <span>{busyExport === 'pptx' ? 'Exporting...' : 'PPTX'}</span>
                        </button>
                        <button
                          type="button"
                          disabled={busyExport !== null}
                          onClick={async () => {
                            setBusyExport('pdf');
                            try {
                              await exportChapterBookToPdf(mod);
                            } finally {
                              setBusyExport(null);
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-900 text-xs font-semibold cursor-pointer disabled:opacity-50"
                        >
                          <FileDown className="w-3.5 h-3.5" />
                          <span>{busyExport === 'pdf' ? 'Exporting...' : 'Book PDF'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-2">
                      {ch.topics.map((t) => (
                        <div key={t.code} className="text-sm text-slate-800">
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-mono text-xs font-semibold text-indigo-700 tabular-nums min-w-[2.25rem]">
                              {t.code}
                            </span>
                            <span className="font-medium">{t.title}</span>
                          </div>
                          {t.subtopics && (
                            <div className="mt-1 ml-9 space-y-1 border-l border-slate-200 pl-3">
                              {t.subtopics.map((sub) => (
                                <div
                                  key={sub.code}
                                  className="flex items-baseline gap-2 text-xs sm:text-sm text-slate-600"
                                >
                                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                                    {sub.code}
                                  </span>
                                  <span>{sub.title}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tutorials & Labs */}
      {(filter === 'all' || filter === 'labs') && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <ClipboardCheck className="w-5 h-5 text-emerald-700" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Tutorials and Practicals (1 Hr Tut + 1.5 Hrs Lab)
            </h2>
          </div>
          <ol className="space-y-4 text-sm text-slate-800">
            {s.tutorialsAndLabs.map((item, idx) => (
              <li key={item.id} className="space-y-2">
                <div className="font-semibold">
                  <span className="font-mono text-indigo-700 mr-2">{idx + 1}.</span>
                  {item.title}
                </div>
                {item.subItems && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pl-5">
                    {item.subItems.map((sub) => (
                      <div
                        key={sub.code}
                        className="p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-medium"
                      >
                        <span className="font-mono text-indigo-700 mr-1.5">{sub.code}</span>
                        <span>{sub.title}</span>
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Evaluation Scheme & Reference Books */}
      {(filter === 'all' || filter === 'evaluation') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Evaluation Scheme</h2>
              <span className="text-xs text-slate-500">Assessment: {s.assessmentScheme}</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500">
                    <th className="py-2 pr-3 font-semibold">S.N.</th>
                    <th className="py-2 pr-3 font-semibold">Chapters</th>
                    <th className="py-2 pr-3 font-semibold">Hours</th>
                    <th className="py-2 font-semibold text-right">Marks Allocation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {s.evaluationScheme.map((row) => (
                    <tr key={row.sn}>
                      <td className="py-2.5 pr-3 font-mono">{row.sn}</td>
                      <td className="py-2.5 pr-3 font-semibold">{row.chapters}</td>
                      <td className="py-2.5 pr-3">{row.hours}</td>
                      <td className="py-2.5 font-mono font-bold text-right">{row.marks}</td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-slate-200 font-bold bg-slate-50">
                    <td className="py-2.5 pr-3" colSpan={2}>
                      Total
                    </td>
                    <td className="py-2.5 pr-3 font-mono">45</td>
                    <td className="py-2.5 font-mono text-right">80</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500">
              *There will be minor deviation in the marks distribution. Questions cover all chapters in the syllabus.
            </p>
          </div>

          <div className="lg:col-span-6 rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
              <BookMarked className="w-4 h-4 text-indigo-700" />
              <h2 className="text-lg font-bold text-slate-900">Prescribed References</h2>
            </div>
            <ol className="space-y-3 text-sm text-slate-800">
              {s.references.map((ref) => (
                <li key={ref.id} className="flex items-start gap-3">
                  <span className="font-mono text-xs font-bold text-indigo-700 mt-0.5">
                    0{ref.id}.
                  </span>
                  <div>
                    <div className="font-semibold text-slate-900">{ref.title}</div>
                    <div className="text-xs text-slate-600">{ref.authors}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </section>
  );
};
