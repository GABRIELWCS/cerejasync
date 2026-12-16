"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu } from "lucide-react";

import { NavbarProps } from "./Navbar.types";
import { Container } from "@/components/layout";
import { DesktopMenu } from "./DesktopMenu";
import { MobileMenu } from "./MobileMenu";
import { useDealership } from "@/context/dealership-context";

export function Navbar({}: NavbarProps) {
  const { dealership } = useDealership();

  const settings = dealership.dealership_settings;

  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const sections = [
      "inicio",
      "destaques",
      "estoque",
      "sobre",
      "contato",
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);

        if (!element) continue;

        if (
          scrollPosition >= element.offsetTop &&
          scrollPosition < element.offsetTop + element.offsetHeight
        ) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full border-b border-gray-200 backdrop-blur-md transition-all duration-300 ${
          isScrolled ? "shadow-lg" : ""
        }`}
        style={{
          backgroundColor:
            settings?.header_background ??
            (isScrolled ? "#ffffff" : "rgba(255,255,255,.90)"),
        }}
      >
        <Container
          className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-300 ${
            isScrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Logo */}
          {dealership.logo ? (
            <Image
              src={dealership.logo}
              alt={dealership.name}
              width={240}
              height={80}
              className={`w-auto object-contain transition-all duration-300 hover:scale-105 ${
                isScrolled ? "h-12" : "h-16"
              }`}
              priority
            />
          ) : (
            <h1 className="text-2xl font-bold tracking-tight">
              <span
                style={{
                  color: settings?.primary_color ?? "#dc2626",
                }}
              >
                {dealership.name}
              </span>
            </h1>
          )}

          {/* Desktop */}
          <DesktopMenu
            phone={dealership.phone}
            activeSection={activeSection}
          />

          {/* Mobile */}
          <button
            onClick={() => setIsOpen(true)}
            className="rounded-lg p-2 transition hover:bg-gray-100 lg:hidden"
            style={{
              color: settings?.header_text_color ?? "#111827",
            }}
          >
            <Menu size={28} />
          </button>
        </Container>
      </header>

      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        phone={dealership.phone}
      />
    </>
  );
}