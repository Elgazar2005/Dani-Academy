import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Menu, X, Sun, Moon, Languages, LogOut } from "lucide-react";

import "./headerTranslations";

import useTheme from "../../../hooks/useTheme";
import useLanguage from "../../../hooks/useLanguage";
import useAuth from "../../../hooks/useAuth";

import HEADER_BY_ROLE from "./headerConfig";

// ==================== STYLES ====================

const iconButtonClass =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-light-muted transition-colors hover:bg-light-hover dark:text-dark-muted dark:hover:bg-dark-hover sm:w-auto sm:px-3";

const loginClass =
  "rounded-lg border border-light-border px-4 py-2 text-center text-sm font-semibold transition-colors hover:bg-light-hover dark:border-dark-border dark:hover:bg-dark-hover";

const signupClass =
  "rounded-lg bg-brand px-4 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-hover dark:bg-brand-dark dark:text-light-text dark:hover:bg-brand-dark/90";

// ==================== NAV LIST ====================

function NavList({ items = [], onNavigate }) {
  const { t } = useTranslation();

  return (
    <ul className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-5 xl:gap-7">
      {items.map((item) => (
        <li key={item.key}>
          <Link
            to={item.to}
            onClick={onNavigate}
            className="block rounded-lg px-3 py-2 text-sm font-medium text-light-muted transition-colors hover:bg-light-hover hover:text-brand dark:text-dark-muted dark:hover:bg-dark-hover dark:hover:text-brand-dark lg:px-0 lg:py-1 lg:hover:bg-transparent dark:lg:hover:bg-transparent"
          >
            {t(`nav.${item.key}`)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// ==================== ROLE SHORTCUTS ====================

function RoleShortcuts({ items = [] }) {
  const { t } = useTranslation();

  return (
    <div className="hidden items-center gap-1 md:flex">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.key}
            to={item.to}
            className={iconButtonClass}
            aria-label={t(`nav.${item.key}`)}
            title={t(`nav.${item.key}`)}
          >
            {Icon && <Icon className="h-5 w-5" />}
          </Link>
        );
      })}
    </div>
  );
}

// ==================== ACCOUNT AREA ====================

function AccountArea({ variant, onNavigate }) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { isAuthenticated, user, role, logout } = useAuth();

  const handleLogout = () => {
    logout();
    onNavigate?.();
    navigate("/");
  };

  if (!isAuthenticated) {
    return (
      <>
        <Link to="/login" onClick={onNavigate} className={loginClass}>
          {t("auth.login")}
        </Link>

        <Link to="/signup" onClick={onNavigate} className={signupClass}>
          {t("auth.signup")}
        </Link>
      </>
    );
  }

  if (variant === "app") {
    return (
      <>
        <div className="hidden text-end sm:block">
          <p className="max-w-32 truncate text-sm font-semibold leading-tight">
            {user?.name}
          </p>

          <p className="text-xs text-light-faint dark:text-dark-faint">
            {t(`roles.${role}`)}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className={iconButtonClass}
          aria-label={t("auth.logout")}
          title={t("auth.logout")}
        >
          <LogOut className="h-5 w-5" />
        </button>
      </>
    );
  }

  return (
    <>
      <Link to={`/${role}`} onClick={onNavigate} className={signupClass}>
        {t("nav.dashboard")}
      </Link>

      <button onClick={handleLogout} className={loginClass}>
        {t("auth.logout")}
      </button>
    </>
  );
}

// ==================== HEADER ====================

function Header({ variant = "public", onMenuClick }) {
  const [openNav, setOpenNav] = useState(false);

  const { t } = useTranslation();
  const { theme, toggletheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();

  const { role, isAuthenticated } = useAuth();

  const isApp = variant === "app";

  const closeNav = () => setOpenNav(false);

  const currentRole = isAuthenticated ? role : "public";

  const headerConfig = HEADER_BY_ROLE[currentRole] || HEADER_BY_ROLE.public;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-light-border bg-light-card dark:border-dark-border dark:bg-dark-card">
      <div
        className={`mx-auto flex min-h-16 w-full items-center justify-between gap-2 px-3 py-2 sm:px-5 lg:px-8 ${
          isApp ? "" : "max-w-7xl"
        }`}
      >
        {/* Logo and Sidebar Button */}

        <div className="flex min-w-0 shrink-0 items-center gap-2">
          {isApp && (
            <button
              onClick={onMenuClick}
              className={`${iconButtonClass} lg:hidden`}
              aria-label={t("header.openMenu")}
              title={t("header.openMenu")}
            >
              <Menu className="h-6 w-6" />
            </button>
          )}

          <Link
            to={isApp && role ? `/${role}` : "/"}
            onClick={closeNav}
            className="shrink-0"
          >
            <img
              src="/Dan-logo.svg"
              alt="Dan Academy"
              className="h-10 w-auto sm:h-12"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}

        {!isApp && (
          <nav className="hidden flex-1 justify-center px-3 lg:flex">
            <NavList items={headerConfig.links} />
          </nav>
        )}

        {/* Header Actions */}

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {/* Role Shortcuts */}

          {isApp && <RoleShortcuts items={headerConfig.shortcuts} />}

          {/* Language */}

          <button
            onClick={toggleLanguage}
            className={iconButtonClass}
            aria-label={t("header.toggleLanguage")}
            title={t("header.toggleLanguage")}
          >
            <Languages className="h-5 w-5" />

            <span className="hidden text-sm font-semibold sm:inline">
              {language === "en" ? "العربية" : "English"}
            </span>
          </button>

          {/* Theme */}

          <button
            onClick={toggletheme}
            className={iconButtonClass}
            aria-label={t("header.toggleTheme")}
            title={t("header.toggleTheme")}
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>

          {/* Desktop Account */}

          <div
            className={
              isApp
                ? "flex items-center gap-1 sm:gap-2"
                : "hidden items-center gap-2 lg:flex"
            }
          >
            <AccountArea variant={variant} />
          </div>

          {/* Mobile Menu Button */}

          {!isApp && (
            <button
              onClick={() => setOpenNav((prev) => !prev)}
              className={`${iconButtonClass} lg:hidden`}
              aria-label={
                openNav ? t("header.closeMenu") : t("header.openMenu")
              }
              aria-expanded={openNav}
              aria-controls="mobile-navigation"
            >
              {openNav ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}

      {!isApp && openNav && (
        <div
          id="mobile-navigation"
          className="border-t border-light-border bg-light-card dark:border-dark-border dark:bg-dark-card lg:hidden"
        >
          <div className="mx-auto max-h-[calc(100dvh-4rem)] max-w-7xl overflow-y-auto px-4 py-4 sm:px-6">
            <nav>
              <NavList items={headerConfig.links} onNavigate={closeNav} />
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-light-border pt-4 dark:border-dark-border">
              <AccountArea variant="public" onNavigate={closeNav} />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
