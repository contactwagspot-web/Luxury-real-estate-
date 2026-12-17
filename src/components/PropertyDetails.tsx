import { useState } from 'react';
import { X, Maximize2 } from 'lucide-react';
import {
  ARCHITECTURAL_HIGHLIGHTS,
  ESTATE_METADATA,
  FLOOR_PLAN_LEVELS,
  GALLERY_ITEMS,
  PROPERTY_METRICS,
  type GalleryItem,
} from '../assets/propertyData';

export function PropertyDetails() {
  const [activeLevelId, setActiveLevelId] = useState<'ground' | 'upper' | 'lower'>('ground');
  const [selectedZoneCode, setSelectedZoneCode] = useState<string>('02');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeLevel =
    FLOOR_PLAN_LEVELS.find((lvl) => lvl.id === activeLevelId) ??
    FLOOR_PLAN_LEVELS[0];
  const activeZone =
    activeLevel.zones.find((z) => z.code === selectedZoneCode) ??
    activeLevel.zones[0];

  return (
    <section
      id="architecture"
      className="relative z-30 bg-[#0B0C0E] border-t border-[#F4EFE6]/12"
    >
      {/* 1. Editorial Property Overview */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#C9A96E] mb-4">
              Property Monograph · Fictional Specification
            </p>
            <h2 className="font-editorial text-4xl md:text-5xl font-normal text-[#F4EFE6] leading-[1.1] mb-5 text-balance">
              {ESTATE_METADATA.estateName}
            </h2>
            <p className="text-sm text-[#9B958B] mb-6">
              {ESTATE_METADATA.location}
            </p>
            <p className="text-xs leading-relaxed text-[#9B958B]/85 border-t border-[#F4EFE6]/10 pt-5">
              {ESTATE_METADATA.disclaimer}
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="font-editorial text-2xl md:text-3xl text-[#F4EFE6]/92 leading-snug mb-10 text-balance">
              {ESTATE_METADATA.overviewLead}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-8 border-t border-[#F4EFE6]/12 pt-8">
              {PROPERTY_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#9B958B] mb-1.5">
                    {metric.label}
                  </p>
                  <p className="font-editorial text-3xl text-[#F4EFE6] font-normal tabular-nums mb-1">
                    {metric.value}
                  </p>
                  <p className="text-xs text-[#9B958B]/90 leading-relaxed">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Architectural Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 pt-14 border-t border-[#F4EFE6]/10">
          {ARCHITECTURAL_HIGHLIGHTS.map((item) => (
            <article key={item.index} className="space-y-3">
              <p className="font-mono-lux text-xs text-[#C9A96E]">
                {item.index}.
              </p>
              <h3 className="font-editorial text-2xl text-[#F4EFE6] font-normal">
                {item.title}
              </h3>
              <p className="text-sm text-[#9B958B] leading-relaxed">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* 2. Interactive Architectural Floor Plan */}
      <div
        id="floor-plan"
        className="border-t border-[#F4EFE6]/10 bg-[#0E1117]"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] tracking-[0.28em] uppercase text-[#C9A96E] mb-3">
                Spatial Schematic · Fictional Dimensions
              </p>
              <h2 className="font-editorial text-3xl md:text-4xl text-[#F4EFE6] font-normal">
                Architectural Floor Plan
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Floor plan levels"
              className="flex flex-wrap items-center gap-2 border border-[#F4EFE6]/12 p-1 bg-[#0B0C0E]"
            >
              {FLOOR_PLAN_LEVELS.map((lvl) => {
                const selected = lvl.id === activeLevelId;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveLevelId(lvl.id);
                      setSelectedZoneCode(lvl.zones[0].code);
                    }}
                    className={`px-3.5 py-2 text-xs tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#C9A96E] text-[#0B0C0E] font-medium'
                        : 'text-[#9B958B] hover:text-[#F4EFE6]'
                    }`}
                  >
                    {lvl.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* SVG Architectural Blueprint */}
            <div className="lg:col-span-8 bg-[#0B0C0E] border border-[#F4EFE6]/12 p-5 md:p-8 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#9B958B] mb-4 pb-4 border-b border-[#F4EFE6]/10">
                <span className="font-mono-lux">{activeLevel.elevation}</span>
                <span className="font-mono-lux text-[#C9A96E]">
                  {activeLevel.totalArea}
                </span>
              </div>

              <svg
                viewBox="0 0 640 380"
                className="w-full h-auto"
                role="img"
                aria-label={`${activeLevel.label} architectural schematic`}
              >
                <defs>
                  <pattern
                    id="luxora-grid"
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="rgba(244,239,230,0.05)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="640" height="380" fill="url(#luxora-grid)" />

                {activeLevel.zones.map((zone) => {
                  const isSelected = zone.code === activeZone.code;
                  return (
                    <g
                      key={zone.code}
                      onClick={() => setSelectedZoneCode(zone.code)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={zone.x}
                        y={zone.y}
                        width={zone.w}
                        height={zone.h}
                        fill={
                          isSelected
                            ? 'rgba(201, 169, 110, 0.16)'
                            : 'rgba(255, 255, 255, 0.02)'
                        }
                        stroke={
                          isSelected
                            ? '#C9A96E'
                            : 'rgba(244, 239, 230, 0.28)'
                        }
                        strokeWidth={isSelected ? '1.8' : '1'}
                      />
                      <text
                        x={zone.x + 12}
                        y={zone.y + 22}
                        fill={isSelected ? '#C9A96E' : '#9B958B'}
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {zone.code}
                      </text>
                      <text
                        x={zone.x + 12}
                        y={zone.y + 42}
                        fill="#F4EFE6"
                        fontSize="12"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {zone.name.length > 22
                          ? `${zone.name.slice(0, 22)}…`
                          : zone.name}
                      </text>
                      <text
                        x={zone.x + 12}
                        y={zone.y + 60}
                        fill="#9B958B"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {zone.areaSqM}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Zone Schedule List */}
            <div className="lg:col-span-4 bg-[#0B0C0E] border border-[#F4EFE6]/12 p-6 flex flex-col justify-between">
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#C9A96E] mb-4">
                  Selected Zone Schedule
                </p>
                <div className="pb-5 mb-5 border-b border-[#F4EFE6]/10">
                  <p className="font-mono-lux text-xs text-[#9B958B] mb-1">
                    Zone {activeZone.code}
                  </p>
                  <h3 className="font-editorial text-2xl text-[#F4EFE6] mb-3">
                    {activeZone.name}
                  </h3>
                  <div className="flex items-center gap-6 text-xs font-mono-lux text-[#F4EFE6]/85">
                    <span>{activeZone.dimensions}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#C9A96E]">{activeZone.areaSqM}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  {activeLevel.zones.map((z) => {
                    const active = z.code === activeZone.code;
                    return (
                      <button
                        key={z.code}
                        type="button"
                        onClick={() => setSelectedZoneCode(z.code)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C9A96E]/15 text-[#F4EFE6] border border-[#C9A96E]/40'
                            : 'text-[#9B958B] hover:text-[#F4EFE6] border border-transparent'
                        }`}
                      >
                        <span className="truncate pr-3">
                          <span className="font-mono-lux text-[#C9A96E] mr-2">
                            {z.code}
                          </span>
                          {z.name}
                        </span>
                        <span className="font-mono-lux shrink-0">
                          {z.areaSqM}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Editorial Property Gallery */}
      <div id="gallery" className="border-t border-[#F4EFE6]/10 bg-[#0B0C0E]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[11px] tracking-[0.28em] uppercase text-[#C9A96E] mb-3">
                Visual Reference Studies
              </p>
              <h2 className="font-editorial text-3xl md:text-4xl text-[#F4EFE6] font-normal">
                Architectural Gallery
              </h2>
            </div>
            <p className="text-xs text-[#9B958B] max-w-md">
              Select any study to inspect full-frame lighting, material transitions, and spatial composition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item) => {
              const imgFailed = failedImages[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className={`group text-left border border-[#F4EFE6]/12 bg-[#111318] overflow-hidden flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A96E] ${item.aspectClass}`}
                >
                  <div className="relative w-full aspect-[16/10] flex-1 overflow-hidden">
                    {!imgFailed ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div
                        className={`w-full h-full bg-gradient-to-br ${item.fallbackGradient} flex items-center justify-center p-6`}
                      >
                        <span className="font-editorial text-xl text-[#F4EFE6]/80">
                          {item.title}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/85 via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 p-2 bg-[#0B0C0E]/80 border border-[#F4EFE6]/15 text-[#F4EFE6] opacity-80 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="p-5 border-t border-[#F4EFE6]/10">
                    <p className="text-[11px] tracking-[0.14em] uppercase text-[#C9A96E] mb-1">
                      {item.category}
                    </p>
                    <h3 className="font-editorial text-xl text-[#F4EFE6] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#9B958B] leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Gallery Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#0B0C0E]/95 flex items-center justify-center p-4 md:p-10"
        >
          <div className="max-w-5xl w-full border border-[#F4EFE6]/15 bg-[#111318]">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#F4EFE6]/10">
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#C9A96E]">
                  {lightboxItem.category}
                </p>
                <h3 className="font-editorial text-2xl text-[#F4EFE6]">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close gallery preview"
                className="p-2 border border-[#F4EFE6]/15 text-[#F4EFE6] hover:border-[#C9A96E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-[#0B0C0E] overflow-hidden">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="px-5 py-4 text-sm text-[#9B958B]">
              {lightboxItem.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
