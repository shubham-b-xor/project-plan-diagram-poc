import React from "react";
import { Provider } from "react-redux";
import store from "./store/store";
import { Box } from "@mui/material";
import Sidebar from "./components/Sidebar";
import Canvas, { CanvasHandle } from "./components/Canvas";
import PropertiesPanel from "./components/PropertiesPanel";
import TopBar from "./components/TopBar";
import { useRef } from "react";
import { DndContext } from "@dnd-kit/core";

const App: React.FC = () => {
  const canvasRef = useRef<CanvasHandle | null>(null);

  return (
    <Provider store={store}>
      <DndContext>
        <Box display="flex" flexDirection="column" height="95vh" overflow={'hidden'}>
          <TopBar
            onExportImage={() => canvasRef.current?.exportImage()}
            onExportJSON={() => canvasRef.current?.exportJSON()}
            onImportJSON={(data) => canvasRef.current?.importJSON(data)}
          />
          <Box display="flex" height={'85vh'} flex={1}>
            <Sidebar />
            <Canvas ref={canvasRef} />
            <PropertiesPanel />
          </Box>
        </Box>
      </DndContext>
    </Provider>
  );
};

export default App;
