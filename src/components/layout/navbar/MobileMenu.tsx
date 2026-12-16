"use client";

import {
  X,
  House,
  CarFront,
  Building2,
  Phone,
  MessageCircle,
} from "lucide-react";

import { useDealership } from "@/context/dealership-context";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  phone: string | null;
}

export function MobileMenu({
  isOpen,
  onClose,
  phone,
}: MobileMenuProps) {
  const { dealership } = useDealership();

  const settings = dealership.dealership_settings;

  const background =
    settings?.header_background ?? "#ffffff";

  const text =
    settings?.header_text_color ?? "#1f2937";

  const primary =
    settings?.primary_color ?? "#dc2626";

  const phoneNumber = phone?.replace(/\D/g, "") ?? "";

  return (
    <>
      {/* Fundo escurecido */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden ${
          isOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      />

      {/* Menu */}
      <aside
        className={`fixed top-0 right-0 z-50 flex h-screen w-72 flex-col shadow-2xl transition-transform duration-300 lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          backgroundColor: background,
        }}
      >
        {/* Cabeçalho */}
        <div
          className="flex items-center justify-between border-b p-6"
          style={{
            borderColor: "#e5e7eb",
          }}
        >
          <h2
            className="text-xl font-bold"
            style={{
              color: text,
            }}
          >
            Menu
          </h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 transition"
            style={{
              color: text,
            }}
          >
            <X size={26} />
          </button>
        </div>

        {/* Links */}
        <nav className="flex flex-1 flex-col gap-2 p-6">

          <a
            href="#inicio"
            onClick={onClose}
            className="group flex items-center gap-3 rounded-lg px-3 py-3 transition"
            style={{ color: text }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = primary;
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = text;
            }}
          >
            <House size={20} />
            Início
          </a>

          <a
            href="#destaques"
            onClick={onClose}
            className="group flex items-center gap-3 rounded-lg px-3 py-3 transition"
            style={{ color: text }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = primary;
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = text;
            }}
          >
            <CarFront size={20} />
            Destaques
          </a>

          <a
            href="#estoque"
            onClick={onClose}
            className="group flex items-center gap-3 rounded-lg px-3 py-3 transition"
            style={{ color: text }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = primary;
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = text;
            }}
          >
            <CarFront size={20} />
            Estoque
          </a>

          <a
            href="#sobre"
            onClick={onClose}
            className="group flex items-center gap-3 rounded-lg px-3 py-3 transition"
            style={{ color: text }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = primary;
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = text;
            }}
          >
            <Building2 size={20} />
            Sobre
          </a>

          <a
            href="#contato"
            onClick={onClose}
            className="group flex items-center gap-3 rounded-lg px-3 py-3 transition"
            style={{ color: text }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = primary;
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = text;
            }}
          >
            <Phone size={20} />
            Contato
          </a>

          {phoneNumber && (
            <div className="mt-6 border-t pt-6">
              <a
                href={`https://wa.me/55${phoneNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-white transition"
                style={{
                  backgroundColor: primary,
                }}
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
            </div>
          )}

        </nav>
      </aside>
    </>
  );
}