interface BadgeProps {
  children: React.ReactNode;
  variant?: 'amber' | 'sienna' | 'cream';
  className?: string;
}

export default function Badge({ children, variant = 'amber', className = '' }: BadgeProps) {
  const variantStyles = {
    amber: 'bg-amber text-espresso',
    sienna: 'bg-sienna text-cream',
    cream: 'bg-cream text-espresso',
  };

  return (
    <span
      className={`inline-block px-2 py-0.5 text-[10px] font-sans font-semibold tracking-widest uppercase ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
