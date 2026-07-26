import { useState } from "react";
import API from "../../api/axios";
import toast from "react-hot-toast";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    budget: "UNDER_25K",
    source: "WEBSITE",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/leads", form);

      toast.success("Lead submitted successfully!");

      setForm({
        name: "",
        email: "",
        company: "",
        phone: "",
        budget: "UNDER_25K",
        source: "WEBSITE",
        message: "",
      });
    } catch (err) {
      console.log(err.response?.data || err.message);
      toast.error("Failed to submit lead");
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="container max-w-3xl">
        <h2 className="section-title text-center mb-12">
          Let's Talk
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            className="w-full p-3 rounded bg-slate-800"
            required
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full p-3 rounded bg-slate-800"
            required
          />

          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="Company"
            className="w-full p-3 rounded bg-slate-800"
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="w-full p-3 rounded bg-slate-800"
          />

          <select
            name="budget"
            value={form.budget}
            onChange={handleChange}
            className="w-full p-3 rounded bg-slate-800"
          >
            <option value="UNDER_25K">Under 25K</option>
            <option value="FROM_25K_TO_50K">25K - 50K</option>
            <option value="FROM_50K_TO_100K">50K - 100K</option>
            <option value="ABOVE_100K">Above 100K</option>
          </select>

          <textarea
            rows="5"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us about your project"
            className="w-full p-3 rounded bg-slate-800"
            required
          />

          <button
            type="submit"
            className="btn-primary w-full"
          >
            Submit
          </button>

        </form>
      </div>
    </section>
  );
};

export default ContactForm;