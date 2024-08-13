import Form from "../views/Form";


const Contact = () => {
  
  return (
    <section id="contact">
      <div className="contact-content text">
        <h2>Contact</h2>
        <p className="text">Want to get in touch? Send me a quick message!</p>
      </div>
      <div className="contact-content form">
        <Form/>
      </div>
      
    </section>

  );
};

export default Contact;
