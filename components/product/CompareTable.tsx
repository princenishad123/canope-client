import Image from "next/image";
import { League_Spartan } from "next/font/google";
import { Check, X } from "lucide-react";

const spartan = League_Spartan({ subsets: ["latin"], weight: "800" });

interface Row {
  title: string;
  note: string;
  canope: string;
  store: string;
  supplement: string;
}

const rows: Row[] = [
  {
    title: "Polyphenol Count",
    note: "Compounds linked to longevity & whole body wellness",
    canope: "578+ mg/kg polyphenols, third-party verified",
    store: "50-100 mg/kg, rarely disclosed",
    supplement: "Synthetic isolates, no polyphenols",
  },
  {
    title: "Potency",
    note: "Polyphenols are highest at early harvest",
    canope: "Early harvest = higher polyphenols",
    store: "Late harvest, polyphenols already degraded",
    supplement: "Factory processed",
  },
  {
    title: "Taste",
    note: "What it's actually like to use",
    canope: "Fresh, bold, remarkable flavor",
    store: "Bland, boring",
    supplement: "Nothing to enjoy, just something to swallow",
  },
  {
    title: "Ease Of Use",
    note: "How does it fit your daily routine",
    canope: "Swap your current oil for an instant health upgrade",
    store: "In your kitchen, doing nothing",
    supplement: "Another pill/powder, to remember daily",
  },
];

const others = ["store", "supplement"] as const;

export default function CompareTable() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-16 md:pt-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className={`${spartan.className} text-3xl text-[#0160fd] md:text-4xl`}>
          Not ALL Olive Oils Are Created Equal
        </h2>
        <p className="mt-3 text-sm text-slate-500">
          See why swapping your ordinary grocery store oil for a high-polyphenol superfood is the ultimate upgrade to
          your daily routine.
        </p>
      </div>

      <p className="mt-6 text-center text-xs text-slate-400 md:hidden">Swipe to compare</p>

      <div className="mt-4 overflow-x-auto rounded-3xl border border-slate-100 bg-white shadow-xl md:mt-10">
        <table className="w-full min-w-[640px] table-fixed border-collapse text-center">
          <thead>
            <tr>
              <th className="w-[28%]">
                <span className="sr-only">Feature</span>
              </th>
              <th className="w-[28%] rounded-t-3xl bg-[#0160fd] px-3 py-6 text-white">
                <Image src="/canope-logo.png" alt="Canope" width={140} height={36} className="mx-auto h-8 w-auto" />
                <span className="mt-2 block text-xs">High-Polyphenol Greek Olive Oil</span>
              </th>
              <th className="px-3 text-[#0160fd]">Store Bought EVOO</th>
              <th className="px-3 text-[#0160fd]">Wellness Supplements</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.title} className="group border-t border-slate-100">
                <th scope="row" className="p-5 text-left transition group-hover:bg-[#eef5ff]">
                  <span className={`${spartan.className} block text-lg text-[#0160fd]`}>{row.title}</span>
                  <span className="text-xs font-normal text-slate-500">{row.note}</span>
                </th>
                <td className="border-t border-white/20 bg-[#0160fd] p-4 text-sm font-bold text-white">
                  <Check aria-hidden className="mx-auto mb-2 h-6 w-6 rounded-full bg-white p-1 text-[#0160fd]" strokeWidth={4} />
                  {row.canope}
                </td>
                {others.map((key) => (
                  <td key={key} className="p-4 text-sm font-medium text-slate-700 transition group-hover:bg-[#eef5ff]">
                    <X aria-hidden className="mx-auto mb-2 h-5 w-5 text-red-500" strokeWidth={3} />
                    {row[key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}