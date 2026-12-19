import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata = pageMetadata({
  path: "/privacy-policy",
  title: "Privacy Policy | Datamarcos",
  description: "How Datamarcos collects, uses, shares and protects personal data from website forms, newsletter signups, course enrolment and payments, and the rights you have under India's DPDP Act, 2023."
});

export default function PrivacyPolicyPage() {
  const email = <a href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <section className="hero-simple legal-page">
      <div className="container legal-copy">
        <p className="eyebrow">Datamarcos legal</p>
        <h1 className="section-title">Privacy Policy</h1>
        <p><strong>Last updated: 18 December 2026</strong></p>
        <p>This Privacy Policy explains how Datamarcos collects, uses, shares and protects your personal data when you visit https://www.datamarcos.com, fill in our forms, subscribe to our updates, enrol in a course or make a payment.</p>

        <h2>Who we are</h2>
        <p>Datamarcos is an education and training company based in Noida, Uttar Pradesh, India. Datamarcos is responsible for the personal data described in this policy.</p>
        <ul>
          <li><strong>Address:</strong> {site.location}</li>
          <li><strong>Email:</strong> {email}</li>
          <li><strong>Website:</strong> https://www.datamarcos.com</li>
        </ul>

        <h2>Personal data we collect</h2>
        <p>We collect personal data that you give us, and some information about how you reached our website:</p>
        <ul>
          <li><strong>Form and newsletter details:</strong> your name, email address, phone or WhatsApp number, and the course you are interested in, when you submit an enquiry, brochure, application, newsletter or similar form.</li>
          <li><strong>Page and campaign attribution:</strong> the page you submitted the form from, the button or call to action you used, the referring page, and campaign parameters in the link you arrived through (such as UTM source, medium and campaign, and ad click identifiers). Our website may keep these campaign parameters in your browser&apos;s storage and in a first-party cookie so they can be included with your submission.</li>
          <li><strong>Consent choices:</strong> on our newsletter form, whether you chose to receive course updates by email and whether you chose to receive updates on WhatsApp, together with the date and time of your choice.</li>
          <li><strong>Enrolment and payment details:</strong> when you enrol or pay, we collect your name, email address and phone number. Payments are processed by Razorpay. Razorpay handles your payment details, such as card, UPI or net banking information; Datamarcos does not store your card details.</li>
          <li><strong>Usage data:</strong> our website uses analytics tools, including Google Analytics and the Meta Pixel, which collect information about visits and interactions on the site.</li>
        </ul>

        <h2>Social media data</h2>
        <p>When Datamarcos connects its own Instagram, Facebook Page, LinkedIn and YouTube accounts through those platforms&apos; official APIs, it reads public post and comment data on its own accounts only. We use this data to respond to and understand engagement with our content. We do not sell it.</p>

        <h2>How we use your personal data</h2>
        <ul>
          <li><strong>Course counselling:</strong> to contact you about the courses you asked about and help you choose a program.</li>
          <li><strong>Course updates:</strong> to send course updates and new cohort information by email or WhatsApp, only to people who have consented to receive them on that channel.</li>
          <li><strong>Enrolment and payments:</strong> to process enrolments, payments, receipts and refunds.</li>
          <li><strong>Service communication:</strong> to send information about your enrolment, classes and the services you have signed up for.</li>
          <li>To understand which pages and campaigns bring learners to us, and to improve our website and courses.</li>
        </ul>

        <h2>No sale of personal data</h2>
        <p>We do not sell your personal data.</p>

        <h2>Who we share your personal data with</h2>
        <p>We share personal data only with service providers that help us deliver our services, and only as needed for that purpose. These include:</p>
        <ul>
          <li>Google Workspace and Google Sheets, which store form and lead submissions;</li>
          <li>Razorpay, which processes payments;</li>
          <li>our customer relationship management (CRM) system, which helps our team follow up on enquiries;</li>
          <li>WhatsApp and Meta, which we use to communicate with you on WhatsApp and to measure our advertising;</li>
          <li>hosting and analytics providers that run and measure our website.</li>
        </ul>
        <p>We may also disclose personal data where required by law.</p>

        <h2>How long we keep your personal data</h2>
        <p>We keep personal data only for as long as it is needed for the purposes described in this policy, or for as long as the law requires. When it is no longer needed, or when you ask us to delete it (subject to any legal requirement to keep it), we delete or anonymise it.</p>

        <h2>Your rights under the Digital Personal Data Protection Act, 2023</h2>
        <p>Under India&apos;s Digital Personal Data Protection Act, 2023, you have the right to:</p>
        <ul>
          <li><strong>Access</strong> a summary of the personal data we hold about you and how we process it;</li>
          <li><strong>Correction</strong> of personal data that is inaccurate or incomplete, and updating of your personal data;</li>
          <li><strong>Erasure</strong> of your personal data, unless we are required to keep it by law;</li>
          <li><strong>Withdraw your consent</strong> at any time. Withdrawing consent is as easy as giving it. You can reply STOP on WhatsApp, click unsubscribe in our emails, or write to us at {email}. Withdrawal does not affect processing done before the withdrawal.</li>
        </ul>
        <p>To use any of these rights, write to us at {email}.</p>

        <h2>Grievance redressal</h2>
        <p>If you have a question, concern or complaint about how we handle your personal data, contact our Grievance Officer:</p>
        <ul>
          <li><strong>Grievance Officer, Datamarcos</strong></li>
          <li><strong>Email:</strong> {email}</li>
          <li><strong>Address:</strong> {site.location}</li>
        </ul>
        <p>You also have the right to complain to the Data Protection Board of India, after first approaching us with your grievance.</p>

        <h2>How we protect your personal data</h2>
        <p>We use reasonable security safeguards to protect personal data against unauthorised access, disclosure, alteration or loss, and we limit access to the team members and service providers who need it.</p>

        <h2>Children</h2>
        <p>Our courses are designed for adults and working professionals, and our website is not directed at children. We do not knowingly collect personal data from children.</p>

        <h2>Cookies and embedded content</h2>
        <p>Our website uses cookies and browser storage to remember campaign information and to support analytics, as described above. Pages on this site may include embedded content from other websites, such as videos. Embedded content behaves as if you had visited that website, and those websites may collect data about you and use cookies under their own privacy policies.</p>

        <h2>Changes to this policy</h2>
        <p>We may update this Privacy Policy from time to time. When we do, we will post the updated version on this page and change the &quot;Last updated&quot; date above.</p>

        <h2>Contact us</h2>
        <p>For any privacy question or request, email {email} or write to Datamarcos, {site.location}. See also our <Link href="/terms">Terms</Link> and <Link href="/refund-policy">Refund Policy</Link>.</p>
      </div>
    </section>
  );
}
