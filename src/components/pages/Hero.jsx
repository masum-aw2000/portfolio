// components/Hero.jsx
const Hero = () => {
  return (
    <div className="flex flex-col-reverse items-center justify-between gap-12 pt-8 md:flex-row md:gap-16 md:pt-16">
      <div className="max-w-xl text-center md:text-left">
        <h1 className="font-heading text-5xl font-semibold tracking-tight text-ink md:text-6xl">
          Hello world!
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-muted md:text-xl">
          My name is Ma&apos;Sum (hence Mas Devs). I am an{" "}
          <a
            href="https://www.instagram.com/dct_tcnj/p/C6cREgluxB8/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors duration-200 hover:text-primary-hover hover:decoration-primary"
          >
            award-winning
          </a>{" "}
          web developer. I specialize in building modern, responsive, and user-friendly web applications to meet the needs of my clients.
        </p>
      </div>

      <div className="shrink-0">
        <img
          src="/img/avatar.png"
          alt="Ma'Sum Abdul-Wadud"
          className="h-56 w-56 rounded-2xl border border-ink/10 object-cover shadow-md md:h-64 md:w-64"
        />
      </div>
    </div>
  );
};

export default Hero;