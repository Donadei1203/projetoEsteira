import { useEffect, useRef, useState } from 'react';
import { Camera, CheckCircle2, CircleDotDashed, GitBranch, Package, Pause, Play, Radio, RotateCcw, ScanLine, Zap } from 'lucide-react';

import { useTrackingStore } from '../../features/automacao/trackingStore';
import './Simulador.css';

interface SimulatedProduct {
  id: string;
  position: number;
  identified: boolean;
  route: 'A' | 'B';
}

const initialProducts: SimulatedProduct[] = [
  { id: 'PRODUTO_001', position: 4, identified: false, route: 'A' },
  { id: 'PRODUTO_002', position: -28, identified: false, route: 'B' },
  { id: 'PRODUTO_003', position: -60, identified: false, route: 'A' },
];

export function Simulador() {
  const [products, setProducts] = useState(initialProducts);
  const { conveyorRunning, setConveyorRunning, recordRead, clearEvents } = useTrackingStore();
  const identifiedRef = useRef(new Set<string>());
  const productsRef = useRef(initialProducts);

  useEffect(() => {
    if (!conveyorRunning) return;

    const interval = window.setInterval(() => {
      const reads: string[] = [];

      const nextProducts = productsRef.current.map((product) => {
        const completedCycle = product.position > 112;
        if (completedCycle) identifiedRef.current.delete(product.id);

        const nextPosition = completedCycle ? -22 : product.position + 0.7;
        const reachedReader = nextPosition >= 45 && nextPosition < 46 && !identifiedRef.current.has(product.id);

        if (reachedReader) {
          identifiedRef.current.add(product.id);
          reads.push(product.id);
        }

        return {
          ...product,
          position: nextPosition,
          identified: completedCycle ? false : identifiedRef.current.has(product.id),
        };
      });

      productsRef.current = nextProducts;
      setProducts(nextProducts);
      reads.forEach(recordRead);
    }, 80);

    return () => window.clearInterval(interval);
  }, [conveyorRunning, recordRead]);

  function restartSimulation() {
    setConveyorRunning(false);
    identifiedRef.current = new Set();
    productsRef.current = initialProducts;
    setProducts(initialProducts);
    clearEvents();
  }

  const latestRead = products.find((product) => product.identified);
  const productAtReader = products.find((product) => product.position >= 42 && product.position <= 57);
  const productAtActuator = products.find((product) => product.position >= 66 && product.position <= 80);
  const currentProduct = productAtActuator ?? productAtReader ?? latestRead;
  const processStage = productAtActuator
    ? `Atuador pneumático direcionando para a calha ${productAtActuator.route}`
    : productAtReader
      ? 'ESP32-CAM capturando e decodificando o QR Code'
      : latestRead
        ? `Produto identificado: encaminhamento para a calha ${latestRead.route}`
        : 'Aguardando produto na estação de leitura';

  return (
    <div className="simulator-page">
      <section className="simulator-intro">
        <div>
          <span className="simulator-eyebrow">SIMULAÇÃO DIDÁTICA LOCAL</span>
          <h2>Mesa separadora industrial</h2>
          <p>Acompanhe o ciclo completo: transporte, leitura, decisão de rota, acionamento pneumático e triagem.</p>
        </div>
        <div className={`simulator-status ${conveyorRunning ? 'running' : ''}`}>
          <span /> {conveyorRunning ? 'Esteira em operação' : 'Esteira pausada'}
        </div>
      </section>

      <section className="simulator-board" aria-label="Simulação da esteira transportadora">
        <div className="station-label input">ENTRADA</div>
        <div className="station-label reader"><Camera size={15} /> ESTAÇÃO ESP32-CAM</div>
        <div className="station-label relay"><Zap size={14} /> RELÉ DE COMANDO</div>
        <div className="station-label output">TRIAGEM PNEUMÁTICA</div>
        <div className="camera-arm"><Camera size={32} /></div>
        <div className="reader-beam" />
        <div className={`relay-module ${productAtReader ? 'active' : ''}`}><Radio size={20} /><span>{productAtReader ? 'Sinal de leitura' : 'Aguardando sinal'}</span></div>
        <div className={`pneumatic-actuator ${productAtActuator ? 'active' : ''}`}>
          <div className="piston" />
          <div><strong>ATUADOR</strong><span>{productAtActuator ? `Desvio para calha ${productAtActuator.route}` : 'Em repouso'}</span></div>
        </div>
        <div className="conveyor">
          <div className="conveyor-belt" />
          {products.map((product) => (
            <div
              className={`simulated-product ${product.identified ? 'identified' : ''} ${product.position >= 72 ? `diverted route-${product.route.toLowerCase()}` : ''}`}
              key={product.id}
              style={{ left: `${product.position}%` }}
            >
              <Package size={20} />
              <span>{product.id.replace('PRODUTO_', '#')}</span>
              {product.identified && <CheckCircle2 size={15} />}
            </div>
          ))}
        </div>
        <div className="sorting-lanes"><span className="lane-a"><GitBranch size={13} /> Calha A · aprovados</span><span className="lane-b"><GitBranch size={13} /> Calha B · alternativa</span></div>
      </section>

      <section className="process-flow" aria-label="Etapas da simulação">
        <div className="flow-step active"><Package size={18} /><span>1. Entrada</span><small>Produto na esteira</small></div>
        <div className={`flow-step ${productAtReader || latestRead ? 'active' : ''}`}><Camera size={18} /><span>2. Leitura</span><small>ESP32-CAM + QR Code</small></div>
        <div className={`flow-step ${productAtReader || productAtActuator ? 'active' : ''}`}><Radio size={18} /><span>3. Decisão</span><small>JSON e relé</small></div>
        <div className={`flow-step ${productAtActuator ? 'active' : ''}`}><CircleDotDashed size={18} /><span>4. Triagem</span><small>Atuador e calha</small></div>
      </section>

      <section className="simulation-controls">
        <div className="control-info"><ScanLine size={21} /><div><strong>{processStage}</strong><span>Leitura, relé e atuador são representações didáticas locais; não há acionamento físico.</span></div></div>
        <div className="control-buttons">
          <button className="secondary-control" onClick={restartSimulation}><RotateCcw size={16} /> Reiniciar</button>
          <button className="primary-control" onClick={() => setConveyorRunning(!conveyorRunning)}>
            {conveyorRunning ? <Pause size={16} /> : <Play size={16} />} {conveyorRunning ? 'Pausar' : 'Iniciar'}
          </button>
        </div>
      </section>

      <section className="read-feedback">
        <div><span>ÚLTIMA LEITURA</span><strong>{latestRead?.id ?? 'Aguardando produto'}</strong></div>
        <div><span>DECISÃO DE TRIAGEM</span><strong>{currentProduct ? `Encaminhar para calha ${currentProduct.route}` : 'Aguardando identificação'}</strong></div>
        <div><span>MENSAGEM JSON</span><code>{latestRead ? `{"data":{"qr_payload":"${latestRead.id}"}}` : '{"data":{"qr_payload":"..."}}'}</code></div>
      </section>
    </div>
  );
}
