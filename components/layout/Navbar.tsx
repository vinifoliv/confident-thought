import Link from "next/link";

export function Navbar() {
  return (
    <div
      aria-label="Menu de Navegação"
      className="flex flex-1 justify-between px-10 py-5 text-muted-foreground"
    >
      <Link href="/" className="font-black font-serif text-xl text-foreground">
        confident thought
      </Link>

      <nav className="flex gap-10">
        <Link href="/">Home</Link>
        <Link href="/sobre">Sobre</Link>
      </nav>
    </div>
  );
}
