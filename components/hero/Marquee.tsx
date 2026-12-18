const ITEMS = [
  "PRESSED WITHIN HOURS",
  "RICH-ROBUST FLAVOR",
  "EARLY HARVEST",
  "578+ MG/KG POLYPHENOLS",
  "SINGLE ORIGIN FROM GREECE",
];

export default function Marquee() {
  return (
    <div className="overflow-hidden bg-linear-to-r from-[#0047d9] via-[#0160fd] to-[#0047d9] py-4 text-white">
      <style>{`@keyframes marquee { to { transform: translateX(-50%); } }`}</style>
      <div className="flex w-max animate-[marquee_35s_linear_infinite] motion-reduce:animate-none">
        {/* Two identical halves make the loop seamless */}
        {[0, 1].map((half) => (
          <ul key={half} aria-hidden={half === 1} className="flex shrink-0">
            {[...ITEMS, ...ITEMS].map((text, i) => (
              <li key={i} className="flex items-center gap-4 whitespace-nowrap pr-16 text-xs font-extrabold tracking-widest md:pr-24 md:text-base">
                {text}
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}