import { useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCheck,
  MessageSquareText,
  Mic,
  Receipt,
  RotateCcw,
  Sheet,
  Sparkles,
} from 'lucide-react';
import type { Locale } from '../i18n/ui';

type PresetId = 'text' | 'receipt' | 'voice';

interface LedgerRow {
  id: string;
  item: string;
  category: string;
  method: string;
  amount: number;
  time: string;
  isNew?: boolean;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  kind: 'text' | 'receipt' | 'voice' | 'confirmation';
  text?: string;
  receiptStore?: string;
  receiptItems?: { label: string; price: number }[];
  receiptTotal?: number;
  voiceDuration?: string;
  voiceTranscript?: string;
  confirmedRows?: LedgerRow[];
  time: string;
}

interface CafiSimulatorProps {
  lang: Locale;
}

function formatIDR(value: number): string {
  return `Rp ${value.toLocaleString('id-ID')}`;
}

function getCurrentTimeLabel(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

function getInitialRows(lang: Locale): LedgerRow[] {
  if (lang === 'id') {
    return [
      {
        id: 'seed-1',
        item: 'Sarapan Bubur Ayam',
        category: 'Makan',
        method: 'QRIS',
        amount: 18000,
        time: '07:45',
      },
      {
        id: 'seed-2',
        item: 'Tagihan VPS Bulanan',
        category: 'Tagihan',
        method: 'Transfer',
        amount: 87000,
        time: '09:10',
      },
    ];
  }
  return [
    {
      id: 'seed-1',
      item: 'Breakfast Chicken Porridge',
      category: 'Food',
      method: 'QRIS',
      amount: 18000,
      time: '07:45',
    },
    {
      id: 'seed-2',
      item: 'Monthly VPS Hosting',
      category: 'Bills',
      method: 'Transfer',
      amount: 87000,
      time: '09:10',
    },
  ];
}

const copy = {
  id: {
    botName: 'CAFI Finance Bot',
    online: 'Online',
    welcome:
      'Halo! Pilih salah satu tombol simulasi di bawah untuk melihat bagaimana CAFI mengekstrak teks, foto struk, atau pesan suara ke Google Sheets secara otomatis.',
    presetLabel: 'PILIH SIMULASI INPUT',
    presets: {
      text: {
        badge: 'Teks',
        short: 'Chat multi-item QRIS',
        message: 'Beli kopi susu 28rb dan ayam geprek 24rb pakai QRIS',
      },
      receipt: {
        badge: 'Foto Struk',
        short: 'Upload struk Rp 67.500',
        store: 'Indomaret · CitraLand',
        items: [
          { label: 'Kopi Botol & Air Mineral', price: 24500 },
          { label: 'Kebutuhan Harian & Snack', price: 43000 },
        ],
        total: 67500,
      },
      voice: {
        badge: 'Pesan Suara',
        short: 'Voice note 0:04',
        duration: '0:04',
        transcript: 'Bayar parkir 5 ribu sama beli bensin Pertalite 35 ribu',
      },
    },
    processing: 'AI memproses input...',
    savedHeader: 'Transaksi dicatat ke SQLite',
    syncedBadge: 'Tersinkron ke Google Sheets ✓',
    sheetTitle: 'CAFI Sheet · Buku Besar Live',
    reset: 'Reset Simulasi',
    kpiTotal: 'Total Pengeluaran',
    kpiCount: 'Jumlah Transaksi',
    kpiSync: 'Status Sync',
    syncLive: 'Live',
    syncing: 'Menyinkron...',
    colItem: 'Item',
    colCategory: 'Kategori',
    colMethod: 'Metode',
    colAmount: 'Nominal',
    colSync: 'Sync',
    footerNote: '100% simulasi sisi klien · Tanpa API call ke server',
    receiptUploaded: 'Foto struk diunggah',
    voiceLabel: 'Pesan suara',
  },
  en: {
    botName: 'CAFI Finance Bot',
    online: 'Online',
    welcome:
      'Hi! Click any preset below to see how CAFI extracts natural text, receipt photos, or voice notes and syncs structured rows to Google Sheets.',
    presetLabel: 'TRY A SIMULATED INPUT',
    presets: {
      text: {
        badge: 'Text',
        short: 'Multi-item QRIS text',
        message: 'Beli kopi susu 28rb dan ayam geprek 24rb pakai QRIS',
      },
      receipt: {
        badge: 'Receipt Photo',
        short: 'Receipt card Rp 67.500',
        store: 'Indomaret / Coffee Shop',
        items: [
          { label: 'Bottled Coffee & Water', price: 24500 },
          { label: 'Daily Essentials & Snacks', price: 43000 },
        ],
        total: 67500,
      },
      voice: {
        badge: 'Voice Note',
        short: '0:04 audio waveform',
        duration: '0:04',
        transcript: 'Bayar parkir 5 ribu sama beli bensin Pertalite 35 ribu',
      },
    },
    processing: 'AI extracting entities...',
    savedHeader: 'Saved to local SQLite',
    syncedBadge: 'Synced to Google Sheets ✓',
    sheetTitle: 'CAFI Sheet · Live Synced Ledger',
    reset: 'Reset Demo',
    kpiTotal: 'Total Expenses',
    kpiCount: 'Transactions',
    kpiSync: 'Sync Status',
    syncLive: 'Live',
    syncing: 'Syncing...',
    colItem: 'Item',
    colCategory: 'Category',
    colMethod: 'Method',
    colAmount: 'Amount',
    colSync: 'Sync',
    footerNote: '100% client-side simulation · Zero external API calls',
    receiptUploaded: 'Receipt photo uploaded',
    voiceLabel: 'Voice note',
  },
} as const;

export default function CafiSimulator({ lang }: CafiSimulatorProps) {
  const t = copy[lang];
  const [rows, setRows] = useState<LedgerRow[]>(() => getInitialRows(lang));
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'bot',
      kind: 'text',
      text: t.welcome,
      time: '09:15',
    },
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [highlightedIds, setHighlightedIds] = useState<string[]>([]);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, isProcessing]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const totalAmount = rows.reduce((sum, row) => sum + row.amount, 0);

  const triggerPreset = (preset: PresetId) => {
    if (isProcessing) return;

    const nowTime = getCurrentTimeLabel();
    const uid = `${preset}-${Date.now()}`;

    let userMessage: ChatMessage;
    let extractedRows: LedgerRow[];

    if (preset === 'text') {
      userMessage = {
        id: `u-${uid}`,
        sender: 'user',
        kind: 'text',
        text: t.presets.text.message,
        time: nowTime,
      };
      extractedRows =
        lang === 'id'
          ? [
              {
                id: `r-${uid}-1`,
                item: 'Kopi Susu',
                category: 'Makan & Minum',
                method: 'QRIS',
                amount: 28000,
                time: nowTime,
                isNew: true,
              },
              {
                id: `r-${uid}-2`,
                item: 'Ayam Geprek',
                category: 'Makan & Minum',
                method: 'QRIS',
                amount: 24000,
                time: nowTime,
                isNew: true,
              },
            ]
          : [
              {
                id: `r-${uid}-1`,
                item: 'Iced Milk Coffee',
                category: 'Food & Drink',
                method: 'QRIS',
                amount: 28000,
                time: nowTime,
                isNew: true,
              },
              {
                id: `r-${uid}-2`,
                item: 'Ayam Geprek',
                category: 'Food & Drink',
                method: 'QRIS',
                amount: 24000,
                time: nowTime,
                isNew: true,
              },
            ];
    } else if (preset === 'receipt') {
      userMessage = {
        id: `u-${uid}`,
        sender: 'user',
        kind: 'receipt',
        receiptStore: t.presets.receipt.store,
        receiptItems: [...t.presets.receipt.items],
        receiptTotal: t.presets.receipt.total,
        time: nowTime,
      };
      extractedRows = [
        {
          id: `r-${uid}-1`,
          item: t.presets.receipt.store,
          category: lang === 'id' ? 'Belanja' : 'Groceries',
          method: 'QRIS',
          amount: 67500,
          time: nowTime,
          isNew: true,
        },
      ];
    } else {
      userMessage = {
        id: `u-${uid}`,
        sender: 'user',
        kind: 'voice',
        voiceDuration: t.presets.voice.duration,
        voiceTranscript: t.presets.voice.transcript,
        time: nowTime,
      };
      extractedRows =
        lang === 'id'
          ? [
              {
                id: `r-${uid}-1`,
                item: 'Parkir',
                category: 'Transport',
                method: 'Tunai',
                amount: 5000,
                time: nowTime,
                isNew: true,
              },
              {
                id: `r-${uid}-2`,
                item: 'Bensin Pertalite',
                category: 'Transport',
                method: 'Tunai',
                amount: 35000,
                time: nowTime,
                isNew: true,
              },
            ]
          : [
              {
                id: `r-${uid}-1`,
                item: 'Parking Fee',
                category: 'Transport',
                method: 'Cash',
                amount: 5000,
                time: nowTime,
                isNew: true,
              },
              {
                id: `r-${uid}-2`,
                item: 'Pertalite Fuel',
                category: 'Transport',
                method: 'Cash',
                amount: 35000,
                time: nowTime,
                isNew: true,
              },
            ];
    }

    setMessages((prev) => [...prev, userMessage]);
    setIsProcessing(true);

    timerRef.current = window.setTimeout(() => {
      const botConfirmation: ChatMessage = {
        id: `b-${uid}`,
        sender: 'bot',
        kind: 'confirmation',
        confirmedRows: extractedRows,
        time: getCurrentTimeLabel(),
      };
      const newIds = extractedRows.map((r) => r.id);

      setMessages((prev) => [...prev, botConfirmation]);
      setRows((prev) => [...extractedRows, ...prev]);
      setHighlightedIds(newIds);
      setIsProcessing(false);

      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = window.setTimeout(() => {
        setHighlightedIds([]);
      }, 2200);
    }, 800);
  };

  const handleReset = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    setIsProcessing(false);
    setHighlightedIds([]);
    setRows(getInitialRows(lang));
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'bot',
        kind: 'text',
        text: t.welcome,
        time: '09:15',
      },
    ]);
  };

  return (
    <div className="not-prose my-6 lg:-mx-16 xl:-mx-24">
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT PANEL: Mock Telegram Chat Interface */}
          <div className="flex flex-col border-b border-zinc-200 lg:col-span-6 lg:border-b-0 lg:border-r">
            {/* Telegram Header */}
            <div className="flex items-center justify-between gap-3 border-b border-zinc-200 bg-[#FAFAFA] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F172A] font-mono text-xs font-semibold text-white">
                  CF
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">{t.botName}</p>
                  <p className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{t.online}</span>
                  </p>
                </div>
              </div>
              <span className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-500">
                Telegram Mock
              </span>
            </div>

            {/* Chat Feed */}
            <div
              className="h-[340px] space-y-3 overflow-y-auto bg-[#F8FAFC] p-4"
              aria-live="polite"
            >
              {messages.map((msg) => {
                if (msg.sender === 'user') {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[88%] rounded-2xl rounded-br-sm bg-[#0F172A] px-3.5 py-2.5 text-white shadow-2xs">
                        {msg.kind === 'text' && (
                          <p className="text-[13px] leading-relaxed">{msg.text}</p>
                        )}

                        {msg.kind === 'receipt' && (
                          <div className="space-y-2">
                            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                              <Receipt className="h-3.5 w-3.5" />
                              <span>{t.receiptUploaded}</span>
                            </div>
                            <div className="rounded-xl border border-white/15 bg-white px-3 py-2.5 text-[#0F172A]">
                              <p className="font-mono text-[11px] font-semibold">
                                {msg.receiptStore}
                              </p>
                              <div className="mt-1.5 space-y-1 border-y border-dashed border-zinc-300 py-1.5 font-mono text-[10px] text-slate-600">
                                {msg.receiptItems?.map((it) => (
                                  <div key={it.label} className="flex justify-between gap-3">
                                    <span className="truncate">{it.label}</span>
                                    <span className="shrink-0">{formatIDR(it.price)}</span>
                                  </div>
                                ))}
                              </div>
                              <div className="mt-1.5 flex justify-between font-mono text-[11px] font-bold">
                                <span>TOTAL</span>
                                <span>{formatIDR(msg.receiptTotal ?? 0)}</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {msg.kind === 'voice' && (
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2.5">
                              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15">
                                <Mic className="h-3.5 w-3.5 text-white" />
                              </span>
                              <div className="flex items-center gap-0.5" aria-hidden="true">
                                {[8, 16, 12, 20, 14, 22, 10, 18, 14, 20, 12, 16, 9, 14].map(
                                  (h, idx) => (
                                    <span
                                      key={idx}
                                      className="w-1 rounded-full bg-slate-300"
                                      style={{ height: `${h}px` }}
                                    />
                                  )
                                )}
                              </div>
                              <span className="font-mono text-[11px] text-slate-300">
                                {msg.voiceDuration}
                              </span>
                            </div>
                            <p className="border-t border-white/10 pt-1.5 text-xs italic text-slate-200">
                              &ldquo;{msg.voiceTranscript}&rdquo;
                            </p>
                          </div>
                        )}

                        <div className="mt-1 flex items-center justify-end gap-1 font-mono text-[10px] text-slate-400">
                          <span>{msg.time}</span>
                          <CheckCheck className="h-3 w-3 text-emerald-400" />
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="flex justify-start">
                    <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-zinc-200 bg-white px-3.5 py-2.5 text-[#0F172A] shadow-2xs">
                      {msg.kind === 'text' && (
                        <p className="text-[13px] leading-relaxed text-slate-700">{msg.text}</p>
                      )}

                      {msg.kind === 'confirmation' && msg.confirmedRows && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0F172A]">
                            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                            <span>{t.savedHeader}</span>
                          </div>

                          <div className="space-y-1.5">
                            {msg.confirmedRows.map((entry) => (
                              <div
                                key={entry.id}
                                className="rounded-lg border border-zinc-200 bg-[#FAFAFA] px-2.5 py-2 text-xs"
                              >
                                <div className="flex items-center justify-between gap-2 font-semibold text-[#0F172A]">
                                  <span>{entry.item}</span>
                                  <span className="font-mono">{formatIDR(entry.amount)}</span>
                                </div>
                                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10px] text-slate-500">
                                  <span>{entry.category}</span>
                                  <span>·</span>
                                  <span>{entry.method}</span>
                                  <span>·</span>
                                  <span>{entry.time}</span>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700">
                            <span>{t.syncedBadge}</span>
                          </div>
                        </div>
                      )}

                      <p className="mt-1 text-right font-mono text-[10px] text-slate-400">
                        {msg.time}
                      </p>
                    </div>
                  </div>
                );
              })}

              {isProcessing && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-zinc-200 bg-white px-3.5 py-2 text-xs text-slate-600 shadow-2xs">
                    <span className="flex gap-1" aria-hidden="true">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce motion-reduce:animate-none" />
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce motion-reduce:animate-none"
                        style={{ animationDelay: '120ms' }}
                      />
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce motion-reduce:animate-none"
                        style={{ animationDelay: '240ms' }}
                      />
                    </span>
                    <span className="font-mono text-[11px]">{t.processing}</span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* 3 Clickable Preset Input Buttons */}
            <div className="border-t border-zinc-200 bg-white p-3.5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                {t.presetLabel}
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => triggerPreset('text')}
                  className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-[#FAFAFA] hover:border-slate-400 hover:bg-white disabled:opacity-50 px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                >
                  <MessageSquareText className="h-4 w-4 shrink-0 text-[#0F172A]" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0F172A]">{t.presets.text.badge}</p>
                    <p className="truncate text-[10px] text-slate-500">{t.presets.text.short}</p>
                  </div>
                </button>

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => triggerPreset('receipt')}
                  className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-[#FAFAFA] hover:border-slate-400 hover:bg-white disabled:opacity-50 px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                >
                  <Receipt className="h-4 w-4 shrink-0 text-[#0F172A]" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0F172A]">
                      {t.presets.receipt.badge}
                    </p>
                    <p className="truncate text-[10px] text-slate-500">{t.presets.receipt.short}</p>
                  </div>
                </button>

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => triggerPreset('voice')}
                  className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-[#FAFAFA] hover:border-slate-400 hover:bg-white disabled:opacity-50 px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                >
                  <Mic className="h-4 w-4 shrink-0 text-[#0F172A]" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0F172A]">{t.presets.voice.badge}</p>
                    <p className="truncate text-[10px] text-slate-500">{t.presets.voice.short}</p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Live Synced Sheet & Summary Preview */}
          <div className="flex flex-col justify-between bg-white lg:col-span-6">
            <div>
              {/* Sheet Header */}
              <div className="flex items-center justify-between gap-2 border-b border-zinc-200 bg-[#FAFAFA] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700">
                    <Sheet className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold text-[#0F172A]">{t.sheetTitle}</span>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 hover:border-zinc-300 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0F172A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.reset}</span>
                </button>
              </div>

              {/* 3 Compact KPI Counters */}
              <div className="grid grid-cols-3 gap-2.5 border-b border-zinc-100 p-4">
                <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    {t.kpiTotal}
                  </p>
                  <p className="mt-1 font-mono text-sm sm:text-base font-bold text-[#0F172A] tabular-nums transition-all">
                    {formatIDR(totalAmount)}
                  </p>
                </div>

                <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    {t.kpiCount}
                  </p>
                  <p className="mt-1 font-mono text-sm sm:text-base font-bold text-[#0F172A] tabular-nums">
                    {rows.length}
                  </p>
                </div>

                <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    {t.kpiSync}
                  </p>
                  <p
                    className={`mt-1 flex items-center gap-1.5 font-mono text-xs sm:text-sm font-semibold ${
                      isProcessing ? 'text-amber-600' : 'text-emerald-700'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isProcessing
                          ? 'bg-amber-500 animate-pulse motion-reduce:animate-none'
                          : 'bg-emerald-500'
                      }`}
                    />
                    <span>{isProcessing ? t.syncing : t.syncLive}</span>
                  </p>
                </div>
              </div>

              {/* Mini Financial Ledger Table */}
              <div className="max-h-[300px] overflow-x-auto overflow-y-auto">
                <table className="w-full border-collapse text-left">
                  <thead className="sticky top-0 bg-[#FAFAFA] border-b border-zinc-200">
                    <tr className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      <th className="px-4 py-2.5 font-medium">{t.colItem}</th>
                      <th className="px-3 py-2.5 font-medium">{t.colCategory}</th>
                      <th className="px-3 py-2.5 font-medium">{t.colMethod}</th>
                      <th className="px-3 py-2.5 text-right font-medium">{t.colAmount}</th>
                      <th className="px-3 py-2.5 text-center font-medium">{t.colSync}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 text-xs">
                    {rows.map((row) => {
                      const isHighlighted = highlightedIds.includes(row.id);
                      return (
                        <tr
                          key={row.id}
                          className={`transition-colors duration-700 ${
                            isHighlighted ? 'bg-emerald-50/90' : 'bg-white'
                          }`}
                        >
                          <td className="px-4 py-2.5">
                            <p className="font-medium text-[#0F172A]">{row.item}</p>
                            <p className="font-mono text-[10px] text-slate-400">{row.time}</p>
                          </td>
                          <td className="px-3 py-2.5">
                            <span className="inline-flex rounded-md border border-zinc-200 bg-[#FAFAFA] px-2 py-0.5 font-mono text-[10px] text-slate-600">
                              {row.category}
                            </span>
                          </td>
                          <td className="px-3 py-2.5 font-mono text-[11px] text-slate-500">
                            {row.method}
                          </td>
                          <td className="px-3 py-2.5 text-right font-mono font-semibold text-[#0F172A] tabular-nums whitespace-nowrap">
                            {formatIDR(row.amount)}
                          </td>
                          <td className="px-3 py-2.5 text-center">
                            <span
                              className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"
                              title="Synced"
                            >
                              <Check className="h-3 w-3" />
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="border-t border-zinc-100 bg-[#FAFAFA] px-4 py-2.5 font-mono text-[11px] text-slate-500">
              {t.footerNote}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
