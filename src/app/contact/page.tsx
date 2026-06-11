import type { Metadata } from "next";
import { PageHero } from "@/components";
export const metadata: Metadata = { title: "Contact" };
export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact Alliance"
        title="Let's talk about your next move."
        text="Share a little about what you have in mind. An Alliance advisor will be in touch shortly."
      />
      <section className="content contact-grid">
        <div>
          <p className="eyebrow">Visit or call</p>
          <h2>
            We&apos;re here
            <br />
            <em>when you&apos;re ready.</em>
          </h2>
          <p>
            125 Market Street
            <br />
            Westbrook, CA 94016
          </p>
          <p>
            (555) 014-7821
            <br />
            hello@alliancerealtors.com
          </p>
        </div>
        <form className="contact-form">
          <label>
            First name
            <input required />
          </label>
          <label>
            Last name
            <input required />
          </label>
          <label>
            Email
            <input type="email" required />
          </label>
          <label>
            Phone
            <input type="tel" />
          </label>
          <label className="full">
            I&apos;m interested in
            <select>
              <option>Buying a home</option>
              <option>Selling a home</option>
              <option>Home valuation</option>
              <option>Other</option>
            </select>
          </label>
          <label className="full">
            Tell us more<textarea></textarea>
          </label>
          <button className="btn full" type="submit">
            Send inquiry
          </button>
        </form>
      </section>
    </>
  );
}
