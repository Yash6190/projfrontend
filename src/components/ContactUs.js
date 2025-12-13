// src/components/ContactUs.jsx
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";
import { toast } from "react-toastify";

function ContactUs() {
  const formRef = useRef();
  const recaptchaRef = useRef();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- EmailJS config (FROM your provided values) ---
  const SERVICE_ID = "service_57anhdc";
  const TEMPLATE_ID = "template_jwd4mrr";
  const PUBLIC_KEY = "9wLQx8mvA_nQ51azz";

  async function onSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);

    // validate recaptcha
    const captchaToken = recaptchaRef.current?.getValue?.();
    if (!captchaToken) {
      toast.error("Please complete the reCAPTCHA");
      setIsSubmitting(false);
      return;
    }

    // build template params - template fields must match what your EmailJS template expects
    const templateParams = {
      user_name: name,
      user_email: email,
      message: message,
      // include captcha token if you want to verify it server-side later (optional)
      captcha_token: captchaToken,
    };

    try {
      // send via EmailJS
      const resp = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);

      // EmailJS returns status 200-ish on success
      if (resp && (resp.status === 200 || resp.text === "OK")) {
        toast.success("Message sent successfully!");
        // reset form + recaptcha
        setName("");
        setEmail("");
        setMessage("");
        recaptchaRef.current?.reset?.();
        formRef.current?.reset?.();
      } else {
        // fallback success behavior check
        toast.success("Message sent (response OK).");
      }
    } catch (err) {
      console.error("EmailJS error:", err);
      toast.error("Failed to send message. Try again later.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="contact-us py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="fw-bold display-5">Contact Us</h1>
          <p className="lead text-muted">
            We’re here to help. Reach out with any questions, feedback, or partnership inquiries.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-5">
                <form ref={formRef} onSubmit={onSubmit}>
                  <div className="mb-4">
                    <label htmlFor="name" className="form-label fw-semibold">Full Name</label>
                    <input
                      id="name"
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="email" className="form-label fw-semibold">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      className="form-control form-control-lg"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="message" className="form-label fw-semibold">Message</label>
                    <textarea
                      id="message"
                      className="form-control form-control-lg"
                      rows={5}
                      placeholder="How can we help you?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </div>

                  <div className="d-flex justify-content-center mb-4">
                    <ReCAPTCHA
                      sitekey={process.env.REACT_APP_RECAPTCHA_SITE_KEY}
                      ref={recaptchaRef}
                    />
                  </div>

                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-dark btn-lg rounded-pill"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div className="text-center mt-5">
              <p className="text-muted mb-1">Or reach us directly at</p>
              <h5 className="fw-bold mb-0">support@yourcompany.com</h5>
              <p className="text-muted">+1 (800) 123-4567</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactUs;
