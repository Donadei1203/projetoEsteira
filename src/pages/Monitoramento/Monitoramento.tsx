import { Activity, Clock3, Cloud, Cpu, Database, PackageCheck, Radio, ScanLine } from 'lucide-react';

import { useTrackingStore } from '../../features/automacao/trackingStore';
import './Monitoramento.css';

export function Monitoramento() {
  const { events, conveyorRunning } = useTrackingStore();
  const latestEvent = events[0];

  return (
    <div className="monitoring-page">
      <section className="monitoring-intro">
        <div>
          <span className="monitoring-eyebrow">PAINEL IOT · DADOS LOCAIS SIMULADOS</span>
          <h2>Monitoramento de rastreabilidade</h2>
          <p>Eventos gerados pela simulação da esteira. Nenhuma conexão real com a WEGnology está ativa.</p>
        </div>
        <div className={`iot-status ${conveyorRunning ? 'active' : ''}`}><Radio size={15} /> {conveyorRunning ? 'Simulação transmitindo' : 'Simulação em espera'}</div>
      </section>

      <section className="metrics-grid">
        <article><PackageCheck size={21} /><div><span>PRODUTOS PROCESSADOS</span><strong>{events.length}</strong></div></article>
        <article><ScanLine size={21} /><div><span>LEITURAS VÁLIDAS</span><strong>{events.length}</strong></div></article>
        <article><Activity size={21} /><div><span>ESTADO DA ESTEIRA</span><strong>{conveyorRunning ? 'Em operação' : 'Pausada'}</strong></div></article>
        <article><Cpu size={21} /><div><span>ESTAÇÃO DE LEITURA</span><strong>{latestEvent ? 'Última leitura OK' : 'Aguardando produto'}</strong></div></article>
      </section>

      <section className="monitoring-layout">
        <article className="event-history">
          <div className="panel-title"><div><h3>Histórico de eventos</h3><p>Registros gerados durante a simulação atual.</p></div><span>{events.length} eventos</span></div>
          {events.length === 0 ? (
            <div className="monitoring-empty"><Clock3 size={25} /><p>Inicie a simulação para registrar leituras de QR Code.</p></div>
          ) : (
            <div className="event-list">
              {events.map((event) => <div className="event-row" key={event.id}><div className="event-icon"><ScanLine size={16} /></div><div><strong>{event.productId}</strong><span>QR Code identificado com sucesso</span></div><time>{event.timestamp}</time><em>{event.status}</em></div>)}
            </div>
          )}
        </article>

        <aside className="payload-panel">
          <div className="panel-title"><div><h3>Mensagem MQTT</h3><p>Formato que seria enviado à WEGnology.</p></div><Cloud size={19} /></div>
          <pre>{JSON.stringify({ data: { qr_payload: latestEvent?.payload ?? 'AGUARDANDO_LEITURA' } }, null, 2)}</pre>
          <div className="payload-note"><Database size={16} /><span>Canal conceitual: estado do dispositivo · atributo <code>qr_payload</code></span></div>
        </aside>
      </section>
    </div>
  );
}
