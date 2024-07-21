// src/components/pages/Contact.jsx
import { useState } from "react";
import Button from "../card/Button";

const Contact = () => {
  const [remainingChars, setRemainingChars] = useState(250);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // update remaining chars
    if (name === "message") {
      setRemainingChars(250 - value.length);
    }
    // log form data
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent default behavior

    // ensure all fields are filled
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill out required fields.");
      return;
    }

    setRemainingChars(250);
    // check if remaining chars > 0, if so apply proper class
    console.log("Form data submitted.\n", formData);
  };

  const remainingCharsClass =
    remainingChars <= 0 ? "remaining-chars error" : "remaining-chars";

  return (
    <div className="form-container">
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="contact-field">
          {/* name input */}
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        {/* email input */}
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
        </div>
        {/* company input (optional) */}
        <div className="contact-field">
          <label>Company</label>
          <input
            type="text"
            name="company"
            placeholder="Company (optional)"
            value={formData.company}
            onChange={handleChange}
          />
        </div>
        {/* message input */}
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
        </div>
        <p className={remainingCharsClass}>
          Remaining Characters: {remainingChars}
        </p>
        <div className="bottom">
          <button>Submit</button>
          <div className="links">
            <i className="fa-brands fa-github"></i>
            <i className="fa-brands fa-linkedin"></i>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Contact;
