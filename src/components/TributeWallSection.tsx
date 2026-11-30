'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Heart, Send } from 'lucide-react';
import type { Dictionary, Lang, TributeNote } from '@/data/i18n';

interface TributeWallSectionProps {
  dict: Dictionary;
  lang: Lang;
}

const SALAWAT_STORAGE_KEY = 'kowsar_salawat_count_v1';
const NOTES_STORAGE_KEY = 'kowsar_tribute_notes_v1';

export default function TributeWallSection({
  dict,
  lang,
}: TributeWallSectionProps) {
  const section = dict.tributeSection;

  const [salawatCount, setSalawatCount] = useState<number>(1432);
  const [pulseId, setPulseId] = useState<number>(0);
  const [notes, setNotes] = useState<TributeNote[]>(section.initialNotes);

  const [author, setAuthor] = useState('');
  const [motherName, setMotherName] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    try {
      const savedCount = window.localStorage.getItem(SALAWAT_STORAGE_KEY);
      if (savedCount) {
        const parsed = parseInt(savedCount, 10);
        if (!Number.isNaN(parsed)) setSalawatCount(parsed);
      }

      const savedNotes = window.localStorage.getItem(NOTES_STORAGE_KEY);
      if (savedNotes) {
        const parsedNotes = JSON.parse(savedNotes) as TributeNote[];
        if (Array.isArray(parsedNotes) && parsedNotes.length > 0) {
          setNotes(parsedNotes);
        }
      } else {
        setNotes(section.initialNotes);
      }
    } catch {
      // Safe fallback
    }
  }, [lang, section.initialNotes]);

  const handleIgniteSalawat = () => {
    const next = salawatCount + 1;
    setSalawatCount(next);
    setPulseId((prev) => prev + 1);
    try {
      window.localStorage.setItem(SALAWAT_STORAGE_KEY, String(next));
    } catch {
      // Ignore quota errors
    }
  };

  const handleSubmitNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newNote: TributeNote = {
      id: `note-${Date.now()}`,
      author: author.trim() || 'AMIR KING',
      motherName: motherName.trim() || section.honoreePlaceholder,
      message: message.trim(),
      timestamp: lang === 'fa' ? 'هم‌اکنون' : 'Just now',
    };

    const updated = [newNote, ...notes].slice(0, 12);
    setNotes(updated);
    setAuthor('');
    setMotherName('');
    setMessage('');

    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore quota errors
    }
  };

  return (
    <section
      id="tributes"
      className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28"
    >
      <div className="mb-12 max-w-2xl">
        <p className={`text-xs font-semibold text-[#B6832C] dark:text-[#E6BE74] ${lang === 'en' ? 'font-mono-tech uppercase tracking-[0.2em]' : ''}`}>
          {section.eyebrow}
        </p>
        <h2
          className={`mt-2 text-2xl sm:text-4xl font-bold text-[#10241C] dark:text-[#F6F1E7] ${
            lang === 'en' ? 'font-editorial-en' : ''
          }`}
        >
          {section.title}
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A5E54] dark:text-[#B9C5BC]">
          {section.description}
        </p>
      </div>

      {/* Salawat Light Counter Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-[#B6832C]/35 dark:border-[#E6BE74]/30 bg-gradient-to-br from-[#FFF9ED] via-[#F7ECDA] to-[#EFE0C3] dark:from-[#0C1D17] dark:via-[#08130F] dark:to-[#12271F] p-6 sm:p-10 mb-10 shadow-xl">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 30%, rgba(230,190,116,0.2), transparent 60%)',
          }}
        />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase  text-[#B6832C] dark:text-[#E6BE74]">
              {section.salawatTitle}
            </p>
            <h3 className="text-lg sm:text-2xl font-bold text-[#10241C] dark:text-[#FBE6B2]">
              {section.salawatPhrase}
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5E54] dark:text-[#B9C5BC]">
              {section.salawatCountLabel}:{' '}
              <span className="font-mono-tech font-bold text-base text-[#10241C] dark:text-[#F6F1E7]">
                {salawatCount.toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US')}
              </span>
            </p>
          </div>

          <motion.button
            key={pulseId}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={handleIgniteSalawat}
            className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#B6832C] to-[#D6A34A] dark:from-[#E6BE74] dark:to-[#C9963D] px-6 py-4 text-sm font-bold text-white dark:text-[#07110D] shadow-[0_0_28px_rgba(230,190,116,0.38)] transition hover:brightness-105 cursor-pointer"
          >
            <Flame className="h-5 w-5" />
            <span>{section.salawatBtn}</span>
          </motion.button>
        </div>
      </div>

      {/* Form + Tribute Wall Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmitNote}
          className="lg:col-span-5 rounded-3xl border border-[#B6832C]/25 dark:border-[#E6BE74]/20 bg-white/85 dark:bg-[#0B1613]/85 backdrop-blur-xl p-6 sm:p-7 shadow-lg space-y-4"
        >
          <h3 className="text-lg font-bold text-[#10241C] dark:text-[#F6F1E7] flex items-center gap-2">
            <Heart className="h-4 w-4 text-[#B6832C] dark:text-[#E6BE74]" />
            <span>{section.formTitle}</span>
          </h3>

          <div>
            <label className="block text-xs font-semibold text-[#4A5E54] dark:text-[#B9C5BC] mb-1.5">
              {section.yourNameLabel}
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder={section.yourNamePlaceholder}
              className="w-full rounded-xl border border-[#B6832C]/25 dark:border-[#E6BE74]/20 bg-[#FBF8F1] dark:bg-[#07100D] px-4 py-2.5 text-sm text-[#10241C] dark:text-[#F6F1E7] outline-none focus:border-[#B6832C] dark:focus:border-[#E6BE74]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A5E54] dark:text-[#B9C5BC] mb-1.5">
              {section.honoreeLabel}
            </label>
            <input
              type="text"
              value={motherName}
              onChange={(e) => setMotherName(e.target.value)}
              placeholder={section.honoreePlaceholder}
              className="w-full rounded-xl border border-[#B6832C]/25 dark:border-[#E6BE74]/20 bg-[#FBF8F1] dark:bg-[#07100D] px-4 py-2.5 text-sm text-[#10241C] dark:text-[#F6F1E7] outline-none focus:border-[#B6832C] dark:focus:border-[#E6BE74]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A5E54] dark:text-[#B9C5BC] mb-1.5">
              {section.messageLabel}
            </label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={section.messagePlaceholder}
              className="w-full rounded-xl border border-[#B6832C]/25 dark:border-[#E6BE74]/20 bg-[#FBF8F1] dark:bg-[#07100D] px-4 py-2.5 text-sm text-[#10241C] dark:text-[#F6F1E7] outline-none focus:border-[#B6832C] dark:focus:border-[#E6BE74]"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#134A39] dark:bg-[#E6BE74] px-5 py-3 text-sm font-bold text-white dark:text-[#07110D] transition hover:opacity-95 cursor-pointer"
          >
            <Send className="h-4 w-4" />
            <span>{section.submitBtn}</span>
          </button>
        </form>

        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B6832C] dark:text-[#E6BE74]">
            {section.wallTitle}
          </h3>
          <div className="grid grid-cols-1 gap-4">
            <AnimatePresence initial={false}>
              {notes.map((note) => (
                <motion.article
                  key={note.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="luminous-card rounded-2xl border border-[#B6832C]/25 dark:border-[#E6BE74]/20 bg-white/80 dark:bg-[#0B1613]/80 backdrop-blur-lg p-5 shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B6832C] dark:text-[#E6BE74] mb-2">
                    <span className="font-semibold">
                      {section.forLabel}: {note.motherName}
                    </span>
                    <span className="text-[#4A5E54] dark:text-[#98A99F]">
                      {note.timestamp}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-[#10241C] dark:text-[#F6F1E7]">
                    {note.message}
                  </p>
                  <p className="mt-3 text-xs font-medium text-[#4A5E54] dark:text-[#B9C5BC]">
                    — {note.author}
                  </p>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
