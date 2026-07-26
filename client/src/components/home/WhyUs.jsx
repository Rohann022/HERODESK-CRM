const WhyUs = () => {
  return (
    <section
      id="why"
      className="py-24 bg-slate-900"
    >
      <div className="container">

        <h2 className="section-title text-center">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="card p-8 text-center">
            <h3 className="text-5xl font-bold text-indigo-500">
              120+
            </h3>

            <p className="mt-4">
              Successful Projects
            </p>
          </div>

          <div className="card p-8 text-center">
            <h3 className="text-5xl font-bold text-indigo-500">
              98%
            </h3>

            <p className="mt-4">
              Client Satisfaction
            </p>
          </div>

          <div className="card p-8 text-center">
            <h3 className="text-5xl font-bold text-indigo-500">
              24/7
            </h3>

            <p className="mt-4">
              Dedicated Support
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
     
export default WhyUs;