import React from "react";
import { Box, Divider, Grid, Stack, Typography } from "@mui/material";
import AddBoxIcon from "@mui/icons-material/AddBox";
import CircleIcon from "@mui/icons-material/Circle";
import ChangeHistoryIcon from "@mui/icons-material/ChangeHistory";
import { useDraggable } from "@dnd-kit/core";
import { customNodes } from "../config/customNodes";
import { idText } from "typescript";

interface DraggableItemProps {
    id: string;
    label: string;
    icon: React.ReactNode;
    customType: string;
    type?: string;
    options?: string[];
    description?: string;
}

function DraggableItem({ id, label, icon, type, options, description, customType }: DraggableItemProps) {
    const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
        id,
        data: { type: type ?? id, label, icon, options, description, customType },
    });

    return (
        <Box
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            sx={{
                p: 1,
                border: "1px solid rgba(0,0,0,0.2)",
                borderRadius: 1,
                cursor: "grab",
                bgcolor: isDragging ? "grey.300" : "background.paper",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 0.5,
                width: '100%',
                height: '5.5rem'
            }}
        >
            {typeof icon === "string" ? (
                <img width="100%" height="80%" src={icon} alt={icon} />
            ) : (
                icon
            )}

            <Typography fontSize={11} variant="body2">{label}</Typography>
        </Box>

    );
}

function DraggableItemCustom(node: any) {
    const { id, icon, label, type } = node;
    const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
        id,
        data: { type: id },
    });
    console.log('isDragging: ', isDragging)
    console.log('label: ', label)

    return (
        <Box
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            sx={{
                p: 1,
                border: "1px solid rgba(0,0,0,0.2)",
                borderRadius: 1,
                cursor: "grab",
                bgcolor: isDragging ? "grey.300" : "background.paper",
                display: "flex",
                alignItems: "center",
                gap: 1,
                width: '100px',
                height: '100px',
            }}
        >
            {<AddBoxIcon />}
            <Typography variant="body2">{label}</Typography>
        </Box>
    );
}

export default function Sidebar() {
    return (
        <Box
            width={240}
            p={2}
            sx={{ borderRight: "1px solid rgba(0,0,0,0.1)", height: "100%" }}
        >
            <Typography variant="h6" gutterBottom>
                Components
            </Typography>

            <Grid container spacing={1} maxHeight={'80%'} sx={{ overflowY: 'scroll' }}>
                {/* <Grid component={'div'} size={6}>
                    <DraggableItem id="rectangle" label="Rectangle" icon={<AddBoxIcon />} />
                </Grid>
                <Grid component={'div'} size={6}>
                    <DraggableItem id="circle" label="Circle" icon={<CircleIcon />} />
                </Grid> */}
                {/* <Grid component={'div'} size={6}>
      <DraggableItem id="diamond" label="Diamond" icon={<ChangeHistoryIcon />} />
    </Grid> */}

                {customNodes.map((node) => (
                    <Grid component={'div'} size={6} key={node.id}>
                        <DraggableItem
                            id={node.id}
                            type="rectangle"
                            label={node.label}
                            icon={node.icon}
                            description={node.description}
                            options={node.options}
                            customType={node.id}
                        />
                    </Grid>
                ))}
            </Grid>

            <Divider sx={{ my: 2 }} />
            <Typography variant="body2" color="text.secondary">
                Drag and drop components onto the canvas.
            </Typography>
        </Box>

    );
}
