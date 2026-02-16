import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import Home from './pages/Home';
import Builder from './pages/Builder';
import Preview from './pages/Preview';
import Proof from './pages/Proof';
import './App.css';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<RootLayout />}>
                    <Route index element={<Home />} />
                    <Route path="builder" element={<Builder />} />
                    <Route path="preview" element={<Preview />} />
                    <Route path="proof" element={<Proof />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
