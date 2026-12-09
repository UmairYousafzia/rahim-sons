const WHATSAPP_NUMBER = '923015555788'; // ← apna number likhein: country code ke saath, bina + ya 0 ke
const DEFAULT_MESSAGE = 'Assalam o Alaikum! I want to know about your services.';

export default function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-3"
    >
      {/* Hover par label (sirf desktop) */}
      <span className="hidden sm:block opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 bg-white text-slate-800 text-sm font-semibold px-3 py-1.5 rounded-full shadow-lg border border-slate-200 whitespace-nowrap">
        Chat with us
      </span>

      <span className="relative flex w-14 h-14 sm:w-16 sm:h-16">
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping" />
        {/* Button */}
        <span className="relative flex items-center justify-center w-full h-full rounded-full bg-[#25D366] shadow-xl group-hover:scale-110 transition-transform duration-300">
          <svg
            className="w-7 h-7 sm:w-8 sm:h-8 text-white"
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16.003 3.2C8.94 3.2 3.2 8.94 3.2 16c0 2.26.59 4.47 1.71 6.42L3.2 28.8l6.54-1.68A12.74 12.74 0 0 0 16.003 28.8C23.06 28.8 28.8 23.06 28.8 16S23.06 3.2 16.003 3.2Zm0 23.4c-1.97 0-3.9-.53-5.58-1.53l-.4-.24-3.88.99 1.04-3.78-.26-.4A10.56 10.56 0 0 1 5.4 16c0-5.84 4.76-10.6 10.6-10.6S26.6 10.16 26.6 16s-4.76 10.6-10.6 10.6Zm5.8-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.76-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.35-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.1 1.07-1.1 2.62s1.13 3.04 1.28 3.25c.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.8.66.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37Z" />
          </svg>
        </span>
      </span>
    </a>
  );
}