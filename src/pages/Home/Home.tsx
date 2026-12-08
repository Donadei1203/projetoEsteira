import {
  Cpu,
  BookOpen,
  CircuitBoard,
  Factory,
  Activity,
  ArrowUpRight,
  Wifi,
  ScanLine,
  Network,
} from "lucide-react";

import type { LucideIcon } from 'lucide-react';

import "./Home.css";
import type { PageId } from "../../components/Sidebar/Sidebar";

interface HomeProps {
  onNavigate: (page: PageId) => void;
}

interface Module {
  label: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  page: PageId;
}

const modules: Module[] = [
  {
    title: "Aprenda",
    description: "Explore os conceitos de eletrônica, IoT e automação.",
    icon: BookOpen,
    color: "blue",
    label: "CONTEÚDO DIDÁTICO",
    page: "learn",
  },
  {
    title: "Monte seu circuito",
    description: "Construa circuitos utilizando componentes eletrônicos.",
    icon: CircuitBoard,
    color: "green",
    label: "EDITOR 2D",
    page: "editor",
  },
  {
    title: "Simule",
    description: "Acompanhe o processo de identificação dos produtos.",
    icon: Factory,
    color: "orange",
    label: "SIMULAÇÃO INDUSTRIAL",
    page: "simulator",
  },
  {
    title: "Monitoramento",
    description: "Visualize informações e dados do dispositivo.",
    icon: Activity,
    color: "purple",
    label: "PAINEL IOT",
    page: "monitoring",
  },
];


export function Home({ onNavigate }: HomeProps) {
  return (
    <div className="home-page">
      <section className="welcome-banner">
        <div className="welcome-content">
          <span className="eyebrow">PLATAFORMA DIDÁTICA · SENAI</span>

          <h2>
            Bem-vindo ao <span>ESP32 LAB</span>
          </h2>

          <p>
            Aprenda, experimente e descubra como a eletrônica, a Internet das
            Coisas e a automação industrial trabalham juntas.
          </p>

          <div className="welcome-tags">
            <span>
              <Cpu size={14} /> ESP32-CAM
            </span>
            <span>
              <Wifi size={14} /> IoT
            </span>
            <span>
              <Network size={14} /> MQTT
            </span>
          </div>
        </div>

        <div className="welcome-illustration">
          <div className="illustration-circle">
            <Cpu size={76} strokeWidth={1} />
            <span className="illustration-signal signal-one" />
            <span className="illustration-signal signal-two" />
          </div>
          <span className="illustration-caption">INDUSTRY 4.0</span>
        </div>
      </section>

      <section className="overview-section">
        <div className="section-heading">
          <div>
            <h3>Visão geral</h3>
            <p>Conheça os principais elementos do projeto.</p>
          </div>
        </div>

        <div className="overview-grid">
          <div className="overview-card">
            <div className="overview-icon blue">
              <Cpu size={20} />
            </div>
            <div>
              <span>DISPOSITIVO PRINCIPAL</span>
              <strong>ESP32-CAM</strong>
              <small>AI-Thinker + OV2640</small>
            </div>
          </div>

          <div className="overview-card">
            <div className="overview-icon green">
              <ScanLine size={20} />
            </div>
            <div>
              <span>IDENTIFICAÇÃO</span>
              <strong>QR Code</strong>
              <small>Leitura de produtos</small>
            </div>
          </div>

          <div className="overview-card">
            <div className="overview-icon purple">
              <Network size={20} />
            </div>
            <div>
              <span>COMUNICAÇÃO</span>
              <strong>Wi-Fi / MQTT</strong>
              <small>Transmissão de dados</small>
            </div>
          </div>
        </div>
      </section>

      <section className="modules-section">
        <div className="section-heading">
          <div>
            <h3>Explore a plataforma</h3>
            <p>Selecione um módulo para começar sua experiência.</p>
          </div>
          <span className="module-count">04 MÓDULOS</span>
        </div>

        <div className="modules-grid">
          {modules.map((module) => {
            const Icon = module.icon;

            return (
              <article
                className="module-card"
                key={module.title}
                onClick={() => onNavigate(module.page)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onNavigate(module.page);
                  }
                }}
              >
                <div className={`module-icon ${module.color}`}>
                  <Icon size={23} />
                </div>

                <span className="module-label">{module.label}</span>

                <h4>{module.title}</h4>
                <p>{module.description}</p>

                <div className="module-action">
                  <span>Explorar módulo</span>
                  <ArrowUpRight size={17} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <footer className="home-footer">
        <span>ESP32 LAB · Plataforma de aprendizagem industrial</span>
        <span>Desenvolvido para fins educacionais</span>
      </footer>
    </div>
  );
}
