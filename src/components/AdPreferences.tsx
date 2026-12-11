import { useEffect, useState } from 'react';
import type { AdPreferences } from '../types';
import { useI18n } from '../i18n/LanguageContext';
import { format } from '../lib/format';

/** Ids estables en español: se guardan así en localStorage. */
export const AD_CATEGORIES = [
  'Viajes',
  'Tecnología',
  'Finanzas',
  'Salud',
  'Educación',
  'Compras',
  'Automoción',
];

export const DEFAULT_PREFERENCES: AdPreferences = {
  categories: ['Viajes', 'Tecnología'],
  maxPerDay: 3,
  blockedBrands: [],
  ignoredBrands: [],
};

const STORAGE_KEY = 'truslay.adPreferences';

export function loadPreferences(): AdPreferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<AdPreferences>;
    return {
      categories: Array.isArray(parsed.categories)
        ? parsed.categories
        : DEFAULT_PREFERENCES.categories,
      maxPerDay:
        typeof parsed.maxPerDay === 'number' ? parsed.maxPerDay : DEFAULT_PREFERENCES.maxPerDay,
      blockedBrands: Array.isArray(parsed.blockedBrands) ? parsed.blockedBrands : [],
      ignoredBrands: Array.isArray(parsed.ignoredBrands) ? parsed.ignoredBrands : [],
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(preferences: AdPreferences): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
}

interface Props {
  open: boolean;
  preferences: AdPreferences;
  onSave: (preferences: AdPreferences) => void;
  onClose: () => void;
}

export function AdPreferencesModal({ open, preferences, onSave, onClose }: Props) {
  const { t } = useI18n();
  const c = t.preferencesModal;
  const [draft, setDraft] = useState<AdPreferences>(preferences);
  const [brandInput, setBrandInput] = useState('');
  const [ignoreInput, setIgnoreInput] = useState('');

  useEffect(() => {
    if (open) {
      setDraft(preferences);
      setBrandInput('');
      setIgnoreInput('');
    }
  }, [open, preferences]);

  if (!open) return null;

  const toggleCategory = (category: string) => {
    setDraft((current) => ({
      ...current,
      categories: current.categories.includes(category)
        ? current.categories.filter((item) => item !== category)
        : [...current.categories, category],
    }));
  };

  const addBrand = () => {
    const brand = brandInput.trim();
    if (!brand) return;
    setDraft((current) =>
      current.blockedBrands.includes(brand)
        ? current
        : { ...current, blockedBrands: [...current.blockedBrands, brand] },
    );
    setBrandInput('');
  };

  const removeBrand = (brand: string) => {
    setDraft((current) => ({
      ...current,
      blockedBrands: current.blockedBrands.filter((item) => item !== brand),
    }));
  };

  const addIgnored = () => {
    const brand = ignoreInput.trim();
    if (!brand) return;
    setDraft((current) =>
      current.ignoredBrands.some((item) => item.toLowerCase() === brand.toLowerCase())
        ? current
        : { ...current, ignoredBrands: [...current.ignoredBrands, brand] },
    );
    setIgnoreInput('');
  };

  const removeIgnored = (brand: string) => {
    setDraft((current) => ({
      ...current,
      ignoredBrands: current.ignoredBrands.filter((item) => item !== brand),
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-accent/20 bg-panel p-5 shadow-2xl sm:p-6">
        <div className="mb-5 flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">⚙️ {c.title}</h2>
            <p className="mt-1 text-sm text-muted">{c.intro}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-md px-2 py-1 text-xl leading-none text-muted hover:bg-white/5 hover:text-white"
            aria-label={c.close}
          >
            ×
          </button>
        </div>

        <section className="mb-5">
          <h3 className="mb-2 text-sm font-medium text-white">{c.allowedCategories}</h3>
          <div className="grid grid-cols-2 gap-2">
            {AD_CATEGORIES.map((category) => (
              <label
                key={category}
                className="flex cursor-pointer items-center gap-2 rounded-md border border-white/5 bg-navy/60 px-3 py-2 text-sm text-muted hover:border-accent/30"
              >
                <input
                  type="checkbox"
                  checked={draft.categories.includes(category)}
                  onChange={() => toggleCategory(category)}
                  className="h-4 w-4 accent-accent"
                />
                {c.adCategories[category] ?? category}
              </label>
            ))}
          </div>
        </section>

        <section className="mb-5">
          <label className="mb-2 block text-sm font-medium text-white" htmlFor="max-ads">
            {c.maxPerDay}
          </label>
          <input
            id="max-ads"
            type="number"
            min={0}
            max={50}
            value={draft.maxPerDay}
            onChange={(event) =>
              setDraft((current) => ({
                ...current,
                maxPerDay: Math.max(0, Math.min(50, Number(event.target.value) || 0)),
              }))
            }
            className="w-32 rounded-md border border-white/10 bg-navy px-3 py-2 text-sm text-white outline-none focus:border-accent"
          />
        </section>

        <section className="mb-6">
          <label className="mb-2 block text-sm font-medium text-white" htmlFor="blocked-brand">
            {c.blockedBrands}
          </label>
          <div className="flex gap-2">
            <input
              id="blocked-brand"
              value={brandInput}
              onChange={(event) => setBrandInput(event.target.value)}
              onKeyDown={(event) => event.key === 'Enter' && addBrand()}
              placeholder={c.blockedPlaceholder}
              className="flex-1 rounded-md border border-white/10 bg-navy px-3 py-2 text-sm text-white outline-none placeholder:text-muted/60 focus:border-accent"
            />
            <button
              onClick={addBrand}
              className="rounded-md border border-accent/40 px-3 py-2 text-sm text-accent hover:bg-accent/10"
            >
              {c.add}
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {draft.blockedBrands.map((brand) => (
              <span
                key={brand}
                className="inline-flex items-center gap-2 rounded-full border border-danger/30 bg-danger/10 px-3 py-1 text-xs text-danger"
              >
                {brand}
                <button
                  onClick={() => removeBrand(brand)}
                  aria-label={format(c.removeBrand, { brand })}
                >
                  ×
                </button>
              </span>
            ))}
            {draft.blockedBrands.length === 0 && (
              <span className="text-xs text-muted">{c.noneBlocked}</span>
            )}
          </div>
        </section>

        <section className="mb-6">
          <label className="mb-1 block text-sm font-medium text-white" htmlFor="ignored-brand">
            {c.ignoredBrands}
          </label>
          <p className="mb-2 text-xs text-muted">{c.ignoredHelp}</p>
          <div className="flex gap-2">
            <input
              id="ignored-brand"
              value={ignoreInput}
              onChange={(event) => setIgnoreInput(event.target.value)}
              onKeyDown={(event) => event.key === 'Enter' && addIgnored()}
              placeholder={c.ignoredPlaceholder}
              className="flex-1 rounded-md border border-white/10 bg-navy px-3 py-2 text-sm text-white outline-none placeholder:text-muted/60 focus:border-[#a78bfa]"
            />
            <button
              onClick={addIgnored}
              className="rounded-md border border-[#a78bfa]/40 px-3 py-2 text-sm text-[#a78bfa] hover:bg-[#a78bfa]/10"
            >
              {c.add}
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {draft.ignoredBrands.map((brand) => (
              <span
                key={brand}
                className="inline-flex items-center gap-2 rounded-full border border-[#a78bfa]/30 bg-[#a78bfa]/10 px-3 py-1 text-xs text-[#a78bfa]"
              >
                {brand}
                <button
                  onClick={() => removeIgnored(brand)}
                  aria-label={format(c.removeBrand, { brand })}
                >
                  ×
                </button>
              </span>
            ))}
            {draft.ignoredBrands.length === 0 && (
              <span className="text-xs text-muted">{c.noneIgnored}</span>
            )}
          </div>
        </section>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-md px-4 py-2 text-sm text-muted hover:bg-white/5 hover:text-white"
          >
            {c.cancel}
          </button>
          <button
            onClick={() => onSave(draft)}
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-navy hover:brightness-110"
          >
            {c.save}
          </button>
        </div>
      </div>
    </div>
  );
}
