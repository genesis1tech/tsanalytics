import React from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Content from './components/Content';
import { CssBaseline, Box } from '@mui/material';

function App() {
  return (
    <>
      <CssBaseline />
      <Header />
      <Box display="flex">
        <Sidebar />
        <Content />
      </Box>
    </>
  );
}

export default App;