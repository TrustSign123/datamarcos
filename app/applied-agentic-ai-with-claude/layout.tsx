import { Instrument_Serif } from "next/font/google";

const serif = Instrument_Serif({ subsets: ["latin"], weight: ["400"], style: ["italic"], variable: "--cl-serif", display: "swap" });

/** Adds the italic display accent used on the US/UK Claude course page. Site header, footer and fonts stay. */
export default function ClaudeCourseLayout({ children }: { children: React.ReactNode }) {
  return <div className={serif.variable}>{children}</div>;
}
