import { useEffect, useState } from "react";
import { X } from "lucide-react";
import popupImage from "../assets/images/popup/popup-omet-mocks.webp";

export default function HomepagePopup() {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Rodha OMET mocks for SNAP, NMAT and XAT"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setIsOpen(false);
      }}
    >
      <div className="relative w-full max-w-[640px] overflow-hidden rounded-xl bg-black shadow-2xl ring-1 ring-white/20">
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="absolute right-2 top-2 z-10 grid size-10 place-items-center rounded-full bg-black/80 text-white shadow-lg ring-1 ring-white/40 transition hover:scale-105 hover:bg-[#f97316] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] sm:right-3 sm:top-3"
          aria-label="Close announcement"
          autoFocus
        >
          <X aria-hidden="true" className="size-6" strokeWidth={2.5} />
        </button>

        <a
          href="https://exam.rodha.co.in/packages/RodhaOMETsMockPackages/MTg1Mg=="
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setIsOpen(false)}
          aria-label="Explore Rodha OMET mock packages"
          className="block cursor-pointer"
        >
          <img
            src={popupImage}
            alt="Rodha OMET Mocks with video solutions: SNAP 25 mocks ₹999, NMAT 15 mocks ₹999, SNAP + NMAT combo ₹1,499, XAT 10 mocks ₹1,499"
            className="block h-auto max-h-[94vh] w-full object-contain"
          />
        </a>
      </div>
    </div>
  );
}
