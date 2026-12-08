import "./Button.css";

interface ButtonProps {
  label?: string;
  nodeId?: string;
  onTerminalSelect?: (componentId: string, terminalId: string) => void;
  selectedTerminal?: string;
}

export function Button({ label = "Botão", nodeId, onTerminalSelect, selectedTerminal }: ButtonProps) {
  const selectTerminal = (terminalId: string) => {
    if (nodeId) onTerminalSelect?.(nodeId, terminalId);
  };
  return (
    <div className="button-component">
      <div className="button-header">
        <strong>{label}</strong>
        <span>TACTILE SWITCH</span>
      </div>

      <div className="button-body">
        <div className="button-terminal left">
          <button type="button" className={`nodrag ${selectedTerminal === 'left-top' ? 'terminal-selected' : ''}`} data-terminal="left-top" onClick={() => selectTerminal('left-top')} aria-label="Terminal superior esquerdo do botão" />
          <button type="button" className={`nodrag ${selectedTerminal === 'left-bottom' ? 'terminal-selected' : ''}`} data-terminal="left-bottom" onClick={() => selectTerminal('left-bottom')} aria-label="Terminal inferior esquerdo do botão" />
        </div>

        <div className="button-base">
          <div className="button-cap">
            <div className="button-cap-center" />
          </div>
        </div>

        <div className="button-terminal right">
          <button type="button" className={`nodrag ${selectedTerminal === 'right-top' ? 'terminal-selected' : ''}`} data-terminal="right-top" onClick={() => selectTerminal('right-top')} aria-label="Terminal superior direito do botão" />
          <button type="button" className={`nodrag ${selectedTerminal === 'right-bottom' ? 'terminal-selected' : ''}`} data-terminal="right-bottom" onClick={() => selectTerminal('right-bottom')} aria-label="Terminal inferior direito do botão" />
        </div>
      </div>

      <div className="button-footer">
        <span>4 TERMINAIS</span>
        <span>6 x 6 MM</span>
      </div>
    </div>
  );
}
