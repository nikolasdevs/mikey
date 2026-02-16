"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/achievements", label: "Achievements" },
    { href: "/activities", label: "Activities" },
    { href: "/agenda", label: "Agenda" },
    { href: "/media", label: "Media" },
    { href: "/get-involved", label: "Get Involved" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="apc-stripe" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Name */}
          <Link href="/" className="flex items-center">
            <Image
              src="/MikeyLogo.jpg"
              alt="Candidate campaign logo"
              width={240}
              height={120}
              className="h-10 w-auto object-contain"
              priority
            />
            <p className="ml-2 text-xl font-bold text-gray-900">Mikey</p>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1 lg:space-x-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm lg:text-base font-medium text-gray-700 hover:text-[var(--campaign-blue)] hover:bg-gray-50 rounded-md transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/get-involved"
              className="px-4 py-2 bg-[var(--campaign-green)] text-white font-semibold rounded-lg hover:bg-[var(--campaign-green-light)] transition-colors"
            >
              Join Us
            </Link>
            <div className="flex items-center rounded-md bg-white/80 px-2 py-1">
              <Image
                src="/APC.jpg"
                alt="APC party logo"
                width={40}
                height={40}
                className="h-8 w-8 object-contain"
              />
            </div>
          </div>

          <div className="md:hidden flex items-center mr-2">
            <Image
              src="/APC.jpg"
              alt="APC party logo"
              width={32}
              height={32}
              className="h-7 w-7 object-contain"
            />
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-[var(--campaign-blue)] hover:bg-gray-100 focus:outline-none"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            {/* Hamburger icon */}
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[var(--campaign-blue)] hover:bg-gray-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/get-involved"
              className="block w-full text-center mt-4 px-3 py-2 bg-[var(--campaign-green)] text-white font-semibold rounded-lg hover:bg-[var(--campaign-green-light)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Join Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
