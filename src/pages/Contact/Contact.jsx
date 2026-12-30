import { siteConfig } from '../../data/siteConfig';
import ContactForm from '../../components/ContactForm/ContactForm';
import { Reveal } from '../../components/Motion/MotionPrimitives';
import './Contact.css';

export default function Contact() {
  const { contact, socials } = siteConfig;
  const instagram = socials[0];

  return (
    <div className="nq-contact-page">
      <section className="nq-contact-section section--ivory">
        <div className="container">
          <Reveal className="nq-contact-head">
            <span className="eyebrow">GET IN TOUCH</span>
            <h1 className="nq-contact-head__title">
              LET&apos;S TALK<span className="nq-contact-head__dot">.</span>
            </h1>
          </Reveal>

          <div className="nq-contact-split">
            <Reveal className="nq-contact-info">
              <div className="nq-contact-block">
                <h2 className="nq-contact-company">{siteConfig.companyName}</h2>
                <div className="nq-contact-meta-list">
                  <div className="nq-contact-meta-row">
                    <img src="/icons/contact-location.png" alt="" className="nq-contact-custom-icon" />
                    <span>
                      {contact.addressLines[0]}
                      <br />
                      {contact.addressLines[1]}
                    </span>
                  </div>
                  <div className="nq-contact-meta-row">
                    <img src="/icons/contact-hours.png" alt="" className="nq-contact-custom-icon" />
                    <span>{contact.hours}</span>
                  </div>
                </div>
              </div>

              <div className="nq-contact-block">
                <span className="nq-contact-label">DIRECT</span>
                <div className="nq-contact-network">
                  <div className="nq-contact-net-item">
                    <img src="/icons/contact-phone.png" alt="" className="nq-contact-custom-icon" />
                    <a href={contact.phoneHref}>{contact.phone}</a>
                  </div>
                  <div className="nq-contact-net-item">
                    <img src="/icons/contact-email.png" alt="" className="nq-contact-custom-icon" />
                    <a href={contact.emailHref}>{contact.email}</a>
                  </div>
                  <div className="nq-contact-net-item">
                    <img src="/icons/contact-whatsapp.png" alt="" className="nq-contact-custom-icon" />
                    <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">
                      {contact.whatsappNumber}
                    </a>
                  </div>
                  <div className="nq-contact-net-item">
                    <img src="/icons/contact-share.png" alt="" className="nq-contact-custom-icon" />
                    <a href={instagram?.url} target="_blank" rel="noopener noreferrer">
                      {instagram?.handle}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="nq-contact-form-col">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
