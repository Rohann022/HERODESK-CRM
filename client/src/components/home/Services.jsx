const services = [
  {
    title: "Website Development",
    desc: "Modern responsive websites."
  },
  {
    title: "SEO Optimization",
    desc: "Rank higher on Google."
  },
  {
    title: "Brand Identity",
    desc: "Create memorable brands."
  },
  {
    title: "CRM Automation",
    desc: "Automate your workflow."
  },
  {
    title: "Social Media",
    desc: "Increase online presence."
  },
  {
    title: "AI Integration",
    desc: "Leverage AI in your business."
  }
];

const Services = () => {
  return (
    <section
      id="services"
      className="py-24"
    >
      <div className="container">

        <h2 className="section-title text-center mb-16">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((service) => (

            <div
              key={service.title}
              className="card p-8"
            >
              <h3 className="text-2xl font-bold mb-4">
                {service.title}
              </h3>

              <p className="text-slate-400">
                {service.desc}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Services;