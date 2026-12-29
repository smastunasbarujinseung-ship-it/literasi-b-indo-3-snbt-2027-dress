import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_QUESTIONS,
  STIMULUS_GROUPS,
  TOTAL_QUESTIONS,
  getQuestionsByGroup,
} from './data/questionBank';
import { GROUP_MOTIVATIONS } from './data/motivations';
import { AppMode, AppView, ChoiceKey, NarratorSpeed, PersistedProgress } from './types/quiz';
import {
  DEFAULT_TRYOUT_SECONDS,
  clearProgress,
  createInitialProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';
import { computeIrtReport } from './utils/irt';
import {
  SPEED_RATE_MAP,
  SpeechSegment,
  buildFastSegments,
  buildFormalSegments,
  buildQuestionSegments,
  buildStimulusSegments,
  selectBestVoice,
} from './utils/speech';
import { CoverPage } from './components/CoverPage';
import { WorkspaceHeader } from './components/WorkspaceHeader';
import { StimulusPanel } from './components/StimulusPanel';
import { QuestionCard } from './components/QuestionCard';
import { NavigationPanel } from './components/NavigationPanel';
import { NarratorBar } from './components/NarratorBar';
import { ResultsPage } from './components/ResultsPage';
import { ConfirmDialog } from './components/ConfirmDialog';

interface NarratorState {
  supported: boolean;
  label: string;
  key: string | null;
  lang: 'id-ID' | 'en-US';
  status: 'idle' | 'playing' | 'paused';
  speed: NarratorSpeed;
  chunkIndex: number;
  totalChunks: number;
}

export default function App() {
  const [progress, setProgress] = useState<PersistedProgress>(() => loadProgress());
  const [view, setView] = useState<AppView>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'workspace';
    }
    return 'cover';
  });
  const [openDiscussions, setOpenDiscussions] = useState<Record<number, boolean>>({});
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showResetDialog, setShowResetDialog] = useState<boolean>(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState<boolean>(false);
  const [showTimeoutNotice, setShowTimeoutNotice] = useState<boolean>(false);

  // Narrator engine state & refs (never auto-speaks on page load!)
  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window;

  const [narrator, setNarrator] = useState<NarratorState>({
    supported: speechSupported,
    label: '',
    key: null,
    lang: 'id-ID',
    status: 'idle',
    speed: 'normal',
    chunkIndex: 0,
    totalChunks: 0,
  });

  const queueRef = useRef<SpeechSegment[]>([]);
  const chunkIdxRef = useRef<number>(0);
  const speedRef = useRef<NarratorSpeed>('normal');
  const sessionIdRef = useRef<number>(0);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  // Persist progress to localStorage on every meaningful change
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Load available browser TTS voices cleanly
  useEffect(() => {
    if (!speechSupported) return;
    const synth = window.speechSynthesis;
    const updateVoices = () => {
      voicesRef.current = synth.getVoices();
    };
    updateVoices();
    synth.addEventListener?.('voiceschanged', updateVoices);
    return () => {
      synth.removeEventListener?.('voiceschanged', updateVoices);
      synth.cancel();
    };
  }, [speechSupported]);

  // Sync Fullscreen API state
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const stopNarrator = useCallback(() => {
    sessionIdRef.current += 1;
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setNarrator((prev) => ({
      ...prev,
      status: 'idle',
      key: null,
      label: '',
      chunkIndex: 0,
      totalChunks: 0,
    }));
  }, [speechSupported]);

  const speakChunk = useCallback(
    (index: number, activeSession: number) => {
      if (!speechSupported || activeSession !== sessionIdRef.current) return;
      const segments = queueRef.current;
      if (index >= segments.length) {
        setNarrator((prev) => ({
          ...prev,
          status: 'idle',
          chunkIndex: Math.max(0, segments.length - 1),
        }));
        return;
      }

      const segment = segments[index];
      chunkIdxRef.current = index;

      const utterance = new SpeechSynthesisUtterance(segment.text);
      utterance.lang = segment.lang;
      utterance.rate = SPEED_RATE_MAP[speedRef.current];
      const bestVoice = selectBestVoice(voicesRef.current, segment.lang);
      if (bestVoice) {
        utterance.voice = bestVoice;
      }

      utterance.onend = () => {
        if (activeSession !== sessionIdRef.current) return;
        speakChunk(index + 1, activeSession);
      };
      utterance.onerror = () => {
        if (activeSession !== sessionIdRef.current) return;
        speakChunk(index + 1, activeSession);
      };

      setNarrator((prev) => ({
        ...prev,
        status: 'playing',
        lang: segment.lang,
        chunkIndex: index,
        totalChunks: segments.length,
      }));

      window.speechSynthesis.speak(utterance);
    },
    [speechSupported]
  );

  const startNarration = useCallback(
    (label: string, key: string, segments: SpeechSegment[]) => {
      if (!speechSupported || segments.length === 0) return;
      sessionIdRef.current += 1;
      const activeSession = sessionIdRef.current;
      window.speechSynthesis.cancel();
      queueRef.current = segments;
      chunkIdxRef.current = 0;

      setNarrator((prev) => ({
        ...prev,
        label,
        key,
        lang: segments[0].lang,
        status: 'playing',
        chunkIndex: 0,
        totalChunks: segments.length,
      }));

      // Slight tick prevents Chrome from swallowing utterance right after cancel()
      window.setTimeout(() => {
        if (activeSession === sessionIdRef.current) {
          speakChunk(0, activeSession);
        }
      }, 40);
    },
    [speechSupported, speakChunk]
  );

  const handlePauseNarrator = useCallback(() => {
    if (!speechSupported) return;
    window.speechSynthesis.pause();
    setNarrator((prev) => ({ ...prev, status: 'paused' }));
  }, [speechSupported]);

  const handleResumeOrReplay = useCallback(() => {
    if (!speechSupported) return;
    if (narrator.status === 'paused') {
      window.speechSynthesis.resume();
      setNarrator((prev) => ({ ...prev, status: 'playing' }));
    } else if (queueRef.current.length > 0) {
      sessionIdRef.current += 1;
      const activeSession = sessionIdRef.current;
      window.speechSynthesis.cancel();
      window.setTimeout(() => speakChunk(0, activeSession), 40);
    }
  }, [narrator.status, speechSupported, speakChunk]);

  const handleRepeatNarrator = useCallback(() => {
    if (!speechSupported || queueRef.current.length === 0) return;
    sessionIdRef.current += 1;
    const activeSession = sessionIdRef.current;
    window.speechSynthesis.cancel();
    chunkIdxRef.current = 0;
    window.setTimeout(() => speakChunk(0, activeSession), 40);
  }, [speechSupported, speakChunk]);

  const handleSpeedChange = useCallback(
    (newSpeed: NarratorSpeed) => {
      speedRef.current = newSpeed;
      setNarrator((prev) => ({ ...prev, speed: newSpeed }));
      if (narrator.status === 'playing' && queueRef.current.length > 0 && speechSupported) {
        sessionIdRef.current += 1;
        const activeSession = sessionIdRef.current;
        const resumeIdx = chunkIdxRef.current;
        window.speechSynthesis.cancel();
        window.setTimeout(() => speakChunk(resumeIdx, activeSession), 40);
      }
    },
    [narrator.status, speechSupported, speakChunk]
  );

  // Stop narrator whenever leaving workspace or switching groups
  const navigateToGroup = useCallback(
    (groupIndex: number, targetQuestion?: number) => {
      const clamped = Math.max(0, Math.min(STIMULUS_GROUPS.length - 1, groupIndex));
      const group = STIMULUS_GROUPS[clamped];
      const qNum = targetQuestion ?? group.questionRange[0];

      stopNarrator();
      setProgress((prev) => ({
        ...prev,
        activeGroupIndex: clamped,
        activeQuestionNumber: qNum,
      }));

      window.setTimeout(() => {
        if (targetQuestion) {
          document.getElementById(`soal-${targetQuestion}`)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    },
    [stopNarrator]
  );

  // Try Out countdown timer (runs only while in workspace, mode tryout, unsubmitted)
  useEffect(() => {
    if (view !== 'workspace' || progress.mode !== 'tryout' || progress.tryoutSubmitted) {
      return;
    }
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev.mode !== 'tryout' || prev.tryoutSubmitted) return prev;
        if (prev.remainingSeconds <= 1) {
          setShowTimeoutNotice(true);
          return { ...prev, remainingSeconds: 0, tryoutSubmitted: true };
        }
        return { ...prev, remainingSeconds: prev.remainingSeconds - 1 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [view, progress.mode, progress.tryoutSubmitted]);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen?.();
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      // Ignore fullscreen denial inside restricted sandboxes
    }
  }, []);

  const handleStartMode = useCallback(
    (mode: AppMode) => {
      stopNarrator();
      setProgress((prev) => ({
        ...prev,
        mode,
      }));
      if (mode === 'tryout') {
        setOpenDiscussions({});
      }
      setView('workspace');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [stopNarrator]
  );

  const handleSwitchMode = useCallback(
    (nextMode: AppMode) => {
      stopNarrator();
      if (nextMode === 'tryout' && !progress.tryoutSubmitted) {
        setOpenDiscussions({});
      }
      setProgress((prev) => ({
        ...prev,
        mode: nextMode,
      }));
    },
    [progress.tryoutSubmitted, stopNarrator]
  );

  const handleSelectOption = useCallback((questionNumber: number, key: ChoiceKey) => {
    setProgress((prev) => ({
      ...prev,
      activeQuestionNumber: questionNumber,
      answers: {
        ...prev.answers,
        [questionNumber]: key,
      },
    }));
  }, []);

  const handleToggleFlag = useCallback((questionNumber: number) => {
    setProgress((prev) => {
      const next = { ...prev.flagged };
      if (next[questionNumber]) delete next[questionNumber];
      else next[questionNumber] = true;
      return { ...prev, flagged: next };
    });
  }, []);

  const handleToggleDiscussion = useCallback((questionNumber: number) => {
    setOpenDiscussions((prev) => ({
      ...prev,
      [questionNumber]: !prev[questionNumber],
    }));
  }, []);

  const handleConfirmReset = useCallback(() => {
    stopNarrator();
    clearProgress();
    setProgress({
      ...createInitialProgress(),
      remainingSeconds: DEFAULT_TRYOUT_SECONDS,
    });
    setOpenDiscussions({});
    setShowResetDialog(false);
    setShowSubmitDialog(false);
    setShowTimeoutNotice(false);
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stopNarrator]);

  const handleFinishTryoutClick = useCallback(() => {
    if (progress.mode === 'tryout' && !progress.tryoutSubmitted) {
      setShowSubmitDialog(true);
    } else {
      stopNarrator();
      setView('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [progress.mode, progress.tryoutSubmitted, stopNarrator]);

  const handleConfirmSubmitTryout = useCallback(() => {
    stopNarrator();
    setProgress((prev) => ({ ...prev, tryoutSubmitted: true }));
    setShowSubmitDialog(false);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stopNarrator]);

  const answeredCount = useMemo(
    () => Object.keys(progress.answers).length,
    [progress.answers]
  );
  const unansweredCount = TOTAL_QUESTIONS - answeredCount;

  const activeGroup = STIMULUS_GROUPS[progress.activeGroupIndex] ?? STIMULUS_GROUPS[0];
  const groupQuestions = useMemo(
    () => getQuestionsByGroup(activeGroup.id),
    [activeGroup.id]
  );
  const groupMotivation = GROUP_MOTIVATIONS[activeGroup.id] ?? GROUP_MOTIVATIONS[1];

  const irtReport = useMemo(
    () => computeIrtReport(ALL_QUESTIONS, STIMULUS_GROUPS, progress.answers),
    [progress.answers]
  );

  return (
    <>
      {view === 'cover' && (
        <CoverPage
          answeredCount={answeredCount}
          savedMode={progress.mode}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
          onStartMode={handleStartMode}
          onRequestReset={() => setShowResetDialog(true)}
        />
      )}

      {view === 'workspace' && (
        <div className="flex min-h-screen flex-col bg-[#050a16]">
          <WorkspaceHeader
            mode={progress.mode}
            answeredCount={answeredCount}
            activeGroupLabel={activeGroup.label}
            activeQuestionNumber={progress.activeQuestionNumber}
            remainingSeconds={progress.remainingSeconds}
            tryoutSubmitted={progress.tryoutSubmitted}
            isFullscreen={isFullscreen}
            motivation={groupMotivation.header}
            onGoHome={() => {
              stopNarrator();
              setView('cover');
            }}
            onSwitchMode={handleSwitchMode}
            onOpenResults={() => {
              stopNarrator();
              setView('results');
            }}
            onRequestReset={() => setShowResetDialog(true)}
            onToggleFullscreen={handleToggleFullscreen}
          />

          <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-5 sm:px-6 sm:py-6 pb-28 space-y-6">
            {/* Compact navigation panel */}
            <NavigationPanel
              groups={STIMULUS_GROUPS}
              activeGroupIndex={progress.activeGroupIndex}
              activeQuestionNumber={progress.activeQuestionNumber}
              answers={progress.answers}
              flagged={progress.flagged}
              mode={progress.mode}
              tryoutSubmitted={progress.tryoutSubmitted}
              onSelectGroup={(idx) => navigateToGroup(idx)}
              onJumpToQuestion={(gIdx, num) => navigateToGroup(gIdx, num)}
              onPrevGroup={() => navigateToGroup(progress.activeGroupIndex - 1)}
              onNextGroup={() => navigateToGroup(progress.activeGroupIndex + 1)}
              onSwitchMode={handleSwitchMode}
              onFinishTryout={handleFinishTryoutClick}
            />

            {/* Two-zone reading + grouped questions workspace */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
              {/* Left sticky long-form stimulus */}
              <div className="lg:col-span-6 lg:sticky lg:top-28">
                <StimulusPanel
                  group={activeGroup}
                  fontSizeScale={progress.fontSizeScale}
                  onFontSizeChange={(scale) =>
                    setProgress((prev) => ({ ...prev, fontSizeScale: scale }))
                  }
                  onPlayNarrator={() =>
                    startNarration(
                      `${activeGroup.label}: ${activeGroup.title}`,
                      `stimulus-${activeGroup.id}`,
                      buildStimulusSegments(activeGroup)
                    )
                  }
                  isNarrating={narrator.key === `stimulus-${activeGroup.id}` && narrator.status === 'playing'}
                />
              </div>

              {/* Right column: ALL 5 questions belonging to this stimulus */}
              <div className="space-y-5 lg:col-span-6">
                {groupQuestions.map((question) => (
                  <QuestionCard
                    key={question.number}
                    question={question}
                    mode={progress.mode}
                    tryoutSubmitted={progress.tryoutSubmitted}
                    isActive={progress.activeQuestionNumber === question.number}
                    selectedKey={progress.answers[question.number]}
                    isFlagged={Boolean(progress.flagged[question.number])}
                    discussionOpen={Boolean(openDiscussions[question.number])}
                    activeNarratorKey={
                      narrator.status === 'playing' ? narrator.key : null
                    }
                    onActivate={() =>
                      setProgress((prev) => ({
                        ...prev,
                        activeQuestionNumber: question.number,
                      }))
                    }
                    onSelectOption={(key) => handleSelectOption(question.number, key)}
                    onToggleFlag={() => handleToggleFlag(question.number)}
                    onToggleDiscussion={() => handleToggleDiscussion(question.number)}
                    onPlayQuestion={() =>
                      startNarration(
                        `Soal ${question.number} & Pilihan Jawaban`,
                        `${question.number}-question`,
                        buildQuestionSegments(question)
                      )
                    }
                    onPlayFormal={() =>
                      startNarration(
                        `Pembahasan Formal Soal ${question.number}`,
                        `${question.number}-formal`,
                        buildFormalSegments(question)
                      )
                    }
                    onPlayFast={() =>
                      startNarration(
                        `Strategi Gacor Soal ${question.number}`,
                        `${question.number}-cepat`,
                        buildFastSegments(question)
                      )
                    }
                  />
                ))}

                {/* Bottom quick group navigation */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    disabled={progress.activeGroupIndex === 0}
                    onClick={() => navigateToGroup(progress.activeGroupIndex - 1)}
                    className="min-h-[42px] whitespace-nowrap rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    &larr; Teks Sebelumnya
                  </button>

                  {progress.activeGroupIndex < STIMULUS_GROUPS.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => navigateToGroup(progress.activeGroupIndex + 1)}
                      className="min-h-[42px] whitespace-nowrap rounded-xl bg-cyan-400 px-6 py-2 text-sm font-bold text-slate-950 transition-colors hover:bg-cyan-300"
                    >
                      Teks Berikutnya &rarr;
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleFinishTryoutClick}
                      className="min-h-[42px] whitespace-nowrap rounded-xl bg-gradient-to-r from-amber-400 to-amber-300 px-6 py-2 text-sm font-bold text-slate-950 transition-colors hover:from-amber-300 hover:to-amber-200"
                    >
                      {progress.mode === 'tryout' && !progress.tryoutSubmitted
                        ? 'Selesai Ujian & Lihat Skor'
                        : 'Lihat Laporan Skor IRT'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </main>

          <footer className="border-t border-slate-800/75 bg-[#050a16] px-5 py-4 text-center text-xs text-slate-400">
            {groupMotivation.footer}
          </footer>

          <NarratorBar
            supported={narrator.supported}
            label={narrator.label}
            lang={narrator.lang}
            status={narrator.status}
            speed={narrator.speed}
            chunkIndex={narrator.chunkIndex}
            totalChunks={narrator.totalChunks}
            onPlayResume={handleResumeOrReplay}
            onPause={handlePauseNarrator}
            onStop={stopNarrator}
            onRepeat={handleRepeatNarrator}
            onSpeedChange={handleSpeedChange}
          />
        </div>
      )}

      {view === 'results' && (
        <ResultsPage
          report={irtReport}
          mode={progress.mode}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
          onReviewGroup={(idx) => {
            setView('workspace');
            navigateToGroup(idx);
          }}
          onBackToWorkspace={() => setView('workspace')}
          onGoHome={() => {
            stopNarrator();
            setView('cover');
          }}
          onRequestReset={() => setShowResetDialog(true)}
        />
      )}

      {/* Confirmation: Reset Progres */}
      <ConfirmDialog
        open={showResetDialog}
        title="Reset Seluruh Progres?"
        description="Semua jawaban, tanda ragu-ragu, status pengumpulan try out, dan estimasi skor akan dihapus permanen. Anda akan memulai kembali dari soal nomor 1."
        confirmLabel="Ya, Reset Progres"
        cancelLabel="Batal"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetDialog(false)}
      />

      {/* Confirmation: Selesai Ujian Try Out */}
      <ConfirmDialog
        open={showSubmitDialog}
        title="Selesaikan Try Out?"
        description={
          unansweredCount > 0
            ? `Peringatan: masih ada ${unansweredCount} soal dari ${TOTAL_QUESTIONS} soal yang belum Anda jawab. Setelah ujian diselesaikan, skor estimasi IRT 2PL dan seluruh pembahasan akan dibuka.`
            : 'Seluruh 30 soal sudah terjawab! Yakin ingin mengakhiri Try Out dan melihat laporan estimasi skor IRT 2PL?'
        }
        confirmLabel="Ya, Selesai Ujian"
        cancelLabel="Periksa Lagi"
        variant="primary"
        onConfirm={handleConfirmSubmitTryout}
        onCancel={() => setShowSubmitDialog(false)}
      />

      {/* Notification: Try Out Timer Finished */}
      <ConfirmDialog
        open={showTimeoutNotice}
        title="Waktu Try Out Selesai"
        description="Durasi 42,5 menit telah berakhir. Jawaban Anda otomatis dikunci dan laporan estimasi skor IRT 2PL siap ditampilkan."
        confirmLabel="Lihat Hasil Skor"
        cancelLabel="Tutup"
        variant="primary"
        onConfirm={() => {
          setShowTimeoutNotice(false);
          setView('results');
        }}
        onCancel={() => setShowTimeoutNotice(false)}
      />
    </>
  );
}
