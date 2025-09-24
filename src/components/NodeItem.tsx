import React, { useState } from "react";
import { Rect, Text, Circle, Image as KonvaImage } from "react-konva";
import useImage from "use-image";
import { useDispatch } from "react-redux";
import {
    moveNode,
    selectNode,
    startConnecting,
    finishConnecting,
    deleteNode,
} from "../store/diagramSlice";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface NodeItemProps {
    node: any;
    connectingFrom: string | undefined;
}

const NodeItem: React.FC<NodeItemProps> = ({ node, connectingFrom }) => {
    const dispatch = useDispatch();
    const [showPanel, setShowPanel] = useState(false)
    const [img] = useImage(typeof node.icon === "string" ? node.icon : undefined);
    console.log('opts: ', node.options)
    let description = node.description ?? '';
    if (node.options && node.options.length > 0) {
        description = description + '\n - ' + node.options.join('\n - ');
    }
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

            {showPanel ? (
                (node.description || node.options) && description !== '' ?
                    <Text
                        text={description}
                        x={node.x}
                        y={node.y + node.height + 6}
                        width={node.width}
                        align="left"
                        verticalAlign="top"
                        padding={5}
                        fontSize={12}
                        fill={"#333"}
                        dash={[4, 4]}
                        onClick={() => dispatch(selectNode(node.id))}
                    />
                    :
                    <Text
                        text={'No description or options'}
                        x={node.x}
                        y={node.y + node.height + 6}
                        width={node.width}
                        align="left"
                        verticalAlign="top"
                        padding={5}
                        fontSize={12}
                        fill={"#333"}
                        dash={[4, 4]}
                        onClick={() => dispatch(selectNode(node.id))}
                    />
            ) : null}

            {/* {node.options ? (
                <Text
                    text={node.options.join('\n')}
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
            ) : null} */}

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

            <Text
                text={"×"}
                x={node.x + node.width - 14}
                y={node.y - 16}
                fontSize={14}
                fill="#d32f2f"
                onClick={() => dispatch(deleteNode(node.id))}
            />
            <Text
                text={showPanel ? '\u25B2' : '\u25BC'}
                x={node.x + node.width - 14}
                y={node.y + 120}
                fontSize={14}
                fill="#28c950ff"
                onClick={() => setShowPanel(!showPanel)}
            />
        </>
    );
};

export default NodeItem;
