import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * GoRide Fare Selection Hi-Fi Interactive Component
 * Matches clean Figma Design System (360 x 800 dp, Inter, 8pt Grid)
 * Left Card: Cepat | Right Card: Hemat (Equal Visual Weight)
 */

export const TOKENS = {
  primary: '#0B6E4F',
  primarySubtle: '#E8F3EE',
  textPrimary: '#1A1A1A',
  textSecondary: '#5F6368',
  surface: '#FFFFFF',
  surfaceMuted: '#F3F4F6',
  border: '#8D949E',
  warningBg: '#FFF4E0',
  warningText: '#8A5A00',
  error: '#B3261E',
};

const sheetVariants = {
  hidden: { y: 48, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  },
  exit: { y: 48, opacity: 0, transition: { duration: 0.2 } },
};

const cardTransition = { duration: 0.15, ease: 'easeInOut' };

export const GoRideFareSelection: React.FC = () => {
  const [selectedTariff, setSelectedTariff] = useState<'cepat' | 'hemat'>('hemat');
  const [scenario, setScenario] = useState<'normal' | 'loading' | 'edge1' | 'error' | 'driver'>('normal');
  const [isOrdering, setIsOrdering] = useState(false);

  const isE1 = scenario === 'edge1';
  const fares = {
    cepat: { label: 'Cepat', price: 11500, priceText: 'Rp11.500', eta: 4 },
    hemat: { label: 'Hemat', price: 7000, priceText: 'Rp7.000', eta: isE1 ? 12 : 6 },
  };

  const diffPrice = (fares.cepat.price - fares.hemat.price).toLocaleString('id-ID');
  const diffMin = fares.hemat.eta - fares.cepat.eta;
  const chosen = fares[selectedTariff];

  const handleOrder = () => {
    setIsOrdering(true);
    setTimeout(() => {
      setIsOrdering(false);
      setScenario('driver');
    }, 650);
  };

  const handleRetry = () => {
    setScenario('loading');
    setTimeout(() => setScenario('normal'), 850);
  };

  return (
    <div className="relative w-[360px] h-[800px] bg-white rounded-[36px] overflow-hidden shadow-2xl flex flex-col font-['Inter',sans-serif] text-[#1A1A1A] select-none border border-[#2D333B]">
      {/* Status Bar */}
      <div className="h-7 px-4 flex justify-between items-center text-[11px] font-semibold bg-white">
        <span>07:45</span>
        <div className="flex items-center gap-1.5">
          <span>5G</span>
          <span>100%</span>
        </div>
      </div>

      {/* Top Bar */}
      <div className="h-[52px] px-4 flex items-center justify-between border-b border-[#F3F4F6] bg-white">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setScenario('normal')}
            className="w-11 h-11 -ml-2.5 rounded-full flex items-center justify-center hover:bg-[#F3F4F6]"
            aria-label="Kembali"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <span className="text-[16px] font-semibold">
            {scenario === 'driver' ? 'Driver Ditemukan' : 'GoRide ke Kampus'}
          </span>
        </div>
        {scenario !== 'driver' && (
          <button
            onClick={() => {
              const next = isE1 ? 'normal' : 'edge1';
              setScenario(next);
              setSelectedTariff(next === 'edge1' ? 'cepat' : 'hemat');
            }}
            className="text-[12px] font-semibold text-[#0B6E4F]"
          >
            {isE1 ? 'Normal' : 'Simulasi E1'}
          </button>
        )}
      </div>

      {/* Clean Minimalist Geometric Map */}
      <div className="flex-1 bg-[#F1F3F4] relative overflow-hidden">
        <svg viewBox="0 0 360 280" fill="none" className="w-full h-full">
          <rect width="360" height="280" fill="#F1F3F4" />
          <rect x="16" y="16" width="90" height="64" rx="6" fill="#E8ECEF" />
          <rect x="128" y="16" width="110" height="64" rx="6" fill="#E8ECEF" />
          <rect x="260" y="16" width="84" height="80" rx="6" fill="#E2EDE7" />
          <rect x="16" y="102" width="90" height="90" rx="6" fill="#E2EDE7" />
          <rect x="128" y="102" width="110" height="90" rx="6" fill="#E8ECEF" />
          <path d="M0 90H360M0 202H360M116 0V280M248 0V280" stroke="#FFFFFF" strokeWidth="10" />
          <path d="M68 170H116V90H292" stroke="#0B6E4F" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="68" cy="170" r="6" fill="#0B6E4F" />
          <circle cx="292" cy="90" r="6" fill="#1A1A1A" />
        </svg>
      </div>

      {/* Bottom Sheet */}
      <AnimatePresence mode="wait">
        {scenario !== 'driver' ? (
          <motion.div
            key="fare-sheet"
            variants={sheetVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white rounded-t-[16px] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] p-4 pt-2.5 flex flex-col gap-3 -mt-4 relative z-20"
          >
            <div className="w-9 h-1 bg-[#D1D5DB] rounded-full mx-auto" />

            <div>
              <div className="text-[18px] font-semibold leading-6">Pilih Tarif</div>
              <div className="text-[12px] text-[#5F6368]">Kost Raka → Kampus • 3,2 km</div>
            </div>

            {isE1 && (
              <div className="bg-[#FFF4E0] text-[#8A5A00] rounded-[8px] px-3 py-2.5 text-[12px] leading-[17px]">
                <strong>Jemput Hemat 12 menit</strong>, melewati batas +3 menit. Kami pilihkan Cepat.
              </div>
            )}

            {scenario === 'error' ? (
              <div className="py-5 flex flex-col items-center text-center gap-3">
                <div className="text-[14px] text-[#5F6368]">
                  Harga belum bisa dimuat. Periksa sinyal, lalu coba lagi.
                </div>
                <button
                  onClick={handleRetry}
                  className="w-full h-12 rounded-[8px] bg-[#0B6E4F] text-white font-semibold text-[16px]"
                >
                  Coba lagi
                </button>
              </div>
            ) : (
              <>
                {/* 2 Equal-Weight Cards (Left: Cepat, Right: Hemat) */}
                <div className="grid grid-cols-2 gap-2">
                  {(['cepat', 'hemat'] as const).map((key) => {
                    const item = fares[key];
                    const selected = selectedTariff === key;
                    return (
                      <motion.button
                        key={key}
                        type="button"
                        onClick={() => setSelectedTariff(key)}
                        animate={{
                          borderColor: selected ? '#0B6E4F' : '#8D949E',
                          borderWidth: selected ? 2 : 1,
                        }}
                        transition={cardTransition}
                        className="bg-white rounded-[8px] p-3 min-h-[132px] flex flex-col justify-between text-left cursor-pointer"
                      >
                        <div>
                          <div className="text-[16px] font-semibold text-[#1A1A1A]">{item.label}</div>
                          <div className="text-[20px] font-semibold text-[#1A1A1A] leading-7 mt-0.5">
                            {item.priceText}
                          </div>
                          <div className="text-[12px] text-[#5F6368] mt-0.5">Jemput {item.eta} menit</div>
                        </div>
                        <div className="mt-3 flex flex-col items-start gap-1.5">
                          <span
                            className={`w-5 h-5 rounded-full border-[1.5px] flex items-center justify-center ${
                              selected ? 'border-[#0B6E4F] bg-[#0B6E4F]' : 'border-[#8D949E] bg-white'
                            }`}
                          >
                            {selected && <span className="w-[7px] h-[7px] rounded-full bg-white" />}
                          </span>
                          <div className="min-h-[20px]">
                            {key === 'hemat' && (
                              <span className="inline-block px-1.5 py-0.5 rounded-[4px] bg-[#E8F3EE] text-[#0B6E4F] text-[12px] font-medium">
                                Sesuai preferensi
                              </span>
                            )}
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Strip Selisih */}
                <div
                  className={`w-full min-h-[36px] px-3 py-2 rounded-[8px] text-[12px] font-semibold flex items-center ${
                    isE1 ? 'bg-[#FFF4E0] text-[#8A5A00]' : 'bg-[#E8F3EE] text-[#0B6E4F]'
                  }`}
                >
                  {selectedTariff === 'hemat'
                    ? `Hemat Rp${diffPrice}, jemput +${diffMin} menit`
                    : `Lebih cepat ${diffMin} menit, selisih +Rp${diffPrice}`}
                </div>

                {/* GoPay Row */}
                <div className="h-11 px-3 rounded-[8px] border border-[#E5E7EB] flex items-center justify-between text-[14px]">
                  <span>
                    <strong>GoPay</strong> <span className="text-[#5F6368]">• Rp150.000</span>
                  </span>
                  <span className="text-[#5F6368]">›</span>
                </div>

                {/* Primary CTA */}
                <button
                  onClick={handleOrder}
                  disabled={isOrdering}
                  className="w-full h-12 rounded-[8px] bg-[#0B6E4F] hover:bg-[#09593F] text-white font-semibold text-[16px] flex items-center justify-center"
                >
                  {isOrdering ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    `Pesan GoRide ${chosen.label}`
                  )}
                </button>
              </>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="driver-sheet"
            variants={sheetVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white rounded-t-[16px] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] p-4 pt-2.5 flex flex-col gap-3 -mt-4 relative z-20"
          >
            <div className="w-9 h-1 bg-[#D1D5DB] rounded-full mx-auto" />
            <div className="flex justify-between items-baseline">
              <div>
                <div className="text-[20px] font-bold">Tiba {chosen.eta} menit lagi</div>
                <div className="text-[12px] text-[#5F6368]">
                  GoRide {chosen.label} • {chosen.priceText}
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-[4px] bg-[#E8F3EE] text-[#0B6E4F] text-[12px] font-medium">
                Menuju lokasi
              </span>
            </div>

            <div className="border border-[#E5E7EB] rounded-[8px] p-3.5 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#F3F4F6] flex items-center justify-center font-semibold text-[#5F6368]">
                AP
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <span className="font-semibold text-[16px]">Ahmad Pratama</span>
                  <span className="text-[12px] font-semibold">★ 4.9</span>
                </div>
                <div className="text-[14px] font-semibold">B 4821 KLM</div>
                <div className="text-[12px] text-[#5F6368]">Honda Beat • Hitam</div>
              </div>
            </div>

            <div className="bg-[#E8F3EE] text-[#0B6E4F] rounded-[8px] px-3.5 py-3 text-[14px] leading-5">
              Kamu hemat <strong>Rp4.500</strong> di perjalanan ini dan <strong>Rp36.000</strong> bulan ini.
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button className="h-12 rounded-[8px] border-[1.5px] border-[#0B6E4F] text-[#0B6E4F] font-semibold text-[16px]">
                Hubungi
              </button>
              <button className="h-12 rounded-[8px] bg-[#0B6E4F] text-white font-semibold text-[16px]">
                Lacak
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GoRideFareSelection;
