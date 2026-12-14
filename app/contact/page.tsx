import type { Metadata } from "next";
import ContactForm from "./ContactForm";
export const metadata: Metadata = { title: "Contact", description: "Start a project with Halcyon Studio." };
export default function Contact() {
  return (
    <section className="sec page-top contact">
      <div><p className="eyebrow">Contact</p><h1 className="h1" data-split>Tell us what you're building.</h1>
        <p className="muted" data-reveal>We reply to every inquiry within two working days. Prefer email? <a href="mailto:hello@halcyon.studio">hello@halcyon.studio</a></p></div>
      <ContactForm />
    </section>
  );
}
