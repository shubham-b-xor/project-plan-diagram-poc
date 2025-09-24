import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import {
  selectNode,
  selectEdge,
  updateNode,
  updateEdge,
  deleteNode,
  deleteEdge,
} from "../store/diagramSlice";
import {
  Box,
  TextField,
  Typography,
  Button,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { MuiColorInput } from "mui-color-input";
import { customNodes } from "../config/customNodes";

type Option = {
  label: string;
  checked: boolean;
};

type FormState = {
  label: string;
  fill: string;
  stroke: string;
  description: string;
  options: Option[];
};

const PropertiesPanel: React.FC = () => {
  const dispatch = useDispatch();
  const selectedNodeId = useSelector(
    (state: RootState) => state.diagram.selectedNodeId
  );
  const node = useSelector((state: RootState) =>
    state.diagram.nodes.find((n) => n.id === selectedNodeId)
  );
  const selectedEdgeId = useSelector(
    (state: RootState) => state.diagram.selectedEdgeId
  );
  const edge = useSelector((state: RootState) =>
    state.diagram.edges.find((e) => e.id === selectedEdgeId)
  );

  const [form, setForm] = useState<FormState>({
    label: "",
    fill: "#ffffff",
    stroke: "#000000",
    description: "",
    options: [],
  });

  const [edgeForm, setEdgeForm] = useState({
    label: "",
    directed: true,
  });

  useEffect(() => {
    if (node) {
      console.log('pnode: ', node)
      const nodeDef = customNodes.find((cn) => cn.id === node.customType);

      const allOptions: Option[] = (nodeDef?.options ?? []).map((opt) => ({
        label: opt,
        checked: (node.options ?? []).includes(opt),
      }));

      console.log('nodeDef: ', nodeDef)
      console.log('allOpt N: ', node.options)
      console.log('allOpt: ', allOptions)

      setForm({
        label: node.label,
        fill: node.style.fill || "#ffffff",
        stroke: node.style.stroke || "#000000",
        description: node.description || "",
        options: allOptions,
      });
    }
  }, [node]);

  useEffect(() => {
    if (edge) {
      setEdgeForm({
        label: edge.label || "",
        directed: edge.directed ?? true,
      });
    }
  }, [edge]);

  if (!node) {
    if (edge) {
      return (
        <Box p={2} width={250} bgcolor="#fafafa" borderLeft="1px solid #ddd">
          <Typography variant="h6" gutterBottom>
            Edge
          </Typography>

          <TextField
            label="Label"
            value={edgeForm.label}
            onChange={(e) =>
              setEdgeForm({ ...edgeForm, label: e.target.value })
            }
            fullWidth
            margin="normal"
          />

          <Box display="flex" alignItems="center" gap={1} mt={1}>
            <label>
              <input
                type="checkbox"
                checked={edgeForm.directed}
                onChange={(e) =>
                  setEdgeForm({ ...edgeForm, directed: e.target.checked })
                }
              />
              Directed
            </label>
          </Box>

          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mt: 2 }}
          >
            <Button
              variant="contained"
              color="primary"
              onClick={() => {
                dispatch(
                  updateEdge({
                    id: edge.id,
                    changes: {
                      label: edgeForm.label,
                      directed: edgeForm.directed,
                    },
                  })
                );
                dispatch(selectEdge(undefined));
              }}
              sx={{ mt: 2 }}
            >
              Apply
            </Button>

            <Button
              variant="contained"
              color="error"
              onClick={() => dispatch(deleteEdge(edge.id))}
              sx={{ mt: 2 }}
            >
              Delete Edge
            </Button>
          </Box>
        </Box>
      );
    }

    return (
      <Box p={2}>
        <Typography variant="h6">Properties</Typography>
        <Typography>Select a node or edge to edit</Typography>
      </Box>
    );
  }

  const handleApply = () => {
    dispatch(
      updateNode({
        id: node.id,
        changes: {
          label: form.label,
          style: {
            fill: form.fill,
            stroke: form.stroke,
          },
          description: form.description,
          options: form.options
            .filter((opt) => opt.checked)
            .map((opt) => opt.label),
        },
      })
    );
    dispatch(selectNode(undefined));
  };

  const handleDelete = () => {
    dispatch(deleteNode(node.id));
  };

  return (
    <Box
      maxHeight={"85vh"}
      sx={{ overflowY: "scroll" }}
      p={2}
      width={250}
      bgcolor="#fafafa"
      borderLeft="1px solid #ddd"
    >
      <Typography variant="h6" gutterBottom>
        Properties
      </Typography>

      <TextField
        label="Label"
        value={form.label}
        onChange={(e) => setForm({ ...form, label: e.target.value })}
        fullWidth
        margin="normal"
      />

      <TextField
        label="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        fullWidth
        margin="normal"
        multiline
        rows={4}
      />

      {form.options.length > 0 && (
        <Box mt={2}>
          <Typography variant="subtitle1" gutterBottom>
            Options
          </Typography>
          {form.options.map((opt, index) => (
            <FormControlLabel
              key={index}
              control={
                <Checkbox
                  checked={opt.checked}
                  onChange={(e) => {
                    const newOptions = [...form.options];
                    newOptions[index] = {
                      ...newOptions[index],
                      checked: e.target.checked,
                    };
                    setForm({ ...form, options: newOptions });
                  }}
                />
              }
              label={opt.label}
            />
          ))}
        </Box>
      )}

      <MuiColorInput
        format="hex"
        label="Fill"
        value={form.fill}
        onChange={(color) => setForm({ ...form, fill: color })}
        fullWidth
        margin="normal"
      />

      <MuiColorInput
        format="hex"
        label="Stroke"
        value={form.stroke}
        onChange={(color) => setForm({ ...form, stroke: color })}
        fullWidth
        margin="normal"
      />

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mt: 2 }}
      >
        <Button
          variant="contained"
          color="primary"
          onClick={handleApply}
          sx={{ mr: 2 }}
        >
          Apply
        </Button>
        <Button variant="contained" color="error" onClick={handleDelete}>
          Delete
        </Button>
      </Box>
    </Box>
  );
};

export default PropertiesPanel;
