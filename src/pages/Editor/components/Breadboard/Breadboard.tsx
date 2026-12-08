import { useState } from "react";
import type {
  BreadboardHole,
  BreadboardRow,
  PowerRail,
  PowerRailHole,
  PowerRailPosition,
} from "../../types/circuit";

import "./Breadboard.css";

const columns = Array.from({ length: 63 }, (_, index) => index + 1);
const railColumns = Array.from({ length: 50 }, (_, index) => index + 1);

const rows: BreadboardRow[] = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
];

interface BreadboardProps {
  onHoleSelect?: (holeId: string) => void;
}

export function Breadboard({ onHoleSelect }: BreadboardProps) {
  const [selectedHole, setSelectedHole] = useState<string | null>(null);

  const createBreadboardHole = (
    row: BreadboardRow,
    column: number,
  ): BreadboardHole => ({
    id: `${row}${column}`,
    row,
    column,
    side: ["A", "B", "C", "D", "E"].includes(row) ? "top" : "bottom",
    groupId: `${["A", "B", "C", "D", "E"].includes(row) ? "top" : "bottom"}-${column}`,
  });

  const createPowerRailHole = (
    position: PowerRailPosition,
    rail: PowerRail,
    column: number,
  ): PowerRailHole => ({
    id: `${position}-${rail}-${column}`,
    position,
    rail,
    column,
    segment: column <= 25 ? 1 : 2,
    groupId: `${position}-${rail}-${column <= 25 ? 1 : 2}`,
  });

  const toggleSelection = (holeId: string) => {
    setSelectedHole((current) => (current === holeId ? null : holeId));
    onHoleSelect?.(holeId);
  };

  const renderHoles = (row: BreadboardRow) =>
    columns.map((column) => {
      const hole = createBreadboardHole(row, column);

      return (
        <button
          type="button"
          data-hole-id={hole.id}
          className={`breadboard-hole ${
            selectedHole === hole.id ? "selected" : ""
          }`}
          key={hole.id}
          title={`Ponto ${hole.id} | Grupo ${hole.groupId}`}
          aria-label={`Ponto ${hole.id}`}
          aria-pressed={selectedHole === hole.id}
          onClick={() => toggleSelection(hole.id)}
        />
      );
    });

  const renderRail = (position: PowerRailPosition, rail: PowerRail) => (
    <div className="breadboard-rail" key={`${position}-${rail}`}>
      <span className={`rail-symbol ${rail}`}>
        {rail === "positive" ? "+" : "−"}
      </span>

      {railColumns.map((column) => {
        const hole = createPowerRailHole(position, rail, column);

        return (
          <div className="rail-column" key={hole.id}>
            <button
              type="button"
              data-hole-id={hole.id}
              className={`rail-hole ${rail} ${
                selectedHole === hole.id ? "selected" : ""
              }`}
              title={`${rail === "positive" ? "Positivo" : "Negativo"} ${position === "top" ? "superior" : "inferior"} ${column} | Grupo ${hole.groupId}`}
              aria-label={`Trilha ${rail} ${position} ponto ${column}`}
              aria-pressed={selectedHole === hole.id}
              onClick={() => toggleSelection(hole.id)}
            />
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="breadboard-wrapper">
      <div className="breadboard">
        {renderRail("top", "positive")}
        {renderRail("top", "negative")}

        <div className="breadboard-columns">
          <span className="column-spacer" />

          {columns.map((column) => (
            <span className="column-number" key={column}>
              {column}
            </span>
          ))}
        </div>

        <div className="breadboard-main">
          <div className="breadboard-half">
            {rows.slice(0, 5).map((row) => (
              <div className="breadboard-row" key={row}>
                <span className="row-letter">{row}</span>
                {renderHoles(row)}
              </div>
            ))}
          </div>

          <div className="breadboard-gap" />

          <div className="breadboard-half">
            {rows.slice(5).map((row) => (
              <div className="breadboard-row" key={row}>
                <span className="row-letter">{row}</span>
                {renderHoles(row)}
              </div>
            ))}
          </div>
        </div>

        {renderRail("bottom", "positive")}
        {renderRail("bottom", "negative")}
      </div>

      <div className="breadboard-selection">
        <span>PONTO SELECIONADO</span>
        <strong>{selectedHole ?? "Nenhum"}</strong>
      </div>
    </div>
  );
}
