'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Monitor,
  RotateCw,
  Smartphone,
  Tablet,
  X,
  RefreshCw,
  Maximize2,
} from 'lucide-react';

export interface DevicePreset {
  id: string;
  label: string;
  category: 'mobile' | 'tablet' | 'desktop';
  width: number;
  height: number;
  hasDynamicIsland?: boolean;
}

export const DEVICE_PRESETS: DevicePreset[] = [
  { id: 'galaxy-s24', label: 'Galaxy S24', category: 'mobile', width: 360, height: 780 },
  { id: 'iphone-se', label: 'iPhone SE', category: 'mobile', width: 375, height: 667 },
  {
    id: 'iphone-16-pro',
    label: 'iPhone 16 Pro',
    category: 'mobile',
    width: 393,
    height: 852,
    hasDynamicIsland: true,
  },
  {
    id: 'iphone-16-max',
    label: 'iPhone 16 Pro Max',
    category: 'mobile',
    width: 430,
    height: 932,
    hasDynamicIsland: true,
  },
  { id: 'ipad-mini', label: 'iPad Mini', category: 'tablet', width: 768, height: 1024 },
  { id: 'desktop-1440', label: 'Desktop 1440', category: 'desktop', width: 1440, height: 900 },
];

const QUICK_SECTIONS = [
  { id: 'top', label: 'Hero' },
  { id: 'company', label: '01 Group' },
  { id: 'services', label: '02 Services' },
  { id: 'approach', label: '03 Approach' },
  { id: 'jurisdictions', label: '04 Desks' },
  { id: 'client-note', label: 'Client Note' },
  { id: 'contact', label: '05 Contact' },
];

function getTailwindBreakpoint(width: number): string {
  if (width >= 1536) return '2xl';
  if (width >= 1280) return 'xl';
  if (width >= 1024) return 'lg';
  if (width >= 768) return 'md';
  if (width >= 640) return 'sm';
  return 'xs (mobile)';
}

interface DeviceEmulatorProps {
  initialDeviceId?: string;
  onClose: () => void;
}

export function DeviceEmulator({
  initialDeviceId = 'iphone-16-pro',
  onClose,
}: DeviceEmulatorProps) {
  const [selectedId, setSelectedId] = useState(initialDeviceId);
  const [landscape, setLandscape] = useState(false);
  const [zoomMode, setZoomMode] = useState<'auto' | '75' | '100'>('auto');
  const [reloadSeed, setReloadSeed] = useState(0);
  const [stageSize, setStageSize] = useState({ width: 1200, height: 760 });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const preset = useMemo(
    () => DEVICE_PRESETS.find((d) => d.id === selectedId) ?? DEVICE_PRESETS[2],
    [selectedId]
  );

  const viewportWidth = landscape && preset.category !== 'desktop' ? preset.height : preset.width;
  const viewportHeight = landscape && preset.category !== 'desktop' ? preset.width : preset.height;

  useEffect(() => {
    const updateStage = () => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      setStageSize({ width: rect.width, height: rect.height });
    };
    updateStage();
    window.addEventListener('resize', updateStage);
    return () => window.removeEventListener('resize', updateStage);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const scale = useMemo(() => {
    if (zoomMode === '100') return 1;
    if (zoomMode === '75') return 0.75;
    const bezelX = preset.category === 'desktop' ? 40 : 48;
    const bezelY = preset.category === 'desktop' ? 76 : 76;
    const availW = Math.max(300, stageSize.width - 48);
    const availH = Math.max(300, stageSize.height - 48);
    const fitW = availW / (viewportWidth + bezelX);
    const fitH = availH / (viewportHeight + bezelY);
    return Math.min(1, Math.max(0.35, Math.min(fitW, fitH)));
  }, [zoomMode, stageSize, viewportWidth, viewportHeight, preset.category]);

  const embedUrl = useMemo(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('embed', '1');
    if (reloadSeed > 0) {
      url.searchParams.set('r', String(reloadSeed));
    }
    return url.toString();
  }, [reloadSeed]);

  const jumpToSection = (sectionId: string) => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'AVEREXA_SCROLL_TO', sectionId },
      window.location.origin
    );
  };

  const breakpoint = getTailwindBreakpoint(viewportWidth);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#0B1411] text-[#F5F3EE]"
      role="dialog"
      aria-modal="true"
      aria-label="Real-Time Responsive Device Emulator"
    >
      {/* Top Emulator Control Bar */}
      <div className="border-b border-[#243832] bg-[#0F1C18] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-7 h-7 border border-[#354E46] flex items-center justify-center shrink-0">
            <Smartphone className="w-3.5 h-3.5 text-[#D6633B]" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#F5F3EE] truncate">
              Real-Time Responsive Emulator
            </p>
            <p className="font-mono text-[10px] text-[#8E9E98] tabular-nums">
              {viewportWidth} × {viewportHeight}px · Tailwind {breakpoint} · {Math.round(scale * 100)}%
            </p>
          </div>
        </div>

        {/* Device Selector Buttons */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
          {DEVICE_PRESETS.map((device) => {
            const active = device.id === preset.id;
            const Icon =
              device.category === 'mobile'
                ? Smartphone
                : device.category === 'tablet'
                ? Tablet
                : Monitor;
            return (
              <button
                key={device.id}
                type="button"
                onClick={() => {
                  setSelectedId(device.id);
                  if (device.category === 'desktop') setLandscape(false);
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#C85028] text-white border-[#C85028]'
                    : 'bg-[#162621] text-[#C5D0CB] border-[#243832] hover:border-[#3E5C53] hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{device.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          {preset.category !== 'desktop' && (
            <button
              type="button"
              onClick={() => setLandscape((prev) => !prev)}
              title="Rotate orientation"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                landscape
                  ? 'bg-[#243832] text-white border-[#4A6A60]'
                  : 'bg-[#162621] text-[#C5D0CB] border-[#243832] hover:text-white'
              }`}
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{landscape ? 'Landscape' : 'Portrait'}</span>
            </button>
          )}

          <div className="hidden md:flex items-center border border-[#243832] bg-[#162621]">
            {(['auto', '75', '100'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setZoomMode(mode)}
                className={`px-2 py-1.5 font-mono text-[10px] uppercase cursor-pointer transition-colors ${
                  zoomMode === mode
                    ? 'bg-[#243832] text-white'
                    : 'text-[#8E9E98] hover:text-white'
                }`}
              >
                {mode === 'auto' ? 'Fit' : `${mode}%`}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setReloadSeed((s) => s + 1)}
            title="Reload preview frame"
            aria-label="Reload preview frame"
            className="w-8 h-8 inline-flex items-center justify-center bg-[#162621] border border-[#243832] text-[#C5D0CB] hover:text-white transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium bg-[#F5F3EE] text-[#0F1C18] hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Full View</span>
            <X className="w-3.5 h-3.5 ml-0.5" />
          </button>
        </div>
      </div>

      {/* Section Quick-Jump Bar */}
      <div className="border-b border-[#1D302A] bg-[#0D1814] px-4 py-1.5 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7A8C85] mr-1 whitespace-nowrap">
            Jump to section:
          </span>
          {QUICK_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => jumpToSection(sec.id)}
              className="px-2 py-1 text-[11px] text-[#B7C4BF] hover:text-white hover:bg-[#1B2D27] transition-colors whitespace-nowrap cursor-pointer"
            >
              {sec.label}
            </button>
          ))}
        </div>
        <span className="hidden lg:inline font-mono text-[10px] text-[#7A8C85] whitespace-nowrap">
          Live iframe viewport · CSS media queries active
        </span>
      </div>

      {/* Emulated Device Stage */}
      <div
        ref={stageRef}
        className="flex-1 overflow-auto flex items-center justify-center p-6 bg-[radial-gradient(#1D302A_1px,transparent_1px)] [background-size:20px_20px]"
      >
        <div
          style={{
            width: `${(viewportWidth + (preset.category === 'desktop' ? 24 : 28)) * scale}px`,
            height: `${(viewportHeight + (preset.category === 'desktop' ? 54 : 52)) * scale}px`,
          }}
          className="relative flex items-center justify-center shrink-0"
        >
          <div
            style={{
              width: `${viewportWidth + (preset.category === 'desktop' ? 24 : 28)}px`,
              height: `${viewportHeight + (preset.category === 'desktop' ? 54 : 52)}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
            className={`absolute top-0 left-0 flex flex-col bg-[#161B19] border border-[#31443E] shadow-[0_30px_80px_rgba(0,0,0,0.65)] ${
              preset.category === 'mobile'
                ? 'rounded-[40px] p-3.5'
                : preset.category === 'tablet'
                ? 'rounded-[24px] p-3.5'
                : 'rounded-[10px] p-3'
            }`}
          >
            {/* Hardware Top Chrome */}
            {preset.category === 'desktop' ? (
              <div className="h-7 flex items-center justify-between px-2 pb-2 text-[10px] font-mono text-[#8E9E98] select-none">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3A4D47]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3A4D47]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3A4D47]" />
                </div>
                <div className="px-3 py-0.5 bg-[#0F1C18] border border-[#243832] text-[#A9B8B2]">
                  averexaglobal.com — {viewportWidth}×{viewportHeight}
                </div>
                <span className="text-[#D6633B]">{breakpoint}</span>
              </div>
            ) : (
              <div className="h-6 flex items-center justify-between px-3 pb-1 text-[10px] font-mono text-[#A9B8B2] select-none">
                <span>9:41</span>
                {preset.hasDynamicIsland && !landscape ? (
                  <span className="w-24 h-4 rounded-full bg-[#090C0B] border border-[#25332E]" />
                ) : (
                  <span className="w-12 h-1.5 rounded-full bg-[#25332E]" />
                )}
                <span>5G · 100%</span>
              </div>
            )}

            {/* Live Responsive Iframe Viewport */}
            <div
              className={`flex-1 overflow-hidden bg-[#F5F3EE] border border-[#243832] ${
                preset.category === 'mobile'
                  ? 'rounded-[28px]'
                  : preset.category === 'tablet'
                  ? 'rounded-[12px]'
                  : 'rounded-[4px]'
              }`}
            >
              <iframe
                ref={iframeRef}
                title={`Averexa Global preview on ${preset.label}`}
                src={embedUrl}
                style={{ width: `${viewportWidth}px`, height: `${viewportHeight}px` }}
                className="block border-0 bg-[#F5F3EE]"
              />
            </div>

            {/* Bottom Home Indicator */}
            {preset.category !== 'desktop' && (
              <div className="h-4 flex items-center justify-center pt-1.5">
                <span className="w-28 h-1 rounded-full bg-[#3A4B45]" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
