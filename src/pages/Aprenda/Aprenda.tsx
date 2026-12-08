
import { useState } from 'react';

import {
  Cpu,
  ScanLine,
  Wifi,
  Network,
  Cloud,
  ChevronRight,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';

import './Aprenda.css';

const lessons = [
  {
    id: 'intro',
    title: 'Introdução ao projeto',
    subtitle: 'Conhecendo a rastreabilidade industrial',
    icon: BookOpen,
    duration: '5 min',
  },
  {
    id: 'esp32',
    title: 'ESP32-CAM e OV2640',
    subtitle: 'Hardware e captura de imagens',
    icon: Cpu,
    duration: '8 min',
  },
  {
    id: 'qr',
    title: 'Leitura de QR Code',
    subtitle: 'Identificação automatizada de produtos',
    icon: ScanLine,
    duration: '6 min',
  },
  {
    id: 'wifi',
    title: 'Wi-Fi e MQTT',
    subtitle: 'Comunicação entre dispositivo e nuvem',
    icon: Wifi,
    duration: '8 min',
  },
  {
    id: 'json',
    title: 'Estrutura JSON',
    subtitle: 'Organização das informações transmitidas',
    icon: Network,
    duration: '5 min',
  },
  {
    id: 'wegnology',
    title: 'WEGnology',
    subtitle: 'Monitoramento e gerenciamento dos dados',
    icon: Cloud,
    duration: '7 min',
  },
];

const content: Record<string, {
  heading: string;
  introduction: string;
  sections: { title: string; text: string }[];
  highlight: string;
}> = {
  intro: {
    heading: 'Introdução ao projeto',
    introduction:
      'O projeto propõe um sistema de rastreabilidade industrial de baixo custo, utilizando identificação por QR Code e comunicação IoT.',
    sections: [
      {
        title: 'O que é rastreabilidade?',
        text: 'É a capacidade de identificar e acompanhar produtos durante um processo produtivo, registrando informações relacionadas a cada identificação.',
      },
      {
        title: 'Como funciona o projeto?',
        text: 'A ESP32-CAM realiza a leitura do QR Code presente no produto. O identificador é organizado em JSON e enviado por Wi-Fi utilizando MQTT para a plataforma WEGnology.',
      },
      {
        title: 'Objetivo industrial',
        text: 'Permitir a identificação automatizada de produtos, o registro das leituras e o acompanhamento remoto das informações.',
      },
    ],
    highlight:
      'O projeto integra hardware, firmware, comunicação IoT e monitoramento em uma única solução.',
  },
  esp32: {
    heading: 'ESP32-CAM e OV2640',
    introduction:
      'A ESP32-CAM AI-Thinker é a unidade principal do projeto. Ela reúne processamento, conectividade Wi-Fi e captura de imagens.',
    sections: [
      {
        title: 'ESP32-CAM',
        text: 'É o módulo responsável pelo processamento das informações, conexão com a rede sem fio e execução das rotinas de leitura.',
      },
      {
        title: 'Câmera OV2640',
        text: 'É o sensor de imagem utilizado para capturar os quadros que serão analisados na identificação dos QR Codes. A especificação destacada no projeto é de até 2 megapixels.',
      },
      {
        title: 'Firmware',
        text: 'O firmware foi desenvolvido em C++, utilizando o ecossistema Arduino e bibliotecas específicas para câmera, conectividade e leitura de QR Code.',
      },
    ],
    highlight:
      'A leitura e decodificação do QR Code ocorrem localmente no próprio microcontrolador.',
  },
  qr: {
    heading: 'Leitura de QR Code',
    introduction:
      'O QR Code contém informações de identificação associadas ao produto. A câmera OV2640 captura sua imagem para que o microcontrolador realize a decodificação.',
    sections: [
      {
        title: 'Captura da imagem',
        text: 'A câmera OV2640 captura os quadros utilizados no processo de identificação.',
      },
      {
        title: 'Decodificação',
        text: 'A ESP32-CAM interpreta o código e extrai seu conteúdo textual.',
      },
      {
        title: 'Identificação',
        text: 'O conteúdo reconhecido pode representar um identificador, como PRODUTO_001, que será transmitido para monitoramento.',
      },
    ],
    highlight:
      'O processamento da leitura acontece na ESP32-CAM, antes do envio dos dados à nuvem.',
  },
  wifi: {
    heading: 'Wi-Fi e MQTT',
    introduction:
      'Após reconhecer um QR Code, o dispositivo utiliza a conexão Wi-Fi para transmitir as informações por meio do protocolo MQTT.',
    sections: [
      {
        title: 'Wi-Fi',
        text: 'Permite que a ESP32-CAM se conecte à infraestrutura de rede e alcance o serviço de comunicação.',
      },
      {
        title: 'MQTT',
        text: 'É um protocolo leve baseado no modelo publicação e assinatura (publish/subscribe), utilizado para transportar as informações do dispositivo.',
      },
      {
        title: 'Publicação',
        text: 'Após uma leitura válida, o conteúdo é inserido em uma mensagem JSON e publicado no tópico de estado do dispositivo na WEGnology.',
      },
    ],
    highlight:
      'A monografia descreve o dispositivo como Standalone, comunicando-se diretamente com o broker MQTT.',
  },
  json: {
    heading: 'Estrutura JSON',
    introduction:
      'JSON é o formato utilizado para organizar o conteúdo identificado antes de sua transmissão.',
    sections: [
      {
        title: 'Organização dos dados',
        text: 'A mensagem utiliza uma estrutura com o objeto data e o atributo qr_payload.',
      },
      {
        title: 'Atributo qr_payload',
        text: 'Na WEGnology, esse atributo dinâmico é configurado como String e recebe o conteúdo textual reconhecido pelo leitor.',
      },
    ],
    highlight:
      'Exemplo documentado: {"data":{"qr_payload":"PRODUTO_001"}}',
  },
  wegnology: {
    heading: 'WEGnology',
    introduction:
      'A WEGnology é a plataforma IoT utilizada no projeto para receber os dados transmitidos pela ESP32-CAM e disponibilizar recursos de monitoramento.',
    sections: [
      {
        title: 'Dispositivo Standalone',
        text: 'A ESP32-CAM possui conectividade Wi-Fi própria e pode se comunicar diretamente com o broker MQTT, sem gateway físico intermediário.',
      },
      {
        title: 'Estado do dispositivo',
        text: 'A mensagem recebida atualiza o atributo qr_payload, que armazena o conteúdo textual do QR Code identificado.',
      },
      {
        title: 'Monitoramento',
        text: 'Os dados podem alimentar dashboards e permitir o acompanhamento das identificações realizadas.',
      },
    ],
    highlight:
      'O fluxo validado na monografia contempla a leitura Standalone e o envio dos dados à WEGnology.',
  },
};

export function Aprenda() {
  const [activeLesson, setActiveLesson] = useState('intro');

  const selectedContent = content[activeLesson];

  const currentIndex = lessons.findIndex(
    (lesson) => lesson.id === activeLesson,
  );

  const Icon = lessons[currentIndex].icon;

  function navigateLesson(direction: number) {
    const nextIndex = currentIndex + direction;

    if (nextIndex >= 0 && nextIndex < lessons.length) {
      setActiveLesson(lessons[nextIndex].id);
    }
  }

  return (
    <div className="learn-page">
      <div className="learn-intro">
        <div>
          <span className="learn-eyebrow">CENTRO DE APRENDIZAGEM</span>
          <h2>Aprenda sobre o projeto</h2>
          <p>
            Explore os conceitos e tecnologias que tornam possível
            a identificação inteligente de produtos.
          </p>
        </div>

        <div className="learn-progress">
          <BookOpen size={24} />
          <span>TRILHA DE APRENDIZAGEM</span>
          <strong>{currentIndex + 1} de {lessons.length}</strong>
        </div>
      </div>

      <div className="learn-layout">
        <aside className="lesson-sidebar">
          <span className="lesson-sidebar-title">CONTEÚDO DO CURSO</span>

          {lessons.map((lesson, index) => {
            const LessonIcon = lesson.icon;
            const active = lesson.id === activeLesson;

            return (
              <button
                key={lesson.id}
                className={`lesson-item ${active ? 'selected' : ''}`}
                onClick={() => setActiveLesson(lesson.id)}
              >
                <div className="lesson-number">
                  {index + 1}
                </div>

                <div className="lesson-icon">
                  <LessonIcon size={17} />
                </div>

                <div className="lesson-info">
                  <strong>{lesson.title}</strong>
                  <span>{lesson.duration} de leitura</span>
                </div>

                {active && <ChevronRight size={16} />}
              </button>
            );
          })}
        </aside>

        <main className="lesson-content">
          <div className="lesson-content-header">
            <span>LIÇÃO {String(currentIndex + 1).padStart(2, '0')}</span>
            <span>{lessons[currentIndex].duration} DE LEITURA</span>
          </div>

          <div className="lesson-main-icon">
            <Icon size={30} />
          </div>

          <h2>{selectedContent.heading}</h2>
          <p className="lesson-introduction">
            {selectedContent.introduction}
          </p>

          <div className="lesson-divider" />

          {selectedContent.sections.map((section, index) => (
            <section className="lesson-section" key={section.title}>
              <div className="lesson-section-number">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div>
                <h3>{section.title}</h3>
                <p>{section.text}</p>
              </div>
            </section>
          ))}

          <div className="lesson-highlight">
            <CheckCircle2 size={20} />
            <div>
              <strong>CONCEITO IMPORTANTE</strong>
              <p>{selectedContent.highlight}</p>
            </div>
          </div>

          <div className="lesson-navigation">
            <button
              onClick={() => navigateLesson(-1)}
              disabled={currentIndex === 0}
            >
              Aula anterior
            </button>

            <button
              className="next-lesson"
              onClick={() => navigateLesson(1)}
              disabled={currentIndex === lessons.length - 1}
            >
              Próxima aula <ChevronRight size={16} />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
