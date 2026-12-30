export function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={[
        'rounded-2xl border border-border bg-surface shadow-card',
        hover ? 'transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-card-hover' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return <div className={`px-6 pt-6 pb-4 ${className}`}>{children}</div>;
}

export function CardContent({ children, className = '' }) {
  return <div className={`px-6 pb-6 ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return (
    <div className={`border-t border-border bg-subtle/40 px-6 py-4 rounded-b-2xl ${className}`}>
      {children}
    </div>
  );
}

export default Card;
