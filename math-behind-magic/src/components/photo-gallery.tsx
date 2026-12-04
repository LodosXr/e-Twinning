'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

interface Photo {
  id: string;
  src: string;
  alt: string;
  week?: number;
}

interface PhotoGalleryProps {
  locale: string;
  photos: Photo[];
  showFilters?: boolean;
  columns?: 2 | 3 | 4;
}

const FALLBACK_SYMBOLS = ['∑', 'π', '√', '∫', '∞', 'Δ', 'Ω', 'λ'];

export default function PhotoGallery({ locale, photos, showFilters = false, columns = 3 }: PhotoGalleryProps) {
  const t = useTranslations('gallery');
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());

  const filteredPhotos = selectedWeek === null
    ? photos
    : photos.filter(photo => photo.week === selectedWeek);

  const currentPhoto = filteredPhotos[currentPhotoIndex];

  const handleImageError = (photoId: string) => {
    setImageErrors(prev => new Set(prev).add(photoId));
  };

  const openLightbox = (index: number) => {
    setCurrentPhotoIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  };

  const goToNext = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % filteredPhotos.length);
  };

  const goToPrevious = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'ArrowLeft') goToPrevious();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, filteredPhotos.length]);

  const weeks = [1, 2, 3, 4];
  const weekColors = ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6'];

  const gridCols = columns === 2 ? 'grid-cols-2' : columns === 3 ? 'grid-cols-3' : 'grid-cols-4';

  const ImageFallback = ({ photoId }: { photoId: string }) => {
    const symbol = FALLBACK_SYMBOLS[parseInt(photoId.slice(-1)) % FALLBACK_SYMBOLS.length];
    return (
      <div className="w-full h-full flex items-center justify-center rounded-lg bg-gradient-to-br from-[#E5E1D8] to-[#D1CDC4]">
        <span className="text-4xl text-[#14181F]/40 font-fraunces">{symbol}</span>
      </div>
    );
  };

  return (
    <div className="w-full">
      {/* Filters */}
      {showFilters && (
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          <button
            onClick={() => setSelectedWeek(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedWeek === null
                ? 'bg-[#14181F] text-white'
                : 'bg-white/50 text-[#14181F] hover:bg-white/70'
            }`}
          >
            {t('filterAll')}
          </button>
          {weeks.map((week) => (
            <button
              key={week}
              onClick={() => setSelectedWeek(week)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all relative ${
                selectedWeek === week
                  ? 'text-white'
                  : 'bg-white/50 text-[#14181F] hover:bg-white/70'
              }`}
              style={selectedWeek === week ? { backgroundColor: weekColors[week - 1] } : {}}
            >
              {t('filterWeek', { week })}
              {selectedWeek === week && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: weekColors[week - 1] }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      )}

      {/* Empty state */}
      {showFilters && filteredPhotos.length === 0 && (
        <p className="text-center text-[#14181F]/50 text-lg mb-8">
          {t('noPhotos')}
        </p>
      )}

      {/* Grid */}
      <motion.div
        layout
        className={`grid ${gridCols} gap-4`}
      >
        <AnimatePresence>
          {filteredPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: index * 0.05 }}
              className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
              onClick={() => openLightbox(index)}
            >
              {imageErrors.has(photo.id) ? (
                <ImageFallback photoId={photo.id} />
              ) : (
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={() => handleImageError(photo.id)}
                />
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && currentPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-white/80 transition-colors"
              aria-label="Close"
            >
              <X className="w-8 h-8" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
              className="absolute left-4 text-white hover:text-white/80 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-12 h-12" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goToNext(); }}
              className="absolute right-4 text-white hover:text-white/80 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-12 h-12" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative max-w-4xl max-h-[80vh] w-full h-full"
              onClick={(e) => e.stopPropagation()}
            >
              {imageErrors.has(currentPhoto.id) ? (
                <div className="w-full h-full flex items-center justify-center rounded-lg bg-gradient-to-br from-[#E5E1D8] to-[#D1CDC4]">
                  <span className="text-6xl text-[#14181F]/40 font-fraunces">
                    {FALLBACK_SYMBOLS[parseInt(currentPhoto.id.slice(-1)) % FALLBACK_SYMBOLS.length]}
                  </span>
                </div>
              ) : (
                <Image
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  fill
                  className="object-contain"
                  onError={() => handleImageError(currentPhoto.id)}
                />
              )}
            </motion.div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
              {currentPhotoIndex + 1} / {filteredPhotos.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
