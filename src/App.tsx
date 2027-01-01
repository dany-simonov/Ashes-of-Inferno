import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ASHES_BOOK,
  DESCENT_BOOK,
  NAV_BOOK,
  OCTAVE_BOOK,
  PLAYABLE_BOOKS,
  type BookConfig,
} from './data/books/registry';
import type {
  AssetManifest,
  GameSettings,
  SaveSlot,
  ScreenMode,
  StorySceneState,
} from './types/game';
import { InkEngine } from './engine/inkEngine';
import { audioEngine } from './engine/audioEngine';
import { loadSettings, saveSettings } from './engine/settingsStore';
import {
  AUTO_SAVE_ID,
  clearAllSaves,
  deleteSave,
  getLatestSave,
  loadAllSaves,
  persistSave,
} from './engine/saveStore';
import { BackgroundStage } from './components/BackgroundStage';
import { AshParticles } from './components/AshParticles';
import { LibraryScreen } from './library/LibraryScreen';
import { MainMenu } from './components/MainMenu';
import { ReaderView } from './components/ReaderView';
import { SettingsModal } from './components/SettingsModal';
import { SavesModal } from './components/SavesModal';
import { ChaptersModal } from './components/ChaptersModal';
import type { ChapterDefinition } from './data/chapters';
import { CodexDrawer } from './components/CodexDrawer';
import { StateDrawer } from './components/StateDrawer';

const FALLBACK_MANIFEST: AssetManifest = {
  places: {
    library_hero: './assets/shared/library_hero.jpg',
    menu_hero: './assets/books/ashes-of-inferno/places/menu_hero.jpg',
    ruins_mist: './assets/books/ashes-of-inferno/places/ruins_mist.jpg',
  },
  portraits: {},
  music: {
    library_theme: './assets/music/library_theme_v2.mp3',
    ash_theme: './assets/music/ash_theme.mp3',
    kriptos_theme: './assets/music/kriptos_theme.mp3',
    octave_organ: './assets/music/octave_organ.mp3',
    octave_chant: './assets/music/octave_chant.mp3',
    octave_frescobaldi: './assets/music/octave_frescobaldi.mp3',
    octave_cello: './assets/music/octave_cello.mp3',
    octave_polyphony: './assets/music/octave_polyphony.mp3',
    octave_bells: './assets/music/octave_bells.mp3',
  },
};

export function App() {
  const [manifest, setManifest] = useState<AssetManifest>(FALLBACK_MANIFEST);
  const [settings, setSettings] = useState<GameSettings>(() => loadSettings());
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [inspectBg, setInspectBg] = useState(false);
  const [mode, setMode] = useState<ScreenMode>('library');
  const [activeBookId, setActiveBookId] = useState<string>(ASHES_BOOK.id);
  const [bookLoading, setBookLoading] = useState(false);
  const [saves, setSaves] = useState<Record<string, SaveSlot>>(() =>
    loadAllSaves(ASHES_BOOK.saveNamespace)
  );
  const [scene, setScene] = useState<StorySceneState | null>(null);
  const [sceneNonce, setSceneNonce] = useState(0);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [librarySettingsOpen, setLibrarySettingsOpen] = useState(false);
  const [savesOpen, setSavesOpen] = useState(false);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [codexOpen, setCodexOpen] = useState(false);
  const [stateOpen, setStateOpen] = useState(false);

  const activeBook: BookConfig = PLAYABLE_BOOKS[activeBookId] ?? ASHES_BOOK;
  const engineRef = useRef<InkEngine | null>(null);
  const storyCacheRef = useRef<Record<string, Record<string, unknown>>>({});

  const ensureBookStory = useCallback(async (book: BookConfig) => {
    if (!storyCacheRef.current[book.id]) {
      storyCacheRef.current[book.id] = await book.loadCompiledStory();
    }
    return storyCacheRef.current[book.id];
  }, []);

  const hasSaveByBook = useMemo(
    () => ({
      [ASHES_BOOK.id]: Boolean(getLatestSave(loadAllSaves(ASHES_BOOK.saveNamespace))),
      [DESCENT_BOOK.id]: Boolean(getLatestSave(loadAllSaves(DESCENT_BOOK.saveNamespace))),
      [OCTAVE_BOOK.id]: Boolean(getLatestSave(loadAllSaves(OCTAVE_BOOK.saveNamespace))),
      [NAV_BOOK.id]: Boolean(getLatestSave(loadAllSaves(NAV_BOOK.saveNamespace))),
    }),
    // Re-evaluate when returning to library or changing saves
    [saves, mode]
  );

  useEffect(() => {
    fetch('./assets/manifest.json')
      .then((res) => (res.ok ? res.json() : FALLBACK_MANIFEST))
      .then((data: AssetManifest) => setManifest(data))
      .catch(() => setManifest(FALLBACK_MANIFEST));
  }, []);

  useEffect(() => {
    saveSettings(settings);
    audioEngine.setVolumes(muted ? 0 : settings.musicVolume, settings.sfxVolume);
  }, [settings, muted]);

  useEffect(() => {
    const syncFullscreen = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    syncFullscreen();
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => document.removeEventListener('fullscreenchange', syncFullscreen);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Браузер может запретить программный вход в полный экран без прямого клика
    }
  }, []);

  const activeMusicSrc = useMemo(() => {
    if (mode === 'library') return manifest.music.library_theme ?? manifest.music.ash_theme;
    if (mode === 'menu') {
      return manifest.music[activeBook.menuMusicKey] ?? manifest.music.ash_theme;
    }
    const key = scene?.musicKey ?? activeBook.menuMusicKey;
    return manifest.music[key] ?? manifest.music[activeBook.menuMusicKey] ?? manifest.music.ash_theme;
  }, [mode, scene?.musicKey, manifest.music, activeBook.menuMusicKey]);

  const activeBgSrc = useMemo(() => {
    if (mode === 'library') {
      return manifest.places.library_hero ?? manifest.places.menu_hero ?? manifest.places.ruins_mist;
    }
    if (mode === 'menu') {
      return manifest.places[activeBook.menuHeroKey] ?? manifest.places.menu_hero ?? manifest.places.ruins_mist;
    }
    const key = scene?.bgKey ?? activeBook.fallbackBgKey;
    return manifest.places[key] ?? manifest.places[activeBook.fallbackBgKey] ?? manifest.places.ruins_mist;
  }, [mode, scene?.bgKey, manifest.places, activeBook.menuHeroKey, activeBook.fallbackBgKey]);

  useEffect(() => {
    if (activeMusicSrc) {
      audioEngine.playTrack(activeMusicSrc);
    }
  }, [activeMusicSrc]);

  const writeAutoSave = useCallback(
    (nextScene: StorySceneState) => {
      const engine = engineRef.current;
      if (!engine) return;
      const snippet = (nextScene.paragraphs[0] ?? '').slice(0, 140);
      const updated = persistSave(
        {
          id: AUTO_SAVE_ID,
          label: 'Автосохранение',
          isAuto: true,
          timestamp: Date.now(),
          chapterTitle: nextScene.chapterTitle,
          locationName: nextScene.locationName,
          levelNum: nextScene.levelNum,
          snippet,
          bgKey: nextScene.bgKey,
          inkState: engine.getStateJson(),
          sceneSnapshot: nextScene,
        },
        activeBook.saveNamespace
      );
      setSaves(updated);
    },
    [activeBook.saveNamespace]
  );

  useEffect(() => {
    if (mode !== 'playing') setInspectBg(false);
  }, [mode]);

  const handleOpenBook = useCallback(
    async (bookId: string) => {
      const book = PLAYABLE_BOOKS[bookId];
      if (!book) return;
      setLibrarySettingsOpen(false);
      setSettingsOpen(false);
      setSavesOpen(false);
      setChaptersOpen(false);
      setCodexOpen(false);
      setStateOpen(false);
      setActiveBookId(book.id);
      setSaves(loadAllSaves(book.saveNamespace));
      setScene(null);
      setBookLoading(true);
      setMode('menu');
      try {
        const compiled = await ensureBookStory(book);
        if (!engineRef.current) {
          engineRef.current = new InkEngine(compiled, book.engineSchema);
        } else {
          engineRef.current.reset(compiled, book.engineSchema);
        }
      } finally {
        setBookLoading(false);
      }
    },
    [ensureBookStory]
  );

  const handleNewGame = useCallback(async () => {
    audioEngine.unlock();
    setBookLoading(true);
    try {
      const compiled = await ensureBookStory(activeBook);
      if (!engineRef.current) {
        engineRef.current = new InkEngine(compiled, activeBook.engineSchema);
      } else {
        engineRef.current.reset(compiled, activeBook.engineSchema);
      }
      const firstScene = engineRef.current.advance();
      setScene(firstScene);
      setSceneNonce((n) => n + 1);
      setMode('playing');
      writeAutoSave(firstScene);
    } finally {
      setBookLoading(false);
    }
  }, [activeBook, ensureBookStory, writeAutoSave]);

  const handleJumpChapter = useCallback(
    async (chapter: ChapterDefinition) => {
      audioEngine.unlock();
      setBookLoading(true);
      try {
        const compiled = await ensureBookStory(activeBook);
        if (!engineRef.current) {
          engineRef.current = new InkEngine(compiled, activeBook.engineSchema);
        } else {
          engineRef.current.reset(compiled, activeBook.engineSchema);
        }
        const nextScene = engineRef.current.jumpToKnot(chapter.knot, chapter.preset);
        setScene(nextScene);
        setSceneNonce((n) => n + 1);
        setChaptersOpen(false);
        setMode('playing');
        writeAutoSave(nextScene);
      } finally {
        setBookLoading(false);
      }
    },
    [activeBook, ensureBookStory, writeAutoSave]
  );

  const handleLoadSlot = useCallback(
    async (slot: SaveSlot) => {
      audioEngine.unlock();
      setBookLoading(true);
      try {
        const compiled = await ensureBookStory(activeBook);
        if (!engineRef.current) {
          engineRef.current = new InkEngine(compiled, activeBook.engineSchema);
        } else {
          engineRef.current.reset(compiled, activeBook.engineSchema);
        }
        engineRef.current.loadStateJson(slot.inkState, {
          bgKey: slot.bgKey,
          musicKey: slot.sceneSnapshot?.musicKey,
        });
        const restored = slot.sceneSnapshot
          ? { ...slot.sceneSnapshot, bgKey: slot.bgKey, toast: undefined }
          : { ...engineRef.current.advance(), bgKey: slot.bgKey };
        engineRef.current.syncMedia(restored.bgKey, restored.musicKey);
        setScene(restored);
        setSceneNonce((n) => n + 1);
        setSavesOpen(false);
        setMode('playing');
      } catch {
        await handleNewGame();
      } finally {
        setBookLoading(false);
      }
    },
    [activeBook, ensureBookStory, handleNewGame]
  );

  const handleContinue = useCallback(() => {
    const latest = getLatestSave(saves);
    if (latest) {
      void handleLoadSlot(latest);
    } else {
      void handleNewGame();
    }
  }, [saves, handleLoadSlot, handleNewGame]);

  const handleChoose = useCallback(
    (choiceIndex: number) => {
      const engine = engineRef.current;
      if (!engine) return;
      audioEngine.unlock();
      const prevRunesCount = scene
        ? Object.values(scene.runes).filter(Boolean).length
        : 0;
      const nextScene = engine.choose(choiceIndex);
      const nextRunesCount = Object.values(nextScene.runes).filter(Boolean).length;
      if (nextRunesCount > prevRunesCount) {
        audioEngine.playSfx('rune');
      }
      setScene(nextScene);
      setSceneNonce((n) => n + 1);
      writeAutoSave(nextScene);
    },
    [scene, writeAutoSave]
  );

  const handleSaveToSlot = useCallback(
    (slotId: string, label: string) => {
      const engine = engineRef.current;
      if (!engine || !scene) return;
      const snippet = (scene.paragraphs[0] ?? '').slice(0, 140);
      const updated = persistSave(
        {
          id: slotId,
          label,
          timestamp: Date.now(),
          chapterTitle: scene.chapterTitle,
          locationName: scene.locationName,
          levelNum: scene.levelNum,
          snippet,
          bgKey: scene.bgKey,
          inkState: engine.getStateJson(),
          sceneSnapshot: scene,
        },
        activeBook.saveNamespace
      );
      setSaves(updated);
    },
    [scene, activeBook.saveNamespace]
  );

  const handleDeleteSlot = useCallback(
    (slotId: string) => {
      setSaves(deleteSave(slotId, activeBook.saveNamespace));
    },
    [activeBook.saveNamespace]
  );

  const handleClearSaves = useCallback(() => {
    clearAllSaves(activeBook.saveNamespace);
    setSaves({});
  }, [activeBook.saveNamespace]);

  // Горячие клавиши под ноутбук
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'f' || e.key === 'F' || e.key === 'а' || e.key === 'А') {
        const target = e.target as HTMLElement | null;
        if (!target?.closest('input, textarea, select')) {
          e.preventDefault();
          void handleToggleFullscreen();
        }
        return;
      }

      if (e.key === 'h' || e.key === 'H' || e.key === 'р' || e.key === 'Р') {
        const target = e.target as HTMLElement | null;
        if (
          mode === 'playing' &&
          !librarySettingsOpen &&
          !settingsOpen &&
          !savesOpen &&
          !chaptersOpen &&
          !codexOpen &&
          !stateOpen &&
          !target?.closest('input, textarea, select')
        ) {
          e.preventDefault();
          setInspectBg((v) => !v);
        }
        return;
      }

      if (e.key === 'Escape') {
        if (inspectBg) setInspectBg(false);
        else if (librarySettingsOpen) setLibrarySettingsOpen(false);
        else if (settingsOpen) setSettingsOpen(false);
        else if (savesOpen) setSavesOpen(false);
        else if (chaptersOpen) setChaptersOpen(false);
        else if (codexOpen) setCodexOpen(false);
        else if (stateOpen) setStateOpen(false);
        else if (mode === 'playing') setMode('menu');
        else if (mode === 'menu') setMode('library');
        return;
      }

      if (librarySettingsOpen || settingsOpen || savesOpen || chaptersOpen || codexOpen || stateOpen || mode !== 'playing' || !scene) {
        return;
      }

      if (inspectBg) {
        if (e.code === 'Space' || e.key === 'Enter') {
          e.preventDefault();
          setInspectBg(false);
        }
        return;
      }

      if (e.key === 'c' || e.key === 'с' || e.key === 'C' || e.key === 'С') {
        setCodexOpen(true);
        return;
      }
      if (e.key === 'r' || e.key === 'к' || e.key === 'R' || e.key === 'К') {
        setStateOpen(true);
        return;
      }

      if (e.code === 'Space' || e.key === 'Enter') {
        // Не перехватываем нажатия, если фокус уже стоит на кнопке или поле ввода — иначе двойное срабатывание!
        const target = e.target as HTMLElement | null;
        if (target?.closest('button, input, textarea, select, [role="button"]')) {
          return;
        }
        const single =
          scene.choices.length === 1 && !scene.choices[0].lockedReason
            ? scene.choices[0]
            : null;
        if (single) {
          e.preventDefault();
          audioEngine.unlock();
          audioEngine.playSfx('turn');
          handleChoose(single.index);
        }
        return;
      }

      if (['1', '2', '3', '4'].includes(e.key)) {
        const num = Number(e.key);
        const unlocked = scene.choices.filter((c) => !c.lockedReason);
        const target = unlocked[num - 1];
        if (target) {
          e.preventDefault();
          audioEngine.unlock();
          audioEngine.playSfx('turn');
          handleChoose(target.index);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    mode,
    scene,
    inspectBg,
    librarySettingsOpen,
    settingsOpen,
    savesOpen,
    chaptersOpen,
    codexOpen,
    stateOpen,
    handleChoose,
    handleToggleFullscreen,
  ]);

  const latestSave = getLatestSave(saves);
  const unlockedCodex = useMemo(
    () => scene?.codexUnlocked ?? [],
    [scene?.codexUnlocked]
  );
  const bgVariant =
    mode === 'library' || mode === 'menu'
      ? 'menu'
      : scene?.format === 'spread'
        ? 'spread'
        : 'reading';
  const bgDim =
    mode === 'library'
      ? 0
      : mode === 'menu'
        ? 0
        : scene?.format === 'spread'
          ? 0.44
          : scene?.format === 'camp'
            ? 0.58
            : 0.64;
  const bgBlurLevel =
    mode !== 'playing'
      ? 'none'
      : scene?.format === 'spread'
        ? 'soft'
        : 'reading';

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#07080a] ${mode === 'library' ? 'vault-theme' : activeBook.themeClass}`}
      onPointerDown={() => audioEngine.unlock()}
    >
      <BackgroundStage
        src={activeBgSrc}
        motionEnabled={settings.bgMotionEnabled}
        variant={bgVariant}
        blurLevel={bgBlurLevel}
        inspect={mode === 'playing' && inspectBg}
        dim={bgDim}
      />
      <AshParticles
        enabled={settings.particlesEnabled && !(mode === 'playing' && inspectBg)}
        density={mode === 'playing' ? 'low' : 'normal'}
        variant={mode === 'library' ? 'dust' : activeBook.particleVariant}
      />
      <div className="grain-overlay" aria-hidden="true" />

      {bookLoading && (
        <div className="pointer-events-none fixed bottom-6 right-8 z-40 text-[11px] tracking-[0.2em] text-[#c9b27a] uppercase">
          Открываем книгу…
        </div>
      )}

      {mode === 'library' ? (
        <LibraryScreen
          manifest={manifest}
          settings={settings}
          savedBookIds={hasSaveByBook}
          muted={muted}
          isFullscreen={isFullscreen}
          settingsOpen={librarySettingsOpen}
          onChangeSettings={setSettings}
          onOpenSettings={() => setLibrarySettingsOpen(true)}
          onCloseSettings={() => setLibrarySettingsOpen(false)}
          onToggleMute={() => setMuted((m) => !m)}
          onToggleFullscreen={() => void handleToggleFullscreen()}
          onSelectBook={(book) => {
            if (PLAYABLE_BOOKS[book.id]) {
              void handleOpenBook(book.id);
            }
          }}
        />
      ) : mode === 'menu' ? (
        <MainMenu
          book={activeBook}
          latestSave={latestSave}
          muted={muted}
          isFullscreen={isFullscreen}
          onToggleMute={() => setMuted((m) => !m)}
          onToggleFullscreen={() => void handleToggleFullscreen()}
          onBackToLibrary={() => setMode('library')}
          onNewGame={() => void handleNewGame()}
          onContinue={handleContinue}
          onOpenChapters={() => setChaptersOpen(true)}
          onOpenSaves={() => setSavesOpen(true)}
          onOpenCodex={() => setCodexOpen(true)}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      ) : (
        scene && (
          <ReaderView
            book={activeBook}
            scene={scene}
            manifest={manifest}
            settings={settings}
            muted={muted}
            isFullscreen={isFullscreen}
            inspectBg={inspectBg}
            sceneNonce={sceneNonce}
            onChoose={handleChoose}
            onReturnMenu={() => setMode('menu')}
            onOpenSaves={() => setSavesOpen(true)}
            onOpenCodex={() => setCodexOpen(true)}
            onOpenState={() => setStateOpen(true)}
            onOpenSettings={() => setSettingsOpen(true)}
            onToggleMute={() => setMuted((m) => !m)}
            onToggleFullscreen={() => void handleToggleFullscreen()}
            onToggleInspectBg={() => setInspectBg((v) => !v)}
          />
        )
      )}

      <SettingsModal
        open={settingsOpen}
        book={activeBook}
        settings={settings}
        onChange={setSettings}
        onClearSaves={handleClearSaves}
        onClose={() => setSettingsOpen(false)}
      />

      <SavesModal
        open={savesOpen}
        canSaveNow={Boolean(scene)}
        saves={saves}
        manifest={manifest}
        onSaveToSlot={handleSaveToSlot}
        onLoadSlot={(slot) => void handleLoadSlot(slot)}
        onDeleteSlot={handleDeleteSlot}
        onClose={() => setSavesOpen(false)}
      />

      <ChaptersModal
        open={chaptersOpen}
        book={activeBook}
        manifest={manifest}
        onSelectChapter={(ch) => void handleJumpChapter(ch)}
        onClose={() => setChaptersOpen(false)}
      />

      <CodexDrawer
        open={codexOpen}
        book={activeBook}
        unlockedIds={unlockedCodex}
        onClose={() => setCodexOpen(false)}
      />

      <StateDrawer
        open={stateOpen}
        book={activeBook}
        scene={scene}
        onClose={() => setStateOpen(false)}
      />
    </div>
  );
}
