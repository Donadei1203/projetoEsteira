
import './LED.css';

interface LEDProps {
  label?: string;
  color?: 'red' | 'green' | 'blue' | 'yellow';
  nodeId?: string;
  onTerminalSelect?: (componentId: string, terminalId: string) => void;
  selectedTerminal?: string;
}

export function LED({
  label = 'LED',
  color = 'red',
  nodeId,
  onTerminalSelect,
  selectedTerminal,
}: LEDProps) {
  const selectTerminal = (terminalId: string) => {
    if (nodeId) onTerminalSelect?.(nodeId, terminalId);
  };
  return (
    <div className={`led-component led-${color}`}>
      <div className="led-header">
        <span>{label}</span>
        <span className="led-model">5MM</span>
      </div>

      <div className="led-body">
        <div className="led-leg negative">
          <button type="button" className={`led-terminal nodrag ${selectedTerminal === 'negative' ? 'terminal-selected' : ''}`} data-terminal="negative" onClick={() => selectTerminal('negative')} aria-label="Terminal negativo do LED" />
          <span className="led-leg-wire" />
        </div>

        <div className="led-bulb">
          <div className="led-bulb-highlight" />
        </div>

        <div className="led-leg positive">
          <span className="led-leg-wire" />
          <button type="button" className={`led-terminal nodrag ${selectedTerminal === 'positive' ? 'terminal-selected' : ''}`} data-terminal="positive" onClick={() => selectTerminal('positive')} aria-label="Terminal positivo do LED" />
        </div>
      </div>

      <div className="led-footer">
        <span>CATODO (-)</span>
        <span>ANODO (+)</span>
      </div>
    </div>
  );
}
