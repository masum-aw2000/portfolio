
import { useState } from "react";
import { useForm, ValidationError } from '@formspree/react';
import Success from "./Success";

const Form = () => {
    // form submission logic

    const [remainingChars, setRemainingChars] = useState(250);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        company: "",
        message: "",
    });

    const formID = import.meta.env.VITE_APP_FORMSPREE_ID || 'test-form-id';
    const [state, handleSubmit] = useForm(formID);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });

        if (name === "message") {
            const charsLeft = 250 - value.length;
            setRemainingChars(charsLeft);
        }
    };

    if (state.succeeded) {
        return <Success />;
    }

    const remainingCharsClass = remainingChars <= 0 ? 'remaining-chars error' : 'remaining-chars';

    // render the form
    return(
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-field">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <ValidationError prefix="Name" field="name" errors={state.errors} />
          </div>
          <div className="contact-field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <ValidationError prefix="Email" field="email" errors={state.errors} />
          </div>
          <div className="contact-field">
            <label>Company</label>
            <input
              type="text"
              name="company"
              placeholder="Company (optional)"
              value={formData.company}
              onChange={handleChange}
            />
            <ValidationError prefix="Company" field="company" errors={state.errors} />
          </div>
          <div className="contact-field">
            <label>Message</label>
            <textarea
              name="message"
              placeholder="Leave a brief message"
              maxLength="250"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <ValidationError prefix="Message" field="message" errors={state.errors} />
          </div>
          <p className={remainingCharsClass}>Remaining Characters: {remainingChars}</p>
          <button className="submit-btn" type="submit" disabled={state.submitting}>Submit</button>
        </form>
    )
}

export default Form;