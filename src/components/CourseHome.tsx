import React from 'react';
import { ChapterModule } from '../types/courseTypes';
import { CONSTRUCTION_SURVEY_SYLLABUS } from '../data/syllabusData';
import {
  FileText,
  ArrowRight,
  Presentation,
  BookOpen,
  FlaskConical,
  Compass,
  Layers,
  CheckCircle2,
} from 'lucide-react';

interface CourseHomeProps {
  chapters: ChapterModule[];
  onOpenSyllabus: () => void;
  onOpenDeck: (chapterId: string) => void;
  onOpenBook: (chapterId: string) => void;
  onOpenLab: () => void;
}

export const CourseHome: React.FC<CourseHomeProps> = ({
  chapters,
  onOpenSyllabus,
  onOpenDeck,
  onOpenBook,
  onOpenLab,
}) => {
  const s = CONSTRUCTION_SURVEY_SYLLABUS;
  const readyCount = chapters.filter((c) => c.status === 'ready').length;

  return (
    <div className="space-y-8">
      {/* Two-Column Editorial Hero Split */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 text-xs sm:text-sm text-indigo-700 font-semibold">
                <span>{s.courseLevel}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-500">{s.yearPart}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-500">{s.totalHours}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight text-balance">
                Civil Engineering Construction Survey
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
                An interactive engineering learning portal combining classroom slide presentations, site photography, KaTeX mathematical formulations, animated sketches, SmartArt process diagrams, structured textbook chapters, and live field layout simulations.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Designed to connect civil engineering design drawings—floor plans, topographic contours, longitudinal profiles, and 3D alignments—directly to accurate physical setting out on site.
              </p>

              <div className="pt-2 flex items-center flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenDeck('ch1')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Presentation className="w-4 h-4" />
                  <span>Launch Chapter 1 Deck</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenSyllabus}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-slate-500" />
                  <span>View Official Syllabus</span>
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-500 tabular-nums">
              <span className="font-semibold text-slate-900">9 Syllabus Chapters</span>
              <span aria-hidden="true">·</span>
              <span>{readyCount} Interactive Module Live</span>
              <span aria-hidden="true">·</span>
              <span>24 Chapter 1 Slides</span>
              <span aria-hidden="true">·</span>
              <span>32 Reference Site Photos</span>
            </div>
          </div>

          {/* Right Column: Course & Chapter 1 Readiness Card */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-indigo-700 text-white flex items-center justify-center shrink-0">
                  <Compass className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    Chapter 1 Ready
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Introduction &amp; Infrastructure Foundations
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-200 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Hard vs. Soft infrastructure &amp; 5 civil engineering asset sectors</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Animated reverse-workflow sketch: Surveying vs. Setting Out</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Whole-to-Part control, diagonal checks, Cut/Fill equations &amp; error sources</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Real floor plans, topo maps, L-sections &amp; CAD 3D corridor drawings</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 grid grid-cols-3 gap-3 tabular-nums">
              <div>
                <div className="text-xs text-slate-500">Schedule</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">3-1-1.5</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Full Marks</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">{s.totalMarks} Marks</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Assessment</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">Avg of 3</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portal Navigation Guide Cards */}
      <section className="space-y-4">
        <div className="border-b border-slate-200 pb-3 flex items-baseline justify-between gap-4 flex-wrap">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Learning Workspace Modules
          </h2>
          <span className="text-xs text-slate-500">
            Open any study mode below or via the navigation bar
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={onOpenSyllabus}
            className="text-left rounded-2xl border border-slate-200 bg-white p-5 space-y-3 hover:border-indigo-300 transition-colors cursor-pointer"
          >
            <FileText className="w-5 h-5 text-indigo-600" />
            <div>
              <h3 className="font-bold text-base text-slate-900">Official Syllabus</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                All 9 chapters (45 hrs), lab reports, reference textbooks, and evaluation marks table.
              </p>
            </div>
            <div className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700">
              <span>Explore Syllabus</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenDeck('ch1')}
            className="text-left rounded-2xl border border-slate-200 bg-white p-5 space-y-3 hover:border-indigo-300 transition-colors cursor-pointer"
          >
            <Presentation className="w-5 h-5 text-indigo-600" />
            <div>
              <h3 className="font-bold text-base text-slate-900">Lecture Slide Deck</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                24 interactive slides with photos, KaTeX math, SmartArt, speaker notes, and projector dark mode.
              </p>
            </div>
            <div className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700">
              <span>Open Chapter 1 Deck</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenBook('ch1')}
            className="text-left rounded-2xl border border-slate-200 bg-white p-5 space-y-3 hover:border-emerald-300 transition-colors cursor-pointer"
          >
            <BookOpen className="w-5 h-5 text-emerald-700" />
            <div>
              <h3 className="font-bold text-base text-slate-900">Textbook Reader</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                Structured study manuscript with sticky contents, warm/clean paper tone, and printable sheets.
              </p>
            </div>
            <div className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <span>Read Chapter 1</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenLab}
            className="text-left rounded-2xl border border-slate-200 bg-white p-5 space-y-3 hover:border-amber-300 transition-colors cursor-pointer"
          >
            <FlaskConical className="w-5 h-5 text-amber-600" />
            <div>
              <h3 className="font-bold text-base text-slate-900">Field Survey Lab</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                Interactive polar stakeout calculator, Whole-to-Part animator, diagonal check, and L-section scrubber.
              </p>
            </div>
            <div className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
              <span>Launch Simulations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};
