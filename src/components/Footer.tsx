import { Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const contacts = [
    { icon: Mail, text: "pixxel8.manager@gmail.com", href: "mailto:pixxel8.manager@gmail.com", label: "Email" },
    { icon: Phone, text: "+91 8056158085", href: "tel:+918056158085", label: "Phone" },
  ];

  const links = {
    product: [
      { label: "How It Works", href: "#how-it-works" },
      { label: "Packages", href: "#packages" },
      { label: "Features", href: "#features" },
      { label: "Gallery", href: "#gallery" },
    ],
    company: [
      { label: "About", href: "#about" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
      { label: "Book a Demo", href: "#contact" },
    ],
    legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  };

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <span className="font-pixel text-xl text-primary-foreground mb-4 block">pixxel8</span>
            <p className="text-background/70 mb-6">
              Self-service photo booth software with a pixel-art aesthetic. 
              Capture, print, and create memories.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <div className="space-y-4">
              {contacts.map(({ icon: Icon, text, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-3 text-background/70 hover:text-background transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-background/10 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm">{text}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Product</h3>
            <ul className="space-y-3">
              {links.product.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              {links.company.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Legal</h3>
            <ul className="space-y-3">
              {links.legal.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-background/20 text-center md:text-left md:flex md:justify-between md:items-center">
          <p className="text-background/60 text-sm">
            © {currentYear} Zidi Digital Solutions. All rights reserved.
          </p>
          <p className="text-background/60 text-sm mt-2 md:mt-0">
            Capture. Print. Smile.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
