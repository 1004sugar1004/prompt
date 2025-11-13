// ============================================
// 대시보드
// ============================================

function renderDashboard() {
    const totalChallenges = ChallengeData.challenges.length;
    const completedChallenges = AppState.userProgress.challengesCompleted.length;
    const completionRate = (completedChallenges / totalChallenges * 100).toFixed(0);
    
    const totalTutorials = TutorialData.chapters.length;
    const completedTutorials = AppState.userProgress.tutorialCompleted.length;
    const tutorialRate = (completedTutorials / totalTutorials * 100).toFixed(0);
    
    const avgScore = AppState.userProgress.averageScore.toFixed(1);
    
    // Calculate level breakdown
    const beginnerCompleted = ChallengeData.challenges
        .filter(c => c.level === 'beginner' && AppState.userProgress.challengesCompleted.includes(c.id)).length;
    const intermediateCompleted = ChallengeData.challenges
        .filter(c => c.level === 'intermediate' && AppState.userProgress.challengesCompleted.includes(c.id)).length;
    const advancedCompleted = ChallengeData.challenges
        .filter(c => c.level === 'advanced' && AppState.userProgress.challengesCompleted.includes(c.id)).length;
    
    return `
        <!-- Navigation -->
        <nav class="bg-white shadow-sm">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between h-16">
                    <div class="flex items-center space-x-4">
                        <button onclick="navigateTo('home')" class="text-gray-600 hover:text-primary">
                            ← 홈으로
                        </button>
                        <span class="text-xl font-bold text-gray-900">📊 대시보드</span>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Main Content -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <!-- Stats Overview -->
            <div class="grid md:grid-cols-4 gap-6 mb-8">
                <div class="bg-white rounded-xl shadow-lg p-6">
                    <div class="text-4xl mb-2">🎯</div>
                    <div class="text-3xl font-bold text-primary mb-1">${completedChallenges}</div>
                    <div class="text-sm text-gray-600">완료한 챌린지</div>
                </div>
                
                <div class="bg-white rounded-xl shadow-lg p-6">
                    <div class="text-4xl mb-2">⭐</div>
                    <div class="text-3xl font-bold text-yellow-600 mb-1">${avgScore}</div>
                    <div class="text-sm text-gray-600">평균 점수</div>
                </div>
                
                <div class="bg-white rounded-xl shadow-lg p-6">
                    <div class="text-4xl mb-2">📚</div>
                    <div class="text-3xl font-bold text-green-600 mb-1">${completedTutorials}</div>
                    <div class="text-sm text-gray-600">완료한 튜토리얼</div>
                </div>
                
                <div class="bg-white rounded-xl shadow-lg p-6">
                    <div class="text-4xl mb-2">🤖</div>
                    <div class="text-3xl font-bold text-purple-600 mb-1">${AppState.promptHistory.length}</div>
                    <div class="text-sm text-gray-600">개선한 프롬프트</div>
                </div>
            </div>

            <div class="grid lg:grid-cols-2 gap-6">
                <!-- Progress Chart -->
                <div class="bg-white rounded-xl shadow-lg p-6">
                    <h3 class="text-xl font-bold text-gray-900 mb-6">학습 진행률</h3>
                    
                    <div class="space-y-6">
                        <div>
                            <div class="flex justify-between text-sm mb-2">
                                <span class="font-medium text-gray-700">튜토리얼 모드</span>
                                <span class="font-bold text-primary">${tutorialRate}%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-4">
                                <div class="bg-primary rounded-full h-4 progress-bar" style="width: ${tutorialRate}%"></div>
                            </div>
                            <div class="text-xs text-gray-500 mt-1">${completedTutorials}/${totalTutorials} 챕터 완료</div>
                        </div>
                        
                        <div>
                            <div class="flex justify-between text-sm mb-2">
                                <span class="font-medium text-gray-700">챌린지 모드</span>
                                <span class="font-bold text-success">${completionRate}%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-4">
                                <div class="bg-success rounded-full h-4 progress-bar" style="width: ${completionRate}%"></div>
                            </div>
                            <div class="text-xs text-gray-500 mt-1">${completedChallenges}/${totalChallenges} 문제 완료</div>
                        </div>
                    </div>
                    
                    <!-- Achievement Message -->
                    <div class="mt-6 pt-6 border-t">
                        ${getAchievementMessage(completedChallenges, avgScore)}
                    </div>
                </div>

                <!-- Level Breakdown -->
                <div class="bg-white rounded-xl shadow-lg p-6">
                    <h3 class="text-xl font-bold text-gray-900 mb-6">난이도별 진행률</h3>
                    
                    <div class="space-y-4">
                        <div class="bg-green-50 p-4 rounded-lg">
                            <div class="flex justify-between items-center mb-2">
                                <span class="font-bold text-green-800">🟢 초급</span>
                                <span class="text-sm font-bold">${beginnerCompleted}/10</span>
                            </div>
                            <div class="w-full bg-green-200 rounded-full h-2">
                                <div class="bg-green-600 rounded-full h-2" style="width: ${beginnerCompleted * 10}%"></div>
                            </div>
                        </div>
                        
                        <div class="bg-yellow-50 p-4 rounded-lg">
                            <div class="flex justify-between items-center mb-2">
                                <span class="font-bold text-yellow-800">🟡 중급</span>
                                <span class="text-sm font-bold">${intermediateCompleted}/10</span>
                            </div>
                            <div class="w-full bg-yellow-200 rounded-full h-2">
                                <div class="bg-yellow-600 rounded-full h-2" style="width: ${intermediateCompleted * 10}%"></div>
                            </div>
                        </div>
                        
                        <div class="bg-red-50 p-4 rounded-lg">
                            <div class="flex justify-between items-center mb-2">
                                <span class="font-bold text-red-800">🔴 고급</span>
                                <span class="text-sm font-bold">${advancedCompleted}/10</span>
                            </div>
                            <div class="w-full bg-red-200 rounded-full h-2">
                                <div class="bg-red-600 rounded-full h-2" style="width: ${advancedCompleted * 10}%"></div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Quick Actions -->
                    <div class="mt-6 pt-6 border-t space-y-2">
                        <button onclick="navigateTo('tutorial')" 
                            class="w-full px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition font-medium text-sm">
                            📚 튜토리얼 계속하기
                        </button>
                        <button onclick="navigateTo('challenge')" 
                            class="w-full px-4 py-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition font-medium text-sm">
                            🎯 챌린지 도전하기
                        </button>
                    </div>
                </div>

                <!-- Recent Scores -->
                ${AppState.userProgress.scores.length > 0 ? `
                    <div class="bg-white rounded-xl shadow-lg p-6">
                        <h3 class="text-xl font-bold text-gray-900 mb-6">최근 점수</h3>
                        <div class="space-y-3">
                            ${AppState.userProgress.scores.slice(-5).reverse().map((score, idx) => `
                                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <span class="text-sm text-gray-600">문제 ${AppState.userProgress.challengesCompleted.length - idx}</span>
                                    <span class="font-bold ${score >= 80 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : 'text-orange-600'}">
                                        ${score}점
                                    </span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}

                <!-- Badges/Achievements -->
                <div class="bg-white rounded-xl shadow-lg p-6">
                    <h3 class="text-xl font-bold text-gray-900 mb-6">업적</h3>
                    <div class="grid grid-cols-3 gap-4">
                        ${getBadges(completedChallenges, avgScore, completedTutorials).map(badge => `
                            <div class="text-center ${badge.earned ? '' : 'opacity-30'}">
                                <div class="text-4xl mb-2">${badge.icon}</div>
                                <div class="text-xs font-medium text-gray-700">${badge.name}</div>
                                ${badge.earned ? '<div class="text-xs text-green-600 mt-1">✓ 획득</div>' : ''}
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            
            <!-- Data Management -->
            <div class="mt-8 bg-white rounded-xl shadow-lg p-6">
                <h3 class="text-xl font-bold text-gray-900 mb-4">데이터 관리</h3>
                <div class="flex gap-4">
                    <button onclick="exportProgress()" 
                        class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
                        💾 진행 상황 내보내기
                    </button>
                    <button onclick="resetProgress()" 
                        class="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium">
                        🔄 진행 상황 초기화
                    </button>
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

function getAchievementMessage(completed, avgScore) {
    if (completed === 0) {
        return `
            <div class="bg-blue-50 p-4 rounded-lg">
                <div class="font-bold text-blue-900 mb-1">🚀 시작이 반이에요!</div>
                <div class="text-sm text-blue-700">첫 챌린지를 완료하고 프롬프트 마스터로의 여정을 시작하세요.</div>
            </div>
        `;
    } else if (completed < 10) {
        return `
            <div class="bg-green-50 p-4 rounded-lg">
                <div class="font-bold text-green-900 mb-1">👍 좋은 시작이에요!</div>
                <div class="text-sm text-green-700">계속 연습하면서 실력을 키워나가세요.</div>
            </div>
        `;
    } else if (completed < 20) {
        return `
            <div class="bg-yellow-50 p-4 rounded-lg">
                <div class="font-bold text-yellow-900 mb-1">🌟 중급자 수준!</div>
                <div class="text-sm text-yellow-700">이제 고급 기법들을 마스터할 차례입니다.</div>
            </div>
        `;
    } else if (completed < 30) {
        return `
            <div class="bg-purple-50 p-4 rounded-lg">
                <div class="font-bold text-purple-900 mb-1">🎯 고급자 수준!</div>
                <div class="text-sm text-purple-700">거의 다 왔어요! 마지막까지 파이팅!</div>
            </div>
        `;
    } else {
        return `
            <div class="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg">
                <div class="font-bold text-orange-900 mb-1">🏆 프롬프트 마스터!</div>
                <div class="text-sm text-orange-700">축하합니다! 모든 챌린지를 완료했습니다!</div>
            </div>
        `;
    }
}

function getBadges(completed, avgScore, tutorials) {
    return [
        {
            icon: '🎓',
            name: '첫 걸음',
            earned: completed >= 1
        },
        {
            icon: '📚',
            name: '학습자',
            earned: tutorials >= 3
        },
        {
            icon: '🎯',
            name: '도전자',
            earned: completed >= 10
        },
        {
            icon: '⭐',
            name: '우수생',
            earned: avgScore >= 80
        },
        {
            icon: '🏅',
            name: '중급자',
            earned: completed >= 15
        },
        {
            icon: '🚀',
            name: '고급자',
            earned: completed >= 25
        },
        {
            icon: '👑',
            name: '마스터',
            earned: completed >= 30 && avgScore >= 85
        },
        {
            icon: '💯',
            name: '완벽주의',
            earned: avgScore >= 90
        },
        {
            icon: '🔥',
            name: '열정',
            earned: completed >= 20
        }
    ];
}

function exportProgress() {
    const data = JSON.stringify(AppState.userProgress, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prompt-master-progress-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    alert('✅ 진행 상황이 내보내기되었습니다!');
}

function resetProgress() {
    if (confirm('정말로 모든 진행 상황을 초기화하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
        if (confirm('한 번 더 확인합니다. 정말 초기화하시겠습니까?')) {
            AppState.userProgress = {
                tutorialCompleted: [],
                challengesCompleted: [],
                scores: [],
                totalTime: 0,
                averageScore: 0
            };
            AppState.promptHistory = [];
            saveProgress();
            alert('✅ 진행 상황이 초기화되었습니다.');
            render();
        }
    }
}
