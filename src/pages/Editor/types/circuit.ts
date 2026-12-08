export type BreadboardRow =
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | "G"
  | "H"
  | "I"
  | "J";

export type PowerRail = "positive" | "negative";

export type BreadboardSide = "top" | "bottom";

export type PowerRailPosition = "top" | "bottom";

export interface BreadboardHole {
  id: string;
  row: BreadboardRow;
  column: number;
  side: BreadboardSide;
  groupId: string;
}

export interface PowerRailHole {
  id: string;
  rail: PowerRail;
  position: PowerRailPosition;
  column: number;
  segment: 1 | 2;
  groupId: string;
}

export type ComponentKind =
  | "breadboard"
  | "esp32cam"
  | "led"
  | "resistor"
  | "button"
  | "relay";

export interface CircuitComponent {
  id: string;
  kind: ComponentKind;
  name: string;
}

export interface ComponentTerminal {
  componentId: string;
  terminalId: string;
}

export type ConnectionEndpoint =
  | {
      type: "component";
      componentId: string;
      terminalId: string;
    }
  | {
      type: "breadboard";
      holeId: string;
    }
  | {
      type: "powerRail";
      holeId: string;
    };

export interface CircuitConnection {
  id: string;
  source: ConnectionEndpoint;
  target: ConnectionEndpoint;
  color: string;
}
