interface BadgeProps {
  text: string;
  variant?: 'default' | 'outline' | 'success' | 'warning' | 'error';
}

export function Badge({ text, variant = 'default' }: BadgeProps) {
  const getStyles = () => {
    switch (variant) {
      case 'outline':
        return 'border border-neutral-300 text-neutral-600 bg-transparent';
      case 'success':
        return 'border border-neutral-200 text-neutral-800 bg-neutral-50';
      case 'warning':
        return 'border border-amber-200 text-amber-800 bg-amber-50/50';
      case 'error':
        return 'border border-red-200 text-red-800 bg-red-50/50';
      case 'default':
      default:
        return 'bg-black text-white';
    }
  };

  return (
    <span className={`inline-flex items-center rounded px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider ${getStyles()}`}>
      {text}
    </span>
  );
}
export default Badge;
