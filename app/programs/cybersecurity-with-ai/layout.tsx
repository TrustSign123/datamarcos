import { Instrument_Serif } from "next/font/google";

const serif = Instrument_Serif({ subsets: ["latin"], weight: ["400"], style: ["italic"], variable: "--cl-serif", display: "swap" });

/** Italic display accent for the Cybersecurity with AI Career OS page (same as the Claude course page). */
export default function CyberCourseLayout({ children }: { children: React.ReactNode }) {
  return <div className={serif.variable}>{children}</div>;
}
