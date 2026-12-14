import { streetAddress, hours, businessName, city } from "@/lib/site";

export function Footer() {
  return (
    <footer
      className="border-t border-ink-800/50 py-8 px-4 sm:px-6"
      role="contentinfo"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-ink-300">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-md bg-primary-500/80 flex items-center justify-center text-ink-950 text-xs font-bold">
            К
          </span>
          <span>{`${businessName}, ${city}`}</span>
        </div>
        <div>
          {`${streetAddress} · `}
          {hours}
        </div>
        <div className="text-ink-300">
          © {new Date().getFullYear()} Все права защищены
        </div>
      </div>
    </footer>
  );
}
