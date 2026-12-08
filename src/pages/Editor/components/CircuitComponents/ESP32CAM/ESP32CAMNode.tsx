
import type { Node, NodeProps } from '@xyflow/react';

import { ESP32CAM } from './ESP32CAM';

type ESP32CAMData = Record<string, unknown> & {
  label: string;
  kind: 'esp32cam';
  onTerminalSelect?: (componentId: string, terminalId: string) => void;
  selectedTerminal?: string;
};

type ESP32CAMNodeType = Node<ESP32CAMData>;

export function ESP32CAMNode({ data, id }: NodeProps<ESP32CAMNodeType>) {
  return <ESP32CAM label={data.label} nodeId={id} onTerminalSelect={data.onTerminalSelect} selectedTerminal={data.selectedTerminal} />;
}
