import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-8 px-4 text-muted-foreground">
      <div className="max-w-[65ch] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-sans">
        <p>© {currentYear} Vinícius Ferreira de Oliveira</p>
        <nav
          aria-label="Navegação do rodapé"
          className="flex items-center gap-5"
        >
          <Link href="/">Home</Link>
          <Link href="/sobre">Sobre</Link>
        </nav>
      </div>
    </footer>
  );
}
