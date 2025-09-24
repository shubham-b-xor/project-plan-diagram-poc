import React, { useRef, useState, useEffect, forwardRef, useImperativeHandle } from "react";
import { Stage, Layer, Arrow, Text } from "react-konva";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import {
    moveNode,
    selectNode,
    startConnecting,
    finishConnecting,
    addNode,
    selectEdge,
    deleteEdge,
    importDiagram,
} from "../store/diagramSlice";
import { useDroppable, useDndMonitor } from "@dnd-kit/core";
import NodeItem from "./NodeItem";

export type CanvasHandle = {
    exportImage: () => void;
    exportJSON: () => void;
    importJSON: (data: any) => void;
};

const Canvas = forwardRef<CanvasHandle, {}>((props, ref) => {
    const dispatch = useDispatch();
    const nodes = useSelector((state: RootState) => state.diagram.nodes);
    const edges = useSelector((state: RootState) => state.diagram.edges);
    const connectingFrom = useSelector((state: RootState) => state.diagram.connectingFrom);
    const projectName = useSelector((state: RootState) => state.ui.projectName);

    const stageRef = useRef<any>(null);
    const [size, setSize] = useState({
        width: window.innerWidth - 500,
        height: window.innerHeight,
    });
    const [scale, setScale] = useState(1);
    const [stagePos, setStagePos] = useState({ x: 0, y: 0 });
    const selectedEdgeId = useSelector((state: RootState) => state.diagram.selectedEdgeId);
    const [isPanning, setIsPanning] = useState(false);
    const panStart = useRef<{ x: number; y: number } | null>(null);

    console.log('Nodes:: ', nodes);

    const { setNodeRef } = useDroppable({ id: "canvas" });

    useDndMonitor({
        onDragEnd(event) {
            if (!event.over || event.over.id !== "canvas") return;
            console.log('Dragged: ', event.active.data.current)
            const type = event.active.data.current?.type;
            if (!type) return;

            const stage = stageRef.current;
            if (!stage) return;
            const pointer = stage.getPointerPosition();
            if (!pointer) return;

            dispatch(
                addNode({
                    type,
                    customType: event?.active?.data?.current?.customType,
                    x: pointer.x,
                    y: pointer.y,
                    width: type === "rectangle" ? 150 : 80,
                    height: 120,
                    label: event?.active?.data?.current?.label,
                    style: { fill: "#fff", stroke: "#000" },
                    icon: event?.active?.data?.current?.icon,
                    description: event?.active?.data?.current?.description,
                    options: event?.active?.data?.current?.options,
                })
            );
        },
    });

    useImperativeHandle(ref, () => ({
        exportImage: () => {
            const stage = stageRef.current;
            if (!stage) return;
            const dataURL = stage.toDataURL({ pixelRatio: 2 });
            const a = document.createElement('a');
            a.href = dataURL;
            a.download = `${projectName}.png`;
            a.click();
        },
        exportJSON: () => {
            const payload = { nodes, edges };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${projectName}.json`;
            a.click();
            URL.revokeObjectURL(url);
        },
        importJSON: (data: any) => {
            if (!data || !Array.isArray(data.nodes) || !Array.isArray(data.edges)) {
                alert('Invalid diagram data');
                return;
            }
            dispatch(importDiagram({ nodes: data.nodes, edges: data.edges }));
        }
    }));

    useEffect(() => {
        const handleResize = () => {
            setSize({ width: window.innerWidth - 500, height: window.innerHeight });
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleZoom = (factor: number) => {
        const newScale = Math.max(0.2, Math.min(3, scale * factor));
        setScale(newScale);
    };

    const onEdgeClick = (edgeId: string) => {
        dispatch(selectEdge(edgeId));
    };

    const computeEdgePoints = (from: any, to: any) => {
        const x1 = from.x + from.width / 2;
        const y1 = from.y + from.height / 2;
        const x2 = to.x + to.width / 2;
        const y2 = to.y + to.height / 2;

        const dx = x2 - x1;
        const dy = y2 - y1;

        const intersectRect = (cx: number, cy: number, w: number, h: number, tx: number, ty: number) => {
            const left = cx - w / 2;
            const right = cx + w / 2;
            const top = cy - h / 2;
            const bottom = cy + h / 2;

            const points: Array<{ x: number; y: number }> = [];
            if (tx !== cx) {
                const t1 = (left - cx) / (tx - cx);
                const iy1 = cy + (ty - cy) * t1;
                if (t1 >= 0 && iy1 >= top && iy1 <= bottom) points.push({ x: left, y: iy1 });

                const t2 = (right - cx) / (tx - cx);
                const iy2 = cy + (ty - cy) * t2;
                if (t2 >= 0 && iy2 >= top && iy2 <= bottom) points.push({ x: right, y: iy2 });
            }
            if (ty !== cy) {
                const t3 = (top - cy) / (ty - cy);
                const ix3 = cx + (tx - cx) * t3;
                if (t3 >= 0 && ix3 >= left && ix3 <= right) points.push({ x: ix3, y: top });

                const t4 = (bottom - cy) / (ty - cy);
                const ix4 = cx + (tx - cx) * t4;
                if (t4 >= 0 && ix4 >= left && ix4 <= right) points.push({ x: ix4, y: bottom });
            }

            if (points.length === 0) return { x: cx, y: cy };
            let best = points[0];
            let bestDist = Math.hypot(points[0].x - cx, points[0].y - cy);
            for (let i = 1; i < points.length; i++) {
                const d = Math.hypot(points[i].x - cx, points[i].y - cy);
                if (d < bestDist) {
                    best = points[i];
                    bestDist = d;
                }
            }
            return best;
        };

        const fromEdge = intersectRect(x1, y1, from.width, from.height, x2, y2);
        const toEdge = intersectRect(x2, y2, to.width, to.height, x1, y1);

        return [fromEdge.x, fromEdge.y, toEdge.x, toEdge.y];
    };

    return (
        <div
            ref={setNodeRef}
            style={{ flex: 1, height: "100%", background: "#fafafa", position: 'relative' }}
        >
{/* @ts-ignore */}
            <Stage
                ref={stageRef}
                width={size.width}
                height={size.height}
                scaleX={scale}
                scaleY={scale}
                x={stagePos.x}
                y={stagePos.y}
                onMouseDown={(e) => {
                    if (e.target === e.currentTarget || e.target.getClassName?.() === 'Stage') {
                        setIsPanning(true);
                        panStart.current = { x: e.evt.clientX, y: e.evt.clientY };
                    }
                }}
                onMouseMove={(e) => {
                    if (!isPanning || !panStart.current) return;
                    const dx = e.evt.clientX - panStart.current.x;
                    const dy = e.evt.clientY - panStart.current.y;
                    setStagePos((p) => ({ x: p.x + dx, y: p.y + dy }));
                    panStart.current = { x: e.evt.clientX, y: e.evt.clientY };
                }}
                onMouseUp={() => {
                    setIsPanning(false);
                    panStart.current = null;
                }}
            >
                <Layer>
                    {edges.map((edge: any) => {
                        const from = nodes.find((n: any) => n.id === edge.from);
                        const to = nodes.find((n: any) => n.id === edge.to);
                        if (!from || !to) return null;

                        const points = computeEdgePoints(from, to);

                        return (
                            <React.Fragment key={edge.id}>
                                <Arrow
                                    points={points}
                                    stroke={edge.id === selectedEdgeId ? "#d32f2f" : "#555"}
                                    fill={"#555"}
                                    pointerLength={edge.directed ? 10 : 0}
                                    pointerWidth={edge.directed ? 10 : 0}
                                    onClick={() => onEdgeClick(edge.id)}
                                />
                                <Text
                                    text={edge.label || ""}
                                    x={(points[0] + points[2]) / 2 - 40}
                                    y={(points[1] + points[3]) / 2 - 30}
                                    width={125}
                                    align="center"
                                    fill="#000"
                                    onClick={() => onEdgeClick(edge.id)}
                                />
                            </React.Fragment>
                        );
                    })}
                    {nodes.map((node: any) => (
                        <NodeItem key={node.id} node={node} connectingFrom={connectingFrom} />
                    ))}
                </Layer>
            </Stage>

            <div style={{ position: 'absolute', left: 10, bottom: 10, display: 'flex', gap: 8 }}>
                <button onClick={() => handleZoom(0.8)} style={{ padding: 8 }}>-</button>
                <button onClick={() => setScale(1)} style={{ padding: 8 }}>Reset</button>
                <button onClick={() => handleZoom(1.25)} style={{ padding: 8 }}>+</button>
            </div>

            <div style={{ position: 'absolute', left: 10, bottom: 60 }}>
                {selectedEdgeId ? (
                    <button
                        onClick={() => dispatch(deleteEdge(selectedEdgeId))}
                        style={{ padding: 8, background: '#d32f2f', color: '#fff', border: 'none' }}
                    >
                        Delete Edge
                    </button>
                ) : null}
            </div>
        </div>
    );
});

export default Canvas;
