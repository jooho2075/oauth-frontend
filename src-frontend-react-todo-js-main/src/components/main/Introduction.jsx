import React from 'react';

const Introduction = () => {
    const handleLoginClick = () => {
        window.location.href = 'http://localhost:8080/oauth2/authorization/service-demo';
    };
    
    return (
        /* h-screen을 통해 브라우저 전체 높이를 확보하여 수직 중앙 정렬을 완성합니다. */
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
            <div className="w-full max-w-lg transform -translate-y-12"> {/* 시각적 중심을 위해 살짝 위로 보정 */}
                {/* 텍스트 영역: 더 세련된 타이포그래피와 자간 설정 */}
                <div className="text-center mb-10 space-y-4">
                    <span className="inline-block px-4 py-1.5 mb-2 text-xs font-bold tracking-widest text-blue-600 uppercase bg-blue-50 rounded-full">
                        Secure Authentication
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                        Todo <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                            Experience Center
                        </span>
                    </h2>
                    
                </div>

                {/* 버튼 영역: 입체감 있는 그림자와 확대 효과 */}
                <div className="flex flex-col items-center gap-4">
                    <button 
                        onClick={handleLoginClick}
                        className="group w-full max-w-[280px] py-4 px-6 bg-white border border-slate-200 text-slate-900 font-semibold rounded-2xl shadow-sm hover:shadow-xl hover:bg-slate-900 hover:text-white transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-between"
                    >
                        <span className="ml-2">시작하기</span>
                        <div className="bg-blue-600 p-2 rounded-xl group-hover:bg-blue-500 transition-colors">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </div>
                    </button>
                    
                    <p className="text-xs text-slate-400 font-light">
                        Powered by Spring Security & OAuth 2.0
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Introduction;