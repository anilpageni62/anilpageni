import React, { useState, useEffect } from 'react';
import { ChapterModule, PhotoItem } from '../types/courseTypes';
import { MathRenderer } from './MathRenderer';
import { FormattedMathText } from './FormattedMathText';
import { Chapter1Visuals } from './Chapter1Visuals';
import { resolvePublicAssetUrl } from '../utils/assetUrl';
import { exportChapterBookToPdf } from '../utils/pdfExport';
import {
  BookOpen,
  Printer,
  CheckCircle2,
  Camera,
  X,
  ArrowUp,
  FileDown,
} from 'lucide-react';

interface BookChapterViewerProps {
  chapter: ChapterModule;
}

type ReadingTheme = 'clean' | 'warm';
type FontScale = 'sm' | 'base' | 'lg';

export const BookChapterViewer: React.FC<BookChapterViewerProps> = ({ chapter }) => {
  const [theme, setTheme] = useState<ReadingTheme>('clean');
  const [fontScale, setFontScale] = useState<FontScale>('base');
  const [activeSectionId, setActiveSectionId] = useState<string>(
    chapter.textbookSections[0]?.id || ''
  );
  const [zoomedPhoto, setZoomedPhoto] = useState<PhotoItem | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfStatus, setPdfStatus] = useState('');

  const handleDownloadBookPdf = async () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    setPdfStatus('Preparing PDF...');
    try {
      await exportChapterBookToPdf(chapter, (msg) => setPdfStatus(msg));
    } finally {
      setIsExportingPdf(false);
      setPdfStatus('');
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 170;
      for (let i = chapter.textbookSections.length - 1; i >= 0; i--) {
        const id = chapter.textbookSections[i].id;
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) {
          setActiveSectionId(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [chapter.textbookSections]);

  const scrollTo = (id: string) => {
    setActiveSectionId(id);
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  if (chapter.textbookSections.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-2">
        <h3 className="text-lg font-bold text-slate-900">Textbook Chapter Upcoming</h3>
        <p className="text-sm text-slate-600">
          Chapter 1 textbook notes are complete. Select Chapter 1 to read the full study guide.
        </p>
      </div>
    );
  }

  const proseSizeClass =
    fontScale === 'sm'
      ? 'text-sm leading-relaxed'
      : fontScale === 'lg'
        ? 'text-base sm:text-lg leading-relaxed'
        : 'text-[15px] sm:text-base leading-relaxed';

  const paperClass =
    theme === 'warm'
      ? 'bg-[#FDFBF7] border-amber-200/70 text-stone-900'
      : 'bg-white border-slate-200 text-slate-900';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Sticky Table of Contents */}
      <aside className="lg:col-span-3 lg:sticky lg:top-20 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4 print:hidden">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
          <BookOpen className="w-4 h-4 text-indigo-600" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Chapter Contents
          </span>
        </div>

        <nav className="space-y-1.5" aria-label="Textbook Sections">
          {chapter.textbookSections.map((sec) => {
            const isActive = activeSectionId === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollTo(sec.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="font-mono mr-1.5 opacity-80">{sec.number}</span>
                <span>{sec.title}</span>
              </button>
            );
          })}
        </nav>

        {/* Reading Controls */}
        <div className="pt-3 border-t border-slate-200 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-600">Paper Tone</span>
            <div className="inline-flex rounded-lg p-0.5 bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setTheme('clean')}
                className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                  theme === 'clean' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Clean
              </button>
              <button
                type="button"
                onClick={() => setTheme('warm')}
                className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                  theme === 'warm' ? 'bg-amber-100 text-stone-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Warm
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-600">Text Size</span>
            <div className="inline-flex rounded-lg p-0.5 bg-slate-100 border border-slate-200">
              {(['sm', 'base', 'lg'] as FontScale[]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontScale(sz)}
                  className={`px-2.5 py-1 rounded-md font-semibold uppercase cursor-pointer ${
                    fontScale === sz ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {sz === 'sm' ? 'S' : sz === 'base' ? 'M' : 'L'}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadBookPdf}
            disabled={isExportingPdf}
            className="w-full min-h-[38px] inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>{isExportingPdf ? pdfStatus || 'Generating PDF...' : 'Download Book PDF'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="w-full min-h-[38px] inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-indigo-600" />
            <span>Print Study Chapter</span>
          </button>
        </div>
      </aside>

      {/* Main Textbook Manuscript */}
      <article className={`lg:col-span-9 rounded-3xl border p-6 sm:p-10 space-y-10 ${paperClass}`}>
        <header className="border-b border-slate-200 pb-6 space-y-3">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-indigo-700">
              <span>{chapter.chapterNumber}</span>
              <span aria-hidden="true">·</span>
              <span>{chapter.hours}</span>
              <span aria-hidden="true">·</span>
              <span>{chapter.marksGroup}</span>
            </div>
            <button
              type="button"
              onClick={handleDownloadBookPdf}
              disabled={isExportingPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer disabled:opacity-50 print:hidden"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>{isExportingPdf ? pdfStatus || 'Generating PDF...' : 'Download Book PDF'}</span>
            </button>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-balance">
            {chapter.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            {chapter.summary}
          </p>
        </header>

        {chapter.textbookSections.map((sec) => (
          <section key={sec.id} id={sec.id} className="space-y-5 pt-2">
            <div className="border-b border-slate-200/80 pb-3 space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-indigo-700 font-semibold">
                <span>Section {sec.number}</span>
                <span>{sec.hours}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">{sec.title}</h2>
              <p className="text-xs sm:text-sm text-slate-600 italic">{sec.abstract}</p>
            </div>

            <div className={`space-y-4 max-w-[75ch] ${proseSizeClass}`}>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx}>
                  <FormattedMathText text={p} />
                </p>
              ))}
            </div>

            {sec.keyFormula && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                <MathRenderer
                  math={sec.keyFormula.equation}
                  display
                  label={sec.keyFormula.label}
                  description={sec.keyFormula.description}
                  symbols={sec.keyFormula.symbols}
                />
              </div>
            )}

            {sec.sketchKey && (
              <div className="space-y-2">
                <Chapter1Visuals sketchKey={sec.sketchKey} />
                {sec.sketchCaption && (
                  <p className="text-xs sm:text-sm text-slate-500 text-center">
                    {sec.sketchCaption}
                  </p>
                )}
              </div>
            )}

            {sec.photos && sec.photos.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sec.photos.map((photo) => (
                  <figure
                    key={photo.url}
                    onClick={() => setZoomedPhoto(photo)}
                    className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50 cursor-zoom-in group"
                  >
                    <div className="h-44 overflow-hidden bg-slate-200">
                      <img
                        src={resolvePublicAssetUrl(photo.url)}
                        alt={photo.caption}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                    <figcaption className="p-3 text-xs text-slate-700 space-y-0.5">
                      <div className="font-mono text-indigo-700 font-semibold">{photo.category}</div>
                      <div className="font-medium">{photo.caption}</div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}

            {sec.calloutTitle && sec.calloutPoints && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-5 space-y-3">
                <h3 className="font-bold text-sm sm:text-base">{sec.calloutTitle}</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {sec.calloutPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {sec.workedExample && (
              <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-5 space-y-3">
                <div className="text-xs font-mono font-bold text-indigo-700">
                  Worked Numerical Example
                </div>
                <p className="text-sm font-medium">
                  <FormattedMathText text={sec.workedExample.problem} />
                </p>
                <div className="space-y-2">
                  {sec.workedExample.steps.map((st) => (
                    <div key={st.stepNumber} className="p-3 rounded-xl bg-white border border-slate-200">
                      <div className="text-xs font-bold text-slate-800">
                        Step {st.stepNumber}: {st.title}
                      </div>
                      {st.math && <MathRenderer math={st.math} display />}
                      <p className="text-xs text-slate-600">{st.explanation}</p>
                    </div>
                  ))}
                </div>
                <div className="text-sm font-bold text-emerald-800">
                  Answer: {sec.workedExample.finalAnswer}
                </div>
              </div>
            )}
          </section>
        ))}

        <div className="pt-4 border-t border-slate-200 flex justify-end print:hidden">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </article>

      {/* Lightbox */}
      {zoomedPhoto && (
        <div
          onClick={() => setZoomedPhoto(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full rounded-2xl bg-white p-4 space-y-3 cursor-default"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="font-bold text-sm">{zoomedPhoto.caption}</div>
              <button
                type="button"
                onClick={() => setZoomedPhoto(null)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={resolvePublicAssetUrl(zoomedPhoto.url)}
              alt={zoomedPhoto.caption}
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain rounded-xl bg-slate-100"
            />
          </div>
        </div>
      )}
    </div>
  );
};
