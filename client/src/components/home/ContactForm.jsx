const ContactForm = () => {
  return (
    <section
      id="contact"
      className="py-24"
    >
      <div className="container max-w-3xl">

        <h2 className="section-title text-center mb-12">
          Let's Talk
        </h2>

        <form className="space-y-5">

          <input placeholder="Name" />

          <input placeholder="Email" />

          <input placeholder="Company" />

          <textarea
            rows="6"
            placeholder="Tell us about your project"
          />

          <button className="btn-primary w-full">
            Submit
          </button>

        </form>

      </div>
    </section>
  );
};

export default ContactForm;