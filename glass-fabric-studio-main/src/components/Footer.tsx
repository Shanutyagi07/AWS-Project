const Footer = () => (
  <footer className="bg-foreground py-8 px-6">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="font-display text-lg font-semibold text-cotton/80">TextileCo</p>
      <p className="font-body text-sm text-cotton/40">
        © {new Date().getFullYear()} TextileCo. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
