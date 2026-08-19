import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className="max-w-[65ch] w-full relative">
      <Search className="w-5 h-5 absolute top-1/2 -translate-y-1/2 left-3 pointer-events-none" />
      <input
        className="w-full rounded border-border border-2 pl-10 pr-5 py-2 font-sans text-sm focus:outline-none"
        type="text"
        placeholder="Buscar artigo..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
