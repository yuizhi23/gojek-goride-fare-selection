import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * GoRide Fare Selection Hi-Fi Interactive Component (Revised W12 & W13)
 * - Locked card order: Cepat (left) -> Hemat (right)
 * - "waktu tunggu" terminology throughout
 * - E1 badge: "Melewati batas" (amber), prominent auto-switch banner + "Ubah batas" shortcut
 * - Extra cost strip uses neutral / amber (never green)
 * - Clear selected state (2.5px border + checked radio + "Dipilih") & price on primary CTA
 * - Promo-included note & "Jadikan Hemat default?" shortcut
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
  const [defaultPref, setDefaultPref] = useState<'cepat' | 'hemat'>('hemat');
  const [waitLimit] = useState<number>(3);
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
  const exceedsLimit = isE1 && diffMin > waitLimit;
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

  const stripClass =
    selectedTariff === 'hemat'
      ? exceedsLimit
        ? 'bg-[#FFF4E0] border-[#F59E0B] text-[#8A5A00]'
        : 'bg-[#E8F3EE] border-[#0B6E4F]/20 text-[#0B6E4F]'
      : exceedsLimit
      ? 'bg-[#FFF4E0] border-[#F59E0B] text-[#8A5A00]'
      : 'bg-[#F3F4F6] border-[#D1D5DB] text-[#1A1A1A]';

  return (
    <div className="relative w-[360px] h-[800px] bg-white rounded-[36px] overflow-hidden shadow-2xl flex flex-col font-['Inter',sans-serif] text-[#1A1A1A] select-none border border-[#2D333B]">
      {/* Status Bar */}
      <div className="h-7 px-4 flex justify-between items-center text-[11px] font-semibold bg-white">
        <span>07:45</span>
        <span>5G · 100%</span>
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
              setSelectedTariff(next === 'edge1' ? 'cepat' : defaultPref);
            }}
            className="text-[12px] font-semibold text-[#0B6E4F]"
          >
            {isE1 ? 'Normal' : 'Simulasi E1'}
          </button>
        )}
      </div>

      {/* Minimalist Geometric Map */}
      <div className="flex-1 bg-[#F1F3F4] relative overflow-hidden">
        <svg viewBox="0 0 360 220" fill="none" className="w-full h-full">
          <rect width="360" height="220" fill="#F1F3F4" />
          <rect x="16" y="14" width="90" height="54" rx="6" fill="#E8ECEF" />
          <rect x="128" y="14" width="110" height="54" rx="6" fill="#E8ECEF" />
          <rect x="260" y="14" width="84" height="66" rx="6" fill="#E2EDE7" />
          <rect x="16" y="90" width="90" height="80" rx="6" fill="#E2EDE7" />
          <rect x="128" y="90" width="110" height="80" rx="6" fill="#E8ECEF" />
          <path d="M0 78H360M0 182H360M116 0V220M248 0V220" stroke="#FFFFFF" strokeWidth="10" />
          <path d="M68 148H116V78H292" stroke="#0B6E4F" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="68" cy="148" r="6" fill="#0B6E4F" />
          <circle cx="292" cy="78" r="6" fill="#1A1A1A" />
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
            className="bg-white rounded-t-[16px] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] p-4 pt-2.5 flex flex-col gap-2.5 -mt-4 relative z-20"
          >
            <div className="w-9 h-1 bg-[#D1D5DB] rounded-full mx-auto" />

            <div className="flex justify-between items-start">
              <div>
                <div className="text-[17px] font-semibold leading-6">Pilih Tarif</div>
                <div className="text-[12px] text-[#5F6368]">Kost Raka → Kampus • 3,2 km</div>
              </div>
              <span className="text-[12px] font-bold text-[#0B6E4F] underline cursor-pointer">
                Ubah batas (+{waitLimit} mnt)
              </span>
            </div>

            {exceedsLimit && (
              <div className="bg-[#FFF4E0] border border-[#F59E0B] border-l-4 border-l-[#8A5A00] text-[#8A5A00] rounded-[8px] px-3 py-2.5 text-[12px] leading-[17px]">
                <div className="font-bold text-[13px] mb-0.5">Dipilihkan Cepat otomatis</div>
                <div>
                  Waktu tunggu Hemat <strong>12 menit (+{diffMin} menit)</strong>, melewati batas{' '}
                  <strong>+{waitLimit} menit</strong>. Kartu Hemat tetap bisa dipilih.
                </div>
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
                {/* Locked Order: Cepat (Left) -> Hemat (Right) */}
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
                          borderWidth: selected ? 2.5 : 1,
                        }}
                        transition={cardTransition}
                        className={`bg-white rounded-[8px] p-3 min-h-[138px] flex flex-col justify-between text-left cursor-pointer ${
                          selected ? 'shadow-[0_4px_14px_rgba(11,110,79,0.14)]' : ''
                        }`}
                      >
                        <div>
                          <div className="text-[16px] font-semibold text-[#1A1A1A]">{item.label}</div>
                          <div className="text-[20px] font-semibold text-[#1A1A1A] leading-7 mt-0.5 tabular-nums">
                            {item.priceText}
                          </div>
                          <div className="text-[12px] text-[#5F6368] mt-0.5">Tunggu {item.eta} menit</div>
                        </div>
                        <div className="mt-2.5 flex flex-col items-start gap-1.5">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`w-5 h-5 rounded-full border-[1.5px] flex items-center justify-center ${
                                selected ? 'border-[#0B6E4F] bg-[#0B6E4F]' : 'border-[#8D949E] bg-white'
                              }`}
                            >
                              {selected && (
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3">
                                  <polyline points="20 6 9 17 4 12" />
                                </svg>
                              )}
                            </span>
                            <span className={`text-[12px] ${selected ? 'font-semibold text-[#0B6E4F]' : 'text-[#5F6368]'}`}>
                              {selected ? 'Dipilih' : 'Pilih'}
                            </span>
                          </div>
                          <div className="min-h-[20px]">
                            {key === 'hemat' && exceedsLimit && (
                              <span className="inline-block px-1.5 py-0.5 rounded-[4px] bg-[#FFF4E0] text-[#8A5A00] text-[12px] font-semibold">
                                Melewati batas
                              </span>
                            )}
                            {key === 'hemat' && !exceedsLimit && defaultPref === 'hemat' && (
                              <span className="inline-block px-1.5 py-0.5 rounded-[4px] bg-[#E8F3EE] text-[#0B6E4F] text-[12px] font-semibold">
                                Sesuai preferensi
                              </span>
                            )}
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Strip Selisih (Neutral/Amber for extra cost, easy-to-scan bold metrics) */}
                <div className={`w-full min-h-[42px] px-3 py-2 rounded-[8px] border text-[13px] flex items-center gap-2 tabular-nums ${stripClass}`}>
                  {selectedTariff === 'hemat' ? (
                    <>
                      <span>
                        Hemat <strong>Rp{diffPrice}</strong>
                      </span>
                      <span className="opacity-45">|</span>
                      <span>
                        Waktu tunggu <strong>+{diffMin} menit</strong>
                        {exceedsLimit ? ' (lewat batas)' : ''}
                      </span>
                    </>
                  ) : (
                    <>
                      <span>
                        Tambah biaya <strong>+Rp{diffPrice}</strong>
                      </span>
                      <span className="opacity-45">|</span>
                      <span>
                        Lebih cepat <strong>{diffMin} menit</strong>
                      </span>
                    </>
                  )}
                </div>

                {/* Shortcut: Jadikan Hemat default? */}
                {selectedTariff === 'hemat' && defaultPref !== 'hemat' && (
                  <div className="px-3 py-2 rounded-[8px] bg-[#F3F4F6] border border-dashed border-[#8D949E] flex items-center justify-between text-[12px]">
                    <span>
                      Jadikan <strong>Hemat</strong> default untuk GoRide?
                    </span>
                    <button
                      type="button"
                      onClick={() => setDefaultPref('hemat')}
                      className="px-2.5 py-1 rounded-[4px] bg-white border border-[#0B6E4F] text-[#0B6E4F] font-semibold"
                    >
                      Jadikan default
                    </button>
                  </div>
                )}

                {/* GoPay Row + Termasuk Promo */}
                <div className="h-11 px-3 rounded-[8px] border border-[#E5E7EB] flex items-center justify-between text-[14px]">
                  <span>
                    <strong>GoPay</strong> <span className="text-[#5F6368]">• Rp150.000</span>
                  </span>
                  <span className="text-[12px] text-[#5F6368]">Termasuk promo</span>
                </div>

                {/* Primary CTA with Confirmed Price */}
                <button
                  onClick={handleOrder}
                  disabled={isOrdering}
                  className="w-full h-12 rounded-[8px] bg-[#0B6E4F] hover:bg-[#085940] shadow-[0_3px_10px_rgba(11,110,79,0.26)] text-white font-semibold text-[16px] flex items-center justify-center tabular-nums"
                >
                  {isOrdering ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    `Pesan GoRide ${chosen.label} • ${chosen.priceText}`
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
                  GoRide {chosen.label} • {chosen.priceText} (termasuk promo)
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-[4px] bg-[#E8F3EE] text-[#0B6E4F] text-[12px] font-semibold">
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
