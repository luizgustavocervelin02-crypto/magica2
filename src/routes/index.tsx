import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Shield, Check, Flame, Sparkles } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroImg from "@/assets/hero-magic.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Acervo Secreto da Mágica | Faça sua primeira mágica hoje" },
      {
        name: "description",
        content:
          "Acervo de truques, técnicas e segredos de mágica explicados passo a passo. Para iniciantes, acesso imediato a partir de R$ 19,90.",
      },
      { property: "og:title", content: "Acervo Secreto da Mágica" },
      {
        property: "og:description",
        content:
          "Truques com cartas, moedas e objetos comuns explicados passo a passo. Acesso imediato.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const paraQuem = [
  { icon: "🃏", title: "Comece do zero", text: "Nenhuma experiência necessária." },
  { icon: "🪙", title: "Use objetos comuns", text: "Cartas, moedas e objetos do dia a dia." },
  { icon: "📱", title: "Acesse pelo celular", text: "Veja as explicações onde estiver." },
  {
    icon: "✨",
    title: "Impressione pessoas",
    text: "Efeitos que parecem muito mais difíceis do que realmente são.",
  },
];

const acervo = [
  { icon: "🃏", title: "Mágicas com cartas", text: "Revelações, previsões e efeitos surpreendentes." },
  { icon: "🪙", title: "Mágicas com moedas", text: "Desaparecimentos, aparições e transformações." },
  { icon: "🎩", title: "Objetos comuns", text: "Utilize itens que você já tem em casa." },
  { icon: "📱", title: "Mágicas com celular", text: "Transforme seu celular em parte do efeito." },
  { icon: "🧠", title: "Leitura mental", text: "Efeitos que parecem impossíveis de explicar." },
  { icon: "👁️", title: "Controle da atenção", text: "Técnicas para tornar os efeitos convincentes." },
];

const depoimentos = [
  ["L", "Lucas Almeida", "Muito fácil de entender. No mesmo dia já consegui fazer duas mágicas e a reação da galera foi muito boa."],
  ["R", "Rafaela Souza", "Gostei porque não parece complicado. Mesmo sem experiência, consegui acompanhar tudo tranquilamente."],
  ["M", "Marcos Vinícius", "Os truques são simples de praticar e parecem difíceis para quem está assistindo. Vale muito a pena."],
  ["C", "Camila Rocha", "Achei muito legal para quem quer começar do zero. O conteúdo é direto e fácil de aplicar."],
  ["P", "Pedro Henrique", "Curti bastante as mágicas com objetos comuns. Dá para começar sem precisar comprar nada diferente."],
  ["A", "Amanda Freitas", "O acervo é bem organizado e as explicações ajudam bastante. Me surpreendi com a facilidade."],
  ["G", "Gabriel Martins", "Comprei para testar e gostei muito. Já usei algumas mágicas com amigos e funcionou super bem."],
  ["J", "Juliana Costa", "Foi uma compra leve e divertida. Para iniciantes, achei a proposta muito boa e fácil de seguir."],
];

const bonus = ["Mágicas de Emergência", "Controle da Atenção", "Frases & Apresentações"];

const faq: [string, string][] = [
  ["Preciso ter experiência com mágica?", "Não. O acervo também foi pensado para quem nunca fez uma mágica antes."],
  ["Preciso comprar equipamentos?", "Grande parte dos efeitos utiliza cartas, moedas e outros objetos comuns."],
  ["Como vou receber o conteúdo?", "Após a confirmação da compra, você receberá acesso digital ao acervo."],
  ["Posso acessar pelo celular?", "Sim."],
  ["Por quanto tempo tenho acesso?", "O acesso é vitalício."],
  ["Quando recebo meu acesso?", "Após a confirmação do pagamento."],
];

function Bullet({ children }: { children: string }) {
  return (
    <li className="flex items-start gap-2 text-[15px] text-foreground/85">
      <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
      <span>{children}</span>
    </li>
  );
}

function Index() {
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const date = new Date();
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    setCurrentDate(`${day}/${month}`);
  }, []);

  const scrollToPlanos = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("planos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="mx-auto w-full max-w-md px-5 pb-16 sm:max-w-3xl md:max-w-5xl">
      {/* HERO */}
      <section className="veil -mx-5 px-5 pb-12 pt-6">
        {currentDate && (
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-secondary/50 px-4 py-1.5 border border-border/50 backdrop-blur-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Oferta válida somente hoje: <span className="text-foreground">{currentDate}</span>
              </span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-center gap-2">
          <Sparkles className="h-4 w-4 text-neon" />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-foreground/80">
            Acervo Secreto da Mágica
          </span>
        </div>

        <h1 className="mt-7 text-center text-[32px] font-extrabold leading-[1.12] tracking-tight sm:text-5xl">
          Faça sua primeira <span className="text-neon-gradient">mágica</span> ainda hoje.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-center text-[16px] leading-relaxed text-muted-foreground">
          Tenha acesso a um acervo de truques, técnicas e segredos explicados passo a passo, mesmo
          que você nunca tenha feito uma mágica antes.
        </p>

        <div className="mt-8 overflow-hidden rounded-3xl border border-border glow-card">
          <img
            src={heroImg}
            width={1024}
            height={1024}
            alt="Cartas de baralho e moedas flutuando em fumaça roxa"
            fetchPriority="high"
            className="h-56 w-full object-cover sm:h-80"
          />
        </div>

        <div className="mt-7 flex items-center justify-center gap-2 text-center text-[13px] font-medium text-muted-foreground sm:text-sm">
          <span>Para iniciantes</span>
          <span className="text-border">•</span>
          <span>Acesso imediato</span>
          <span className="text-border">•</span>
          <span>Explicações passo a passo</span>
        </div>

        <a
          href="#planos"
          onClick={scrollToPlanos}
          className="mt-6 flex min-h-[56px] items-center justify-center rounded-2xl bg-[image:var(--gradient-neon)] px-6 text-center text-[15px] font-extrabold uppercase tracking-wide text-primary-foreground glow-card"
        >
          Quero desbloquear o acervo
        </a>
      </section>

      {/* PARA QUEM É */}
      <section className="pt-14">
        <h2 className="text-center text-[28px] font-extrabold tracking-tight sm:text-4xl">
          Nunca fez mágica?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-muted-foreground">
          Melhor ainda. O acervo foi pensado para você começar do zero.
        </p>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {paraQuem.map((c) => (
            <div key={c.title} className="rounded-2xl border border-border bg-card p-4">
              <div className="text-2xl">{c.icon}</div>
              <h3 className="mt-2 font-bold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="pt-14">
        <h2 className="text-center text-[28px] font-extrabold tracking-tight sm:text-4xl">
          Quem desbloqueou, curtiu
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-muted-foreground">
          Veja o que estão dizendo sobre o acervo.
        </p>
        <div className="-mx-5 mt-7 overflow-hidden">
          <div className="marquee-track flex w-max gap-3 px-5">
            {[...depoimentos, ...depoimentos].map(([ini, nome, texto], i) => (
              <figure
                key={`${nome}-${i}`}
                className="w-[280px] shrink-0 rounded-2xl border border-border bg-secondary p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[image:var(--gradient-neon)] text-sm font-extrabold text-primary-foreground">
                    {ini}
                  </span>
                  <div>
                    <figcaption className="text-sm font-bold">{nome}</figcaption>
                    <div className="text-xs text-lime" aria-label="5 de 5 estrelas">
                      ★★★★★
                    </div>
                  </div>
                </div>
                <blockquote className="mt-3 text-sm leading-relaxed text-foreground/80">
                  {texto}
                </blockquote>
              </figure>
            ))}
          </div>
        </div>
        <a
          href="#planos"
          onClick={scrollToPlanos}
          className="mx-auto mt-8 flex min-h-[56px] max-w-md items-center justify-center rounded-2xl bg-[image:var(--gradient-neon)] px-6 text-center text-[15px] font-extrabold uppercase tracking-wide text-primary-foreground glow-card"
        >
          Quero desbloquear o acervo
        </a>
      </section>

      {/* ACERVO */}
      <section className="pt-14">
        <h2 className="text-center text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl">
          Um acervo cheio de <span className="text-neon-gradient">segredos</span> para descobrir
        </h2>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {acervo.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-border bg-card p-4 transition-colors hover:border-neon/50"
            >
              <div className="text-2xl">{c.icon}</div>
              <h3 className="mt-2 font-bold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>
      </section>


      {/* COMO FUNCIONA */}
      <section className="pt-14">
        <h2 className="text-center text-[28px] font-extrabold tracking-tight sm:text-4xl">
          É mais simples do que parece.
        </h2>
        <div className="mt-7 flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-4">
          {[
            ["01", "Escolha uma mágica"],
            ["02", "Descubra o segredo"],
            ["03", "Pratique e surpreenda alguém"],
          ].map(([n, t], i) => (
            <div key={n} className="contents sm:flex sm:flex-1 sm:flex-col">
              <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 sm:flex-col sm:text-center">
                <span className="text-2xl font-extrabold text-neon-gradient">{n}</span>
                <span className="font-semibold">{t}</span>
              </div>
              {i < 2 && <div className="text-center text-neon sm:hidden">↓</div>}
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Mesmo que você esteja começando do absoluto zero.
        </p>

      </section>

      {/* BÔNUS */}
      <section className="pt-14">
        <h2 className="text-center text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl">
          E você ainda recebe 3 Bônus Especiais
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-[16px] leading-relaxed text-muted-foreground">
          Conteúdos extras para você ir além e deixar suas mágicas ainda mais impressionantes.
        </p>
        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {bonus.map((b, i) => (
            <div
              key={b}
              className="rounded-2xl border border-border bg-card p-4 text-center"
            >
              <div className="text-2xl">🎁</div>
              <h3 className="mt-2 font-bold">Bônus #0{i + 1} — {b}</h3>
            </div>
          ))}
        </div>
        <a
          href="#planos"
          onClick={scrollToPlanos}
          className="mx-auto mt-8 flex min-h-[56px] max-w-md items-center justify-center rounded-2xl bg-[image:var(--gradient-neon)] px-6 text-center text-[15px] font-extrabold uppercase tracking-wide text-primary-foreground glow-card"
        >
          Quero meu acesso
        </a>
      </section>

      {/* PLANOS */}
      <section id="planos" className="scroll-mt-6 pt-14">
        <h2 className="text-center text-[30px] font-extrabold tracking-tight sm:text-4xl">
          Escolha seu acesso
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-muted-foreground">
          Comece do zero com o Pack Essencial ou desbloqueie todo o acervo.
        </p>

        <div className="mt-8 grid items-start gap-5 md:grid-cols-2">
          {/* Essencial */}
          <div className="rounded-3xl border border-border bg-card p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-[0.18em] text-muted-foreground">
              Pack Essencial
            </h3>
            <p className="mt-3 text-4xl font-extrabold">R$ 19,90</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Para começar e fazer suas primeiras mágicas.
            </p>
            <ul className="mt-5 flex flex-col gap-2">
              {[
                "15 mágicas selecionadas",
                "Mágicas com cartas",
                "Mágicas com moedas",
                "Mágicas com objetos comuns",
                "Técnicas fundamentais",
                "Explicações passo a passo",
                "Acesso imediato",
                "Acesso vitalício",
              ].map((b) => (
                <Bullet key={b}>{b}</Bullet>
              ))}
            </ul>
            <a
              href="#planos"
              onClick={scrollToPlanos}
              className="mt-6 flex min-h-[56px] items-center justify-center rounded-2xl border border-border bg-secondary px-5 text-sm font-bold uppercase tracking-wide text-secondary-foreground"
            >
              Liberar Pack Essencial
            </a>
          </div>

          {/* Completo */}
          <div className="relative rounded-3xl border border-neon/60 bg-card p-6 glow-card">
            <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-[image:var(--gradient-neon)] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-primary-foreground">
              <Flame className="h-3.5 w-3.5" /> Melhor escolha
            </span>
            <h3 className="mt-2 text-sm font-extrabold uppercase tracking-[0.18em] text-neon">
              Acervo Completo
            </h3>
            <p className="mt-3 text-5xl font-extrabold">R$ 39,90</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Desbloqueie o acervo completo e todos os conteúdos exclusivos.
            </p>
            <ul className="mt-5 flex flex-col gap-2">
              {[
                "40+ mágicas",
                "Tudo do Pack Essencial",
                "Mágicas com celular",
                "Técnicas de leitura mental",
                "Técnicas de controle da atenção",
                "Mágicas para festas e encontros",
                "Técnicas de apresentação",
                "Acesso imediato",
                "Acesso vitalício",
              ].map((b) => (
                <Bullet key={b}>{b}</Bullet>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl border border-magenta/40 bg-accent/30 p-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-magenta">
                + 3 Packs Secretos
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                <Bullet>Mágicas de Emergência</Bullet>
                <Bullet>Controle da Atenção</Bullet>
                <Bullet>Frases &amp; Apresentações</Bullet>
              </ul>
            </div>


            <a
              href="#planos"
              onClick={scrollToPlanos}
              className="mt-6 flex min-h-[58px] items-center justify-center rounded-2xl bg-[image:var(--gradient-neon)] px-5 text-center text-[15px] font-extrabold uppercase tracking-wide text-primary-foreground glow-card"
            >
              Desbloquear Acervo Completo
            </a>
          </div>
        </div>
      </section>


      {/* GARANTIA */}
      <section className="pt-14">
        <div className="rounded-3xl border border-border bg-card p-6 text-center">
          <Shield className="mx-auto h-8 w-8 text-lime" />
          <h2 className="mt-4 text-[24px] font-extrabold leading-tight tracking-tight">
            Você tem 7 dias para conhecer o acervo.
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Acesse o conteúdo e veja se ele faz sentido para você. Caso não queira continuar, poderá
            solicitar o reembolso dentro do prazo da garantia, conforme as condições da compra.
          </p>
          <p className="mt-5 inline-block rounded-full border border-lime/40 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-lime">
            7 dias de garantia
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="pt-14">
        <h2 className="text-center text-[28px] font-extrabold tracking-tight sm:text-4xl">
          Dúvidas frequentes
        </h2>
        <Accordion type="single" collapsible className="mt-6">
          {faq.map(([q, a]) => (
            <AccordionItem key={q} value={q}>
              <AccordionTrigger className="text-[15px] font-semibold no-underline hover:no-underline">
                {q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* FOOTER */}
      <footer className="mt-14 border-t border-border pt-8 text-center text-xs text-muted-foreground">
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          <a href="#" className="hover:text-foreground">
            Termos de Uso
          </a>
          <a href="#" className="hover:text-foreground">
            Política de Privacidade
          </a>
          <a href="#" className="hover:text-foreground">
            Suporte
          </a>
        </div>
        <p className="mt-4 leading-relaxed">
          Acervo Secreto da Mágica — conteúdo digital de entretenimento. Este site não é afiliado a
          nenhuma rede social ou plataforma de pagamento.
        </p>
      </footer>
    </main>
  );
}
