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

      <main className="hero-section" id="InÃ­cio">
        <div className="hero-text">
          <div className="badge-innovation">
            <Sparkles size={16} />
            <span>Pesquisa Aplicada em Nanomateriais</span>
          </div>
          <h1>CENANOINK - SoluÃ§Ãµes Inovadoras em Nanotecnologia</h1>
          <h2>
            Da pesquisa ao produto: soluÃ§Ãµes nanotecnolÃ³gicas sob medida.
          </h2>
          <p className="hero-description">
            A CENanoInk Ã© uma empresa cearense especializada no desenvolvimento
            de soluÃ§Ãµes tecnolÃ³gicas baseadas em nanotecnologia. Unimos
            conhecimento cientÃ­fico, criatividade e visÃ£o estratÃ©gica para
            entregar soluÃ§Ãµes que agregam valor real para empresas,
            indÃºstrias e instituiÃ§Ãµes de pesquisa.
          </p>
          <div className="hero-ctas">
            <button className="btn-primary" onClick={() => navigate("/login")}>
              Solicitar Consultoria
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
              ConheÃ§a Nossas SoluÃ§Ãµes
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-decoration"></div>
          <img
            src="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fcidadeecia.com.br%2Fwp-content%2Fuploads%2F2023%2F08%2Floja-de-tintas.jpeg&f=1&nofb=1&ipt=05c947fbab335b9a5346710e3d1a98acdbe8dfd1a840353f9115c447a94fbdb5"
            alt="SoluÃ§Ãµes em Nanotecnologia"
          />
        </div>
      </main>

      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-icon">
              <Microscope size={32} />
            </div>
            <h3>Pesquisa CientÃ­fica</h3>
            <p>Metodologias rigorosas e foco em resultados aplicÃ¡veis</p>
          </div>
          <div className="stat-item">
            <div className="stat-icon">
              <Lightbulb size={32} />
            </div>
            <h3>Desenvolvimento de Produtos</h3>
            <p>FormulaÃ§Ãµes inovadoras e personalizadas</p>
          </div>
          <div className="stat-item">
            <div className="stat-icon">
              <BookOpen size={32} />
            </div>
            <h3>Consultoria Especializada</h3>
            <p>Suporte tÃ©cnico e cientÃ­fico completo</p>
          </div>
          <div className="stat-item">
            <div className="stat-icon">
              <Leaf size={32} />
            </div>
            <h3>Sustentabilidade</h3>
            <p>SoluÃ§Ãµes ecoeficientes e responsÃ¡veis</p>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-content">
          <h2>Quem Somos</h2>
          <p>
            A CENanoInk Ã© uma empresa cearense dedicada ao desenvolvimento de
            soluÃ§Ãµes tecnolÃ³gicas baseadas em nanotecnologia. Atuamos na
            criaÃ§Ã£o de produtos inovadores, consultorias especializadas e
            projetos de pesquisa cientÃ­fica e aplicada. Nosso propÃ³sito Ã©
            transformar desafios em oportunidades, oferecendo tecnologias
            capazes de elevar a performance, a eficiÃªncia e a sustentabilidade
            de processos e produtos.
          </p>
          <p>
            Unimos conhecimento cientÃ­fico, criatividade e visÃ£o estratÃ©gica
            para entregar soluÃ§Ãµes que agregam valor real para empresas,
            indÃºstrias e instituiÃ§Ãµes de pesquisa.
          </p>
        </div>
      </section>

      <section className="mission-vision-section">
        <div className="mission-vision-grid">
          <div className="mission-card">
            <h3>ðŸ“Œ Nossa MissÃ£o</h3>
            <p>
              Agregar valor, funcionalidade e sustentabilidade aos produtos e
              processos de nossos clientes, por meio do desenvolvimento de
              soluÃ§Ãµes inovadoras que impulsionem a competitividade, a
              eficiÃªncia e o compromisso com a responsabilidade socioambiental.
            </p>
          </div>

          <div className="vision-card">
            <h3>ðŸ“Œ Nossa VisÃ£o</h3>
            <p>
              Construir um portfÃ³lio sÃ³lido e diversificado de tecnologias
              inovadoras que transformem produtos, promovendo um futuro mais
              eficaz, acessÃ­vel e sustentÃ¡vel para empresas no Brasil e no
              mundo â€” impulsionando sua competitividade por meio da
              inovaÃ§Ã£o, da eficÃ¡cia e da reduÃ§Ã£o de custos.
            </p>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="values-content">
          <h2>ðŸ“Œ Nossos Valores</h2>
          <div className="values-grid">
            <div className="value-card">
              <h4>ðŸ¤ Ã‰tica</h4>
              <p>
                Integridade e responsabilidade em todas as decisÃµes, parcerias
                e entregas.
              </p>
            </div>
            <div className="value-card">
              <h4>ðŸ’š Respeito</h4>
              <p>
                ValorizaÃ§Ã£o de pessoas, ideias, culturas e do meio ambiente.
              </p>
            </div>
            <div className="value-card">
              <h4>âœ… Comprometimento</h4>
              <p>
                Projetos conduzidos com seriedade, excelÃªncia e foco em
                resultados.
              </p>
            </div>
            <div className="value-card">
              <h4>ðŸŽ¨ Criatividade</h4>
              <p>
                EstÃ­mulo Ã experimentaÃ§Ã£o e Ã busca por soluÃ§Ãµes originais.
              </p>
            </div>
            <div className="value-card">
              <h4>ðŸŒ InclusÃ£o</h4>
              <p>
                Ambiente diverso, plural e colaborativo que acolhe e impulsiona
                talentos.
              </p>
            </div>
            <div className="value-card">
              <h4>âš¡ InovaÃ§Ã£o</h4>
              <p>
                Investimento contÃ­nuo em conhecimento e tecnologia de ponta.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section" id="servicos">
        <div className="services-header">
          <h2>O que Fazemos - TrÃªs Pilares</h2>
          <p>
            SoluÃ§Ãµes completas baseadas em nanotecnologia para sua empresa
          </p>
        </div>
        <PopularServicesCarousel />
      </section>

      <section className="capabilities-section">
        <div className="capabilities-content">
          <h2>Nossas CompetÃªncias TecnolÃ³gicas</h2>
          <div className="capabilities-grid">
            <div className="capability-item">
              <Microscope className="capability-icon" size={32} />
              <h4>Engenharia e ModificaÃ§Ã£o de SuperfÃ­cies</h4>
            </div>
            <div className="capability-item">
              <Zap className="capability-icon" size={32} />
              <h4>SÃ­ntese de NanopartÃ­culas MetÃ¡licas e NÃ£o MetÃ¡licas</h4>
            </div>
            <div className="capability-item">
              <TrendingUp className="capability-icon" size={32} />
              <h4>ExfoliaÃ§Ã£o e PurificaÃ§Ã£o de Grafite e Grafeno</h4>
            </div>
            <div className="capability-item">
              <Shield className="capability-icon" size={32} />
              <h4>FormulaÃ§Ãµes com Propriedades AvanÃ§adas</h4>
            </div>
            <div className="capability-item">
              <Leaf className="capability-icon" size={32} />
              <h4>Sustentabilidade Aplicada</h4>
            </div>
            <div className="capability-item">
              <Award className="capability-icon" size={32} />
              <h4>SoluÃ§Ãµes para Alta Performance</h4>
            </div>
          </div>
        </div>
      </section>

      <section className="applications-section">
        <div className="applications-content">
          <h2>ðŸ“Œ Ãreas de AplicaÃ§Ã£o</h2>
          <div className="applications-grid">
            <div className="application-card">
              <div className="application-number">01</div>
              <h3>IndÃºstria QuÃ­mica</h3>
            </div>
            <div className="application-card">
              <div className="application-number">02</div>
              <h3>AgronegÃ³cio</h3>
            </div>
            <div className="application-card">
              <div className="application-number">03</div>
              <h3>Materiais AvanÃ§ados</h3>
            </div>
            <div className="application-card">
              <div className="application-number">04</div>
              <h3>Revestimentos e Tintas</h3>
            </div>
            <div className="application-card">
              <div className="application-number">05</div>
              <h3>Saneamento e Meio Ambiente</h3>
            </div>
            <div className="application-card">
              <div className="application-number">06</div>
              <h3>Energia</h3>
            </div>
            <div className="application-card">
              <div className="application-number">07</div>
              <h3>Produtos de Alto Desempenho</h3>
            </div>
            <div className="application-card">
              <div className="application-number">08</div>
              <h3>Parcerias AcadÃªmicas</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="diferentials-section">
        <div className="diferentials-content">
          <h2>ðŸ“Œ Nossos Diferenciais</h2>
          <div className="diferentials-grid">
            <div className="diferential-card">
              <h3>Forte Base CientÃ­fica</h3>
              <p>Aliada Ã aplicaÃ§Ã£o prÃ¡tica e resultados reais</p>
            </div>
            <div className="diferential-card">
              <h3>Desenvolvimento Personalizado</h3>
              <p>SoluÃ§Ãµes conforme a necessidade especÃ­fica do cliente</p>
            </div>
            <div className="diferential-card">
              <h3>Expertise AvanÃ§ada</h3>
              <p>Conhecimento profundo em materiais avanÃ§ados</p>
            </div>
            <div className="diferential-card">
              <h3>AtuaÃ§Ã£o ResponsÃ¡vel</h3>
              <p>Ã‰tica e foco em impacto positivo</p>
            </div>
            <div className="diferential-card">
              <h3>Parcerias EstratÃ©gicas</h3>
              <p>ColaboraÃ§Ã£o com universidades e centros de pesquisa</p>
            </div>
            <div className="diferential-card">
              <h3>Metodologia Rigorosa</h3>
              <p>Processos estruturados com foco em qualidade</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Transforme Seu Projeto com Nanotecnologia</h2>
          <p>
            Descubra como as soluÃ§Ãµes inovadoras da CENanoInk podem elevar a
            performance e eficiÃªncia de sua empresa
          </p>
          <button className="btn-primary" onClick={() => navigate("/login")}>
            Solicitar Consultoria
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
