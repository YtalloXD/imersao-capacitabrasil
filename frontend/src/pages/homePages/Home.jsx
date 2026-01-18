// import Navbar from "./Navbar.jsx";
// import Contato from "./contato.jsx";
// import Footer from "./Footer.jsx";
// import PopularServicesCarousel from "./PopularServicesCarousel";
// import {
//   Sparkles,
//   Shield,
//   Leaf,
//   Microscope,
//   Zap,
//   Award,
//   ChevronRight,
//   BookOpen,
//   Lightbulb,
//   TrendingUp,
// } from "lucide-react";
// import "./Home.css";
// import { useNavigate } from "react-router-dom";

// function Home() {
//   const navigate = useNavigate();

//   return (
//     <div className="home-wrapper">
//       <Navbar />

//       <main className="hero-section" id="Início">
//         <div className="hero-text">
//           <div className="badge-innovation">
//             <Sparkles size={16} />
//             <span>Pesquisa Aplicada em Nanomateriais</span>
//           </div>
//           <h1>CENANOINK - Soluções Inovadoras em Nanotecnologia</h1>
//           <h2>Da pesquisa ao produto: soluções nanotecnológicas sob medida.</h2>
//           <p className="hero-description">
//             A CENanoInk é uma empresa cearense especializada no desenvolvimento
//             de soluções tecnológicas baseadas em nanotecnologia. Unimos
//             conhecimento científico, criatividade e visão estratégica para
//             entregar soluções que agregam valor real para empresas, indústrias e
//             instituições de pesquisa.
//           </p>
//           <div className="hero-ctas">
//             <button className="btn-primary" onClick={() => navigate("/login")}>
//               Solicitar Consultoria
//               <ChevronRight size={20} />
//             </button>

//             <button
//               className="btn-secondary"
//               onClick={() =>
//                 document
//                   .getElementById("servicos")
//                   ?.scrollIntoView({ behavior: "smooth" })
//               }
//             >
//               Conheça Nossas Soluções
//             </button>
//           </div>
//         </div>
//         <div className="hero-image">
//           <div className="image-decoration"></div>
//           <img
//             src="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fcidadeecia.com.br%2Fwp-content%2Fuploads%2F2023%2F08%2Floja-de-tintas.jpeg&f=1&nofb=1&ipt=05c947fbab335b9a5346710e3d1a98acdbe8dfd1a840353f9115c447a94fbdb5"
//             alt="Soluções em Nanotecnologia"
//           />
//         </div>
//       </main>

//       <section className="stats-section">
//         <div className="stats-container">
//           <div className="stat-item">
//             <div className="stat-icon">
//               <Microscope size={32} />
//             </div>
//             <h3>Pesquisa Científica</h3>
//             <p>Metodologias rigorosas e foco em resultados aplicáveis</p>
//           </div>
//           <div className="stat-item">
//             <div className="stat-icon">
//               <Lightbulb size={32} />
//             </div>
//             <h3>Desenvolvimento de Produtos</h3>
//             <p>Formulações inovadoras e personalizadas</p>
//           </div>
//           <div className="stat-item">
//             <div className="stat-icon">
//               <BookOpen size={32} />
//             </div>
//             <h3>Consultoria Especializada</h3>
//             <p>Suporte técnico e científico completo</p>
//           </div>
//           <div className="stat-item">
//             <div className="stat-icon">
//               <Leaf size={32} />
//             </div>
//             <h3>Sustentabilidade</h3>
//             <p>Soluções ecoeficientes e responsáveis</p>
//           </div>
//         </div>
//       </section>

//       <section className="about-section">
//         <div className="about-content">
//           <h2>Quem Somos</h2>
//           <p>
//             A CENanoInk é uma empresa cearense dedicada ao desenvolvimento de
//             soluções tecnológicas baseadas em nanotecnologia. Atuamos na criação
//             de produtos inovadores, consultorias especializadas e projetos de
//             pesquisa científica e aplicada. Nosso propósito é transformar
//             desafios em oportunidades, oferecendo tecnologias capazes de elevar
//             a performance, a eficiência e a sustentabilidade de processos e
//             produtos.
//           </p>
//           <p>
//             Unimos conhecimento científico, criatividade e visão estratégica
//             para entregar soluções que agregam valor real para empresas,
//             indústrias e instituições de pesquisa.
//           </p>
//         </div>
//       </section>

//       <section className="mission-vision-section">
//         <div className="mission-vision-grid">
//           <div className="mission-card">
//             <h3>📌 Nossa Missão</h3>
//             <p>
//               Agregar valor, funcionalidade e sustentabilidade aos produtos e
//               processos de nossos clientes, por meio do desenvolvimento de
//               soluções inovadoras que impulsionem a competitividade, a
//               eficiência e o compromisso com a responsabilidade socioambiental.
//             </p>
//           </div>

//           <div className="vision-card">
//             <h3>📌 Nossa Visão</h3>
//             <p>
//               Construir um portfólio sólido e diversificado de tecnologias
//               inovadoras que transformem produtos, promovendo um futuro mais
//               eficaz, acessível e sustentável para empresas no Brasil e no mundo
//               — impulsionando sua competitividade por meio da inovação, da
//               eficácia e da redução de custos.
//             </p>
//           </div>
//         </div>
//       </section>

//       <section className="values-section">
//         <div className="values-content">
//           <h2>📌 Nossos Valores</h2>
//           <div className="values-grid">
//             <div className="value-card">
//               <h4>🤝 Ética</h4>
//               <p>
//                 Integridade e responsabilidade em todas as decisões, parcerias e
//                 entregas.
//               </p>
//             </div>
//             <div className="value-card">
//               <h4>💚 Respeito</h4>
//               <p>
//                 Valorização de pessoas, ideias, culturas e do meio ambiente.
//               </p>
//             </div>
//             <div className="value-card">
//               <h4>✅ Comprometimento</h4>
//               <p>
//                 Projetos conduzidos com seriedade, excelência e foco em
//                 resultados.
//               </p>
//             </div>
//             <div className="value-card">
//               <h4>🎨 Criatividade</h4>
//               <p>Estímulo à experimentação e à busca por soluções originais.</p>
//             </div>
//             <div className="value-card">
//               <h4>🌍 Inclusão</h4>
//               <p>
//                 Ambiente diverso, plural e colaborativo que acolhe e impulsiona
//                 talentos.
//               </p>
//             </div>
//             <div className="value-card">
//               <h4>⚡ Inovação</h4>
//               <p>
//                 Investimento contínuo em conhecimento e tecnologia de ponta.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="services-section" id="servicos">
//         <div className="services-header">
//           <h2>-Exemplo de serviços com carrosel-</h2>
//           <p>Soluções completas baseadas em nanotecnologia para sua empresa</p>
//         </div>
//         <PopularServicesCarousel />
//       </section>

//       <section className="capabilities-section">
//         <div className="capabilities-content">
//           <h2>Nossas Competências Tecnológicas</h2>
//           <div className="capabilities-grid">
//             <div className="capability-item">
//               <Microscope className="capability-icon" size={32} />
//               <h4>Engenharia e Modificação de Superfícies</h4>
//             </div>
//             <div className="capability-item">
//               <Zap className="capability-icon" size={32} />
//               <h4>Síntese de Nanopartículas Metálicas e Não Metálicas</h4>
//             </div>
//             <div className="capability-item">
//               <TrendingUp className="capability-icon" size={32} />
//               <h4>Exfoliação e Purificação de Grafite e Grafeno</h4>
//             </div>
//             <div className="capability-item">
//               <Shield className="capability-icon" size={32} />
//               <h4>Formulações com Propriedades Avançadas</h4>
//             </div>
//             <div className="capability-item">
//               <Leaf className="capability-icon" size={32} />
//               <h4>Sustentabilidade Aplicada</h4>
//             </div>
//             <div className="capability-item">
//               <Award className="capability-icon" size={32} />
//               <h4>Soluções para Alta Performance</h4>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="applications-section">
//         <div className="applications-content">
//           <h2>📌 Áreas de Aplicação</h2>
//           <div className="applications-grid">
//             <div className="application-card">
//               <div className="application-number">01</div>
//               <h3>Indústria Química</h3>
//             </div>
//             <div className="application-card">
//               <div className="application-number">02</div>
//               <h3>Agronegócio</h3>
//             </div>
//             <div className="application-card">
//               <div className="application-number">03</div>
//               <h3>Materiais Avançados</h3>
//             </div>
//             <div className="application-card">
//               <div className="application-number">04</div>
//               <h3>Revestimentos e Tintas</h3>
//             </div>
//             <div className="application-card">
//               <div className="application-number">05</div>
//               <h3>Saneamento e Meio Ambiente</h3>
//             </div>
//             <div className="application-card">
//               <div className="application-number">06</div>
//               <h3>Energia</h3>
//             </div>
//             <div className="application-card">
//               <div className="application-number">07</div>
//               <h3>Produtos de Alto Desempenho</h3>
//             </div>
//             <div className="application-card">
//               <div className="application-number">08</div>
//               <h3>Parcerias Acadêmicas</h3>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="diferentials-section">
//         <div className="diferentials-content">
//           <h2>📌 Nossos Diferenciais</h2>
//           <div className="diferentials-grid">
//             <div className="diferential-card">
//               <h3>Forte Base Científica</h3>
//               <p>Aliada à aplicação prática e resultados reais</p>
//             </div>
//             <div className="diferential-card">
//               <h3>Desenvolvimento Personalizado</h3>
//               <p>Soluções conforme a necessidade específica do cliente</p>
//             </div>
//             <div className="diferential-card">
//               <h3>Expertise Avançada</h3>
//               <p>Conhecimento profundo em materiais avançados</p>
//             </div>
//             <div className="diferential-card">
//               <h3>Atuação Responsável</h3>
//               <p>Ética e foco em impacto positivo</p>
//             </div>
//             <div className="diferential-card">
//               <h3>Parcerias Estratégicas</h3>
//               <p>Colaboração com universidades e centros de pesquisa</p>
//             </div>
//             <div className="diferential-card">
//               <h3>Metodologia Rigorosa</h3>
//               <p>Processos estruturados com foco em qualidade</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="cta-section">
//         <div className="cta-content">
//           <h2>Transforme Seu Projeto com Nanotecnologia</h2>
//           <p>
//             Descubra como as soluções inovadoras da CENanoInk podem elevar a
//             performance e eficiência de sua empresa
//           </p>
//           <button className="btn-primary" onClick={() => navigate("/login")}>
//             Solicitar Consultoria
//             <ChevronRight size={20} />
//           </button>
//         </div>
//       </section>

//       <section id="Fale conosco" className="contact-section">
//         <Contato />
//       </section>

//       <Footer />
//     </div>
//   );
// }

// export default Home;

import Navbar from "./Navbar.jsx";
import Contato from "./contato.jsx";
import Footer from "./Footer.jsx";
import PopularServicesCarousel from "./PopularServicesCarousel";
import {
  Sparkles,
  Shield,
  Leaf,
  Microscope,
  Zap,
  Award,
  ChevronRight,
  BookOpen,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-wrapper">
      <Navbar />

      <main className="hero-section" id="Início">
        <div className="hero-text">
          <div className="badge-innovation">
            <Sparkles size={16} />
            <span>[Área principal de atuação da empresa]</span>
          </div>

          <h1>[NOME DA EMPRESA] — Soluções Inovadoras para o Seu Negócio</h1>

          <h2>[Frase de impacto resumindo a proposta de valor]</h2>

          <p className="hero-description">
            [Breve descrição institucional da empresa. Utilize este espaço para
            apresentar quem vocês são, o que fazem e qual problema resolvem para
            seus clientes. O texto deve ser claro, objetivo e orientado a
            valor.]
          </p>

          <div className="hero-ctas">
            <button className="btn-primary" onClick={() => navigate("/login")}>
              [Chamada principal de ação]
              <ChevronRight size={20} />
            </button>

            <button
              className="btn-secondary"
              onClick={() =>
                document
                  .getElementById("servicos")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              [Chamada secundária]
            </button>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-decoration"></div>
          <img
            src="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fcidadeecia.com.br%2Fwp-content%2Fuploads%2F2023%2F08%2Floja-de-tintas.jpeg&f=1&nofb=1"
            alt="[Imagem ilustrativa do negócio]"
          />
        </div>
      </main>

      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-icon">
              <Microscope size={32} />
            </div>
            <h3>[Competência 01]</h3>
            <p>[Descrição breve da competência]</p>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <Lightbulb size={32} />
            </div>
            <h3>[Competência 02]</h3>
            <p>[Descrição breve da competência]</p>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <BookOpen size={32} />
            </div>
            <h3>[Competência 03]</h3>
            <p>[Descrição breve da competência]</p>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <Leaf size={32} />
            </div>
            <h3>[Valor estratégico]</h3>
            <p>[Descrição breve]</p>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-content">
          <h2>Quem Somos</h2>
          <p>
            [Texto institucional descrevendo a empresa, seu propósito e sua
            atuação no mercado. Pode incluir tempo de mercado, perfil do time ou
            diferencial estratégico.]
          </p>
          <p>
            [Complemento reforçando visão de futuro, posicionamento ou impacto
            gerado para clientes e parceiros.]
          </p>
        </div>
      </section>

      <section className="mission-vision-section">
        <div className="mission-vision-grid">
          <div className="mission-card">
            <h3>📌 Nossa Missão</h3>
            <p>
              [Declaração de missão — por que a empresa existe e qual valor ela
              entrega.]
            </p>
          </div>

          <div className="vision-card">
            <h3>📌 Nossa Visão</h3>
            <p>
              [Declaração de visão — onde a empresa quer chegar e qual impacto
              deseja causar.]
            </p>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="values-content">
          <h2>📌 Nossos Valores</h2>
          <div className="values-grid">
            <div className="value-card">
              <h4>[Valor 01]</h4>
              <p>[Descrição do valor]</p>
            </div>
            <div className="value-card">
              <h4>[Valor 02]</h4>
              <p>[Descrição do valor]</p>
            </div>
            <div className="value-card">
              <h4>[Valor 03]</h4>
              <p>[Descrição do valor]</p>
            </div>
            <div className="value-card">
              <h4>[Valor 04]</h4>
              <p>[Descrição do valor]</p>
            </div>
            <div className="value-card">
              <h4>[Valor 05]</h4>
              <p>[Descrição do valor]</p>
            </div>
            <div className="value-card">
              <h4>[Valor 06]</h4>
              <p>[Descrição do valor]</p>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section" id="servicos">
        <div className="services-header">
          <h2>[Título da seção de serviços]</h2>
          <p>[Descrição geral dos serviços oferecidos]</p>
        </div>
        <PopularServicesCarousel />
      </section>

      <section className="capabilities-section">
        <div className="capabilities-content">
          <h2>Nossas Competências</h2>
          <div className="capabilities-grid">
            <div className="capability-item">
              <Microscope size={32} />
              <h4>[Competência técnica]</h4>
            </div>
            <div className="capability-item">
              <Zap size={32} />
              <h4>[Competência técnica]</h4>
            </div>
            <div className="capability-item">
              <TrendingUp size={32} />
              <h4>[Competência técnica]</h4>
            </div>
            <div className="capability-item">
              <Shield size={32} />
              <h4>[Competência técnica]</h4>
            </div>
            <div className="capability-item">
              <Leaf size={32} />
              <h4>[Competência técnica]</h4>
            </div>
            <div className="capability-item">
              <Award size={32} />
              <h4>[Competência técnica]</h4>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>[Chamada final de impacto]</h2>
          <p>
            [Texto incentivando o usuário a entrar em contato ou iniciar uma
            conversa.]
          </p>
          <button className="btn-primary" onClick={() => navigate("/login")}>
            [Chamada para ação]
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      <section id="Fale conosco" className="contact-section">
        <Contato />
      </section>

      <Footer />
    </div>
  );
}

export default Home;
