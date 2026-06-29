import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

function ContactUs() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="page-shell contact-page">
      <section className="content-hero">
        <p className="eyebrow">Contact</p>
        <h1>Questions, feedback, or support?</h1>
        <p>Send a demo message or use the store contact details below.</p>
      </section>

      <section className="contact-layout">
        <form
          className="contact-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
            event.currentTarget.reset();
          }}
        >
          <label className="form-field">
            Name
            <input type="text" placeholder="Your name" required />
          </label>
          <label className="form-field">
            Email
            <input type="email" placeholder="you@example.com" required />
          </label>
          <label className="form-field">
            Message
            <textarea placeholder="How can we help?" rows="5" required />
          </label>
          <button className="btn btn--primary" type="submit">Send message</button>
          {submitted && <p className="success-text">Message saved for this demo session.</p>}
        </form>

        <aside className="contact-card">
          <div>
            <MapPin />
            <span>Local grocery demo, India</span>
          </div>
          <div>
            <Phone />
            <span>+91 98765 43210</span>
          </div>
          <div>
            <Mail />
            <span>support@ramstore.demo</span>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default ContactUs;
