import { useState } from "react";
import { Mail, Copy, Check, Download } from "lucide-react";
import { FaDiscord, FaItchIo, FaGithub, FaLinkedin } from "react-icons/fa";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/loganbaysinger/", Icon: FaLinkedin },
  { label: "GitHub", href: "https://github.com/RangerHalt2", Icon: FaGithub },
  //{ label: "Discord", href: "https://discord.com/users/432582043210088448", Icon: FaDiscord },
  { label: "itch.io", href: "https://rangerhalt.itch.io/", Icon: FaItchIo },
  { label: "Email", href: "mailto:loganbaysinger@gmail.com", Icon: Mail },
];

export const SimpleContactSection = () => {
  const [copied, setCopied] = useState(false);
  const email = "loganbaysinger@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Get In <span className="text-primary">Touch</span>
        </h2>

        <h4 className="font-medium mt-8 mb-6">Connect With Me</h4>

        <div className="flex gap-6 justify-center">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group relative hover:text-primary transition-colors"
            >
              <Icon className="w-8 h-8" />
              <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-card px-2 py-1 text-xs opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                {label}
              </span>
            </a>
          ))}
        </div>

        <button
          onClick={copyEmail}
          className="mt-12 inline-flex items-center gap-2 text-sm hover:text-primary transition-colors"
          aria-label="Copy email address"
        >
          {email}
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span className="sr-only" aria-live="polite">{copied ? "Copied" : ""}</span>
        </button>

        <div className="mt-8">
          <a
            href="/files/Baysinger_Logan_Resume.pdf"
            download={"Baysinger_Logan_Resume.pdf"}
            className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-2 text-primary hover:bg-primary hover:text-white transition-colors"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};