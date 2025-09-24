import { createSlice, PayloadAction, nanoid } from "@reduxjs/toolkit";

export interface Node {
  id: string;
  type: "rectangle" | "circle" | "diamond";
  customType: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  description?: string;
  style: {
    fill: string;
    stroke: string;
  };
  icon?: any;
  options?: string[];
}

export interface Edge {
  id: string;
  from: string;
  to: string;
  label?: string;
  directed?: boolean;
}

export interface DiagramState {
  nodes: Node[];
  edges: Edge[];
  selectedNodeId?: string;
  selectedEdgeId?: string;
  connectingFrom?: string;
}

const initialState: DiagramState = {
  nodes: [],
  edges: [],
};

const diagramSlice = createSlice({
  name: "diagram",
  initialState,
  reducers: {
    addNode: (state, action: PayloadAction<Partial<Node>>) => {
      const id = nanoid();
      state.nodes.push({
        id,
        type: action.payload.type || "rectangle",
        customType: action.payload.customType || 'login',
        x: action.payload.x ?? 100,
        y: action.payload.y ?? 100,
        width: action.payload.width ?? 100,
        height: action.payload.height ?? 60,
        label: action.payload.label || "Node",
  description: action.payload.description || "",
        style: {
          fill: action.payload.style?.fill || "#fff",
          stroke: action.payload.style?.stroke || "#333",
        },
        icon: action.payload.icon,
        options: action.payload.options
      });
    },
    moveNode: (state, action: PayloadAction<{ id: string; x: number; y: number }>) => {
      const node = state.nodes.find((n) => n.id === action.payload.id);
      if (node) {
        node.x = action.payload.x;
        node.y = action.payload.y;
      }
    },
    selectNode: (state, action: PayloadAction<string | undefined>) => {
      state.selectedNodeId = action.payload;
      if (action.payload) state.selectedEdgeId = undefined;
    },
    selectEdge: (state, action: PayloadAction<string | undefined>) => {
      state.selectedEdgeId = action.payload;
      if (action.payload) state.selectedNodeId = undefined;
    },
    updateNode: (
      state,
      action: PayloadAction<{ id: string; changes: Partial<Omit<Node, "id">> }>
    ) => {
      const node = state.nodes.find((n) => n.id === action.payload.id);
      if (node) {
        if (action.payload.changes.style) {
          node.style = { ...node.style, ...action.payload.changes.style };
        }
        Object.assign(node, { ...action.payload.changes, style: node.style });
      }
    },
    deleteNode: (state, action: PayloadAction<string>) => {
      state.nodes = state.nodes.filter((n) => n.id !== action.payload);
      state.edges = state.edges.filter(
        (e) => e.from !== action.payload && e.to !== action.payload
      );
      if (state.selectedNodeId === action.payload) {
        state.selectedNodeId = undefined;
      }
      // if any selected edge referenced this node, clear selection
      if (state.selectedEdgeId) {
        const stillExists = state.edges.find((e) => e.id === state.selectedEdgeId);
        if (!stillExists) state.selectedEdgeId = undefined;
      }
    },
    startConnecting: (state, action: PayloadAction<string>) => {
      state.connectingFrom = action.payload;
    },
    finishConnecting: (state, action: PayloadAction<string>) => {
      if (state.connectingFrom && state.connectingFrom !== action.payload) {
        state.edges.push({
          id: nanoid(),
          from: state.connectingFrom,
          to: action.payload,
          label: "",
          directed: true,
        });
      }
      state.connectingFrom = undefined;
    },
    updateEdge: (state, action: PayloadAction<{ id: string; changes: Partial<Omit<Edge, "id">> }>) => {
      const edge = state.edges.find((e) => e.id === action.payload.id);
      if (edge) Object.assign(edge, action.payload.changes);
    },
    deleteEdge: (state, action: PayloadAction<string>) => {
      state.edges = state.edges.filter((e) => e.id !== action.payload);
      state.selectedEdgeId = undefined;
    },
      importDiagram: (state, action: PayloadAction<{ nodes: Node[]; edges: Edge[] }>) => {
        state.nodes = action.payload.nodes;
        state.edges = action.payload.edges;
        state.selectedNodeId = undefined;
        state.selectedEdgeId = undefined;
        state.connectingFrom = undefined;
      },
  },
});

export const {
  addNode,
  moveNode,
  selectNode,
  selectEdge,
  updateNode,
  updateEdge,
  deleteNode,
  startConnecting,
  finishConnecting,
  deleteEdge,
    importDiagram,
} = diagramSlice.actions;

export default diagramSlice.reducer;
