
import type { Node, NodeProps } from '@xyflow/react';

import { LED } from './LED';

type LEDData = Record<string, unknown> & {
  label: string;
  kind: 'led';
  onTerminalSelect?: (componentId: string, terminalId: string) => void;
  selectedTerminal?: string;
};

type LEDNodeType = Node<LEDData>;

export function LEDNode({ data, id }: NodeProps<LEDNodeType>) {
  return <LED label={data.label} nodeId={id} onTerminalSelect={data.onTerminalSelect} selectedTerminal={data.selectedTerminal} />;
}
