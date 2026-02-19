import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

// Contact form page powered by EmailJS.
function ContactPage() {
  const form = useRef();
  const [status, setStatus] = useState(''); // 'sending', 'success', 'error'

  // EmailJS keys from Vite environment variables.
  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;


  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
          setStatus('success');
          form.current.reset();
      }, (error) => {
          setStatus('error');
          console.error(error.text);
      });
  };

  return (
    <div className="container mt-3">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm border-0 p-4">
            <h2 className="fw-bold mb-4">Get in Touch</h2>
            <p className="text-muted mb-4">Have a question about my blog? Drop a message!</p>

            <form ref={form} onSubmit={sendEmail}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" name="user_name" className="form-control" placeholder="Your Name" required />
              </div>
              
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" name="user_email" className="form-control" placeholder="name@example.com" required />
              </div>
              
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input type="text" name="title" className="form-control" placeholder="Email Subject" />
              </div>

              <div className="mb-4">
                <label className="form-label">Message</label>
                <textarea name="message" className="form-control" rows="5" placeholder="Your message..." required></textarea>
              </div>

              <button 
                type="submit" 
                className={`btn w-100 ${status === 'success' ? 'btn-success' : 'btn-primary'}`}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
              </button>

              {status === 'error' && (
                <div className="alert alert-danger mt-3">Something went wrong. Please try again.</div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
