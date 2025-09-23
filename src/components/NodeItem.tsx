import React from "react";
import { Rect, Text, Circle, Image as KonvaImage } from "react-konva";
import useImage from "use-image";
import { useDispatch, useSelector } from "react-redux";
import {
    moveNode,
    selectNode,
    startConnecting,
    finishConnecting,
    deleteNode,
} from "../store/diagramSlice";
import { grey } from "@mui/material/colors";

interface NodeItemProps {
    node: any;
    connectingFrom: string | undefined;
}

const NodeItem: React.FC<NodeItemProps> = ({ node, connectingFrom }) => {
    const dispatch = useDispatch();
    const [img] = useImage(typeof node.icon === "string" ? node.icon : undefined);

    return (
        <>
            <Rect
                x={node.x}
                y={node.y}
                width={node.width}
                height={node.height}
                fill={node.style.fill}
                stroke={node.style.stroke}
                strokeWidth={0.5}
                draggable
                onDragEnd={(e: any) =>
                    dispatch(
                        moveNode({
                            id: node.id,
                            x: e.target.x(),
                            y: e.target.y(),
                        })
                    )
                }
                onClick={() => dispatch(selectNode(node.id))}
            />

            <Text
                text={node.label}
                x={node.x}
                y={node.y - 20}
                width={node.width}
                align="center"
                verticalAlign="middle"
                padding={5}
                fill={"#000000ff"}
            />

            {/* optional description below the node */}
            {node.description ? (
                <Text
                    text={node.description}
                    x={node.x}
                    y={node.y + node.height + 4}
                    width={node.width}
                    align="left"
                    verticalAlign="top"
                    padding={5}
                    fontSize={12}
                    fill={"#333"}
                    dash={[4, 4]}
                />
            ) : null}

            {img && (
                <KonvaImage
                    x={node.x + 10}
                    y={node.y + 10}
                    width={node.width - 20}
                    height={node.height - 20}
                    image={img}
                    draggable
                    onDragEnd={(e: any) =>
                        dispatch(
                            moveNode({
                                id: node.id,
                                x: e.target.x(),
                                y: e.target.y(),
                            })
                        )
                    }
                    onClick={() => dispatch(selectNode(node.id))}
                />
            )}

            <Circle
                x={node.x + node.width}
                y={node.y + node.height / 2}
                radius={6}
                fill={connectingFrom === node.id ? "red" : "blue"}
                onClick={() => {
                    if (connectingFrom) {
                        dispatch(finishConnecting(node.id));
                    } else {
                        dispatch(startConnecting(node.id));
                    }
                }}
            />

            {/* small delete button at top-right of node */}
            <Text
                text={"×"}
                x={node.x + node.width - 14}
                y={node.y - 12}
                fontSize={14}
                fill="#d32f2f"
                onClick={() => dispatch(deleteNode(node.id))}
            />
        </>
    );
};

export default NodeItem;
