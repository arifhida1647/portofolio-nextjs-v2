export function Footer() {
  return (
    <footer className="bg-deep px-6 pb-10 text-paper lg:px-8">
      <p className="mx-auto max-w-6xl border-t border-white/20 pt-6">
        &copy; {new Date().getFullYear()} Arif Hidayat
      </p>
    </footer>
  );
}

export default Footer;
