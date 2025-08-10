import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Hammer,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
  Zap,
  Wrench,
  Building2,
  FileText,
  Send,
  ArrowRight,
  BadgeCheck,
  Bug,
} from "lucide-react";

// === Datos del negocio ===
const BUSINESS = {
  name: "CVEI",
  tagline: "Compra‑Venta de Equipos Industriales",
  owner: "Ing. José Vicente Téllez Bermúdez",
  role: "Gerente Propietario",
  phone: "+52 56 4739 3464", // Formato legible para mostrar
  phoneDigits: "525647393464", // SOLO dígitos para enlaces tel:
  email: "vicentetellezb1@gmail.com",
  city: "Ciudad de México",
};

/*
  Esto asegura que tanto el número como el email se activen directamente
  al hacer clic, ya sea en móvil o escritorio.
*/

const SERVICES = [
  {
    icon: <Wrench className="w-6 h-6" aria-hidden />,
    title: "Instalaciones Eléctricas",
    desc: "Industrial, comercio y residencias (baja y media tensión)",
  },
  {
    icon: <ClipboardCheck className="w-6 h-6" aria-hidden />,
    title: "Proyectos e Ingeniería",
    desc: "Cálculo de carga, memoria técnica, planos y firma responsable",
  },
  {
    icon: <Building2 className="w-6 h-6" aria-hidden />,
    title: "Obras por terceros (SISPROTER)",
    desc: "Diseño, construcción y entrega de infraestructura conforme a CFE",
  },
  {
    icon: <ShieldCheck className="w-6 h-6" aria-hidden />,
    title: "Gestoría ante CFE",
    desc: "Factibilidades, contratos, aumentos de carga e interconexiones",
  },
  {
    icon: <BadgeCheck className="w-6 h-6" aria-hidden />,
    title: "Verificación NOM‑001‑SEDE (UVIE)",
    desc: "Coordinación con UVIE acreditada para dictamen de cumplimiento",
  },
  {
    icon: <Hammer className="w-6 h-6" aria-hidden />,
    title: "Suministro de equipo (CVEI)",
    desc: "Tableros, conductores, transformadores y material certificado",
  },
];

const CERTS = [
  {
    title: "LAPEM (CFE)",
    desc: "Pruebas y aseguramiento de calidad de equipos y materiales",
  },
  {
    title: "SIGLA03",
    desc: "Gestión de materiales cedidos a CFE en obras por terceros",
  },
  {
    title: "NOM‑001‑SEDE",
    desc: "Norma de seguridad para instalaciones eléctricas en México",
  },
];

function LogoMark({ className = "w-12 h-12" }: { className?: string }) {
  // Logotipo simple: puño con rayo dentro de una C (inspirado en la tarjeta)
  return (
    <svg
      className={className}
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="CVEI logotipo"
    >
      <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" className="text-red-600" />
      <path d="M40 84l22-36h-12l16-28-6 22h14l-24 42z" fill="#facc15" />
      <path d="M58 64c0-10 8-18 18-18h8v36h-8c-10 0-18-8-18-18z" fill="#ef4444" />
    </svg>
  );
}

function Header({ onOpenQuote }: { onOpenQuote: () => void }) {
  const [open, setOpen] = useState(false);
  const navItems = [
    { href: "#servicios", label: "Servicios" },
    { href: "#certificaciones", label: "Certificaciones" },
    { href: "#contacto", label: "Contacto" },
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <LogoMark className="w-10 h-10" />
          <div className="leading-tight">
            <div className="font-extrabold tracking-tight text-xl">{BUSINESS.name}</div>
            <div className="text-xs text-neutral-600">{BUSINESS.tagline}</div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((n) => (
            <a key={n.href} href={n.href} className="text-sm hover:text-red-600 transition">
              {n.label}
            </a>
          ))}
          <button onClick={onOpenQuote} className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold bg-red-600 text-white shadow hover:shadow-md hover:-translate-y-0.5 transition">
            <FileText className="w-4 h-4" />
            Hacer cotización
          </button>
        </nav>
        <button className="md:hidden p-2" onClick={() => setOpen((v) => !v)} aria-label="Abrir menú">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {/* Mobile menu */}
      <div className={`md:hidden ${open ? "block" : "hidden"} border-t bg-white`}>
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-3">
          <a href="#servicios" onClick={() => setOpen(false)} className="py-1">Servicios</a>
          <a href="#certificaciones" onClick={() => setOpen(false)} className="py-1">Certificaciones</a>
          <a href="#contacto" onClick={() => setOpen(false)} className="py-1">Contacto</a>
          <button onClick={() => { setOpen(false); onOpenQuote(); }} className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold bg-red-600 text-white w-fit">
            <FileText className="w-4 h-4" /> Hacer cotización
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero({ onOpenQuote }: { onOpenQuote: () => void }) {
  return (
    <section className="bg-gradient-to-b from-red-50 to-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Ingeniería eléctrica integral para industria, comercio y residencias
          </h1>
          <p className="mt-4 text-neutral-700 text-lg">
            Proyectos, instalación, gestoría ante CFE, obras por terceros (SISPROTER),
            verificación NOM‑001‑SEDE y suministro de equipo. Un solo equipo, fin del estrés.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={onOpenQuote} className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-semibold bg-red-600 text-white shadow hover:shadow-md">
              <Zap className="w-5 h-5" /> Solicitar cotización
            </button>
            <a href={`https://wa.me/${BUSINESS.phoneDigits}?text=${encodeURIComponent("Hola, me interesa una cotización de instalación/proyecto eléctrico.")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-semibold border">
              <Send className="w-5 h-5" /> WhatsApp directo
            </a>
          </div>
          {/* Teléfono y correo clicables */}
          <div className="mt-6 text-sm text-neutral-600 flex items-center gap-4">
            <a className="inline-flex items-center gap-2 hover:underline" href={`tel:${BUSINESS.phoneDigits}`}>
              <Phone className="w-4 h-4" /> {BUSINESS.phone}
            </a>
            <a className="inline-flex items-center gap-2 hover:underline" href={`mailto:${BUSINESS.email}`}>
              <Mail className="w-4 h-4" /> {BUSINESS.email}
            </a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="bg-white rounded-3xl p-6 shadow-md border">
            <div className="flex items-center gap-4">
              <LogoMark className="w-16 h-16" />
              <div>
                <div className="font-bold text-2xl">{BUSINESS.name}</div>
                <div className="text-sm text-neutral-600">{BUSINESS.tagline}</div>
              </div>
            </div>
            <div className="mt-4 text-sm">
              <div className="font-semibold">{BUSINESS.owner}</div>
              <div className="text-neutral-600">{BUSINESS.role}</div>
            </div>
            <ul className="mt-6 space-y-2 text-sm">
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5" /> Experiencia en media y baja tensión</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5" /> Cumplimiento NOM‑001‑SEDE</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5" /> Trabajo conforme a normas CFE (SISPROTER)</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Servicios</h2>
      <p className="mt-2 text-neutral-700 max-w-3xl">Diseñamos, ejecutamos y regularizamos tu instalación eléctrica, con entrega llave en mano y coordinación con CFE y UVIE.</p>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((s) => (
          <div key={s.title} className="rounded-2xl border p-5 bg-white shadow-sm">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-red-50 text-red-600">{s.icon}</div>
              <h3 className="font-semibold text-lg">{s.title}</h3>
            </div>
            <p className="mt-3 text-sm text-neutral-700">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Certs() {
  return (
    <section id="certificaciones" className="bg-neutral-50 border-y">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Certificaciones y avales</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {CERTS.map((c) => (
            <div key={c.title} className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="font-semibold">{c.title}</div>
              <p className="mt-2 text-sm text-neutral-700">{c.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-neutral-600">
          * Si se requiere dictamen, coordinamos la verificación con una UVIE acreditada.
        </p>
      </div>
    </section>
  );
}

function Contact({ onOpenQuote }: { onOpenQuote: () => void }) {
  return (
    <section id="contacto" className="max-w-6xl mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Contacto</h2>
          <ul className="mt-6 space-y-3 text-neutral-800">
            <li className="flex items-start gap-3"><Phone className="w-5 h-5 mt-0.5" /> <a className="hover:underline" href={`tel:${BUSINESS.phoneDigits}`}>{BUSINESS.phone}</a></li>
            <li className="flex items-start gap-3"><Mail className="w-5 h-5 mt-0.5" /> <a className="hover:underline" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
            <li className="flex items-start gap-3"><MapPin className="w-5 h-5 mt-0.5" /> {BUSINESS.city}</li>
          </ul>
          <div className="mt-6 flex gap-3">
            <button onClick={onOpenQuote} className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-semibold bg-red-600 text-white shadow hover:shadow-md">
              <FileText className="w-5 h-5" /> Hacer cotización
            </button>
            <a href={`https://wa.me/${BUSINESS.phoneDigits}?text=${encodeURIComponent("Hola, requiero una cotización. Mi nombre es:")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-semibold border">
              <Send className="w-5 h-5" /> WhatsApp
            </a>
          </div>
        </div>
        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-lg">¿Qué problema eléctrico resolvemos hoy?</h3>
          <p className="text-sm text-neutral-700 mt-1">Cuéntanos brevemente tu necesidad y te devolvemos la llamada.</p>
          <MiniForm />
        </div>
      </div>
    </section>
  );
}

function MiniForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");

  const message = useMemo(() => `Hola, soy ${name}. Tel: ${phone}. Necesito: ${msg}`, [name, phone, msg]);

  return (
    <form
      className="mt-4 grid gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(`https://wa.me/${BUSINESS.phoneDigits}?text=${encodeURIComponent(message)}`, "_blank");
      }}
    >
      <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre" className="rounded-xl border px-3 py-2" />
      <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Teléfono" className="rounded-xl border px-3 py-2" />
      <textarea required rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Describe tu proyecto o falla" className="rounded-xl border px-3 py-2" />
      <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 font-semibold bg-neutral-900 text-white">
        Enviar por WhatsApp <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-neutral-600 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <LogoMark className="w-8 h-8" />
          <span>
            © {new Date().getFullYear()} {BUSINESS.name}. {BUSINESS.tagline}.
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a className="hover:underline" href={`tel:${BUSINESS.phoneDigits}`}>Llamar</a>
          <a className="hover:underline" href={`mailto:${BUSINESS.email}`}>Correo</a>
          <a className="hover:underline" href="#servicios">Servicios</a>
        </div>
      </div>
    </footer>
  );
}

function QuoteModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState({
    nombre: "",
    empresa: "",
    email: "",
    telefono: "",
    servicio: "Instalación eléctrica",
    carga: "",
    ubicacion: "",
    fecha: "",
    descripcion: "",
  });

  const subject = useMemo(
    () => `Cotización: ${form.servicio} – ${form.nombre}`,
    [form.servicio, form.nombre]
  );

  const body = useMemo(
    () =>
      `Hola, soy ${form.nombre}\nEmpresa: ${form.empresa}\nTel: ${form.telefono}\nEmail: ${form.email}\nServicio: ${form.servicio}\nCarga estimada (kVA): ${form.carga}\nUbicación: ${form.ubicacion}\nFecha requerida: ${form.fecha}\n\nDescripción:\n${form.descripcion}`,
    [form]
  );

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl border">
        <div className="px-6 py-4 flex items-center justify-between border-b">
          <h3 className="font-semibold text-lg">Solicitar cotización</h3>
          <button onClick={onClose} aria-label="Cerrar" className="p-2 rounded-xl hover:bg-neutral-100"><X /></button>
        </div>
        <form
          className="p-6 grid md:grid-cols-2 gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            // Dispara correo
            const mailto = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailto;
            // También abre WhatsApp como respaldo
            const waText = `${subject}\n\n${body}`;
            window.open(`https://wa.me/${BUSINESS.phoneDigits}?text=${encodeURIComponent(waText)}`, "_blank");
            onClose();
          }}
        >
          {[
            ["nombre", "Nombre completo*"],
            ["empresa", "Empresa (opcional)"],
            ["email", "Correo*"],
            ["telefono", "Teléfono*"],
            ["carga", "Carga estimada (kVA)"],
            ["ubicacion", "Ubicación / ciudad"],
            ["fecha", "Fecha requerida"],
          ].map(([key, label]) => (
            <label key={key as string} className="grid gap-1 text-sm">
              <span className="text-neutral-700">{label as string}</span>
              <input
                required={["nombre", "email", "telefono"].includes(String(key))}
                value={(form as any)[key as string]}
                onChange={(e) => setForm({ ...form, [key as string]: e.target.value })}
                className="rounded-xl border px-3 py-2"
              />
            </label>
          ))}
          <label className="grid gap-1 text-sm">
            <span className="text-neutral-700">Tipo de servicio</span>
            <select
              value={form.servicio}
              onChange={(e) => setForm({ ...form, servicio: e.target.value })}
              className="rounded-xl border px-3 py-2"
            >
              {[
                "Instalación eléctrica",
                "Proyecto/ingeniería",
                "Gestoría ante CFE",
                "SISPROTER (Obras por terceros)",
                "Verificación NOM‑001‑SEDE (UVIE)",
                "Suministro de equipo",
              ].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label className="md:col-span-2 grid gap-1 text-sm">
            <span className="text-neutral-700">Descripción</span>
            <textarea
              rows={5}
              value={form.descripcion}
              onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
              className="rounded-xl border px-3 py-2"
              placeholder="Describe alcance, cargas, tiempos, y cualquier requisito de CFE."
            />
          </label>
          <div className="md:col-span-2 flex items-center justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="rounded-2xl px-4 py-2 border">Cancelar</button>
            <button type="submit" className="inline-flex items-center gap-2 rounded-2xl px-5 py-2 font-semibold bg-red-600 text-white">
              Enviar solicitud
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ==== Pequeño panel de pruebas ("test cases" en tiempo de ejecución) ====
function TestBadge({ ok, label }: { ok: boolean; label: string }) {
  return (
    <div className={`flex items-center gap-2 text-sm rounded-full px-3 py-1 border ${ok ? "border-green-400" : "border-red-400"}`}>
      <Bug className={`w-4 h-4 ${ok ? "text-green-600" : "text-red-600"}`} />
      <span className={ok ? "text-green-700" : "text-red-700"}>{ok ? "OK" : "FALLO"}</span>
      <span className="text-neutral-700">— {label}</span>
    </div>
  );
}

function TestPanel() {
  const digitsFromPretty = BUSINESS.phone.replace(/\D/g, "");
  const t1 = digitsFromPretty === BUSINESS.phoneDigits; // phoneDigits correcto
  const t2 = /^\d+$/.test(BUSINESS.phoneDigits); // solo dígitos
  const t3 = /@/.test(BUSINESS.email); // email tiene @
  const expectedTel = `tel:${BUSINESS.phoneDigits}`;
  const expectedMail = `mailto:${BUSINESS.email}`;

  return (
    <section className="max-w-6xl mx-auto px-4 pb-10">
      <h2 className="text-lg font-semibold mb-3">Pruebas rápidas</h2>
      <div className="flex flex-wrap gap-2">
        <TestBadge ok={t1} label={`phoneDigits coincide con número mostrado (${BUSINESS.phone})`} />
        <TestBadge ok={t2} label="phoneDigits tiene solo dígitos" />
        <TestBadge ok={t3} label="email con formato básico válido" />
      </div>
      <div className="mt-3 text-xs text-neutral-600">
        <div>tel esperado: <code>{expectedTel}</code></div>
        <div>mailto esperado: <code>{expectedMail}</code></div>
      </div>
    </section>
  );
}

export default function CVEIWebsite() {
  const [openQuote, setOpenQuote] = useState(false);
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header onOpenQuote={() => setOpenQuote(true)} />
      <main className="flex-1">
        <Hero onOpenQuote={() => setOpenQuote(true)} />
        <Services />
        <Certs />
        <Contact onOpenQuote={() => setOpenQuote(true)} />
        <TestPanel />
      </main>
      <Footer />
      <QuoteModal open={openQuote} onClose={() => setOpenQuote(false)} />
    </div>
  );
}
