import { useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const labelRef = useScrollReveal();
  const headingRef = useScrollReveal();
  const formRef = useScrollReveal();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);
  };

  return (
    <section id="contact" className="contact">

      <div ref={labelRef} className="section-label reveal">
        CONTACT
      </div>

      <div className="contact-content">

        <h2 ref={headingRef} className="reveal">
          Let's work
          <span> together.</span>
        </h2>

        <p>
          Have a project in mind? Tell me a little
          about it and I'll get back to you.
        </p>

        <form ref={formRef} className="stagger" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <textarea
            placeholder="Tell me about your project"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="submit">Send Message</button>
        </form>

      </div>

    </section>
  );
}

export default Contact;
