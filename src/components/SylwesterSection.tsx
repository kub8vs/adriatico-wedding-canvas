import RevealOnScroll from "./RevealOnScroll";
import { Phone, Clock, Music, Wine, Sparkles } from "lucide-react";

/**
 * Sylwester 2026/2027 — menu przepisane z pliku „DOM WESELNY ADRIATICO – SYLWESTER”.
 * Aby zaktualizować ofertę, wystarczy edytować tablice poniżej.
 */
const dania = [
  {
    title: "I danie",
    items: [
      "Zupa cebulowa z grzanką",
      "Kotlet de Volaille, kotlet szwajcarski, schabowy z suszonymi pomidorami i mozzarellą, bryzol z cebulką, polędwiczka faszerowana grzybami leśnymi",
      "Ziemniaki z wody, frytki, bukiet surówek, bukiet warzyw gotowanych",
    ],
  },
  {
    title: "II danie",
    items: ["Barszczyk czerwony z uszkami i krokietami"],
  },
  {
    title: "III danie",
    items: [
      "Pieczeń wieprzowa, zraz królewski, golonka pieczona, żeberko pieczone",
      "Kluski śląskie z sosem leśnym, kapusta zasmażana",
    ],
  },
  {
    title: "IV danie",
    items: ["Żurek staropolski z białą kiełbasą"],
  },
];

const przystawki = [
  "Deska wiejskich przysmaków",
  "Rolada drobiowa z brokułami",
  "Mini burgery",
  "Schabowe roladki z chrzanem",
  "Pasztet z żurawiną",
  "Deska serów",
  "Tatar ze śledzia",
  "Roladka z polędwicy z parmezanem, szpinakiem i orzechami",
  "Jajka faszerowane pieczarkami",
  "Ryba po japońsku",
  "Deska wędlin dymionych",
  "Nuggetsy",
  "Sałatka grecka",
  "Sałatka z brzoskwinią i pieczoną piersią",
  "Rolada szpinakowa z łososiem",
  "Quesadilla",
  "Ubijana feta z pomidorkami",
  "Mini tortille",
  "Deska mięs pieczonych",
];

const dodatki = [
  {
    title: "Ciasta domowe",
    text: "Orzechowiec, sernik, marchewkowe, szarlotka, balowe",
  },
  {
    title: "Owoce",
    text: "Banan, ananas, pomarańcza, kiwi, jabłko, winogrono, brzoskwinia, mandarynka",
  },
  {
    title: "Napoje (bez limitu)",
    text: "Mix herbat, kawa z ekspresu, sok pomarańczowy, Coca-Cola, Sprite, Mirinda, woda gazowana i niegazowana",
  },
];

const SylwesterSection = () => {
  return (
    <section id="sylwester" className="section-padding section-dark">
      {/* Nagłówek */}
      <RevealOnScroll className="text-center mb-16">
        <p className="font-body text-xs tracking-[0.5em] uppercase text-gold mb-4">
          Dom Weselny Adriatico zaprasza
        </p>
        <h2 className="font-display text-4xl md:text-6xl mb-2">Sylwester</h2>
        <p className="font-display text-2xl md:text-3xl text-gold">2026 / 2027</p>
        <div className="gold-line w-24 mx-auto mt-6 mb-8" />
        <p className="font-accent text-xl md:text-2xl text-meringue-dark leading-relaxed max-w-3xl mx-auto">
          Pożegnajmy stary rok razem — przy suto zastawionym stole, w eleganckiej sali
          i przy muzyce do białego rana.
        </p>
      </RevealOnScroll>

      {/* Najważniejsze informacje */}
      <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: Clock, title: "20:00 – 4:00", desc: "Zapraszamy od godz. 20:00 do 4:00 nad ranem" },
          { icon: Music, title: "DJ Mucha", desc: "Do tańca zagra DJ Mucha — parkiet przez całą noc" },
          { icon: Wine, title: "Alkohol w zestawie", desc: "0,5 l wódki na 2 osoby i 0,7 l szampana na 6 osób" },
        ].map((item, i) => (
          <RevealOnScroll key={item.title} delay={i * 0.12}>
            <div className="h-full text-center border border-gold/30 rounded-sm px-6 py-8">
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center border border-gold/30 rounded-full">
                <item.icon size={20} className="text-gold" />
              </div>
              <h3 className="font-display text-2xl mb-2">{item.title}</h3>
              <p className="font-body text-sm text-meringue-deep leading-relaxed">{item.desc}</p>
            </div>
          </RevealOnScroll>
        ))}
      </div>

      {/* DJ */}
      <RevealOnScroll className="max-w-3xl mx-auto text-center mb-20">
        <Sparkles size={22} className="text-gold mx-auto mb-4" />
        <p className="font-body text-xs tracking-[0.5em] uppercase text-gold mb-3">Oprawa muzyczna</p>
        <h3 className="font-display text-3xl md:text-5xl mb-4">Zagra DJ Mucha</h3>
        <p className="font-accent text-xl text-meringue-dark leading-relaxed">
          Największe przeboje, gorący parkiet i wspólne odliczanie do północy —
          o muzykę przez całą sylwestrową noc zadba DJ Mucha.
        </p>
      </RevealOnScroll>

      {/* Menu */}
      <RevealOnScroll className="text-center mb-12">
        <h3 className="font-display text-3xl md:text-5xl">Menu sylwestrowe</h3>
        <div className="gold-line w-20 mx-auto mt-5" />
      </RevealOnScroll>

      <RevealOnScroll>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-x-16 gap-y-10 mb-16">
          {dania.map((section) => (
            <div key={section.title}>
              <h4 className="font-display text-2xl mb-1">{section.title}</h4>
              <div className="gold-line w-16 mb-5" style={{ marginLeft: 0 }} />
              <ul className="space-y-2.5">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="font-body text-[15px] text-meringue-dark leading-relaxed pl-4 border-l border-gold/30"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      {/* Przystawki */}
      <RevealOnScroll className="max-w-5xl mx-auto mb-16">
        <div className="border border-gold/30 rounded-sm p-8 md:p-12">
          <h4 className="font-display text-3xl text-center mb-2">Przystawki</h4>
          <div className="gold-line w-20 mx-auto mb-8" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-2.5">
            {przystawki.map((item) => (
              <li
                key={item}
                className="font-body text-[15px] text-meringue-dark leading-relaxed pl-4 border-l border-gold/30"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </RevealOnScroll>

      {/* Ciasta, owoce, napoje */}
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10">
          {dodatki.map((group) => (
            <div key={group.title}>
              <h4 className="font-display text-2xl mb-1">{group.title}</h4>
              <div className="gold-line w-16 mb-4" style={{ marginLeft: 0 }} />
              <p className="font-body text-[15px] text-meringue-dark leading-relaxed">{group.text}</p>
            </div>
          ))}
        </div>
      </RevealOnScroll>

      {/* CTA */}
      <RevealOnScroll className="text-center mt-20">
        <p className="font-accent text-lg text-meringue-dark max-w-2xl mx-auto mb-8 leading-relaxed">
          Zadzwoń i zarezerwuj miejsce na sylwestrową noc w Adriatico.
        </p>
        <a
          href="tel:+48506813729"
          className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-black text-xs tracking-[0.2em] uppercase hover:bg-white transition-colors duration-500"
        >
          <Phone size={14} />
          Zarezerwuj miejsce
        </a>
      </RevealOnScroll>
    </section>
  );
};

export default SylwesterSection;
