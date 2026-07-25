const Hero = () => {
  return (
    <section className="min-h-screen flex items-center">
      <div className="container grid md:grid-cols-2 gap-16 items-center">

        <div>

          <p className="text-indigo-500 uppercase tracking-[4px] mb-5">
            Premium Digital Agency
          </p>

          <h1 className="text-6xl font-black leading-tight">
            Grow Your Business
            <br />
            With Better Digital Experiences.
          </h1>

          <p className="text-slate-400 mt-8 text-lg">
            Websites, Branding, Marketing,
            Automation and AI Solutions
            under one roof.
          </p>

          <div className="flex gap-5 mt-10">

            <a
              href="#contact"
              className="btn-primary"
            >
              Get Started
            </a>

            <a
              href="#services"
              className="btn-outline"
            >
              Explore
            </a>

          </div>

        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=900"
            alt=""
            className="rounded-3xl"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;