// src/components/views/Success.jsx
// Last updated: 12/29/2026
const Success = () => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-ink/10 bg-surface px-6 py-12 text-center shadow-sm md:p-14">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        <i className="fa-solid fa-check text-xl" aria-hidden="true" />
      </div>
      <h2 className="font-heading text-2xl font-semibold tracking-tight text-ink md:text-3xl">
        Thanks for your message!
      </h2>
      <p className="mt-2 text-base text-ink-muted">
        We&apos;ll be in touch soon.
      </p>
    </div>
  );
};

export default Success;