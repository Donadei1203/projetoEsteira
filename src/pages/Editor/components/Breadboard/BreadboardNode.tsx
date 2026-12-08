
import type { Node, NodeProps } from '@xyflow/react';
import type { ComponentKind } from '../../types/circuit';

import { Breadboard } from './Breadboard';
import './BreadboardNode.css';

type BreadboardNodeData = {
  label: string;
  kind: ComponentKind;
  onHoleSelect?: (holeId: string) => void;
};

type BreadboardFlowNode = Node<BreadboardNodeData>;

export function BreadboardNode({ data, selected }: NodeProps<BreadboardFlowNode>) {
  return (
    <div className={`breadboard-node ${selected ? 'selected' : ''}`}>
      <div className="breadboard-drag-handle">
        <span>PROTOBOARD</span>
        <span>830 PONTOS</span>
      </div>

      <Breadboard onHoleSelect={data.onHoleSelect} />
    </div>
  );
}
