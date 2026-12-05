import SectionTitle from "./SectionTitle";
import { Button } from "./ui/button";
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
  return (
    <section className="max-md:px-5 relative flex flex-col justify-center items-center py-10 z-30 mb-20">
      <SectionTitle>Contact</SectionTitle>
      <p className="text-3xl font-bold mb-2">Get In Touch</p>
      <p className="mx-auto max-w-[600px] text-center text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
        Want to reach out?{" "}
        <a
          className="font-medium text-foreground underline decoration-bluish decoration-2 underline-offset-4 hover:decoration-foreground"
          href="mailto:hello@osmansemir.com"
        >
          Send me an email
        </a>
        . I’ll do my best to reply soon. I’m always open to genuine
        conversations and collaborations, but I don’t respond to sales or spam.
      </p>
      <div className="relative isolate mt-6">
        <Button
          asChild
          size="lg"
          className="font-bold hover:bg-bluish text-xl text-foreground border-0 dark:text-background cursor-pointer bg-bluish dark:border-0 active:translate-1 z-10"
        >
          <a
            href="/resume.pdf"
            download="Osman_Semir_CV.pdf"
            onClick={trackResumeDownload}
          >
            Download Resume
          </a>
        </Button>
        <div className=" bg-foreground absolute inset-0 rounded-full -z-10 h-10 translate-1" />
      </div>
    </section>
  );
}
