// ============================================
// 프롬프트 마스터 - 메인 애플리케이션
// ============================================

// 전역 상태 관리
const AppState = {
    currentPage: 'home',
    currentChapter: null,
    currentChallenge: 0,
    userProgress: {
        tutorialCompleted: [],
        challengesCompleted: [],
        scores: [],
        totalTime: 0,
        averageScore: 0
    },
    promptHistory: []
};

// 로컬 스토리지에서 진행 상황 불러오기
function loadProgress() {
    const saved = localStorage.getItem('promptMasterProgress');
    if (saved) {
        AppState.userProgress = JSON.parse(saved);
    }
}

// 진행 상황 저장
function saveProgress() {
    localStorage.setItem('promptMasterProgress', JSON.stringify(AppState.userProgress));
}

// 페이지 렌더링
function render() {
    const app = document.getElementById('app');
    
    switch(AppState.currentPage) {
        case 'home':
            app.innerHTML = renderHome();
            break;
        case 'tutorial':
            app.innerHTML = renderTutorial();
            break;
        case 'challenge':
            app.innerHTML = renderChallenge();
            break;
        case 'challenge-list':
            app.innerHTML = renderChallengeList();
            break;
        case 'improver':
            app.innerHTML = renderImprover();
            break;
        case 'dashboard':
            app.innerHTML = renderDashboard();
            break;
    }
    
    attachEventListeners();
}

// ============================================
// 홈 페이지
// ============================================
function renderHome() {
    return `
        <!-- Navigation -->
        <nav class="bg-white shadow-sm">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between h-16">
                    <div class="flex items-center">
                        <span class="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                            🎯 프롬프트 마스터
                        </span>
                    </div>
                    <div class="flex items-center space-x-4">
                        <button onclick="navigateTo('dashboard')" class="text-gray-700 hover:text-primary transition">
                            📊 대시보드
                        </button>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <div class="gradient-bg text-white py-20 fade-in">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 class="text-5xl font-bold mb-6">프롬프트 마스터가 되어보세요</h1>
                <p class="text-xl mb-8 opacity-90">
                    AI 시대의 필수 스킬, 프롬프트 엔지니어링을<br>
                    체계적으로 학습하고 연습하세요
                </p>
                <div class="flex justify-center gap-4">
                    <div class="bg-white bg-opacity-20 backdrop-blur px-6 py-3 rounded-lg">
                        <div class="text-3xl font-bold">${AppState.userProgress.challengesCompleted.length}</div>
                        <div class="text-sm">완료한 챌린지</div>
                    </div>
                    <div class="bg-white bg-opacity-20 backdrop-blur px-6 py-3 rounded-lg">
                        <div class="text-3xl font-bold">${AppState.userProgress.averageScore.toFixed(0)}</div>
                        <div class="text-sm">평균 점수</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Main Content -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div class="grid md:grid-cols-3 gap-8">
                <!-- Tutorial Mode Card -->
                <div class="card-hover bg-white rounded-2xl shadow-lg p-8 cursor-pointer" onclick="navigateTo('tutorial')">
                    <div class="text-5xl mb-4">📚</div>
                    <h3 class="text-2xl font-bold mb-3 text-gray-900">튜토리얼 모드</h3>
                    <p class="text-gray-600 mb-4">
                        기초부터 고급까지 단계별로 배우는 프롬프트 엔지니어링
                    </p>
                    <div class="flex items-center text-primary font-semibold">
                        <span>시작하기</span>
                        <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                        </svg>
                    </div>
                    <div class="mt-4 pt-4 border-t">
                        <div class="text-sm text-gray-500">진행률</div>
                        <div class="mt-2 bg-gray-200 rounded-full h-2">
                            <div class="bg-primary rounded-full h-2 progress-bar" style="width: ${(AppState.userProgress.tutorialCompleted.length / 9 * 100).toFixed(0)}%"></div>
                        </div>
                        <div class="text-xs text-gray-500 mt-1">${AppState.userProgress.tutorialCompleted.length}/9 챕터 완료</div>
                    </div>
                </div>

                <!-- Challenge Mode Card -->
                <div class="card-hover bg-white rounded-2xl shadow-lg p-8 cursor-pointer" onclick="navigateTo('challenge-list')">
                    <div class="text-5xl mb-4">🎯</div>
                    <h3 class="text-2xl font-bold mb-3 text-gray-900">챌린지 모드</h3>
                    <p class="text-gray-600 mb-4">
                        실전 문제로 프롬프트 작성 실력을 테스트하고 향상시키세요
                    </p>
                    <div class="flex items-center text-primary font-semibold">
                        <span>도전하기</span>
                        <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                        </svg>
                    </div>
                    <div class="mt-4 pt-4 border-t">
                        <div class="text-sm text-gray-500">완료율</div>
                        <div class="mt-2 bg-gray-200 rounded-full h-2">
                            <div class="bg-success rounded-full h-2 progress-bar" style="width: ${(AppState.userProgress.challengesCompleted.length / 30 * 100).toFixed(0)}%"></div>
                        </div>
                        <div class="text-xs text-gray-500 mt-1">${AppState.userProgress.challengesCompleted.length}/30 문제 완료</div>
                    </div>
                </div>

                <!-- Improver Tool Card -->
                <div class="card-hover bg-white rounded-2xl shadow-lg p-8 cursor-pointer" onclick="navigateTo('improver')">
                    <div class="text-5xl mb-4">🤖</div>
                    <h3 class="text-2xl font-bold mb-3 text-gray-900">프롬프트 개선 도구</h3>
                    <p class="text-gray-600 mb-4">
                        AI가 여러분의 프롬프트를 분석하고 개선안을 제시합니다
                    </p>
                    <div class="flex items-center text-primary font-semibold">
                        <span>사용하기</span>
                        <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                        </svg>
                    </div>
                    <div class="mt-4 pt-4 border-t">
                        <div class="text-sm text-gray-500">히스토리</div>
                        <div class="text-2xl font-bold text-secondary mt-1">${AppState.promptHistory.length}</div>
                        <div class="text-xs text-gray-500">개선한 프롬프트</div>
                    </div>
                </div>
            </div>

            <!-- Features Section -->
            <div class="mt-16">
                <h2 class="text-3xl font-bold text-center mb-12 text-gray-900">학습 로드맵</h2>
                <div class="grid md:grid-cols-3 gap-6">
                    <div class="bg-blue-50 p-6 rounded-xl">
                        <div class="text-3xl mb-3">🎓</div>
                        <h4 class="font-bold text-lg mb-2">기초 학습</h4>
                        <ul class="text-sm text-gray-600 space-y-1">
                            <li>• 프롬프트 기본 개념</li>
                            <li>• 제로샷/원샷/퓨샷</li>
                            <li>• 출력 형식 제어</li>
                        </ul>
                    </div>
                    <div class="bg-purple-50 p-6 rounded-xl">
                        <div class="text-3xl mb-3">🚀</div>
                        <h4 class="font-bold text-lg mb-2">중급 기법</h4>
                        <ul class="text-sm text-gray-600 space-y-1">
                            <li>• 역할/시스템 프롬프팅</li>
                            <li>• Chain-of-Thought</li>
                            <li>• 복잡한 작업 분해</li>
                        </ul>
                    </div>
                    <div class="bg-green-50 p-6 rounded-xl">
                        <div class="text-3xl mb-3">⚡</div>
                        <h4 class="font-bold text-lg mb-2">고급 응용</h4>
                        <ul class="text-sm text-gray-600 space-y-1">
                            <li>• ReAct 프롬프팅</li>
                            <li>• 파라미터 최적화</li>
                            <li>• 실전 프로젝트</li>
                        </ul>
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

// ============================================
// 네비게이션
// ============================================
function navigateTo(page) {
    AppState.currentPage = page;
    render();
    window.scrollTo(0, 0);
}

// ============================================
// 이벤트 리스너
// ============================================
function attachEventListeners() {
    // 동적으로 생성된 요소들의 이벤트는 각 렌더 함수에서 처리
}

// ============================================
// 초기화
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    render();
});
