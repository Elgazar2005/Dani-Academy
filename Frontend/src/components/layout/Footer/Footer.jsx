import { Typography } from "@material-tailwind/react";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { useTranslation } from "react-i18next";
import "./footerTranslations";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

const currentYear = new Date().getFullYear();

const quickLinks = [
  { label: "home", href: "/" },
  { label: "aboutUs", href: "/#contact" },
  { label: "howItWorks", href: "/#howitwork" },
  { label: "learningCenters", href: "/#centers" },
  { label: "faq", href: "/#FAQ" },
];

const contactInfo = [
  {
    icon: Mail,
    label: "email",
    value: "danynabil74@gmail.com",
    href: "mailto:danynabil74@gmail.com",
  },

  {
    icon: MapPin,
    label: "learningCenters",
    href: "/#centers",
  },
];

const socialLinks = [
  {
    icon: FaFacebookF,
    label: "Facebook",
    href: "https://www.facebook.com/Eng.Daniel.Nabil",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    href: "https://www.instagram.com/eng.daniel_nabil/",
  },
  {
    icon: FaYoutube,
    label: "YouTube",
    href: "https://www.youtube.com/@danielnabil2004",
  },
];

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="w-full border-t border-light-border bg-light-card text-light-text dark:border-dark-border dark:bg-dark-card dark:text-dark-text">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Academy Information */}
          <div className="flex flex-col items-start gap-4">
            <a href="/" aria-label={t("footer.title")}>
              <img
                src="/Dan-logo.svg"
                alt={t("footer.title")}
                className="h-16 w-auto"
              />
            </a>

            <Typography
              variant="small"
              className="max-w-xs leading-7 text-light-muted dark:text-dark-muted"
            >
              {t("footer.description")}
            </Typography>

            {/* Social Media */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    title={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-light-border text-light-muted transition-all hover:border-brand hover:bg-brand hover:text-white dark:border-dark-border dark:text-dark-muted dark:hover:border-brand-dark dark:hover:bg-brand-dark"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <Typography
              variant="h6"
              className="mb-5 font-bold text-light-text dark:text-dark-text"
            >
              {t("footer.quickLinks")}
            </Typography>

            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-light-muted transition-colors hover:text-brand dark:text-dark-muted dark:hover:text-brand-dark"
                  >
                    {t(`footer.${link.label}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <Typography
              variant="h6"
              className="mb-5 font-bold text-light-text dark:text-dark-text"
            >
              {t("footer.contactUs")}
            </Typography>

            <ul className="flex flex-col gap-4">
              {contactInfo.map((contact) => {
                const Icon = contact.icon;

                return (
                  <li key={contact.label}>
                    <a
                      href={contact.href}
                      target={contact.label === "phone" ? "_blank" : undefined}
                      rel={
                        contact.label === "phone"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="flex items-center gap-3 text-sm text-light-muted transition-colors hover:text-brand dark:text-dark-muted dark:hover:text-brand-dark"
                    >
                      <Icon className="h-5 w-5 shrink-0" />

                      <span>
                        {contact.label === "learningCenters"
                          ? t("footer.learningCenters")
                          : t(`footer.${contact.label}`)}
                        : {contact.value}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Support */}
          <div>
            <Typography
              variant="h6"
              className="mb-5 font-bold text-light-text dark:text-dark-text"
            >
              {t("footer.support")}
            </Typography>

            <Typography
              variant="small"
              className="mb-5 leading-7 text-light-muted dark:text-dark-muted"
            >
              {t("footer.helpDescription")}
            </Typography>

            <a
              href="https://wa.me/201278607115"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover dark:bg-brand-dark dark:hover:bg-brand-dark/90"
            >
              <FaWhatsapp className="h-4 w-4" />
              {t("footer.getInTouch")}
            </a>
          </div>
        </div>

        {/* Back to Top */}
        <div className="mt-12 flex justify-end">
          <a
            href="#"
            aria-label={t("footer.backToTop")}
            title={t("footer.backToTop")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-light-border text-light-muted transition-colors hover:bg-light-hover dark:border-dark-border dark:text-dark-muted dark:hover:bg-dark-hover"
          >
            <ArrowUp className="h-5 w-5" />
          </a>
        </div>

        {/* Copyright */}
        <div className="mt-6 border-t border-light-border pt-6 text-center dark:border-dark-border">
          <Typography
            variant="small"
            className="text-light-muted dark:text-dark-muted"
          >
            © {currentYear}{" "}
            <span className="font-semibold text-light-text dark:text-dark-text">
              {t("footer.title")}
            </span>
            . {t("footer.copyright")}
          </Typography>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
