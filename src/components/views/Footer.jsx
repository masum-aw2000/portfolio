// src/components/views/Footer.jsx
// Last updated: 12/29/2026

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/10 py-8">
      <div className="mx-auto flex max-w-5xl items-center justify-center px-6 md:px-10">
        <p className="text-sm text-ink-muted">
          &copy; Mas Devs {year}
        </p>
      </div>
    </footer>
  );
};

export default Footer;