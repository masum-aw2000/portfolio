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
      <div className="mb-10 max-w-2xl text-center">
        <h2 className="font-heading text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          Contact
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-muted">
          Every organization is different, so I offer transparent,
          project-based pricing tailored to your goals. Start with a free
          consultation and we&apos;ll map out what makes the most sense for your
          budget.
        </p>
      </div>

      <div className="w-full max-w-xl">
        <Form />
      </div>
    </div>
  );
};

export default Contact;