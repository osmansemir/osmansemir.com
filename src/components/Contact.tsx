import { content, EMAIL } from "@/data/content";
import ReactGA from "react-ga4";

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
    <section id="contact" className="max-md:px-5 relative flex flex-col justify-center items-center py-10 z-30 mb-20">
      <h2 className="text-3xl font-bold mb-2 text-center text-balance">
        {contact.heading}
      </h2>
      <p className="mx-auto max-w-[600px] text-center text-muted-foreground text-xl/relaxed">
        {contact.body}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
        <a
          href={`mailto:${EMAIL}`}
          className="rounded-full bg-primary text-primary-foreground px-6 py-2 text-xl font-bold"
        >
          {contact.primaryCta}
        </a>
        <a
          href="/resume.pdf"
          download="Osman_Semir_CV.pdf"
          onClick={trackResumeDownload}
          className="font-medium underline decoration-2 underline-offset-4"
        >
          {contact.secondaryCta}
        </a>
      </div>
      <p className="mt-4 text-muted-foreground">{EMAIL}</p>
    </section>
  );
}
