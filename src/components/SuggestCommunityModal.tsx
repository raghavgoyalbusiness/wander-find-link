import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import { Category } from '@/lib/types';

const suggestionSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name must be under 100 characters'),
  location: z.string().trim().min(2, 'Location is required').max(100, 'Location must be under 100 characters'),
  category: z.string().min(1, 'Please select a category'),
  description: z.string().trim().min(10, 'Description must be at least 10 characters').max(500, 'Description must be under 500 characters'),
  linkedin_url: z.string().url('Must be a valid URL').or(z.literal('')).optional(),
  instagram_url: z.string().url('Must be a valid URL').or(z.literal('')).optional(),
  facebook_url: z.string().url('Must be a valid URL').or(z.literal('')).optional(),
  tiktok_url: z.string().url('Must be a valid URL').or(z.literal('')).optional(),
});

type SuggestionForm = z.infer<typeof suggestionSchema>;

const categories: Category[] = ['Entrepreneurs', 'Tech', 'Design', 'Marketing', 'Finance', 'Creators', 'Wellness'];

const initialForm: SuggestionForm = {
  name: '', location: '', category: '', description: '',
  linkedin_url: '', instagram_url: '', facebook_url: '', tiktok_url: '',
};

export function SuggestCommunityModal() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<SuggestionForm>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof SuggestionForm, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const update = (field: keyof SuggestionForm, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = suggestionSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof SuggestionForm, string>> = {};
      result.error.errors.forEach((err) => {
        const key = err.path[0] as keyof SuggestionForm;
        if (!fieldErrors[key]) fieldErrors[key] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    // Simulate submission — wire to Supabase later
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    setOpen(false);
    setForm(initialForm);
    setErrors({});
    toast({
      title: '🎉 Community suggested!',
      description: 'Your suggestion has been submitted for review. Thank you!',
    });
  };

  return (
    <>
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-6 z-40 flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-dm text-sm font-semibold text-primary-foreground shadow-lg transition-opacity hover:opacity-90 md:bottom-6"
      >
        <Plus className="h-4 w-4" />
        Suggest Community
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
              className="fixed inset-x-4 top-[5vh] bottom-[5vh] z-50 mx-auto flex max-w-lg flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-2xl md:inset-x-auto md:top-[10vh] md:bottom-auto md:max-h-[80vh]"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border px-6 py-4">
                <h2 className="font-syne text-xl font-extrabold text-foreground">Suggest a Community</h2>
                <button
                  onClick={() => setOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
                <Field label="Community Name" error={errors.name}>
                  <input
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="e.g. Bali Nomad Collective"
                    maxLength={100}
                    className="w-full rounded-[14px] border border-border bg-background px-4 py-3 font-dm text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </Field>

                <Field label="Location" error={errors.location}>
                  <input
                    value={form.location}
                    onChange={(e) => update('location', e.target.value)}
                    placeholder="e.g. Canggu, Bali"
                    maxLength={100}
                    className="w-full rounded-[14px] border border-border bg-background px-4 py-3 font-dm text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </Field>

                <Field label="Category" error={errors.category}>
                  <select
                    value={form.category}
                    onChange={(e) => update('category', e.target.value)}
                    className="w-full rounded-[14px] border border-border bg-background px-4 py-3 font-dm text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">Select a category</option>
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </Field>

                <Field label="Description" error={errors.description}>
                  <textarea
                    value={form.description}
                    onChange={(e) => update('description', e.target.value)}
                    placeholder="What's this community about?"
                    maxLength={500}
                    rows={3}
                    className="w-full resize-none rounded-[14px] border border-border bg-background px-4 py-3 font-dm text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <span className="mt-1 block text-right font-dm text-[11px] text-muted-foreground">
                    {form.description.length}/500
                  </span>
                </Field>

                <p className="font-dm text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground pt-2">
                  Platform Links (optional)
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <PlatformInput label="LinkedIn" value={form.linkedin_url || ''} error={errors.linkedin_url} onChange={(v) => update('linkedin_url', v)} />
                  <PlatformInput label="Instagram" value={form.instagram_url || ''} error={errors.instagram_url} onChange={(v) => update('instagram_url', v)} />
                  <PlatformInput label="Facebook" value={form.facebook_url || ''} error={errors.facebook_url} onChange={(v) => update('facebook_url', v)} />
                  <PlatformInput label="TikTok" value={form.tiktok_url || ''} error={errors.tiktok_url} onChange={(v) => update('tiktok_url', v)} />
                </div>
              </form>

              {/* Footer */}
              <div className="border-t border-border px-6 py-4">
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  disabled={submitting}
                  onClick={handleSubmit}
                  className="flex w-full items-center justify-center gap-2 rounded-[20px] bg-primary py-3.5 font-dm text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {submitting ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {submitting ? 'Submitting...' : 'Submit Suggestion'}
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block font-dm text-sm font-semibold text-foreground">{label}</label>
      {children}
      {error && <p className="mt-1 font-dm text-xs text-destructive">{error}</p>}
    </div>
  );
}

function PlatformInput({ label, value, error, onChange }: { label: string; value: string; error?: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="mb-1 block font-dm text-xs font-medium text-muted-foreground">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`https://${label.toLowerCase()}.com/...`}
        className="w-full rounded-[12px] border border-border bg-background px-3 py-2.5 font-dm text-xs text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
      {error && <p className="mt-0.5 font-dm text-[11px] text-destructive">{error}</p>}
    </div>
  );
}
