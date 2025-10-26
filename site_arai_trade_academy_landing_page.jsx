import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Check, TrendingUp, Shield, Star, LineChart, GraduationCap, PlayCircle, BookOpen, Mail, Phone, MapPin } from "lucide-react";

export default function AraiTradeAcademy() {
  const [email, setEmail] = useState("");

  const features = [
    { icon: <TrendingUp className="w-6 h-6" />, title: "Méthodes actionnables", text: "Stratégies claires et backtestées pour marchés crypto et indices." },
    { icon: <Shield className="w-6 h-6" />, title: "Gestion du risque", text: "Risk management, sizing, plans et routines de pro." },
    { icon: <LineChart className="w-6 h-6" />, title: "Outils & data", text: "Lectures de volatilité, liquidations, orderflow et market structure." },
  ];

  const programs = [
    {
      title: "Starter — Les Bases Solides",
      bullets: [
        "Mindset & plan de trading",
        "Techniques d'entrée/sortie simples",
        "Journal & checklists",
      ],
      cta: "Commencer",
    },
    {
      title: "Pro — Price Action & Liquidity",
      bullets: [
        "Structure de marché multi-timeframes",
        "Liquidations, imbalances, zones clés",
        "Gestion active des positions",
      ],
      cta: "Rejoindre le programme",
    },
    {
      title: "Mentorat — 1:1 & Groupe",
      bullets: [
        "Revues hebdo des trades",
        "Plan personnalisé",
        "Accès privé & support",
      ],
      cta: "Postuler",
    },
  ];

  const pricing = [
    { tier: "Starter", price: "149€", perks: ["Accès 3 mois", "Modules vidéo", "Groupe Discord"] },
    { tier: "Pro", price: "399€", perks: ["Accès 6 mois", "Ateliers live", "Stratégies avancées", "Templates de journal"] },
    { tier: "Mentorat", price: "Sur candidature", perks: ["Coaching 1:1", "Revues détaillées", "Objectifs et suivi"] },
  ];

  const testimonials = [
    { name: "Lina M.", text: "+15% en 6 semaines en respectant enfin mon plan. Les modules sur la liquidité m'ont ouvert les yeux.", stars: 5 },
    { name: "Yanis R.", text: "Le mentorat m'a apporté clarté et discipline. Je sais quoi faire et quoi éviter.", stars: 5 },
  ];

  const nav = [
    { href: "#apropos", label: "À propos" },
    { href: "#programme", label: "Programmes" },
    { href: "#pricing", label: "Tarifs" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/70">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-semibold tracking-tight">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-400" />
            <span>Arai Trade Academy</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-emerald-300 transition-colors">
                {n.label}
              </a>
            ))}
            <Button className="rounded-2xl">Rejoindre</Button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-emerald-600/10 via-emerald-500/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 py-20 sm:py-28 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight">
              Deviens un trader discipliné <span className="text-emerald-400">axé data</span>
            </h1>
            <p className="mt-4 text-neutral-300 max-w-xl">
              Arai Trade Academy (\"accademy\" selon votre branding) t'accompagne avec des méthodes simples, des outils
              concrets et un cadre pro pour progresser durablement.
            </p>
            <div className="mt-6 flex gap-3">
              <Button size="lg" className="rounded-2xl">Découvrir les programmes</Button>
              <Button variant="outline" size="lg" className="rounded-2xl border-neutral-700">Regarder une démo</Button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-neutral-400">
              <span className="flex items-center gap-2"><Star className="w-4 h-4"/> 4.9/5 avis</span>
              <span className="flex items-center gap-2"><Shield className="w-4 h-4"/> Accès privé & support</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="relative aspect-[4/3] rounded-3xl bg-gradient-to-tr from-neutral-800 to-neutral-900 shadow-2xl p-1">
              <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(60%_60%_at_70%_30%,rgba(16,185,129,0.25),transparent)]" />
              <div className="relative h-full rounded-3xl grid place-items-center">
                <PlayCircle className="w-16 h-16" />
                <p className="mt-2 text-neutral-400 text-sm">Aperçu vidéo (placeholder)</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="apropos" className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <Card key={f.title} className="bg-neutral-900/60 border-neutral-800 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <span className="grid place-items-center w-10 h-10 rounded-2xl bg-neutral-800">
                    {f.icon}
                  </span>
                  {f.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-neutral-300">{f.text}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Programs */}
      <section id="programme" className="max-w-7xl mx-auto px-4 py-4 pb-16">
        <h2 className="text-3xl font-bold mb-8">Programmes</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {programs.map((p) => (
            <Card key={p.title} className="bg-neutral-900/60 border-neutral-800 rounded-3xl">
              <CardHeader>
                <CardTitle>{p.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-neutral-300 mb-6">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2"><Check className="w-4 h-4 mt-1"/> {b}</li>
                  ))}
                </ul>
                <Button className="w-full rounded-2xl">{p.cta}</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 py-4 pb-20">
        <h2 className="text-3xl font-bold mb-8">Tarifs</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {pricing.map((pr) => (
            <Card key={pr.tier} className="bg-neutral-900/60 border-neutral-800 rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{pr.tier}</span>
                  <span className="text-emerald-400 font-extrabold">{pr.price}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-neutral-300 mb-6">
                  {pr.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2"><Check className="w-4 h-4 mt-1"/> {perk}</li>
                  ))}
                </ul>
                <Button className="w-full rounded-2xl">Choisir</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Newsletter */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <div className="rounded-3xl p-8 md:p-12 bg-gradient-to-tr from-emerald-600/15 via-neutral-900 to-neutral-900 border border-neutral-800">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold">Reçois l'Update Marché</h3>
              <p className="text-neutral-300 mt-1">Liquidations, niveaux et biais du jour — directement dans ta boîte mail.</p>
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); alert(`Merci ! Nous te contacterons à ${email}`); setEmail(""); }}
              className="flex w-full md:w-auto gap-3"
            >
              <Input type="email" required placeholder="ton@email.com" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-neutral-950 border-neutral-800" />
              <Button type="submit" className="rounded-2xl">S'inscrire</Button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold mb-6">FAQ</h2>
        <div className="grid gap-4">
          <Card className="bg-neutral-900/60 border-neutral-800 rounded-3xl">
            <CardHeader><CardTitle>À qui s'adresse l'academy ?</CardTitle></CardHeader>
            <CardContent className="text-neutral-300">Aux traders débutants à intermédiaires qui veulent un cadre clair, des outils simples et un accompagnement pour passer un cap.</CardContent>
          </Card>
          <Card className="bg-neutral-900/60 border-neutral-800 rounded-3xl">
            <CardHeader><CardTitle>Quel marché est couvert ?</CardTitle></CardHeader>
            <CardContent className="text-neutral-300">Principalement crypto (BTC/ETH + alts) et index majeurs. Les principes s'appliquent à d'autres actifs.</CardContent>
          </Card>
          <Card className="bg-neutral-900/60 border-neutral-800 rounded-3xl">
            <CardHeader><CardTitle>Y a‑t‑il une garantie ?</CardTitle></CardHeader>
            <CardContent className="text-neutral-300">Nous garantissons la qualité pédagogique. Le trading comporte des risques : aucune promesse de gains. Capital à risque.</CardContent>
          </Card>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-3xl font-bold mb-4">Contact</h2>
            <p className="text-neutral-300 mb-6">Une question sur Arai Trade Academy ? Écris‑nous et on te répond rapidement.</p>
            <ul className="space-y-3 text-neutral-300">
              <li className="flex items-center gap-2"><Mail className="w-4 h-4"/> contact@araitrade.academy</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4"/> +33 6 00 00 00 00</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4"/> Paris, France</li>
            </ul>
          </div>
          <Card className="bg-neutral-900/60 border-neutral-800 rounded-3xl">
            <CardHeader>
              <CardTitle>Parlons de tes objectifs</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={(e)=>{e.preventDefault(); alert("Message envoyé ! On revient vers toi très vite.");}} className="grid gap-4">
                <Input placeholder="Nom" className="bg-neutral-950 border-neutral-800" />
                <Input placeholder="Email" type="email" className="bg-neutral-950 border-neutral-800" />
                <Input placeholder="Ton message" className="bg-neutral-950 border-neutral-800 h-24" />
                <Button className="rounded-2xl">Envoyer</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 py-10 text-sm text-neutral-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Arai Trade Academy — Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-neutral-200">Mentions légales</a>
            <a href="#" className="hover:text-neutral-200">CGV</a>
            <a href="#" className="hover:text-neutral-200">Confidentialité</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
