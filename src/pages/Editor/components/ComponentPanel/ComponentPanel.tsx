
import {
  Cpu,
  Lightbulb,
  CircleDot,
  ToggleLeft,
  Radio,
  Plus,
  Grid3X3,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';
import type { ComponentKind } from '../../types/circuit';

import './ComponentPanel.css';

interface ComponentItem {
  kind: ComponentKind;
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

interface ComponentPanelProps {
  onAdd: (kind: ComponentKind) => void;
}

const components: ComponentItem[] = [
  {
    kind: 'breadboard',
    name: 'Protoboard',
    description: 'Matriz de contatos com 830 pontos',
    icon: Grid3X3,
    color: 'blue',
  },
  {
    kind: 'esp32cam',
    name: 'ESP32-CAM',
    description: 'Placa AI-Thinker com câmera OV2640',
    icon: Cpu,
    color: 'blue',
  },
  {
    kind: 'led',
    name: 'LED',
    description: 'Diodo emissor de luz',
    icon: Lightbulb,
    color: 'green',
  },
  {
    kind: 'resistor',
    name: 'Resistor',
    description: 'Resistência elétrica',
    icon: CircleDot,
    color: 'orange',
  },
  {
    kind: 'button',
    name: 'Botão',
    description: 'Chave tátil de pressão',
    icon: ToggleLeft,
    color: 'purple',
  },
  {
    kind: 'relay',
    name: 'Módulo relé',
    description: 'Interface didática para acionamentos',
    icon: Radio,
    color: 'purple',
  },
];

export function ComponentPanel({ onAdd }: ComponentPanelProps) {
  return (
    <aside className="component-panel">
      <div className="component-panel-heading">
        <span className="panel-eyebrow">BIBLIOTECA</span>
        <h3>Componentes</h3>
        <p>Adicione elementos à sua montagem.</p>
      </div>

      <div className="component-list">
        {components.map((component) => {
          const Icon = component.icon;

          return (
            <article className="component-item" key={component.kind}>
              <div className={`component-icon ${component.color}`}>
                <Icon size={23} />
              </div>

              <div className="component-info">
                <strong>{component.name}</strong>
                <span>{component.description}</span>
              </div>

              <button
                className="component-add"
                onClick={() => onAdd(component.kind)}
                title={`Adicionar ${component.name}`}
                aria-label={`Adicionar ${component.name}`}
              >
                <Plus size={18} />
              </button>
            </article>
          );
        })}
      </div>

      <div className="component-panel-footer">
        <span>COMPONENTES DISPONÍVEIS</span>
        <strong>{components.length}</strong>
      </div>
    </aside>
  );
}
