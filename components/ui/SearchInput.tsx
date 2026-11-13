import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className="relative w-full sm:max-w-sm">
      <label htmlFor="buscar-artigo" className="sr-only">
        Buscar artigo
      </label>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        strokeWidth={1.75}
        aria-hidden
      />
      <input
        id="buscar-artigo"
        className="h-11 w-full rounded-full border border-border bg-card pl-11 pr-5 font-sans text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/50 focus:ring-4 focus:ring-primary/10"
        type="search"
        placeholder="Buscar um escrito..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
