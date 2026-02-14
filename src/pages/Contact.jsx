function Contact() {
  return (
    <section className="contact-page">
      <h1>Contact Me</h1>
      <p className="contact-intro">
        Feel free to reach out to me for opportunities, collaborations, or queries.
      </p>

      {/* Contact Details */}
      <div className="contact-details">
        <p>
          📞 <strong>Phone:</strong>{" "}
          <a href="tel:+917019348968">+91 7019348968</a>
        </p>

        <p>
          💬 <strong>WhatsApp:</strong>{" "}
          <a
            href="https://wa.me/917019348968"
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp
          </a>
        </p>

        <p>
          🔗 <strong>LinkedIn:</strong>{" "}
          <a
            href="https://www.linkedin.com/in/jirobe-ambika"
            target="_blank"
            rel="noreferrer"
          >
            linkedin.com/in/jirobe-ambika
          </a>
        </p>
      </div>

      {/* Contact Form */}
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="4" required></textarea>

        <button type="submit" className="btn btn-resume">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;
