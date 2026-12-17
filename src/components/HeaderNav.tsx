import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderNavProps {
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'journey', label: 'The Journey' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'floor-plan', label: 'Floor Plan' },
  { id: 'gallery', label: 'Gallery' },
];

export function HeaderNav({ onNavigateSection }: HeaderNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#F4EFE6]/10 bg-[#0B0C0E]/90">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#journey"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('journey');
          }}
          className="font-editorial text-xl md:text-2xl tracking-[0.22em] text-[#F4EFE6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
        >
          LUXORA
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] tracking-[0.06em] text-[#9B958B]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="hover:text-[#F4EFE6] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('enquiry')}
            className="px-4 py-2 text-xs font-medium tracking-[0.1em] uppercase bg-[#C9A96E] text-[#0B0C0E] hover:bg-[#D8BC87] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EFE6]"
          >
            Enquire
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-[#F4EFE6] hover:text-[#C9A96E] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#F4EFE6]/10 bg-[#0B0C0E] px-5 py-4 flex flex-col gap-3"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="py-2 text-sm text-[#F4EFE6]/90 hover:text-[#C9A96E] border-b border-[#F4EFE6]/5 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
