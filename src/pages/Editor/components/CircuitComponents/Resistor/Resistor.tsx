
import './Resistor.css';

interface ResistorProps {
  label?: string;
  resistance?: string;
  nodeId?: string;
  onTerminalSelect?: (componentId: string, terminalId: string) => void;
  selectedTerminal?: string;
}

export function Resistor({
  label = 'Resistor',
  resistance = '220Ω',
  nodeId,
  onTerminalSelect,
  selectedTerminal,
}: ResistorProps) {
  const selectTerminal = (terminalId: string) => {
    if (nodeId) onTerminalSelect?.(nodeId, terminalId);
  };
  return (
    <div className="resistor-component">
      <div className="resistor-header">
        <strong>{label}</strong>
        <span>AXIAL</span>
      </div>

      <div className="resistor-body">
        <button type="button" className={`resistor-terminal nodrag ${selectedTerminal === 'left' ? 'terminal-selected' : ''}`} data-terminal="left" onClick={() => selectTerminal('left')} aria-label="Terminal esquerdo do resistor" />

        <div className="resistor-wire" />

        <div className="resistor-core">
          <span className="resistor-band band-one" />
          <span className="resistor-band band-two" />
          <span className="resistor-band band-three" />
          <span className="resistor-band band-four" />
        </div>

        <div className="resistor-wire" />

        <button type="button" className={`resistor-terminal nodrag ${selectedTerminal === 'right' ? 'terminal-selected' : ''}`} data-terminal="right" onClick={() => selectTerminal('right')} aria-label="Terminal direito do resistor" />
      </div>

      <div className="resistor-footer">
        <span>RESISTÊNCIA</span>
        <strong>{resistance}</strong>
      </div>
    </div>
  );
}
