import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import CultureMap from './pages/CultureMap';
import Detail from './pages/Detail';
import Placeholder from './components/Placeholder';

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/map" element={<CultureMap />} />
                    <Route path="/community" element={<Placeholder title="소통방" />} />
                    <Route path="/mypage" element={<Placeholder title="내 정보" />} />
                    <Route path="/detail/:id" element={<Detail />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;
