// src/components/views/Form.jsx
// Last updated: 12/29/2026
import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import Success from "./Success";

const Form = () => {
  const [remainingChars, setRemainingChars] = useState(500);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const formID = import.meta.env.VITE_APP_FORMSPREE_ID || "test-form-id";
  const [state, handleSubmit] = useForm(formID);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "message") {
      setRemainingChars(500 - value.length);
    }
  };

  if (state.succeeded) {
    return <Success />;
  }

  const inputStyles =
    "w-full rounded-xl border border-ink/15 bg-bg/50 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors duration-200 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20";

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm md:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-medium text-ink">
            Name
          </label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
            className={inputStyles}
          />
          <ValidationError
            prefix="Name"
            field="name"
            errors={state.errors}
            className="text-xs text-red-600"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            required
            className={inputStyles}
          />
          <ValidationError
            prefix="Email"
            field="email"
            errors={state.errors}
            className="text-xs text-red-600"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="company" className="text-sm font-medium text-ink">
          Company <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <input
          id="company"
          type="text"
          name="company"
          placeholder="Company name"
          value={formData.company}
          onChange={handleChange}
          className={inputStyles}
        />
        <ValidationError
          prefix="Company"
          field="company"
          errors={state.errors}
          className="text-xs text-red-600"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="message" className="text-sm font-medium text-ink">
            Message
          </label>
          <span
            className={`text-xs font-medium ${
              remainingChars <= 0 ? "text-red-600" : "text-ink-muted"
            }`}
          >
            {remainingChars} left
          </span>
        </div>
        <textarea
          id="message"
          name="message"
          rows="4"
          placeholder="Leave a brief message..."
          maxLength={500}
          value={formData.message}
          onChange={handleChange}
          required
          className={`${inputStyles} resize-none`}
        />
        <ValidationError
          prefix="Message"
          field="message"
          errors={state.errors}
          className="text-xs text-red-600"
        />
      </div>

      <button
        type="submit"
        disabled={state.submitting}
        className="mt-2 inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-primary-hover hover:shadow active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {state.submitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
};

export default Form;