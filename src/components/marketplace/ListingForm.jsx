import { useRef, useState } from 'react';
import {
  Upload,
  X,
  Link2,
  MapPin,
  Star,
  AlertCircle,
  Plus,
} from 'lucide-react';
import {
  CAMPUS_LOCATIONS,
  CATEGORIES,
  CONDITIONS,
  getCategoryById,
  getConditionLabel,
} from '../../config/constants';
import { formatPrice } from '../../utils/formatters';
import { handleImageError } from '../../utils/imageFallback';
import { validateProductListing } from '../../utils/validators';
import { Button, DemoBanner, Input, Select, Textarea } from '../ui';

const MAX_IMAGES = 5;

function compressImageToDataUrl(file, maxWidth = 900, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function ListingForm({
  initialValues,
  onSubmit,
  submitLabel = 'Publish Listing',
  onCancel,
  extraActions,
  sellerName = 'You',
}) {
  const fileInputRef = useRef(null);
  const [values, setValues] = useState({
    title: initialValues?.title || '',
    category: initialValues?.category || '',
    condition: initialValues?.condition || 'good',
    price: initialValues?.price ?? '',
    originalPrice: initialValues?.originalPrice ?? '',
    location: initialValues?.location || '',
    negotiable: initialValues?.negotiable ?? true,
    description: initialValues?.description || '',
    images: initialValues?.images || [],
  });
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [urlError, setUrlError] = useState('');
  const [errors, setErrors] = useState({});
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  const setField = (field, val) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (files.length === 0) return;
    const remaining = MAX_IMAGES - values.images.length;
    if (remaining <= 0) {
      setErrors((prev) => ({ ...prev, images: `You can upload up to ${MAX_IMAGES} images.` }));
      return;
    }

    setUploading(true);
    try {
      const processed = await Promise.all(
        files.slice(0, remaining).map((file) => compressImageToDataUrl(file))
      );
      setField('images', [...values.images, ...processed]);
    } catch {
      setErrors((prev) => ({
        ...prev,
        images: 'Could not process one of the selected images. Try another file or paste an image URL.',
      }));
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    try {
      const parsed = new URL(trimmed);
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        throw new Error('Invalid protocol');
      }
    } catch {
      setUrlError('Enter a valid http(s) image URL.');
      return;
    }
    if (values.images.length >= MAX_IMAGES) {
      setUrlError(`Maximum of ${MAX_IMAGES} images reached.`);
      return;
    }
    setUrlError('');
    setField('images', [...values.images, trimmed]);
    setImageUrlInput('');
  };

  const handleRemoveImage = (index) => {
    setField(
      'images',
      values.images.filter((_, i) => i !== index)
    );
  };

  const handleSetCover = (index) => {
    if (index === 0) return;
    const chosen = values.images[index];
    const rest = values.images.filter((_, i) => i !== index);
    setField('images', [chosen, ...rest]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateProductListing(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      const firstErrorEl = document.querySelector('[aria-invalid="true"]');
      firstErrorEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    onSubmit(values);
  };

  const previewCat = values.category ? getCategoryById(values.category).shortLabel : 'Category';

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-8" noValidate>
        <DemoBanner compact />

        {/* Photos */}
        <section className="rounded-2xl border border-border bg-surface p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-ink">Photos</h2>
              <p className="text-xs text-ink-muted">
                Add 1–{MAX_IMAGES} clear photos. First image is your cover photo.
              </p>
            </div>
            <span className="rounded-full bg-subtle px-2.5 py-1 text-xs font-semibold text-ink-secondary">
              {values.images.length}/{MAX_IMAGES}
            </span>
          </div>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleFiles(e.dataTransfer.files);
            }}
            className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors ${
              isDragging
                ? 'border-brand-600 bg-brand-50'
                : errors.images
                ? 'border-red-300 bg-red-50/40'
                : 'border-border-strong bg-canvas hover:border-brand-400'
            }`}
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <Upload className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold text-ink">
              {uploading ? 'Optimizing images…' : 'Drag & drop photos here'}
            </p>
            <p className="mt-1 text-xs text-ink-muted">PNG, JPG, or WebP · automatically compressed for browser storage</p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => handleFiles(e.target.files)}
              className="hidden"
            />
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              disabled={uploading || values.images.length >= MAX_IMAGES}
              onClick={() => fileInputRef.current?.click()}
            >
              Browse Files
            </Button>
          </div>

          {/* Add by URL */}
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="flex-1">
              <Input
                placeholder="Or paste an image URL (https://...)"
                leftIcon={Link2}
                value={imageUrlInput}
                onChange={(e) => {
                  setImageUrlInput(e.target.value);
                  if (urlError) setUrlError('');
                }}
                error={urlError}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddImageUrl();
                  }
                }}
              />
            </div>
            <Button
              variant="secondary"
              leftIcon={Plus}
              onClick={handleAddImageUrl}
              className="h-11 shrink-0"
              disabled={values.images.length >= MAX_IMAGES}
            >
              Add URL
            </Button>
          </div>

          {errors.images && (
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.images}
            </p>
          )}

          {/* Previews */}
          {values.images.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 pt-2">
              {values.images.map((src, idx) => (
                <div
                  key={`${src.slice(0, 28)}-${idx}`}
                  className={`group relative aspect-square overflow-hidden rounded-xl border-2 bg-subtle ${
                    idx === 0 ? 'border-brand-700' : 'border-border'
                  }`}
                >
                  <img
                    src={src}
                    alt={`Upload preview ${idx + 1}`}
                    onError={(e) => handleImageError(e, 'Preview', 'Photo')}
                    className="h-full w-full object-cover"
                  />
                  {idx === 0 && (
                    <span className="absolute bottom-1.5 left-1.5 rounded-full bg-brand-800 px-2 py-0.5 text-[10px] font-bold text-white">
                      Cover
                    </span>
                  )}
                  <div className="absolute right-1.5 top-1.5 flex gap-1">
                    {idx !== 0 && (
                      <button
                        type="button"
                        onClick={() => handleSetCover(idx)}
                        title="Set as cover photo"
                        aria-label="Set as cover photo"
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm hover:bg-amber-100 hover:text-amber-700"
                      >
                        <Star className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      aria-label={`Remove photo ${idx + 1}`}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm hover:bg-red-100 hover:text-red-700"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Item Details */}
        <section className="rounded-2xl border border-border bg-surface p-6 shadow-card space-y-5">
          <h2 className="font-display text-lg font-bold text-ink">Item Details</h2>

          <Input
            label="Listing Title"
            placeholder="e.g., TI-84 Plus CE Graphing Calculator (Mint)"
            value={values.title}
            onChange={(e) => setField('title', e.target.value)}
            error={errors.title}
            maxLength={90}
            required
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Category"
              placeholder="Choose a category"
              options={CATEGORIES.map((c) => ({ value: c.id, label: c.label }))}
              value={values.category}
              onChange={(e) => setField('category', e.target.value)}
              error={errors.category}
              required
            />

            <Select
              label="Condition"
              options={CONDITIONS.map((c) => ({ value: c.value, label: `${c.label} — ${c.description}` }))}
              value={values.condition}
              onChange={(e) => setField('condition', e.target.value)}
              error={errors.condition}
              required
            />
          </div>

          <Textarea
            label="Description"
            rows={5}
            maxLength={1500}
            showCount
            placeholder="Mention age, included accessories, any flaws, or which courses the textbook is used for..."
            value={values.description}
            onChange={(e) => setField('description', e.target.value)}
            error={errors.description}
            required
          />
        </section>

        {/* Pricing & Meetup */}
        <section className="rounded-2xl border border-border bg-surface p-6 shadow-card space-y-5">
          <h2 className="font-display text-lg font-bold text-ink">Pricing &amp; Campus Meetup</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Asking Price ($)"
              type="number"
              min="1"
              step="0.01"
              placeholder="e.g., 45"
              value={values.price}
              onChange={(e) => setField('price', e.target.value)}
              error={errors.price}
              required
            />

            <Input
              label="Original Retail Price ($) — Optional"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g., 120"
              hint="Helps buyers see how much they save"
              value={values.originalPrice}
              onChange={(e) => setField('originalPrice', e.target.value)}
              error={errors.originalPrice}
            />
          </div>

          <Select
            label="Preferred Campus Meetup Spot"
            placeholder="Select a meetup hub"
            options={CAMPUS_LOCATIONS.map((loc) => ({ value: loc, label: loc }))}
            value={values.location}
            onChange={(e) => setField('location', e.target.value)}
            error={errors.location}
            required
          />

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-subtle/40 px-4 py-3">
            <input
              type="checkbox"
              checked={values.negotiable}
              onChange={(e) => setField('negotiable', e.target.checked)}
              className="h-4 w-4 rounded border-border-strong text-brand-700 focus:ring-brand-600"
            />
            <div>
              <p className="text-sm font-semibold text-ink">Open to reasonable offers (OBO)</p>
              <p className="text-xs text-ink-muted">Shows buyers that your price is slightly flexible.</p>
            </div>
          </label>
        </section>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2">{extraActions}</div>
          <div className="flex items-center gap-2.5">
            {onCancel && (
              <Button variant="ghost" onClick={onCancel}>
                Cancel
              </Button>
            )}
            <Button type="submit" size="lg">
              {submitLabel}
            </Button>
          </div>
        </div>
      </form>

      {/* Live Preview */}
      <aside className="lg:col-span-4">
        <div className="sticky top-24 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            Live Listing Preview
          </p>
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-subtle">
              <img
                src={values.images[0] || ''}
                alt={values.title || 'Listing preview'}
                onError={(e) =>
                  handleImageError(e, values.title || 'Your Item', previewCat)
                }
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-2.5 left-3 rounded-full bg-ink/70 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                {getConditionLabel(values.condition)}
              </span>
            </div>
            <div className="p-4 space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-lg font-extrabold text-ink">
                    {values.price ? formatPrice(values.price) : '$0'}
                  </span>
                  {values.originalPrice && Number(values.originalPrice) > Number(values.price) && (
                    <span className="text-xs text-ink-subtle line-through">
                      {formatPrice(values.originalPrice)}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wide text-brand-700">
                  {previewCat}
                </span>
              </div>
              <p className="line-clamp-2 text-sm font-semibold text-ink">
                {values.title || 'Your listing title will appear here'}
              </p>
              <div className="flex items-center justify-between pt-2 text-xs text-ink-muted border-t border-border">
                <span className="inline-flex items-center gap-1 truncate">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  {values.location || 'Campus location'}
                </span>
                <span>{sellerName}</span>
              </div>
            </div>
          </div>
          <p className="text-xs text-ink-muted leading-relaxed">
            Tip: Clear daylight photos and honest condition notes help campus items sell twice as fast.
          </p>
        </div>
      </aside>
    </div>
  );
}
