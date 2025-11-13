// ============================================
// 프롬프트 개선 도구
// ============================================

function renderImprover() {
    return `
        <!-- Navigation -->
        <nav class="bg-white shadow-sm">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between h-16">
                    <div class="flex items-center space-x-4">
                        <button onclick="navigateTo('home')" class="text-gray-600 hover:text-primary">
                            ← 홈으로
                        </button>
                        <span class="text-xl font-bold text-gray-900">🤖 프롬프트 개선 도구</span>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Main Content -->
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div class="space-y-6">
                <!-- Left: Input Panel -->
                <div class="space-y-6">
                    <div class="bg-white rounded-xl shadow-lg p-6">
                        <h2 class="text-2xl font-bold text-gray-900 mb-6">입력</h2>
                        
                        <!-- Goal Input -->
                        <div class="mb-4">
                            <label class="block text-sm font-bold text-gray-700 mb-2">
                                원하는 결과 <span class="text-red-500">*</span>
                            </label>
                            <input 
                                type="text" 
                                id="goalInput"
                                class="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                                placeholder="예: 학생 작문 과제에 대한 피드백 생성"
                            />
                        </div>
                        
                        <!-- Current Prompt Input -->
                        <div class="mb-4">
                            <label class="block text-sm font-bold text-gray-700 mb-2">
                                현재 프롬프트 <span class="text-red-500">*</span>
                            </label>
                            <textarea 
                                id="currentPromptInput"
                                class="w-full h-48 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none resize-none font-code text-sm"
                                placeholder="⚠️ API 연결 전입니다. 아래 Gemini Gems를 사용해 주세요.

개선하고 싶은 프롬프트를 입력하세요...

예: 작문 피드백 써줘"
                                oninput="updatePromptCharCount()"
                            ></textarea>
                            <div class="mt-1 text-xs text-gray-500" id="promptCharCount">0자</div>
                        </div>
                        
                        <!-- Model Selection -->
                        <div class="mb-6">
                            <label class="block text-sm font-bold text-gray-700 mb-2">
                                사용 모델
                            </label>
                            <select 
                                id="modelSelect"
                                class="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                            >
                                <option value="gpt-4">GPT-4</option>
                                <option value="claude">Claude</option>
                                <option value="gemini">Gemini</option>
                            </select>
                        </div>
                        
                        <!-- Action Button -->
                        <button 
                            onclick="copyPromptAndOpenGemini()"
                            class="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition font-medium shadow-lg flex items-center justify-center"
                        >
                            <span class="mr-2">🚀</span>
                            프롬프트 복사 & Gemini 열기
                        </button>
                    </div>
                    
                    <!-- Gemini AI Link -->
                    <div class="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-purple-200">
                        <div class="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4">
                            <h3 class="font-bold text-lg flex items-center">
                                <span class="mr-2">✨</span>
                                실시간 AI 프롬프트 개선
                            </h3>
                            <p class="text-sm opacity-90 mt-1">Gemini AI와 직접 대화하며 프롬프트를 개선하세요</p>
                        </div>
                        <div class="p-8 text-center bg-gradient-to-br from-purple-50 to-blue-50" style="min-height: 400px; display: flex; flex-direction: column; justify-content: center;">
                            <div class="text-6xl mb-6">🤖</div>
                            <h4 class="text-2xl font-bold text-gray-900 mb-4">Gemini AI 프롬프트 개선 도우미</h4>
                            <p class="text-gray-600 mb-6 max-w-md mx-auto">
                                전문적으로 훈련된 Gemini AI가 여러분의 프롬프트를 실시간으로 분석하고 개선해드립니다.
                            </p>
                            
                            <!-- Quick Instructions -->
                            <div class="bg-white rounded-lg p-6 mb-6 max-w-md mx-auto text-left">
                                <h5 class="font-bold text-gray-900 mb-3">📋 사용 방법</h5>
                                <ol class="text-sm text-gray-700 space-y-2">
                                    <li>1️⃣ 위에서 프롬프트 작성 후 "복사 & Gemini 열기" 클릭</li>
                                    <li>2️⃣ 새 탭에서 Gemini AI가 열림</li>
                                    <li>3️⃣ Ctrl+V로 붙여넣기</li>
                                    <li>4️⃣ AI와 대화하며 프롬프트 완성</li>
                                </ol>
                            </div>
                            
                            <!-- Open Button -->
                            <div class="space-y-3">
                                <a 
                                    href="https://gemini.google.com/gem/1yhhGCZJCRv-Yfnh7_oLUBQkWY6pdIzF2?usp=sharing" 
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition font-bold text-lg shadow-xl"
                                >
                                    <span class="mr-2">🚀</span>
                                    Gemini AI 채팅 직접 열기
                                    <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                                    </svg>
                                </a>
                                
                                <p class="text-xs text-gray-500">새 탭에서 열립니다</p>
                            </div>
                            
                            <!-- Features -->
                            <div class="mt-8 grid grid-cols-2 gap-4 max-w-md mx-auto">
                                <div class="bg-white rounded-lg p-4">
                                    <div class="text-2xl mb-2">💬</div>
                                    <div class="text-xs font-semibold text-gray-900">대화형 개선</div>
                                </div>
                                <div class="bg-white rounded-lg p-4">
                                    <div class="text-2xl mb-2">⚡</div>
                                    <div class="text-xs font-semibold text-gray-900">즉시 피드백</div>
                                </div>
                                <div class="bg-white rounded-lg p-4">
                                    <div class="text-2xl mb-2">🎯</div>
                                    <div class="text-xs font-semibold text-gray-900">맞춤형 조언</div>
                                </div>
                                <div class="bg-white rounded-lg p-4">
                                    <div class="text-2xl mb-2">📚</div>
                                    <div class="text-xs font-semibold text-gray-900">무제한 질문</div>
                                </div>
                            </div>
                        </div>
                        <div class="bg-purple-50 px-6 py-3 text-center">
                            <p class="text-xs text-gray-600">
                                💡 <strong>팁:</strong> Gemini AI는 프롬프트 엔지니어링 전문가처럼 훈련되어 있습니다
                            </p>
                        </div>
                    </div>
                </div>


            </div>
        </div>

        <!-- Footer -->
        <footer class="bg-white border-t border-gray-200 py-6 mt-16">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <p class="text-xs text-gray-400">© 2025 프롬프트 마스터</p>
                <p class="text-xs text-gray-300 mt-1">증평초 김혜진</p>
                <p class="text-xs text-gray-300 mt-1">오류문의 nalrary@mensakorea.org</p>
            </div>
        </footer>
    `;
}

function updatePromptCharCount() {
    const input = document.getElementById('currentPromptInput');
    const counter = document.getElementById('promptCharCount');
    if (input && counter) {
        counter.textContent = `${input.value.length}자`;
    }
}

function copyPromptAndOpenGemini() {
    const goal = document.getElementById('goalInput')?.value;
    const currentPrompt = document.getElementById('currentPromptInput')?.value;
    
    if (!currentPrompt) {
        alert('먼저 개선하고 싶은 프롬프트를 입력해주세요!');
        return;
    }
    
    // 프롬프트 구성
    let textToCopy = '다음 프롬프트를 개선해주세요:\n\n';
    if (goal) {
        textToCopy += `[원하는 결과]\n${goal}\n\n`;
    }
    textToCopy += `[현재 프롬프트]\n${currentPrompt}\n\n`;
    textToCopy += `[요청사항]\n`;
    textToCopy += `- 위 프롬프트의 문제점을 분석해주세요\n`;
    textToCopy += `- 개선된 프롬프트를 제시해주세요\n`;
    textToCopy += `- 개선 포인트를 설명해주세요`;
    
    // 클립보드에 복사
    navigator.clipboard.writeText(textToCopy).then(() => {
        // 성공 메시지 표시
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-green-600 text-white px-6 py-4 rounded-lg shadow-xl z-50 fade-in';
        notification.innerHTML = `
            <div class="flex items-center">
                <span class="text-2xl mr-3">✅</span>
                <div>
                    <div class="font-bold">프롬프트가 복사되었습니다!</div>
                    <div class="text-sm opacity-90">Gemini 채팅창에 붙여넣기 하세요</div>
                </div>
            </div>
        `;
        document.body.appendChild(notification);
        
        // 3초 후 제거
        setTimeout(() => {
            notification.remove();
        }, 3000);
        
        // Gemini 열기
        window.open('https://gemini.google.com/gem/1yhhGCZJCRv-Yfnh7_oLUBQkWY6pdIzF2?usp=sharing', '_blank');
    }).catch(() => {
        alert('복사에 실패했습니다. 수동으로 복사해주세요.');
        // 그래도 Gemini는 열기
        window.open('https://gemini.google.com/gem/1yhhGCZJCRv-Yfnh7_oLUBQkWY6pdIzF2?usp=sharing', '_blank');
    });
}
