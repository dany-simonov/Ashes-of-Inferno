import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import compiledStoryJson from './story/compiled.json';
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
    library_hero: './assets/places/library_hero.jpg',
    menu_hero: './assets/places/menu_hero.jpg',
    ruins_mist: './assets/places/ruins_mist.jpg',
  },
  portraits: {},
  music: {
    library_theme: './assets/music/library_theme_v2.mp3',
    ash_theme: './assets/music/ash_theme.mp3',
    kriptos_theme: './assets/music/kriptos_theme.mp3',
  },
};

export function App() {
  const [manifest, setManifest] = useState<AssetManifest>(FALLBACK_MANIFEST);
  const [settings, setSettings] = useState<GameSettings>(() => loadSettings());
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [inspectBg, setInspectBg] = useState(false);
  const [mode, setMode] = useState<ScreenMode>('library');
  const [saves, setSaves] = useState<Record<string, SaveSlot>>(() => loadAllSaves());
  const [scene, setScene] = useState<StorySceneState | null>(null);
  const [sceneNonce, setSceneNonce] = useState(0);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [librarySettingsOpen, setLibrarySettingsOpen] = useState(false);
  const [savesOpen, setSavesOpen] = useState(false);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [codexOpen, setCodexOpen] = useState(false);
  const [stateOpen, setStateOpen] = useState(false);

  const engineRef = useRef<InkEngine | null>(null);
  if (!engineRef.current) {
    engineRef.current = new InkEngine(compiledStoryJson as Record<string, unknown>);
  }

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
    if (mode === 'menu') return manifest.music.ash_theme;
    const key = scene?.musicKey ?? 'ash_theme';
    return manifest.music[key] ?? manifest.music.ash_theme;
  }, [mode, scene?.musicKey, manifest.music]);

  const activeBgSrc = useMemo(() => {
    if (mode === 'library') {
      return manifest.places.library_hero ?? manifest.places.menu_hero ?? manifest.places.ruins_mist;
    }
    if (mode === 'menu') {
      return manifest.places.menu_hero ?? manifest.places.ruins_mist;
    }
    const key = scene?.bgKey ?? 'ruins_mist';
    return manifest.places[key] ?? manifest.places.ruins_mist;
  }, [mode, scene?.bgKey, manifest.places]);

  useEffect(() => {
    if (activeMusicSrc) {
      audioEngine.playTrack(activeMusicSrc);
    }
  }, [activeMusicSrc]);

  const writeAutoSave = useCallback((nextScene: StorySceneState) => {
    const engine = engineRef.current;
    if (!engine) return;
    const snippet = (nextScene.paragraphs[0] ?? '').slice(0, 140);
    const updated = persistSave({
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
    });
    setSaves(updated);
  }, []);

  useEffect(() => {
    if (mode !== 'playing') setInspectBg(false);
  }, [mode]);

  const handleNewGame = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    audioEngine.unlock();
    engine.reset(compiledStoryJson as Record<string, unknown>);
    const firstScene = engine.advance();
    setScene(firstScene);
    setSceneNonce((n) => n + 1);
    setMode('playing');
    writeAutoSave(firstScene);
  }, [writeAutoSave]);

  const handleJumpChapter = useCallback(
    (chapter: ChapterDefinition) => {
      const engine = engineRef.current;
      if (!engine) return;
      audioEngine.unlock();
      engine.reset(compiledStoryJson as Record<string, unknown>);
      const nextScene = engine.jumpToKnot(chapter.knot, chapter.preset);
      setScene(nextScene);
      setSceneNonce((n) => n + 1);
      setChaptersOpen(false);
      setMode('playing');
      writeAutoSave(nextScene);
    },
    [writeAutoSave]
  );

  const handleLoadSlot = useCallback((slot: SaveSlot) => {
    const engine = engineRef.current;
    if (!engine) return;
    audioEngine.unlock();
    try {
      engine.reset(compiledStoryJson as Record<string, unknown>);
      engine.loadStateJson(slot.inkState, {
        bgKey: slot.bgKey,
        musicKey: slot.sceneSnapshot?.musicKey,
      });
      const restored = slot.sceneSnapshot
        ? { ...slot.sceneSnapshot, bgKey: slot.bgKey, toast: undefined }
        : { ...engine.advance(), bgKey: slot.bgKey };
      engine.syncMedia(restored.bgKey, restored.musicKey);
      setScene(restored);
      setSceneNonce((n) => n + 1);
      setSavesOpen(false);
      setMode('playing');
    } catch {
      handleNewGame();
    }
  }, [handleNewGame]);

  const handleContinue = useCallback(() => {
    const latest = getLatestSave(saves);
    if (latest) {
      handleLoadSlot(latest);
    } else {
      handleNewGame();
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
      const updated = persistSave({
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
      });
      setSaves(updated);
    },
    [scene]
  );

  const handleDeleteSlot = useCallback((slotId: string) => {
    setSaves(deleteSave(slotId));
  }, []);

  const handleClearSaves = useCallback(() => {
    clearAllSaves();
    setSaves({});
  }, []);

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
      className={`relative h-full w-full overflow-hidden bg-[#07080a] ${mode === 'library' ? 'vault-theme' : 'inferno-theme'}`}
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
        variant={mode === 'library' ? 'dust' : 'ash'}
      />
      <div className="grain-overlay" aria-hidden="true" />

      {mode === 'library' ? (
        <LibraryScreen
          manifest={manifest}
          settings={settings}
          hasAshesSave={Boolean(latestSave)}
          muted={muted}
          isFullscreen={isFullscreen}
          settingsOpen={librarySettingsOpen}
          onChangeSettings={setSettings}
          onOpenSettings={() => setLibrarySettingsOpen(true)}
          onCloseSettings={() => setLibrarySettingsOpen(false)}
          onToggleMute={() => setMuted((m) => !m)}
          onToggleFullscreen={() => void handleToggleFullscreen()}
          onSelectBook={(book) => {
            if (book.id === 'ashes-of-inferno') {
              setLibrarySettingsOpen(false);
              setMode('menu');
            }
          }}
        />
      ) : mode === 'menu' ? (
        <MainMenu
          latestSave={latestSave}
          muted={muted}
          isFullscreen={isFullscreen}
          onToggleMute={() => setMuted((m) => !m)}
          onToggleFullscreen={() => void handleToggleFullscreen()}
          onBackToLibrary={() => setMode('library')}
          onNewGame={handleNewGame}
          onContinue={handleContinue}
          onOpenChapters={() => setChaptersOpen(true)}
          onOpenSaves={() => setSavesOpen(true)}
          onOpenCodex={() => setCodexOpen(true)}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      ) : (
        scene && (
          <ReaderView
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
        onLoadSlot={handleLoadSlot}
        onDeleteSlot={handleDeleteSlot}
        onClose={() => setSavesOpen(false)}
      />

      <ChaptersModal
        open={chaptersOpen}
        manifest={manifest}
        onSelectChapter={handleJumpChapter}
        onClose={() => setChaptersOpen(false)}
      />

      <CodexDrawer
        open={codexOpen}
        unlockedIds={unlockedCodex}
        onClose={() => setCodexOpen(false)}
      />

      <StateDrawer
        open={stateOpen}
        scene={scene}
        onClose={() => setStateOpen(false)}
      />
    </div>
  );
}
