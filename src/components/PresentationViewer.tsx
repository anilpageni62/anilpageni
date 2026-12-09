import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChapterModule, SlideData, PhotoItem, SmartArtNode } from '../types/courseTypes';
import { MathRenderer } from './MathRenderer';
import { FormattedMathText } from './FormattedMathText';
import { Chapter1Visuals } from './Chapter1Visuals';
import { resolvePublicAssetUrl } from '../utils/assetUrl';
import { exportChapterDeckToPptx } from '../utils/pptxExport';
import {
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  LayoutGrid,
  Maximize2,
  Minimize2,
  BookOpen,
  Printer,
  Camera,
  Eye,
  Download,
  X,
  CheckCircle2,
  AlertTriangle,
  Compass,
  FlaskConical,
  FileDown,
} from 'lucide-react';

interface PresentationViewerProps {
  chapter: ChapterModule;
  initialSlideIndex?: number;
  onSlideChange?: (slideIndex: number) => void;
  onOpenLab?: (preset?: 'setting-out' | 'whole-to-part' | 'cut-fill' | 'diagonal-check') => void;
}

const accentStyles: Record<
  NonNullable<SmartArtNode['accent']>,
  { light: string; dark: string; num: string }
> = {
  indigo: {
    light: 'bg-indigo-50/80 border-indigo-200 text-indigo-950',
    dark: 'bg-indigo-950/40 border-indigo-800 text-indigo-100',
    num: 'bg-indigo-600 text-white',
  },
  sky: {
    light: 'bg-sky-50/80 border-sky-200 text-sky-950',
    dark: 'bg-sky-950/40 border-sky-800 text-sky-100',
    num: 'bg-sky-600 text-white',
  },
  emerald: {
    light: 'bg-emerald-50/80 border-emerald-200 text-emerald-950',
    dark: 'bg-emerald-950/40 border-emerald-800 text-emerald-100',
    num: 'bg-emerald-600 text-white',
  },
  amber: {
    light: 'bg-amber-50/80 border-amber-200 text-amber-950',
    dark: 'bg-amber-950/40 border-amber-800 text-amber-100',
    num: 'bg-amber-600 text-white',
  },
  rose: {
    light: 'bg-rose-50/80 border-rose-200 text-rose-950',
    dark: 'bg-rose-950/40 border-rose-800 text-rose-100',
    num: 'bg-rose-600 text-white',
  },
  slate: {
    light: 'bg-slate-100 border-slate-300 text-slate-900',
    dark: 'bg-slate-800/60 border-slate-700 text-slate-100',
    num: 'bg-slate-700 text-white',
  },
};

export const PresentationViewer: React.FC<PresentationViewerProps> = ({
  chapter,
  initialSlideIndex = 0,
  onSlideChange,
  onOpenLab,
}) => {
  const slides = chapter.slides;
  const totalSlides = slides.length;
  const clampedInit = Math.max(0, Math.min(initialSlideIndex, Math.max(0, totalSlides - 1)));
  const [currentSlideIdx, setCurrentSlideIdx] = useState(clampedInit);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isOverview, setIsOverview] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoomedPhoto, setZoomedPhoto] = useState<PhotoItem | null>(null);
  const [exportStatus, setExportStatus] = useState<string>('');
  const [isExportingPptx, setIsExportingPptx] = useState(false);

  const handleDownloadPptx = async () => {
    if (isExportingPptx) return;
    setIsExportingPptx(true);
    setExportStatus('Preparing PPTX...');
    try {
      await exportChapterDeckToPptx(chapter, (msg) => setExportStatus(msg));
    } finally {
      setIsExportingPptx(false);
      setExportStatus('');
    }
  };

  useEffect(() => {
    setCurrentSlideIdx(Math.max(0, Math.min(initialSlideIndex, Math.max(0, totalSlides - 1))));
  }, [initialSlideIndex, totalSlides]);

  useEffect(() => {
    onSlideChange?.(currentSlideIdx);
  }, [currentSlideIdx, onSlideChange]);

  const slide = slides[currentSlideIdx] || slides[0];

  const goNext = useCallback(() => {
    setCurrentSlideIdx((i) => Math.min(i + 1, totalSlides - 1));
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentSlideIdx((i) => Math.max(i - 1, 0));
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Escape') {
        setZoomedPhoto(null);
        setIsOverview(false);
        setIsFullscreen(false);
      } else if (e.key.toLowerCase() === 'g') {
        setIsOverview((v) => !v);
      } else if (e.key.toLowerCase() === 's') {
        setShowNotes((v) => !v);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  if (!slide) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-2">
        <h3 className="text-lg font-bold text-slate-900">Deck Upcoming</h3>
        <p className="text-sm text-slate-600">
          Chapter 1 is ready for interactive presentation. Select Chapter 1 to begin.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`${isDarkMode ? 'dark' : ''} ${
        isFullscreen
          ? 'fixed inset-0 z-50 flex flex-col bg-slate-950'
          : 'rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col bg-white'
      }`}
    >
      {/* Top Presentation Toolbar */}
      <div
        className={`px-3 sm:px-5 py-2.5 border-b flex items-center justify-between gap-3 flex-wrap ${
          isDarkMode
            ? 'bg-slate-900 border-slate-800 text-slate-100'
            : 'bg-slate-50 border-slate-200 text-slate-900'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-mono text-xs font-bold text-indigo-600 dark:text-cyan-400 shrink-0 tabular-nums">
            {currentSlideIdx + 1} / {totalSlides}
          </span>
          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
            ·
          </span>
          <span className="text-xs sm:text-sm font-semibold truncate">{slide.sectionTag}</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsOverview((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
              isOverview
                ? 'bg-indigo-600 text-white border-indigo-600'
                : isDarkMode
                  ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200'
                  : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-700'
            }`}
            title="Slide Grid Overview (G)"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Grid</span>
          </button>

          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
              showNotes
                ? 'bg-amber-600 text-white border-amber-600'
                : isDarkMode
                  ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200'
                  : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-700'
            }`}
            title="Presenter Speaker Notes (S)"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Notes</span>
          </button>

          <button
            type="button"
            onClick={() => setIsDarkMode((d) => !d)}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
              isDarkMode
                ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-amber-300'
                : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-700'
            }`}
            title="Toggle Projector Dark/Light Mode"
            aria-label="Toggle Projector Dark or Light Mode"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={handleDownloadPptx}
            disabled={isExportingPptx}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer disabled:opacity-50 ${
              isDarkMode
                ? 'border-amber-500/40 bg-amber-950/40 hover:bg-amber-900/50 text-amber-200'
                : 'border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900'
            }`}
            title="Download Lecture Deck as PowerPoint (.pptx)"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>{isExportingPptx ? exportStatus || 'Exporting...' : 'Download PPTX'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer hidden sm:inline-flex ${
              isDarkMode
                ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200'
                : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-700'
            }`}
            title="Print Slide Handout"
            aria-label="Print Slide Handout"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen((f) => !f)}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
              isDarkMode
                ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200'
                : 'border-slate-200 bg-white hover:bg-slate-100 text-slate-700'
            }`}
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Slide Canvas OR Overview Grid */}
      <div
        className={`relative flex-1 overflow-y-auto ${
          isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900'
        }`}
      >
        {isOverview ? (
          <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-w-6xl mx-auto">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setCurrentSlideIdx(idx);
                  setIsOverview(false);
                }}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                  idx === currentSlideIdx
                    ? 'border-indigo-600 ring-2 ring-indigo-600/20 bg-indigo-50/40 dark:bg-indigo-950/30'
                    : isDarkMode
                      ? 'border-slate-800 bg-slate-900 hover:border-slate-700'
                      : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>Slide {idx + 1}</span>
                  <span>{s.type}</span>
                </div>
                <div className="font-bold text-sm leading-snug line-clamp-2">{s.title}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {s.sectionTag}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="min-h-[540px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="flex-1 p-5 sm:p-8 lg:p-10 flex flex-col justify-center max-w-6xl w-full mx-auto space-y-6"
              >
                <SlideContentRenderer
                  slide={slide}
                  dark={isDarkMode}
                  onZoomPhoto={setZoomedPhoto}
                  onOpenLab={onOpenLab}
                />
              </motion.div>
            </AnimatePresence>

            {/* Takeaway Footer Strip */}
            {!isFullscreen && (
              <div
                className={`px-4 sm:px-6 py-2.5 border-t text-xs flex items-center justify-between gap-4 flex-wrap ${
                  isDarkMode
                    ? 'bg-slate-900/70 border-slate-800 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <span className="truncate font-medium">
                  {slide.takeaway ? `Key Takeaway: ${slide.takeaway}` : `${chapter.chapterNumber} · ${chapter.title}`}
                </span>
                <span className="font-mono font-semibold shrink-0 tabular-nums">
                  {currentSlideIdx + 1} / {totalSlides}
                </span>
              </div>
            )}

            {/* Thin Bottom Progress Bar */}
            <div className="w-full h-1 bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full bg-indigo-600 transition-all duration-200"
                style={{ width: `${((currentSlideIdx + 1) / totalSlides) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Slide Controls */}
      {!isFullscreen && (
        <div
          className={`px-3 sm:px-6 py-2.5 border-t flex items-center justify-between gap-3 ${
            isDarkMode
              ? 'bg-slate-900 border-slate-800 text-slate-100'
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          <button
            type="button"
            onClick={goPrev}
            disabled={currentSlideIdx === 0}
            className={`min-h-[40px] inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${
              isDarkMode
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-100'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <div className="flex-1 max-w-sm flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={totalSlides - 1}
              value={currentSlideIdx}
              onChange={(e) => setCurrentSlideIdx(Number(e.target.value))}
              aria-label="Slide navigation slider"
              className="w-full accent-indigo-600 h-1.5 cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-xs text-slate-400">
              <kbd className="px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 font-mono text-[11px]">
                ←
              </kbd>{' '}
              <kbd className="px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 font-mono text-[11px]">
                →
              </kbd>
            </span>
            <button
              type="button"
              onClick={goNext}
              disabled={currentSlideIdx === totalSlides - 1}
              className="min-h-[40px] inline-flex items-center gap-1 px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Speaker Notes Drawer */}
      {showNotes && !isFullscreen && (
        <div
          className={`border-t px-4 sm:px-6 py-4 flex items-start gap-3 ${
            isDarkMode
              ? 'bg-amber-950/20 border-amber-900/40 text-slate-200'
              : 'bg-amber-50/70 border-amber-200 text-slate-800'
          }`}
        >
          <BookOpen className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-amber-700 dark:text-amber-400">
                Instructor Speaker Notes
              </span>
              <button
                type="button"
                onClick={() => setShowNotes(false)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>
            <p className="text-sm leading-relaxed">
              <FormattedMathText text={slide.speakerNotes} />
            </p>
          </div>
        </div>
      )}

      {/* Photo Zoom Lightbox */}
      {zoomedPhoto && (
        <div
          onClick={() => setZoomedPhoto(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3 cursor-default shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-2.5">
              <div>
                <div className="text-xs font-mono text-indigo-600 dark:text-cyan-400">
                  {zoomedPhoto.category}
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                  {zoomedPhoto.caption}
                </h4>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={resolvePublicAssetUrl(zoomedPhoto.url)}
                  download
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Save</span>
                </a>
                <button
                  type="button"
                  onClick={() => setZoomedPhoto(null)}
                  className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                  aria-label="Close photo zoom"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="max-h-[75vh] overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
              <img
                src={resolvePublicAssetUrl(zoomedPhoto.url)}
                alt={zoomedPhoto.caption}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            {zoomedPhoto.engineeringNote && (
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <strong>Survey Context:</strong> {zoomedPhoto.engineeringNote}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   Slide Type Renderer
   ============================================================================ */
const SlideHeader: React.FC<{ slide: SlideData }> = ({ slide }) => (
  <div className="space-y-1.5 border-b border-slate-200 dark:border-slate-800 pb-4">
    <div className="text-xs font-mono font-semibold text-indigo-600 dark:text-cyan-400">
      {slide.sectionTag}
    </div>
    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-balance">
      {slide.title}
    </h2>
    {slide.subtitle && (
      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl">
        {slide.subtitle}
      </p>
    )}
  </div>
);

const ResilientSlidePhoto: React.FC<{
  photo: PhotoItem;
  onZoom: (p: PhotoItem) => void;
  tall?: boolean;
}> = ({ photo, onZoom, tall = false }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className="space-y-2 flex flex-col">
      <div
        onClick={() => !failed && onZoom(photo)}
        className={`relative group rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-100 dark:bg-slate-900 ${
          tall ? 'h-[280px] sm:h-[340px]' : 'h-[190px] sm:h-[220px]'
        } ${failed ? '' : 'cursor-zoom-in'}`}
      >
        {failed ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center gap-2 text-slate-500">
            <Camera className="w-7 h-7 text-indigo-500" />
            <span className="text-xs font-semibold">{photo.caption}</span>
          </div>
        ) : (
          <img
            src={resolvePublicAssetUrl(photo.url)}
            alt={photo.caption}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
          />
        )}
        {!failed && (
          <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-md bg-slate-900/75 text-white text-xs font-semibold inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Eye className="w-3.5 h-3.5" />
            <span>Zoom</span>
          </div>
        )}
      </div>
      <div className="space-y-0.5">
        <div className="text-xs font-mono text-indigo-600 dark:text-cyan-400">
          {photo.category}
        </div>
        <div className="text-xs sm:text-sm font-semibold leading-snug">{photo.caption}</div>
        {photo.engineeringNote && (
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
            {photo.engineeringNote}
          </p>
        )}
      </div>
    </div>
  );
};

const InteractiveQuizBlock: React.FC<{ slide: SlideData }> = ({ slide }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const quiz = slide.quiz!;

  return (
    <div className="space-y-5">
      <SlideHeader slide={slide} />
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-5 sm:p-6 space-y-4">
        <div className="text-base sm:text-xl font-bold leading-snug">
          <FormattedMathText text={quiz.question} />
        </div>
        <div className="space-y-2.5">
          {quiz.options.map((opt, idx) => {
            const isSelected = selected === idx;
            const isCorrect = idx === quiz.correctIndex;
            const revealed = selected !== null;
            let style =
              'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-indigo-400';
            if (revealed) {
              if (isCorrect) {
                style =
                  'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-950 dark:text-emerald-100 font-semibold';
              } else if (isSelected) {
                style =
                  'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-100';
              }
            }
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelected(idx)}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${style}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-800 text-xs font-bold flex items-center justify-center shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm sm:text-base">{opt}</span>
                </div>
                {revealed && isCorrect && (
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                    ✓ Correct
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {selected !== null && (
          <div className="p-4 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-sm leading-relaxed">
            <strong className="text-indigo-700 dark:text-cyan-400 block mb-1">
              Engineering Explanation:
            </strong>
            <FormattedMathText text={quiz.explanation} />
          </div>
        )}
      </div>
    </div>
  );
};

const SlideContentRenderer: React.FC<{
  slide: SlideData;
  dark: boolean;
  onZoomPhoto: (p: PhotoItem) => void;
  onOpenLab?: (preset?: 'setting-out' | 'whole-to-part' | 'cut-fill' | 'diagonal-check') => void;
}> = ({ slide, dark, onZoomPhoto, onOpenLab }) => {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  useEffect(() => {
    setActivePhotoIdx(0);
  }, [slide.id]);

  if (slide.type === 'title') {
    return (
      <div className="py-6 sm:py-10 space-y-6">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-semibold text-indigo-600 dark:text-cyan-400">
          <Compass className="w-4 h-4" />
          <span>Elective II (GE) · Year IV, Part II · Chapter 1</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-balance">
          {slide.title}
        </h1>
        {slide.subtitle && (
          <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            {slide.subtitle}
          </p>
        )}
        {slide.bullets && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {slide.bullets.map((b, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 text-sm leading-relaxed"
              >
                <span className="font-mono text-xs font-bold text-indigo-600 dark:text-cyan-400 block mb-1">
                  0{i + 1}
                </span>
                {b}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (slide.type === 'definition' && slide.definition) {
    const def = slide.definition;
    return (
      <div className="space-y-5">
        <SlideHeader slide={slide} />
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-5 sm:p-6 space-y-4">
          <div className="text-xs font-mono font-semibold text-indigo-600 dark:text-cyan-400">
            Formal Engineering Definition
          </div>
          <h3 className="text-xl sm:text-2xl font-bold">{def.term}</h3>
          <p className="text-base sm:text-lg leading-relaxed">{def.formalDefinition}</p>
          {def.sourceQuote && (
            <blockquote className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm italic text-slate-700 dark:text-slate-300 leading-relaxed">
              {def.sourceQuote}
            </blockquote>
          )}
          {def.operationalMeaning && (
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong className="text-slate-900 dark:text-white">Operational Scope: </strong>
              {def.operationalMeaning}
            </p>
          )}
          {slide.bullets && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {slide.bullets.map((b, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm"
                >
                  {b}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if ((slide.type === 'roadmap' || slide.type === 'smartart') && slide.smartArt) {
    const sa = slide.smartArt;
    return (
      <div className="space-y-5">
        <SlideHeader slide={slide} />
        {sa.heading && (
          <div className="text-sm font-bold text-slate-700 dark:text-slate-200">{sa.heading}</div>
        )}
        <div
          className={`grid gap-3.5 ${
            sa.nodes.length <= 4
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {sa.nodes.map((node, idx) => {
            const st = accentStyles[node.accent || 'indigo'];
            return (
              <div
                key={node.id}
                className={`rounded-2xl border p-4 space-y-2.5 flex flex-col justify-between ${
                  dark ? st.dark : st.light
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-6 h-6 rounded-md text-xs font-mono font-bold flex items-center justify-center ${st.num}`}
                    >
                      {idx + 1}
                    </span>
                    {node.subtitle && (
                      <span className="text-xs font-mono opacity-80">{node.subtitle}</span>
                    )}
                  </div>
                  <h3 className="font-bold text-base leading-snug">{node.title}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed opacity-90">{node.detail}</p>
                </div>
                {node.examples && node.examples.length > 0 && (
                  <div className="pt-2 border-t border-current/15 text-xs font-medium opacity-85">
                    {node.examples.join(' · ')}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {sa.footerNote && (
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">{sa.footerNote}</p>
        )}
      </div>
    );
  }

  if (slide.type === 'photo-showcase' && slide.photos && slide.photos.length > 0) {
    const activePhoto = slide.photos[activePhotoIdx] || slide.photos[0];
    return (
      <div className="space-y-5">
        <SlideHeader slide={slide} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <ResilientSlidePhoto photo={activePhoto} onZoom={onZoomPhoto} tall />
          </div>
          <div className="lg:col-span-5 space-y-2.5">
            <div className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
              Select Infrastructure Example ({slide.photos.length} Photos)
            </div>
            <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
              {slide.photos.map((p, idx) => {
                const isActive = idx === activePhotoIdx;
                return (
                  <button
                    key={p.url}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center gap-3 cursor-pointer ${
                      isActive
                        ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <img
                      src={resolvePublicAssetUrl(p.url)}
                      alt={p.caption}
                      referrerPolicy="no-referrer"
                      className="w-16 h-12 rounded-lg object-cover shrink-0 bg-slate-200 dark:bg-slate-800"
                    />
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono font-semibold text-indigo-600 dark:text-cyan-400">
                        {p.category}
                      </div>
                      <div className="text-xs font-semibold leading-snug line-clamp-2">
                        {p.caption}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slide.type === 'sketch' && slide.sketchKey) {
    return (
      <div className="space-y-4">
        <SlideHeader slide={slide} />
        <Chapter1Visuals sketchKey={slide.sketchKey} dark={dark} />
        {slide.smartArt && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
            {slide.smartArt.nodes.map((n, i) => (
              <div
                key={n.id}
                className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 text-xs space-y-1"
              >
                <div className="font-bold text-indigo-600 dark:text-cyan-400">
                  0{i + 1}. {n.title.replace(/^\d+\.\s*/, '')}
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-snug">{n.detail}</p>
              </div>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          {slide.sketchCaption && (
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {slide.sketchCaption}
            </p>
          )}
          <div className="flex items-center gap-2">
            {slide.photos && slide.photos[0] && (
              <button
                type="button"
                onClick={() => onZoomPhoto(slide.photos![0])}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>View Reference Diagram</span>
              </button>
            )}
            {slide.labPreset && onOpenLab && (
              <button
                type="button"
                onClick={() => onOpenLab(slide.labPreset)}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FlaskConical className="w-3.5 h-3.5" />
                <span>Open in Field Lab</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (slide.type === 'comparison-table' && slide.comparisonTable) {
    const tbl = slide.comparisonTable;
    return (
      <div className="space-y-5">
        <SlideHeader slide={slide} />
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                {tbl.headers.map((h) => (
                  <th key={h} className="p-3.5 font-bold text-slate-900 dark:text-white">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {tbl.rows.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`p-3.5 leading-relaxed ${
                        cIdx === 0 ? 'font-semibold text-indigo-700 dark:text-cyan-400' : ''
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {tbl.verdict && (
          <div className="p-3.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/60 dark:bg-indigo-950/30 text-sm font-medium">
            {tbl.verdict}
          </div>
        )}
      </div>
    );
  }

  if (slide.type === 'pros-cons' && slide.prosCons) {
    const pc = slide.prosCons;
    return (
      <div className="space-y-5">
        <SlideHeader slide={slide} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/30 p-5 space-y-3">
            <h3 className="font-bold text-base sm:text-lg text-indigo-800 dark:text-indigo-300">
              {pc.leftTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {pc.leftItems.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30 p-5 space-y-3">
            <h3 className="font-bold text-base sm:text-lg text-emerald-800 dark:text-emerald-300">
              {pc.rightTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {pc.rightItems.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {pc.verdict && (
          <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">{pc.verdict}</p>
        )}
      </div>
    );
  }

  if (slide.type === 'formula' && slide.formulaBlock) {
    const fb = slide.formulaBlock;
    return (
      <div className="space-y-5">
        <SlideHeader slide={slide} />
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/50 p-4 sm:p-6">
          <MathRenderer
            math={fb.equation}
            display
            label={fb.label}
            description={fb.description}
            symbols={fb.symbols}
          />
        </div>
      </div>
    );
  }

  if (slide.type === 'worked-example' && slide.workedExample) {
    const ex = slide.workedExample;
    return (
      <div className="space-y-5">
        <SlideHeader slide={slide} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-4 space-y-3">
              <h3 className="font-bold text-base">Problem Statement</h3>
              <p className="text-sm leading-relaxed">
                <FormattedMathText text={ex.problem} />
              </p>
              {ex.given && (
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                  <div className="text-xs font-mono font-semibold text-slate-500">
                    Given Parameters
                  </div>
                  {Object.entries(ex.given).map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 text-xs sm:text-sm"
                    >
                      <span className="font-semibold">{k}</span>
                      <span className="font-mono text-indigo-700 dark:text-cyan-400">
                        <FormattedMathText text={v} />
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="lg:col-span-7 space-y-3">
            {ex.steps.map((st) => (
              <div
                key={st.stepNumber}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-1.5"
              >
                <div className="flex items-center gap-2 font-bold text-sm">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center shrink-0">
                    {st.stepNumber}
                  </span>
                  <span>{st.title}</span>
                </div>
                {st.math && <MathRenderer math={st.math} display />}
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <FormattedMathText text={st.explanation} />
                </p>
              </div>
            ))}
            <div className="p-3.5 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 font-bold text-sm sm:text-base flex items-center justify-between gap-3 flex-wrap">
              <span>Final Answer</span>
              <span className="text-emerald-800 dark:text-emerald-300">{ex.finalAnswer}</span>
            </div>
          </div>
        </div>
        {slide.sketchKey && <Chapter1Visuals sketchKey={slide.sketchKey} dark={dark} />}
      </div>
    );
  }

  if (slide.type === 'misconceptions' && slide.misconceptions) {
    return (
      <div className="space-y-5">
        <SlideHeader slide={slide} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {slide.misconceptions.map((m, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-4 space-y-2"
            >
              <div className="flex items-start gap-2 font-bold text-sm text-rose-700 dark:text-rose-400">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{m.mistake}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <strong>Impact:</strong> {m.consequence}
              </p>
              <p className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-400 font-medium">
                <strong>Field Control:</strong> {m.fieldPrevention}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slide.type === 'check-understanding' && slide.quiz) {
    return <InteractiveQuizBlock slide={slide} />;
  }

  return (
    <div className="space-y-4">
      <SlideHeader slide={slide} />
      {slide.bullets && (
        <ul className="space-y-2.5 text-sm sm:text-base">
          {slide.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-1" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
