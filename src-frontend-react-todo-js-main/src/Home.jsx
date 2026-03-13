import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DefaultLayout from "./layouts/DefaultLayout";
import { TodoProvider } from "./contexts/TodoContext";
import TodoHeader from "./components/todos/TodoHeader";
import TodoBody from "./components/todos/TodoBody";
import Logo from "./components/ui/Logo";

const Home = () => {
  const navigate = useNavigate();
  const [isReady, setIsReady] = useState(false);
  const [userId, setUserId] = useState(null);

  // Home.jsx 내부 useEffect 부분
  useEffect(() => {
    const verifyAuth = async () => {
      try {
        // 이제 proxy 설정 덕분에 /api/... 만 적어도 8080 서버로 알아서 찾아갑니다.
        const response = await fetch("/api/me", {
          method: "GET",
          credentials: "include",
        });

        if (response.ok) {
          const data = await response.json();
          setUserId(data.sub);
          setIsReady(true);
        } else {
          throw new Error("Unauthorized");
        }
      } catch (error) {
        console.error("인증 실패:", error);
        alert("로그인이 필요한 서비스입니다.");
        navigate("/");
      }
    };

    verifyAuth();
  }, [navigate]);

  // 인증 확인 전까지는 아무것도 보여주지 않습니다. (강제진입 차단)
  if (!isReady) return null;

  return (
    <TodoProvider>
      <DefaultLayout>
        <div className="flex flex-col items-center min-h-screen bg-gray-50 p-6">
          <div className="w-full max-w-2xl mb-8 flex justify-center">
            <Logo />
          </div>
          {userId && <p className="text-sm text-slate-500 mb-4">👤 {userId}</p>}
          <div className="w-full max-w-2xl bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden transform transition-all">
            <div className="p-8 border-b border-slate-50 bg-gradient-to-r from-white to-slate-50">
              <TodoHeader />
            </div>
            <div className="p-8 min-h-[50vh]">
              <TodoBody />
            </div>
            <div className="p-4 bg-slate-50/50 text-center border-t border-slate-50">
              <p className="text-xs text-slate-400 font-medium">
                Productive Day with OAuth Demo
              </p>
            </div>
          </div>
        </div>
      </DefaultLayout>
    </TodoProvider>
  );
};

export default Home;
