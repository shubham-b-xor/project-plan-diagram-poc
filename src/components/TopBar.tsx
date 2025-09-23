import React, { useRef } from 'react';
import { AppBar, Toolbar, Button, Typography } from '@mui/material';

interface TopBarProps {
  onExportImage?: () => void;
  onExportJSON?: () => void;
  onImportJSON?: (data: any) => void;
}

export default function TopBar({ onExportImage, onExportJSON, onImportJSON }: TopBarProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || '{}'));
        const ok = window.confirm('Importing will replace the current diagram. Continue?');
        if (!ok) return;
        onImportJSON && onImportJSON(parsed);
      } catch (err) {
        alert('Invalid JSON file');
      }
    };
    reader.readAsText(file);
    // reset
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <AppBar position="static" color="default" elevation={1} sx={{ mb: 1 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Diagram Editor
        </Typography>

        <Button onClick={() => onExportImage && onExportImage()} variant="outlined" sx={{ mr: 1 }}>
          Export Image
        </Button>

        <Button onClick={() => onExportJSON && onExportJSON()} variant="outlined" sx={{ mr: 1 }}>
          Export JSON
        </Button>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
        <Button onClick={handleImportClick} variant="contained" color="primary">
          Import JSON
        </Button>
      </Toolbar>
    </AppBar>
  );
}
