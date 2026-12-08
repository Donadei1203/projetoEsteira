import "./ESP32CAM.css";

interface ESP32CAMProps {
  label?: string;
  nodeId?: string;
  onTerminalSelect?: (componentId: string, terminalId: string) => void;
  selectedTerminal?: string;
}

const leftPins = ["5V", "GND", "3V3", "IO16", "IO0", "GND", "VCC", "U0R"];

const rightPins = ["GND", "IO12", "IO13", "IO15", "IO14", "IO2", "IO4", "U0T"];

export function ESP32CAM({ label = "ESP32-CAM", nodeId, onTerminalSelect, selectedTerminal }: ESP32CAMProps) {
  const selectTerminal = (terminalId: string) => {
    if (nodeId) onTerminalSelect?.(nodeId, terminalId);
  };
  return (
    <div className="esp32cam-node">
      <div className="esp32cam-header">
        <span className="esp32cam-status" />
        <strong>{label}</strong>
        <span className="esp32cam-version">AI-THINKER</span>
      </div>

      <div className="esp32cam-board">
        <div className="esp32cam-pins left">
          {leftPins.map((pin) => (
            <div className="esp32cam-pin" key={pin}>
              <span className="esp32cam-pin-label">{pin}</span>
              <button
                type="button"
                className={`esp32cam-pin-contact nodrag ${selectedTerminal === `left-${pin}` ? 'terminal-selected' : ''}`}
                data-terminal={`left-${pin}`}
                onClick={() => selectTerminal(`left-${pin}`)}
              />
            </div>
          ))}
        </div>

        <div className="esp32cam-center">
          <div className="esp32cam-camera">
            <div className="esp32cam-lens">
              <div className="esp32cam-lens-inner" />
            </div>
            <span>OV2640</span>
          </div>

          <div className="esp32cam-chip">
            <span>ESP32</span>
            <strong>Wi-Fi</strong>
          </div>

          <div className="esp32cam-antenna">
            <span>ANTENNA</span>
          </div>
        </div>

        <div className="esp32cam-pins right">
          {rightPins.map((pin) => (
            <div className="esp32cam-pin" key={pin}>
              <button
                type="button"
                className={`esp32cam-pin-contact nodrag ${selectedTerminal === `right-${pin}` ? 'terminal-selected' : ''}`}
                data-terminal={`right-${pin}`}
                onClick={() => selectTerminal(`right-${pin}`)}
              />
              <span className="esp32cam-pin-label">{pin}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="esp32cam-footer">
        <span>ESP32</span>
        <span>CAMERA MODULE</span>
        <span>2.4 GHz</span>
      </div>
    </div>
  );
}
