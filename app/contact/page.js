import { site } from '../../data/site';
import ContactForm from '../../components/ContactForm';

export const metadata = {
  title: 'Contact',
  description: `Get in touch with ${site.name}.`,
};

export default function ContactPage() {
  return (
    <section className="container page">
      <h1 className="page-title">Contact</h1>
      <p className="page-sub">Have an opportunity or a question? Send me a message.</p>

      <div className="two-col">
        <div className="card">
          <ContactForm />
        </div>

        <div className="stack">
          <div className="card">
            <h3>Direct contact</h3>
            <p><strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></p>
            <p><strong>LinkedIn:</strong> <a href={site.linkedin} target="_blank" rel="noopener noreferrer">View profile</a></p>
            {site.github ? (
              <p><strong>GitHub:</strong> <a href={site.github} target="_blank" rel="noopener noreferrer">View profile</a></p>
            ) : null}
            <p><strong>Location:</strong> {site.location}</p>
          </div>
          <div className="card">
            <h3>Open to</h3>
            <p>{site.openTo}</p>
            <p className="muted">Available to join immediately.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
