import ReactGA from "react-ga4";
import { content, EMAIL, LINKS } from "@/data/content";

// The download itself is a plain link; this only records the GA event.
const trackResumeDownload = () => {
  ReactGA.event({
    category: "CV",
    action: "Download",
    label: "CV_PDF_Download",
  });
};

export default function Contact() {
  const { contact } = content;
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-[1120px] scroll-mt-6 px-6 py-16 md:py-24"
    >
      <h2
        id="contact-heading"
        className="max-w-[20ch] font-display text-h3 text-balance md:text-h1"
      >
        {contact.heading}
      </h2>
      <p className="mt-4 max-w-[65ch] text-lead text-muted">{contact.body}</p>
      <a
        href={`mailto:${EMAIL}`}
        className="mt-10 inline-block break-all font-semibold text-accent text-[clamp(1.5rem,6.5vw,2.75rem)] leading-tight underline decoration-[3px] underline-offset-[6px] hover:decoration-[5px]"
      >
        <span className="sr-only">{contact.primaryCta}: </span>
        {EMAIL}
      </a>
      <p className="mt-8">
        <a
          href={LINKS.resume}
          download="Osman_Semir_CV.pdf"
          onClick={trackResumeDownload}
          className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-[3px]"
        >
          {contact.secondaryCta}
        </a>
      </p>
    </section>
  );
}
