import './Relay.css';

interface RelayProps {
  label?: string;
  nodeId?: string;
  onTerminalSelect?: (componentId: string, terminalId: string) => void;
  selectedTerminal?: string;
}

const terminals = ['VCC', 'GND', 'IN', 'COM', 'NO'];

export function Relay({ label = 'Módulo relé', nodeId, onTerminalSelect, selectedTerminal }: RelayProps) {
  const selectTerminal = (terminalId: string) => {
    if (nodeId) onTerminalSelect?.(nodeId, terminalId);
  };

  return (
    <div className="relay-component">
      <div className="relay-header"><strong>{label}</strong><span>5 V</span></div>
      <div className="relay-body"><div className="relay-coil">RELÉ</div><div className="relay-contact">NO<br />COM</div></div>
      <div className="relay-terminals">
        {terminals.map((terminal) => <button type="button" className={`nodrag ${selectedTerminal === terminal ? 'terminal-selected' : ''}`} key={terminal} data-terminal={terminal} onClick={() => selectTerminal(terminal)}>{terminal}</button>)}
      </div>
      <small>INTERFACE DE ACIONAMENTO</small>
    </div>
  );
}
