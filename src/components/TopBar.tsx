import React, { useRef, useState } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  TextField,
  Box,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import store, { RootState } from "store/store";
import { AccountCircle } from "@mui/icons-material";
import { updateProjectName } from "store/uiSlice";

interface TopBarProps {
  onExportImage?: () => void;
  onExportJSON?: () => void;
  onImportJSON?: (data: any) => void;
}

export default function TopBar({
  onExportImage,
  onExportJSON,
  onImportJSON,
}: TopBarProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const projectName = useSelector((state: RootState) => state.ui.projectName);
  const dispatch = useDispatch();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingData, setPendingData] = useState<any>(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || "{}"));
        setPendingData(parsed);
        setConfirmOpen(true);
      } catch (err) {
        setPendingData({ error: "Invalid JSON file" });
        setConfirmOpen(true);
      }
    };
    reader.readAsText(file);

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleConfirm = () => {
    if (pendingData && !pendingData.error) {
      onImportJSON && onImportJSON(pendingData);
    }
    setConfirmOpen(false);
    setPendingData(null);
  };

  const handleCancel = () => {
    setConfirmOpen(false);
    setPendingData(null);
  };

  const handleProjectNameChange = (e: any) => {
    dispatch(updateProjectName(e.target.value))
  }

  return (
    <>
      <AppBar position="static" color="default" elevation={1} sx={{ mb: 1 }}>
        <Toolbar>
          <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
            <Typography variant="h6" sx={{ mr: 2 }}>
              Project Diagram POC
            </Typography>

            <Box sx={{ display: "flex", alignItems: "flex-end", width: '40%' }}>
              {/* <AccountCircle sx={{ color: "action.active", mr: 1, my: 0.5 }} /> */}
              <TextField
                variant="standard"
                fullWidth
                value={projectName}
                sx={{ fontWeight: 'bold' }}
                onChange={handleProjectNameChange}
              />
            </Box>
          </Box>

          <Button
            onClick={() => onExportImage && onExportImage()}
            variant="outlined"
            sx={{ mr: 1 }}
          >
            Export Image
          </Button>

          <Button
            onClick={() => onExportJSON && onExportJSON()}
            variant="outlined"
            sx={{ mr: 1 }}
          >
            Export JSON
          </Button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
          <Button
            onClick={handleImportClick}
            variant="contained"
            color="primary"
          >
            Import JSON
          </Button>
        </Toolbar>
      </AppBar>

      {/* Confirmation / Error Dialog */}
      <Dialog open={confirmOpen} onClose={handleCancel}>
        <DialogTitle>
          {pendingData?.error ? "Error" : "Confirm Import"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {pendingData?.error
              ? pendingData.error
              : "Importing will replace the current diagram. Continue?"}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          {pendingData?.error ? (
            <Button onClick={handleCancel} autoFocus>
              OK
            </Button>
          ) : (
            <>
              <Button onClick={handleCancel}>Cancel</Button>
              <Button onClick={handleConfirm} autoFocus>
                Continue
              </Button>
            </>
          )}
        </DialogActions>
      </Dialog>
    </>
  );
}
