// src/components/pages/Contact.jsx
// Last updated: 12/29/2026

/**
 * Contact component
 * Displays a contact form for users to get in touch with the developer.
 * The form is rendered using the Form view component.
 */
import Form from "../views/Form";

const Contact = () => {
  return (
    <div className="flex flex-col items-center">
      <div className="mb-10 text-center">
        <h2 className="font-heading text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          Contact
        </h2>
        <p className="mt-4 text-lg text-ink-muted">
          Want to get in touch? Send me a quick message!
        </p>
      </div>

      <div className="w-full max-w-xl">
        <Form />
      </div>
    </div>
  );
};

export default Contact;