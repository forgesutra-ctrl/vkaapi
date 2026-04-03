'use client';

interface InputProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  name?: string;
  required?: boolean;
}

export default function Input({
  type = 'text',
  placeholder,
  value,
  onChange,
  className = '',
  name,
  required = false,
}: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      name={name}
      required={required}
      className={`w-full bg-transparent border border-amber/40 text-off-white placeholder:text-off-white/40 px-4 py-3 font-sans text-sm focus:outline-none focus:border-amber transition-colors duration-200 ${className}`}
    />
  );
}
