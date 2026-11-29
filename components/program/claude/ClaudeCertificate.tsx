/** Sample Certificate of Completion (redesign of the brochure p.8 certificate), pure HTML/CSS + inline SVG so it stays crisp. */
type CertProps = { program?: string; body?: string; certNo?: string };

export function ClaudeCertificate({
  program = "Applied Agentic AI Certification Program",
  body = "for successfully completing 40 hours of live, instructor-led training and the end-to-end capstone project.",
  certNo = "DM-AAI-XXXXX"
}: CertProps = {}) {
  return (
    <figure className="clc" aria-label="Sample certificate of completion">
      <div className="clc-frame">
        <span className="clc-corner clc-tl" aria-hidden="true" />
        <span className="clc-corner clc-br" aria-hidden="true" />
        <span className="clc-sample">Sample</span>
        <div className="clc-top">
          <span className="clc-logo" aria-hidden="true">
            <svg viewBox="0 0 64 64"><path fill="#245b83" d="M12 41c0-8.8 5.6-14.6 13.5-14.6h7.1v8.1h-6.9c-3.5 0-5.7 2.4-5.7 6.2s2.2 6.2 5.7 6.2h5.8V14.5c0-6.2 4.1-10.5 10.3-10.5 6.1 0 10.1 3.8 11 9.2l-7.6 2.2c-.4-2.2-1.8-3.4-3.5-3.4-1.9 0-3.1 1.4-3.1 3.8v29.4c0 6.2-4.1 10-10.3 10h-3.2C17.4 55.2 12 49.6 12 41Z" /><path fill="#d44545" d="M34 31.8c0-8.6 6.8-15.2 16-15.2 1.9 0 3.8.3 5.5.9v8.2c-1.6-.8-3.4-1.2-5.4-1.2-4.7 0-8.2 3.2-8.2 7.5 0 4.2 3.4 7.4 8.2 7.4 2 0 3.8-.4 5.4-1.2v8.2c-1.8.6-3.6.9-5.5.9-9.2 0-16-6.7-16-15.5Z" /><path fill="#d44545" d="M52 9h7v46h-7V9Zm7 15h5v4h-5v-4Zm0 11h5v4h-5v-4Zm0 11h5v4h-5v-4Z" /></svg>
          </span>
          <span className="clc-brand">DATAMARCOS</span>
        </div>
        <p className="clc-title">Certificate</p>
        <p className="clc-sub">of Completion</p>
        <p className="clc-program">{program}</p>
        <p className="clc-awarded">This certificate is awarded to</p>
        <p className="clc-name">Your Name</p>
        <p className="clc-body">{body}</p>
        <div className="clc-foot">
          <div className="clc-sign">
            <span className="clc-sig" aria-hidden="true">Deepesh Mishra</span>
            <b>Deepesh Mishra</b>
            <small>Lead Mentor</small>
          </div>
          <span className="clc-seal" aria-hidden="true">
            <svg viewBox="0 0 100 100"><defs><path id="clcArc" d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" /></defs><circle cx="50" cy="50" r="47" fill="#0a1b44" /><circle cx="50" cy="50" r="41" fill="none" stroke="#9db8ff" strokeWidth="1" strokeDasharray="2 3" /><text fontSize="8.4" fill="#cfdcff" letterSpacing="2.2" fontWeight="700"><textPath href="#clcArc">CERTIFIED · DATAMARCOS · CERTIFIED · DATAMARCOS ·</textPath></text><path d="M36 51l9 9 19-20" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <div className="clc-no"><small>Certificate No.</small><b>{certNo}</b></div>
        </div>
      </div>
    </figure>
  );
}
