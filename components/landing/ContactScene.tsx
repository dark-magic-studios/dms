import LogoSlot from "@/components/landing/LogoSlot";
import TrackedLink from "@/components/TrackedLink";

const EMAIL = "hello@darkmagicstudios.com";

const ContactScene = () => (
  <footer className="contact" id="contact" data-scene>
    <div className="contact__room">
      <LogoSlot src="/logos/mark.webp" alt="" className="contact__mark" />
      <div>
        <h2 className="contact__title">Somebody reads the mail.</h2>
        <p className="contact__address">
          <TrackedLink
            className="link"
            href={`mailto:${EMAIL}`}
            external
            eventName="email_click"
            eventCategory="contact"
            eventLabel="contact"
          >
            {EMAIL}
          </TrackedLink>
        </p>
      </div>
    </div>
    <p className="contact__plate">© 2026 Dark Magic Studios</p>
  </footer>
);

export default ContactScene;
