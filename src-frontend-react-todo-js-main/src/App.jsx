import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DefaultLayout from "./layouts/DefaultLayout";
import Introduction from "./components/main/Introduction";
import OAuthLogin from "./components/login/OAuthLogin";
// 아래 줄을 반드시 추가하세요!
import Home from "./Home"; 

function App() {
  return (
    <BrowserRouter>
      {/* DefaultLayout이 모든 페이지에 공통으로 적용되는 경우 */}
      <DefaultLayout>
        <Routes>
          <Route path="/" element={<Introduction />} />
          <Route path="/login" element={<OAuthLogin />} />
          {/* 이제 Home 정의가 되어 에러가 사라집니다 */}
          <Route path="/home" element={<Home />} /> 
        </Routes>
      </DefaultLayout>
    </BrowserRouter>
  );
}

export default App;