interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`bg-dark-brown border border-white/5 overflow-hidden transition-all duration-300 hover:border-amber/20 ${className}`}
    >
      {children}
    </div>
  );
}
