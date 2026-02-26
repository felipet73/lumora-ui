import { Search } from 'lucide-react';
import { useEffect, useState, type ChangeEvent } from 'react';

export type GlassSearchProps = {
  onSearch?: (query: string) => void;
  placeholder?: string;
};

export function GlassSearch({ onSearch, placeholder = 'Search...' }: GlassSearchProps) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => onSearch?.(value.trim()), 200);
    return () => window.clearTimeout(timer);
  }, [onSearch, value]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return (
    <label className="lu-glass-search lu-glass-chip">
      <Search size={14} aria-hidden="true" />
      <input
        type="search"
        className="lu-glass-search-input lu-focus"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        aria-label={placeholder}
      />
    </label>
  );
}
