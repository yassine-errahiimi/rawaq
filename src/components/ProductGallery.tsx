import { useState } from 'react';
import {
  ArtworkProduct,
  FrameFinish,
  FrameOption,
  FRAME_FINISHES,
  SizeOption,
} from '../data/products';

interface ProductGalleryProps {
  artwork: ArtworkProduct;
  frameOption: FrameOption;
  frameFinish: FrameFinish;
  sizeOption: SizeOption;
}

type ViewMode = 'interior' | 'framed' | 'scale';

export function ProductGallery({
  artwork,
  frameOption,
  frameFinish,
  sizeOption,
}: ProductGalleryProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('interior');

  const activeFinish =
    FRAME_FINISHES.find((f) => f.id === frameFinish) ?? FRAME_FINISHES[0];

  const hasCanvas = Boolean(artwork.imageCanvas);

  const dimsLabel =
    artwork.id === 'leopard-royal'
      ? sizeOption === '150x100'
        ? '150 × 100 cm'
        : '120 × 80 cm'
      : artwork.dimensions;

  const heightLabel =
    artwork.id === 'leopard-royal'
      ? sizeOption === '150x100'
        ? '150 cm'
        : '120 cm'
      : `${artwork.heightCm} cm`;

  const widthLabel =
    artwork.id === 'leopard-royal'
      ? sizeOption === '150x100'
        ? '100 cm'
        : '80 cm'
      : `${artwork.widthCm} cm`;

  return (
    <div className="space-y-4">
      {/* Main Gallery Viewport */}
      <div className="relative bg-[#F1EFEA] border border-[#E5E3DC] overflow-hidden aspect-[4/5] w-full flex items-center justify-center">
        {viewMode === 'interior' && (
          <img
            src={artwork.imageInterior}
            alt={`${artwork.title} installé dans un intérieur contemporain`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-300"
          />
        )}

        {viewMode === 'framed' &&
          (artwork.imageCadreLive ? (
            <img
              src={artwork.imageCadreLive}
              alt={`${artwork.title} — aperçu cadre en situation`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-[#ECEAE4] flex flex-col items-center justify-center p-8 sm:p-12">
              <div
                className="relative max-w-[78%] max-h-[82%] transition-all duration-200 shadow-[0_24px_48px_-12px_rgba(20,20,19,0.35)]"
                style={{
                  padding: frameOption === 'framed' ? '12px' : '0px',
                  backgroundColor:
                    frameOption === 'framed' ? activeFinish.borderColor : 'transparent',
                }}
              >
                <div className="relative overflow-hidden bg-[#141413]">
                  <img
                    src={artwork.imageCanvas || artwork.imageInterior}
                    alt={`${artwork.title} — aperçu ${
                      frameOption === 'framed'
                        ? `avec cadre ${activeFinish.label}`
                        : 'sans cadre sur châssis'
                    }`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full max-h-[460px] object-contain block"
                  />
                </div>
              </div>
              <p className="mt-5 text-xs text-[#5E5D59] tracking-wide">
                {frameOption === 'framed'
                  ? `Caisse américaine · Finition ${activeFinish.label}`
                  : 'Toile tendue bord à bord · Sans cadre apparent'}
              </p>
            </div>
          ))}

        {viewMode === 'scale' && (
          <div className="w-full h-full bg-[#F4F3F0] flex flex-col items-center justify-center p-8 sm:p-12 relative">
            <div className="flex items-center gap-6 sm:gap-8">
              {/* Vertical dimension guide */}
              <div className="flex flex-col items-center h-64 sm:h-80 justify-between text-xs text-[#141413] font-medium tabular-nums">
                <span className="w-2.5 h-px bg-[#141413]" />
                <span className="-rotate-90 whitespace-nowrap tracking-wider">
                  {heightLabel}
                </span>
                <span className="w-2.5 h-px bg-[#141413]" />
              </div>

              <div className="flex flex-col items-center">
                <div
                  className="p-2.5 bg-[#141413] shadow-[0_20px_40px_-14px_rgba(20,20,19,0.3)]"
                  style={{
                    backgroundColor:
                      frameOption === 'framed' ? activeFinish.borderColor : '#242422',
                    padding: frameOption === 'framed' ? '8px' : '2px',
                  }}
                >
                  <img
                    src={artwork.imageCanvas || artwork.imageInterior}
                    alt={`Proportions exactes ${dimsLabel}`}
                    referrerPolicy="no-referrer"
                    className="h-64 sm:h-80 w-auto object-contain"
                  />
                </div>

                {/* Horizontal dimension guide */}
                <div className="flex items-center w-full justify-between mt-4 text-xs text-[#141413] font-medium tabular-nums">
                  <span className="h-2.5 w-px bg-[#141413]" />
                  <span className="flex-1 h-px bg-[#141413]/30 mx-2" />
                  <span className="tracking-wider">{widthLabel}</span>
                  <span className="flex-1 h-px bg-[#141413]/30 mx-2" />
                  <span className="h-2.5 w-px bg-[#141413]" />
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs text-[#5E5D59] text-center max-w-sm">
              Proportion recommandée pour un mur de salon, au-dessus d’un canapé ou d’une console (épaisseur châssis 3,5 cm).
            </p>
          </div>
        )}
      </div>

      {/* Interactive View Switcher */}
      <div
        className="grid grid-cols-3 gap-2.5"
        role="tablist"
        aria-label="Vues du tableau"
      >
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'interior'}
          onClick={() => setViewMode('interior')}
          className={`group text-left border transition-colors duration-150 cursor-pointer overflow-hidden ${
            viewMode === 'interior'
              ? 'border-[#141413] bg-white'
              : 'border-[#E5E3DC] bg-[#F4F3F0] hover:border-[#141413]/40'
          }`}
        >
          <div className="aspect-[4/3] overflow-hidden bg-[#EAE8E2]">
            <img
              src={artwork.imageInterior}
              alt="Vue ambiance salon"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="block px-2 py-1.5 text-[11px] font-medium text-[#141413] truncate">
            Vue Salon
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'framed'}
          onClick={() => setViewMode('framed')}
          className={`group text-left border transition-colors duration-150 cursor-pointer overflow-hidden ${
            viewMode === 'framed'
              ? 'border-[#141413] bg-white'
              : 'border-[#E5E3DC] bg-[#F4F3F0] hover:border-[#141413]/40'
          }`}
        >
          {artwork.imageCadreLive ? (
            <div className="aspect-[4/3] overflow-hidden bg-[#EAE8E2]">
              <img
                src={artwork.imageCadreLive}
                alt="Aperçu cadre en situation"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-[4/3] overflow-hidden bg-[#EAE8E2] flex items-center justify-center p-1.5">
              <img
                src={hasCanvas ? artwork.imageCanvas : artwork.imageInterior}
                alt="Aperçu cadre"
                referrerPolicy="no-referrer"
                className="h-full w-auto object-contain border-2 border-[#141413]"
              />
            </div>
          )}
          <span className="block px-2 py-1.5 text-[11px] font-medium text-[#141413] truncate">
            Cadre Live
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'scale'}
          onClick={() => setViewMode('scale')}
          className={`group text-left border transition-colors duration-150 cursor-pointer overflow-hidden ${
            viewMode === 'scale'
              ? 'border-[#141413] bg-white'
              : 'border-[#E5E3DC] bg-[#F4F3F0] hover:border-[#141413]/40'
          }`}
        >
          <div className="aspect-[4/3] overflow-hidden bg-[#EAE8E2] flex items-center justify-center">
            <span className="text-[11px] font-medium tabular-nums text-[#141413] border border-[#141413]/30 px-1.5 py-0.5 bg-white/80">
              {dimsLabel}
            </span>
          </div>
          <span className="block px-2 py-1.5 text-[11px] font-medium text-[#141413] truncate">
            Dimensions
          </span>
        </button>
      </div>
    </div>
  );
}
