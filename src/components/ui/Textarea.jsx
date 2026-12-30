import { forwardRef, useId } from 'react';

const Textarea = forwardRef(function Textarea(
  {
    label,
    error,
    hint,
    rows = 4,
    maxLength,
    showCount = false,
    className = '',
    containerClassName = '',
    id,
    required = false,
    value,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const textareaId = id || generatedId;
  const length = typeof value === 'string' ? value.length : 0;

  return (
    <div className={`w-full ${containerClassName}`}>
      {(label || (showCount && maxLength)) && (
        <div className="mb-1.5 flex items-center justify-between gap-2">
          {label && (
            <label htmlFor={textareaId} className="block text-sm font-medium text-ink">
              {label}
              {required && <span className="ml-0.5 text-red-600">*</span>}
            </label>
          )}
          {showCount && maxLength && (
            <span className="text-xs text-ink-muted">
              {length}/{maxLength}
            </span>
          )}
        </div>
      )}
      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        maxLength={maxLength}
        value={value}
        aria-invalid={Boolean(error)}
        className={[
          'w-full resize-y rounded-xl border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:outline-none focus:ring-2',
          error
            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
            : 'border-border-strong focus:border-brand-700 focus:ring-brand-100',
          props.disabled ? 'bg-subtle text-ink-muted cursor-not-allowed' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink-muted">{hint}</p>
      ) : null}
    </div>
  );
});

export default Textarea;
