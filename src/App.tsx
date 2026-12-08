import { useState } from "react";

import { Editor } from './pages/Editor/Editor';
import { Aprenda } from "./pages/Aprenda/Aprenda";
import { Sidebar, type PageId } from "./components/Sidebar/Sidebar";
import { Header } from "./components/Header/Header";
import { Home } from "./pages/Home/Home";
import { Simulador } from './pages/Simulador/Simulador';
import { Monitoramento } from './pages/Monitoramento/Monitoramento';

import "./App.css";

const pageInformation: Record<PageId, { title: string; description: string }> =
  {
    home: {
      title: "Início",
      description: "Visão geral da plataforma de aprendizagem.",
    },
    learn: {
      title: "Aprenda",
      description: "Explore os conceitos e tecnologias do projeto.",
    },
    editor: {
      title: "Monte seu circuito",
      description: "Desenvolva suas próprias montagens eletrônicas.",
    },
    simulator: {
      title: "Simulador industrial",
      description: "Acompanhe o processo de identificação de produtos.",
    },
    monitoring: {
      title: "Monitoramento",
      description: "Acompanhe os dados do dispositivo ESP32-CAM.",
    },
  };

function App() {
  const [activePage, setActivePage] = useState<PageId>("home");

  const currentPage = pageInformation[activePage];

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main className="main-content">
        <Header
          title={currentPage.title}
          description={currentPage.description}
        />

        {activePage === "home" && <Home onNavigate={setActivePage} />}
        {activePage === "learn" && <Aprenda />}
        {activePage === 'editor' && <Editor />}
        {activePage === 'simulator' && <Simulador />}
        {activePage === 'monitoring' && <Monitoramento />}

        {activePage !== 'home' && activePage !== 'learn' && activePage !== 'editor' && activePage !== 'simulator' && activePage !== 'monitoring' && (
          <div className="placeholder-page">
            <h2>{currentPage.title}</h2>
            <p>Este módulo será desenvolvido em nossa próxima etapa.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
