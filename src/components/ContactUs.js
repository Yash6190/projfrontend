import axios from "axios";
import { useState, useRef } from "react";
import { toast } from "react-toastify";
import ReCAPTCHA from "react-google-recaptcha";

function ContactUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const recaptchaRef = useRef();

  async function onSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);

    const token = recaptchaRef.current.getValue();
    if (!token) {
      toast.error("Please complete the captcha");
      setIsSubmitting(false);
      return;
    }

    try {
      const payload = { name, email, message, captcha: token };
      const response = await axios.post(
        `${process.env.REACT_APP_APIURL}/api/contact`,
        payload
      );

      if (response.data.success === true) {
        toast.success("Message sent successfully!");
        setName("");
        setEmail("");
        setMessage("");
        recaptchaRef.current.reset();
      } else {
        toast.error(response.data.message || "Failed to send message");
      }
    } catch (error) {
      toast.error("Error occurred: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="contact-us py-5 bg-light">
      <div className="container">
        {/* Page Header */}
        <div className="text-center mb-5">
          <h1 className="fw-bold display-5">Contact Us</h1>
          <p className="lead text-muted">
            We’re here to help. Reach out with any questions, feedback, or
            partnership inquiries.
          </p>
        </div>

        {/* Contact Form */}
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-5">
                <form onSubmit={onSubmit}>
                  <div className="mb-4">
                    <label htmlFor="name" className="form-label fw-semibold">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="form-control form-control-lg"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="email" className="form-label fw-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="form-control form-control-lg"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="message" className="form-label fw-semibold">
                      Message
                    </label>
                    <textarea
                      id="message"
                      className="form-control form-control-lg"
                      rows="5"
                      placeholder="How can we help you?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </div>

                  {/* Captcha */}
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

            {/* Contact Info */}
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
