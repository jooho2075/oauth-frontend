import React from 'react';

const OAuthLogin = () => {
    const handleOAuthLogin = () => {
        window.location.href = 'http://localhost:8080/oauth2/authorization/service-demo';
    };

    return (
        /* 배경색과 중앙 정렬 방식을 이전 페이지와 동일하게 유지 */
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
            <div className="w-full max-w-md transform -translate-y-12">
                
                {/* 상단 타이틀 영역: 통일감 있는 폰트와 스타일 */}
                <div className="text-center mb-10 space-y-4">
                    <span className="inline-block px-4 py-1.5 mb-2 text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-50 rounded-full">
                        Secure Gateway
                    </span>
                    <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                        서비스 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">로그인</span>
                    </h2>
                    <p className="text-slate-500 text-base font-medium leading-relaxed">
                        안전한 인증을 위해 <br/>
                        지정된 서비스 계정으로 로그인을 진행합니다.
                    </p>
                </div>

                {/* 로그인 카드 영역 */}
                <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 flex flex-col gap-5">
                    
                    {/* 메인 OAuth 버튼 */}
                    <button 
                        onClick={handleOAuthLogin}
                        className="group flex items-center justify-center gap-3 w-full py-4 bg-slate-900 text-white font-semibold rounded-2xl hover:bg-blue-600 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-[0.98]"
                    >
                        {/* 서비스 성격에 맞는 아이콘 (옵션) */}
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" />
                        </svg>
                        <span>Spring Server 인증으로 시작</span>
                    </button>

                    {/* 구분선 및 도움말 */}
                    <div className="relative my-2">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-100"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-3 text-slate-400 font-medium">Notice</span>
                        </div>
                    </div>

                    <p className="text-xs text-center text-slate-400 leading-relaxed">
                        클릭 시 <strong>localhost:8080</strong>의 인증 서버로 리다이렉트됩니다. <br/>
                        이 작업은 안전한 환경에서 처리됩니다.
                    </p>
                </div>

                {/* 뒤로 가기 혹은 취소 (선택 사항) */}
                <button 
                    onClick={() => window.history.back()}
                    className="mt-8 text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors"
                >
                    ← 이전 페이지로 돌아가기
                </button>
            </div>
        </div>
    );
};

export default OAuthLogin;