
import type { Node, NodeProps } from '@xyflow/react';

import { Resistor } from './Resistor';

type ResistorData = Record<string, unknown> & {
  label: string;
  kind: 'resistor';
  onTerminalSelect?: (componentId: string, terminalId: string) => void;
  selectedTerminal?: string;
};

type ResistorNodeType = Node<ResistorData>;

export function ResistorNode({ data, id }: NodeProps<ResistorNodeType>) {
  return <Resistor label={data.label} nodeId={id} onTerminalSelect={data.onTerminalSelect} selectedTerminal={data.selectedTerminal} />;
}
