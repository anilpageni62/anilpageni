import React, { useState, useEffect, useCallback } from 'react';
import { COURSE_MODULES } from './data/chapter1Data';
import { CourseHome } from './components/CourseHome';
import { SyllabusGuide } from './components/SyllabusGuide';
import { PresentationViewer } from './components/PresentationViewer';
import { BookChapterViewer } from './components/BookChapterViewer';
import { FieldLabSimulations, LabTab } from './components/FieldLabSimulations';
import { exportChapterDeckToPptx } from './utils/pptxExport';
import { exportChapterBookToPdf } from './utils/pdfExport';
import { Presentation, BookOpen, ArrowLeft, FileDown } from 'lucide-react';

type NavTab = 'home' | 'syllabus' | 'deck' | 'book' | 'lab';

function parseHashRoute(): {
  tab: NavTab;
  chapterId: string;
  openDirectly: boolean;
  slideIndex: number;
} {
  if (typeof window === 'undefined') {
    return { tab: 'home', chapterId: 'ch1', openDirectly: true, slideIndex: 0 };
  }
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw || raw === 'home') {
    return { tab: 'home', chapterId: 'ch1', openDirectly: true, slideIndex: 0 };
  }
  const parts = raw.split('/');
  const head = parts[0] as NavTab;
  if (head === 'syllabus' || head === 'lab') {
    return { tab: head, chapterId: 'ch1', openDirectly: true, slideIndex: 0 };
  }
  if (head === 'deck' || head === 'book') {
    const chId = parts[1] || 'ch1';
    const slideMatch = parts[2]?.match(/^slide-(\d+)$/);
    const slideIdx = slideMatch ? Math.max(0, Number(slideMatch[1]) - 1) : 0;
    return {
      tab: head,
      chapterId: chId,
      openDirectly: parts.length >= 2,
      slideIndex: slideIdx,
    };
  }
  return { tab: 'home', chapterId: 'ch1', openDirectly: true, slideIndex: 0 };
}

export default function App() {
  const initial = parseHashRoute();
  const [activeNav, setActiveNav] = useState<NavTab>(initial.tab);
  const [selectedChapterId, setSelectedChapterId] = useState<string>(initial.chapterId);
  const [isViewingChapter, setIsViewingChapter] = useState<boolean>(initial.openDirectly);
  const [slideIndex, setSlideIndex] = useState<number>(initial.slideIndex);
  const [labPreset, setLabPreset] = useState<LabTab>('setting-out');

  const activeChapter =
    COURSE_MODULES.find((c) => c.id === selectedChapterId) || COURSE_MODULES[0];

  const syncHash = useCallback(
    (tab: NavTab, chapterId: string, openDirectly: boolean, sIdx: number) => {
      if (typeof window === 'undefined') return;
      let nextHash = `#/${tab}`;
      if ((tab === 'deck' || tab === 'book') && openDirectly) {
        nextHash = tab === 'deck' ? `#/deck/${chapterId}/slide-${sIdx + 1}` : `#/book/${chapterId}`;
      }
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
    },
    []
  );

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setActiveNav(parsed.tab);
      setSelectedChapterId(parsed.chapterId);
      setIsViewingChapter(parsed.openDirectly);
      setSlideIndex(parsed.slideIndex);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (tab: NavTab, chapterId?: string, openDirectly = false) => {
    const targetCh = chapterId || selectedChapterId || 'ch1';
    setActiveNav(tab);
    if (chapterId) setSelectedChapterId(chapterId);
    setIsViewingChapter(openDirectly);
    if (tab !== 'deck') setSlideIndex(0);
    syncHash(tab, targetCh, openDirectly, tab === 'deck' ? 0 : slideIndex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks: { id: NavTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'syllabus', label: 'Syllabus' },
    { id: 'deck', label: 'Deck' },
    { id: 'book', label: 'Book' },
    { id: 'lab', label: 'Field Lab' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Three-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 hover:text-indigo-700 transition-colors whitespace-nowrap shrink-0"
          >
            Construction Survey
          </a>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {navLinks.map((link) => {
              const isActive = activeNav === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigateTo(link.id, 'ch1', link.id === 'deck' || link.id === 'book')}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-indigo-700 border-indigo-600 font-semibold'
                      : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('deck', 'ch1', true)}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start Chapter 1
            </button>
          </div>
        </div>

        {/* Compact Mobile Sub-Nav (single row, only on mobile screens) */}
        <div className="flex md:hidden items-center gap-1 px-4 pb-2.5 overflow-x-auto">
          {navLinks.map((link) => {
            const isActive = activeNav === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => navigateTo(link.id, 'ch1', link.id === 'deck' || link.id === 'book')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'bg-indigo-600 text-white' : 'text-slate-600 bg-slate-100'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {activeNav === 'home' && (
          <CourseHome
            chapters={COURSE_MODULES}
            onOpenSyllabus={() => navigateTo('syllabus')}
            onOpenDeck={(id) => navigateTo('deck', id, true)}
            onOpenBook={(id) => navigateTo('book', id, true)}
            onOpenLab={() => navigateTo('lab')}
          />
        )}

        {activeNav === 'syllabus' && (
          <SyllabusGuide
            chapters={COURSE_MODULES}
            onOpenDeck={(id) => navigateTo('deck', id, true)}
            onOpenBook={(id) => navigateTo('book', id, true)}
            onOpenLab={() => navigateTo('lab')}
          />
        )}

        {(activeNav === 'deck' || activeNav === 'book') && !isViewingChapter && (
          <ChapterDirectory
            mode={activeNav}
            onOpenChapter={(id) => {
              navigateTo(activeNav, id, true);
            }}
          />
        )}

        {activeNav === 'deck' && isViewingChapter && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3 flex-wrap pb-2 border-b border-slate-200 print:hidden">
              <button
                type="button"
                onClick={() => navigateTo('deck', selectedChapterId, false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Chapters</span>
              </button>
              <span className="text-xs sm:text-sm font-semibold text-slate-700 truncate">
                {activeChapter.chapterNumber}: {activeChapter.title}
              </span>
            </div>
            <PresentationViewer
              chapter={activeChapter}
              initialSlideIndex={slideIndex}
              onSlideChange={(idx) => {
                setSlideIndex(idx);
                syncHash('deck', activeChapter.id, true, idx);
              }}
              onOpenLab={(preset) => {
                if (preset) setLabPreset(preset);
                navigateTo('lab');
              }}
            />
          </div>
        )}

        {activeNav === 'book' && isViewingChapter && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3 flex-wrap pb-2 border-b border-slate-200 print:hidden">
              <button
                type="button"
                onClick={() => navigateTo('book', selectedChapterId, false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Chapters</span>
              </button>
              <span className="text-xs sm:text-sm font-semibold text-slate-700 truncate">
                {activeChapter.chapterNumber}: {activeChapter.title}
              </span>
            </div>
            <BookChapterViewer chapter={activeChapter} />
          </div>
        )}

        {activeNav === 'lab' && <FieldLabSimulations key={labPreset} initialTab={labPreset} />}
      </main>

      {/* Clean Footer */}
      <footer className="mt-auto px-6 py-5 border-t border-slate-200 bg-white text-xs text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-2 flex-wrap text-center sm:text-left">
          <span className="font-semibold text-slate-900">
            Civil Engineering Construction Survey
          </span>
          <span aria-hidden="true">·</span>
          <span>Elective II (GE) · Year IV Part II</span>
        </div>
        <div className="text-slate-500">Chapter 1 Interactive Suite · 45 Hrs / 80 Marks</div>
      </footer>
    </div>
  );
}

const ChapterDirectory: React.FC<{
  mode: 'deck' | 'book';
  onOpenChapter: (id: string) => void;
}> = ({ mode, onOpenChapter }) => {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string>('');

  const handleDownload = async (id: string) => {
    const ch = COURSE_MODULES.find((c) => c.id === id);
    if (!ch || busyId) return;
    setBusyId(id);
    setStatusMsg(mode === 'deck' ? 'Building PPTX...' : 'Building PDF...');
    try {
      if (mode === 'deck') {
        await exportChapterDeckToPptx(ch, setStatusMsg);
      } else {
        await exportChapterBookToPdf(ch, setStatusMsg);
      }
    } finally {
      setBusyId(null);
      setStatusMsg('');
    }
  };

  return (
    <section className="space-y-5">
      <div className="border-b border-slate-200 pb-4 space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          {mode === 'deck' ? 'Interactive Lecture Decks' : 'Course Textbook Chapters'}
        </h1>
        <p className="text-sm text-slate-600">
          Chapter 1 is live with full slides, site photos, KaTeX math, animated sketches, and SmartArt. Download the Deck in PPTX or Textbook in PDF.
        </p>
      </div>

      <div className="space-y-3">
        {COURSE_MODULES.map((ch) => {
          const isReady = ch.status === 'ready';
          const isBusy = busyId === ch.id;
          return (
            <div
              key={ch.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-500 tabular-nums">
                  <span className="font-bold text-indigo-700">{ch.chapterNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>{ch.hours}</span>
                  <span aria-hidden="true">·</span>
                  <span>{ch.marksGroup}</span>
                  {isReady && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-700 font-semibold">
                        {mode === 'deck'
                          ? `${ch.slides.length} Slides`
                          : `${ch.textbookSections.length} Sections`}
                      </span>
                    </>
                  )}
                </div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">{ch.title}</h2>
                <p className="text-xs sm:text-sm text-slate-600">{ch.summary}</p>
              </div>

              <div className="flex items-center flex-wrap gap-2 shrink-0">
                {isReady ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onOpenChapter(ch.id)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                    >
                      {mode === 'deck' ? (
                        <>
                          <Presentation className="w-4 h-4" />
                          <span>Open Deck</span>
                        </>
                      ) : (
                        <>
                          <BookOpen className="w-4 h-4" />
                          <span>Read Textbook</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(ch.id)}
                      disabled={isBusy}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-50"
                    >
                      <FileDown className={`w-4 h-4 ${mode === 'deck' ? 'text-amber-600' : 'text-rose-600'}`} />
                      <span>
                        {isBusy
                          ? statusMsg || 'Exporting...'
                          : mode === 'deck'
                            ? 'Download PPTX'
                            : 'Download Book PDF'}
                      </span>
                    </button>
                  </>
                ) : (
                  <span className="text-xs font-medium text-slate-400">
                    Syllabus Indexed · Materials Upcoming
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
