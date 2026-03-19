export function Footer() {
  return (
    <footer className="py-8 border-t border-gray-200">
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-black text-sm">FORGE</span>
          <span className="text-sm text-gray-400">
            © 2026 Tous droits réservés.
          </span>
        </div>
        <nav className="flex items-center gap-6">
          <a
            href="#"
            className="text-sm text-gray-500 hover:text-[#0A0A0A] transition-colors"
          >
            Mentions légales
          </a>
          <a
            href="#"
            className="text-sm text-gray-500 hover:text-[#0A0A0A] transition-colors"
          >
            Politique de confidentialité
          </a>
          <a
            href="#"
            className="text-sm text-gray-500 hover:text-[#0A0A0A] transition-colors"
          >
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
