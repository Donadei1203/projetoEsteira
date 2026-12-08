import type { Node, NodeProps } from '@xyflow/react';
import { Relay } from './Relay';

type RelayData = Record<string, unknown> & {
  label: string;
  kind: 'relay';
  onTerminalSelect?: (componentId: string, terminalId: string) => void;
  selectedTerminal?: string;
};

type RelayNodeType = Node<RelayData>;

export function RelayNode({ data, id }: NodeProps<RelayNodeType>) {
  return <Relay label={data.label} nodeId={id} onTerminalSelect={data.onTerminalSelect} selectedTerminal={data.selectedTerminal} />;
}
