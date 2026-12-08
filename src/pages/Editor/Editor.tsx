import { useCallback, useLayoutEffect, useRef, useState } from "react";

import { Background, Controls, MiniMap, ReactFlow } from "@xyflow/react";

import type { Node, OnNodesChange } from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import { BreadboardNode } from "./components/Breadboard/BreadboardNode";
import { ESP32CAMNode } from "./components/CircuitComponents/ESP32CAM/ESP32CAMNode";
import { LEDNode } from "./components/CircuitComponents/LED/LEDNode";
import { ResistorNode } from "./components/CircuitComponents/Resistor/ResistorNode";
import { ButtonNode } from "./components/CircuitComponents/Button/ButtonNode";
import { RelayNode } from "./components/CircuitComponents/Relay/RelayNode";
import { Trash2 } from "lucide-react";

import { ComponentPanel } from "./components/ComponentPanel/ComponentPanel";

import type {
  CircuitComponent,
  CircuitConnection,
  ComponentKind,
  ComponentTerminal,
} from "./types/circuit";

import "./Editor.css";

const componentNames: Record<ComponentKind, string> = {
  breadboard: "Protoboard",
  esp32cam: "ESP32-CAM",
  led: "LED",
  resistor: "Resistor",
  button: "Botão",
  relay: "Módulo relé",
};

const wireColors = ["#63dfbc", "#65b7f5", "#f2b969", "#b59af1", "#ef8585"];

function colorForTerminal(terminalId: string) {
  return wireColors[
    [...terminalId].reduce(
      (total, character) => total + character.charCodeAt(0),
      0,
    ) % wireColors.length
  ];
}

type CircuitNode = Node<{
  label: string;
  kind: ComponentKind;
  attachedToBoard?: string;
  onTerminalSelect?: (componentId: string, terminalId: string) => void;
  onHoleSelect?: (holeId: string) => void;
  selectedTerminal?: string;
}>;

interface WirePath {
  id: string;
  d: string;
  color: string;
  start: { x: number; y: number };
  end: { x: number; y: number };
}

const nodeTypes = {
  breadboard: BreadboardNode,
  esp32cam: ESP32CAMNode,
  led: LEDNode,
  resistor: ResistorNode,
  button: ButtonNode,
  relay: RelayNode,
};

export function Editor() {
  const [circuitComponents, setCircuitComponents] = useState<
    CircuitComponent[]
  >([]);

  const [nodes, setNodes] = useState<CircuitNode[]>([]);
  const [connections, setConnections] = useState<CircuitConnection[]>([]);
  const [wirePaths, setWirePaths] = useState<WirePath[]>([]);
  const [pendingTerminal, setPendingTerminal] =
    useState<ComponentTerminal | null>(null);
  const pendingTerminalRef = useRef<ComponentTerminal | null>(null);

  function selectTerminal(componentId: string, terminalId: string) {
    const terminal = { componentId, terminalId };
    pendingTerminalRef.current = terminal;
    setPendingTerminal(terminal);
    setNodes((current) =>
      current.map((node) => ({
        ...node,
        data: {
          ...node.data,
          selectedTerminal: node.id === componentId ? terminalId : undefined,
        },
      })),
    );
  }

  function selectBreadboardHole(holeId: string) {
    const terminal = pendingTerminalRef.current;
    if (!terminal) return;

    const connection: CircuitConnection = {
      id: `${terminal.componentId}-${terminal.terminalId}-${holeId}`,
      source: { type: "component", ...terminal },
      target: { type: "breadboard", holeId },
      color: colorForTerminal(terminal.terminalId),
    };

    setConnections((current) => [
      ...current.filter((item) => item.id !== connection.id),
      connection,
    ]);
    pendingTerminalRef.current = null;
    setPendingTerminal(null);
    setNodes((current) =>
      current.map((node) => ({
        ...node,
        data: { ...node.data, selectedTerminal: undefined },
      })),
    );
  }

  function removeComponent(componentId: string) {
    setCircuitComponents((current) =>
      current.filter((component) => component.id !== componentId),
    );
    setNodes((current) => current.filter((node) => node.id !== componentId));
    setConnections((current) =>
      current.filter(
        (connection) =>
          connection.source.type !== "component" ||
          connection.source.componentId !== componentId,
      ),
    );

    if (pendingTerminalRef.current?.componentId === componentId) {
      pendingTerminalRef.current = null;
      setPendingTerminal(null);
    }
  }

  function removeConnection(connectionId: string) {
    setConnections((current) =>
      current.filter((connection) => connection.id !== connectionId),
    );
  }

  const updateWirePaths = useCallback(() => {
    const canvas = document.querySelector<HTMLElement>(".component-flow");
    const breadboard = nodes.find((node) => node.type === "breadboard");
    if (!canvas || !breadboard) {
      setWirePaths([]);
      return;
    }

    const canvasRect = canvas.getBoundingClientRect();
    const boardElement = document.querySelector<HTMLElement>(
      `.react-flow__node[data-id="${breadboard.id}"]`,
    );
    if (!boardElement) {
      setWirePaths([]);
      return;
    }

    setWirePaths(
      connections.flatMap((connection) => {
        if (
          connection.source.type !== "component" ||
          connection.target.type !== "breadboard"
        )
          return [];

        const terminal = document.querySelector<HTMLElement>(
          `.react-flow__node[data-id="${connection.source.componentId}"] [data-terminal="${connection.source.terminalId}"]`,
        );
        const hole = boardElement.querySelector<HTMLElement>(
          `[data-hole-id="${connection.target.holeId}"]`,
        );
        if (!terminal || !hole) return [];

        const terminalRect = terminal.getBoundingClientRect();
        const holeRect = hole.getBoundingClientRect();
        const start = {
          x: terminalRect.left - canvasRect.left + terminalRect.width / 2,
          y: terminalRect.top - canvasRect.top + terminalRect.height / 2,
        };
        const end = {
          x: holeRect.left - canvasRect.left + holeRect.width / 2,
          y: holeRect.top - canvasRect.top + holeRect.height / 2,
        };
        const curve = Math.max(45, Math.abs(end.x - start.x) * 0.38);

        return [
          {
            id: connection.id,
            color: connection.color,
            start,
            end,
            d: `M ${start.x} ${start.y} C ${start.x + curve} ${start.y}, ${end.x - curve} ${end.y}, ${end.x} ${end.y}`,
          },
        ];
      }),
    );
  }, [connections, nodes]);

  useLayoutEffect(() => {
    const frame = window.requestAnimationFrame(updateWirePaths);
    return () => window.cancelAnimationFrame(frame);
  }, [updateWirePaths]);

  // Atualiza os nós conforme os componentes são movimentados.
  const onNodesChange: OnNodesChange<CircuitNode> = useCallback((changes) => {
    setNodes((currentNodes) => {
      const updatedNodes = changes.applyTo(currentNodes);

      const previousBoard = currentNodes.find(
        (node) => node.type === "breadboard",
      );

      const updatedBoard = updatedNodes.find(
        (node) => node.type === "breadboard",
      );

      if (!previousBoard || !updatedBoard) {
        return updatedNodes;
      }

      const deltaX = updatedBoard.position.x - previousBoard.position.x;
      const deltaY = updatedBoard.position.y - previousBoard.position.y;

      if (deltaX === 0 && deltaY === 0) {
        return updatedNodes;
      }

      return updatedNodes.map((node) => {
        if (node.data.attachedToBoard !== updatedBoard.id) {
          return node;
        }

        return {
          ...node,
          position: {
            x: node.position.x + deltaX,
            y: node.position.y + deltaY,
          },
        };
      });
    });
  }, []);

  // Adiciona componentes à bancada.
  function addComponent(kind: ComponentKind) {
    const id = `${kind}-${Date.now()}-${Math.random()}`;
    const name = componentNames[kind];

    const newComponent: CircuitComponent = {
      id,
      kind,
      name,
    };

    setCircuitComponents((current) => [...current, newComponent]);

    const newNode: CircuitNode = {
      id,
      type: kind,
      zIndex: kind === "breadboard" ? 0 : 10,
      position:
        kind === "breadboard"
          ? { x: 0, y: 0 }
          : {
              x: 350 + nodes.length * 25,
              y: 170 + nodes.length * 20,
            },
      data: {
        label: name,
        kind,
        onTerminalSelect: selectTerminal,
        onHoleSelect: selectBreadboardHole,
      },
      dragHandle: kind === "breadboard" ? ".breadboard-drag-handle" : undefined,
      style:
        kind === "breadboard"
          ? {
              width: 1250,
              height: 620,
              padding: 0,
              background: "transparent",
              border: "none",
            }
          : kind === "esp32cam"
            ? {
                width: 350,
                padding: 0,
                background: "transparent",
                border: "none",
              }
            : {
                background: "#19283b",
                color: "#f1f5f9",
                border: "1px solid #18b99b",
                borderRadius: "10px",
                padding: "14px 18px",
                fontWeight: 700,
                fontSize: "12px",
                width: "auto",
                minWidth: "110px",
                textAlign: "center",
              },
    };

    setNodes((current) => [...current, newNode]);
  }

  return (
    <div className="editor-page">
      <div className="editor-heading">
        <div>
          <span className="editor-eyebrow">LABORATÓRIO VIRTUAL</span>

          <h2>Monte seu circuito</h2>

          <p>Construa e explore circuitos eletrônicos.</p>
        </div>
      </div>

      <div className="editor-layout">
        <ComponentPanel onAdd={addComponent} />

        <div className="editor-main">
          <section className="editor-workspace">
            <div className="board-stage">
              <div className="component-flow">
                <div className="canvas-navigation-hint">
                  <span>VISUALIZAÇÃO DA BANCADA</span>
                  <p>Arraste o fundo para navegar · use + / − para zoom · o mapa mostra sua posição.</p>
                </div>
                <ReactFlow
                  nodes={nodes}
                  nodeTypes={nodeTypes}
                  onNodesChange={onNodesChange}
                  onMoveEnd={() => window.requestAnimationFrame(updateWirePaths)}
                  onMove={() => {
                    window.requestAnimationFrame(updateWirePaths);
                  }}
                  onNodeDragStop={(_, draggedNode) => {
                    if (draggedNode.type === "breadboard") return;

                    const board = nodes.find(
                      (node) => node.type === "breadboard",
                    );

                    if (!board) return;

                    // Localiza os elementos visuais do componente e da protoboard.
                    const boardElement = document.querySelector<HTMLElement>(
                      `.react-flow__node[data-id="${board.id}"]`,
                    );

                    const componentElement =
                      document.querySelector<HTMLElement>(
                        `.react-flow__node[data-id="${draggedNode.id}"]`,
                      );

                    let snapDeltaX = 0;
                    let snapDeltaY = 0;

                    // Inicialmente, o encaixe está habilitado para LED e resistor.
                    const terminalSelector =
                      draggedNode.type === "led"
                        ? '[data-terminal="negative"]'
                        : draggedNode.type === "resistor"
                          ? '[data-terminal="left"]'
                          : null;

                    if (boardElement && componentElement && terminalSelector) {
                      const terminal =
                        componentElement.querySelector<HTMLElement>(
                          terminalSelector,
                        );

                      const holes = Array.from(
                        boardElement.querySelectorAll<HTMLElement>(
                          "[data-hole-id]",
                        ),
                      );

                      if (terminal && holes.length > 0) {
                        const terminalRect = terminal.getBoundingClientRect();

                        const terminalCenterX =
                          terminalRect.left + terminalRect.width / 2;

                        const terminalCenterY =
                          terminalRect.top + terminalRect.height / 2;

                        let closestHole: HTMLElement | null = null;
                        let shortestDistance = Infinity;

                        for (const hole of holes) {
                          const holeRect = hole.getBoundingClientRect();

                          const holeCenterX =
                            holeRect.left + holeRect.width / 2;
                          const holeCenterY =
                            holeRect.top + holeRect.height / 2;

                          const distance = Math.hypot(
                            terminalCenterX - holeCenterX,
                            terminalCenterY - holeCenterY,
                          );

                          if (distance < shortestDistance) {
                            shortestDistance = distance;
                            closestHole = hole;
                          }
                        }

                        // Considera o zoom atual da protoboard.
                        const zoom =
                          boardElement.getBoundingClientRect().width / 1250;

                        // Só encaixa se o terminal estiver suficientemente próximo.
                        const snapThreshold = 18 * zoom;

                        if (closestHole && shortestDistance <= snapThreshold) {
                          const holeRect = closestHole.getBoundingClientRect();

                          snapDeltaX =
                            holeRect.left +
                            holeRect.width / 2 -
                            terminalCenterX;

                          snapDeltaY =
                            holeRect.top +
                            holeRect.height / 2 -
                            terminalCenterY;
                        }
                      }
                    }

                    setNodes((currentNodes) => {
                      const currentBoard = currentNodes.find(
                        (node) => node.type === "breadboard",
                      );

                      if (!currentBoard) return currentNodes;

                      const boardElement = document.querySelector<HTMLElement>(
                        `.react-flow__node[data-id="${currentBoard.id}"]`,
                      );

                      const zoom = boardElement
                        ? boardElement.getBoundingClientRect().width / 1250
                        : 1;

                      const nextPosition = {
                        x: draggedNode.position.x + snapDeltaX / zoom,
                        y: draggedNode.position.y + snapDeltaY / zoom,
                      };

                      const boardWidth = 1250;
                      const boardHeight = 620;

                      const insideBoard =
                        nextPosition.x >= currentBoard.position.x &&
                        nextPosition.x <=
                          currentBoard.position.x + boardWidth &&
                        nextPosition.y >= currentBoard.position.y &&
                        nextPosition.y <= currentBoard.position.y + boardHeight;

                      return currentNodes.map((node) =>
                        node.id === draggedNode.id
                          ? {
                              ...node,
                              position: nextPosition,
                              data: {
                                ...node.data,
                                attachedToBoard: insideBoard
                                  ? currentBoard.id
                                  : undefined,
                              },
                            }
                          : node,
                      );
                    });
                  }}
                  elevateNodesOnSelect={false}
                  nodesDraggable={true}
                  nodesConnectable={false}
                  elementsSelectable={true}
                  fitView={false}
                  minZoom={0.2}
                  maxZoom={1.5}
                  zoomOnScroll={true}
                  panOnDrag={true}
                  zoomOnDoubleClick={false}
                  proOptions={{
                    hideAttribution: true,
                  }}
                >
                  <Background color="#334155" gap={20} />

                  <Controls showInteractive={false} />
                  <MiniMap
                    nodeColor={(node) => node.type === 'breadboard' ? '#335d61' : '#1db99b'}
                    maskColor="rgba(7, 18, 25, .72)"
                    pannable
                    zoomable
                  />
                </ReactFlow>
                <svg className="circuit-wires" aria-hidden="true">
                  {wirePaths.map((wire) => (
                    <g key={wire.id}>
                      <path className="circuit-wire-shadow" d={wire.d} />
                      <path
                        className="circuit-wire"
                        d={wire.d}
                        style={{ stroke: wire.color }}
                      />
                      <circle
                        cx={wire.start.x}
                        cy={wire.start.y}
                        r="4"
                        style={{ fill: wire.color }}
                      />
                      <circle
                        cx={wire.end.x}
                        cy={wire.end.y}
                        r="4"
                        style={{ fill: wire.color }}
                      />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </section>

          <section className="added-components">
            <div className="added-components-heading">
              <div>
                <h3>Minha montagem</h3>

                <p>Componentes adicionados ao projeto.</p>
              </div>

              <span>{circuitComponents.length} itens</span>
            </div>

            {circuitComponents.length === 0 ? (
              <div className="empty-components">
                Nenhum componente adicionado. Escolha um elemento na biblioteca.
              </div>
            ) : (
              <div className="added-components-list">
                {circuitComponents.map((component) => (
                  <div className="added-component" key={component.id}>
                    <span>{component.name}</span>
                    <button
                      type="button"
                      onClick={() => removeComponent(component.id)}
                      aria-label={`Remover ${component.name}`}
                      title={`Remover ${component.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="connection-panel">
              <div className="connection-panel-heading">
                <div>
                  <h4>Conexões da montagem</h4>
                  <p>
                    Organize cada fio da montagem e acompanhe seus pontos de
                    ligação.
                  </p>
                </div>
                <span>{connections.length} fios</span>
              </div>

              <div className="connection-workflow">
                <span className={pendingTerminal ? "complete" : ""}>
                  1. Escolha o terminal
                </span>
                <span className={pendingTerminal ? "active" : ""}>
                  2. Escolha o furo
                </span>
                <span className={connections.length > 0 ? "complete" : ""}>
                  3. Confira o fio
                </span>
              </div>

              {pendingTerminal ? (
                <div className="connection-pending">
                  Terminal <strong>{pendingTerminal.terminalId}</strong>{" "}
                  selecionado. Agora escolha o ponto na protoboard.
                </div>
              ) : connections.length === 0 ? (
                <div className="connection-empty">Nenhum fio criado ainda.</div>
              ) : (
                <div className="connection-list">
                  {connections.map((connection, index) => {
                    if (
                      connection.source.type !== "component" ||
                      connection.target.type !== "breadboard"
                    )
                      return null;

                    const sourceComponentId = connection.source.componentId;
                    const sourceComponent = circuitComponents.find(
                      (component) => component.id === sourceComponentId,
                    );

                    return (
                      <div className="connection-item" key={connection.id}>
                        <span className="connection-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="connection-details">
                          <strong>
                            {sourceComponent?.name ?? "Componente removido"}
                          </strong>
                          <span>
                            Terminal <b>{connection.source.terminalId}</b>{" "}
                            conectado ao ponto <b>{connection.target.holeId}</b>
                          </span>
                        </div>
                        <div className="connection-route">
                          <i style={{ background: connection.color }} />
                          <code>{connection.source.terminalId}</code>
                          <span>→</span>
                          <code>{connection.target.holeId}</code>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeConnection(connection.id)}
                          title="Remover fio"
                          aria-label="Remover fio"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
