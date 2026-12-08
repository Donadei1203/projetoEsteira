
import type { Node, NodeProps } from '@xyflow/react';

import { Button } from './Button';

type ButtonData = Record<string, unknown> & {
  label: string;
  kind: 'button';
  onTerminalSelect?: (componentId: string, terminalId: string) => void;
  selectedTerminal?: string;
};

type ButtonNodeType = Node<ButtonData>;

export function ButtonNode({ data, id }: NodeProps<ButtonNodeType>) {
  return <Button label={data.label} nodeId={id} onTerminalSelect={data.onTerminalSelect} selectedTerminal={data.selectedTerminal} />;
}
