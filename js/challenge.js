// ============================================
// 챌린지 모드
// ============================================

let currentPrompt = '';
let startTime = null;
let hintsUsed = 0;

// 챌린지 목록 보기
function renderChallengeList() {
    const challenges = ChallengeData.challenges;
    const completed = AppState.userProgress.challengesCompleted || [];
    const scores = AppState.userProgress.scores || [];
    
    const beginnerChallenges = challenges.filter(c => c.level === 'beginner');
    const intermediateChallenges = challenges.filter(c => c.level === 'intermediate');
    const advancedChallenges = challenges.filter(c => c.level === 'advanced');
    
    const levelColors = {
        'beginner': 'bg-green-100 text-green-800 border-green-300',
        'intermediate': 'bg-yellow-100 text-yellow-800 border-yellow-300',
        'advanced': 'bg-red-100 text-red-800 border-red-300'
    };
    
    const levelNames = {
        'beginner': '초급',
        'intermediate': '중급',
        'advanced': '고급'
    };
    
    function renderChallengeCard(challenge, index) {
        const isCompleted = completed.includes(challenge.id);
        const score = scores[challenge.id] || 0;
        
        return `
            <div class="bg-white rounded-lg border-2 ${isCompleted ? 'border-green-300' : 'border-gray-200'} hover:shadow-lg transition-all cursor-pointer"
                 onclick="startChallenge(${index})">
                <div class="p-5">
                    <div class="flex items-start justify-between mb-3">
                        <div class="flex items-center gap-3">
                            <span class="text-2xl font-bold text-gray-400">#${challenge.id}</span>
                            <span class="px-2 py-1 rounded text-xs font-semibold ${levelColors[challenge.level]}">
                                ${levelNames[challenge.level]}
                            </span>
                        </div>
                        ${isCompleted ? `
                            <div class="flex items-center gap-2">
                                <span class="text-green-600 text-xl">✓</span>
                                <span class="text-sm font-bold text-green-600">${score}점</span>
                            </div>
                        ` : `
                            <span class="text-gray-400 text-xl">○</span>
                        `}
                    </div>
                    
                    <h3 class="text-lg font-bold text-gray-900 mb-2">
                        ${challenge.title}
                    </h3>
                    
                    <p class="text-sm text-gray-600 mb-3 line-clamp-2">
                        ${challenge.scenario}
                    </p>
                    
                    <div class="flex items-center justify-between text-xs">
                        <span class="text-gray-500">
                            ${challenge.category === 'teacher' ? '👨‍🏫 교육' : '💼 일반'}
                        </span>
                        <span class="text-primary font-semibold hover:underline">
                            시작하기 →
                        </span>
                    </div>
                </div>
            </div>
        `;
    }
    
    const beginnerCompleted = beginnerChallenges.filter(c => completed.includes(c.id)).length;
    const intermediateCompleted = intermediateChallenges.filter(c => completed.includes(c.id)).length;
    const advancedCompleted = advancedChallenges.filter(c => completed.includes(c.id)).length;
    
    return `
        <!-- Navigation -->
        <nav class="bg-white shadow-sm">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between h-16">
                    <div class="flex items-center space-x-4">
                        <button onclick="navigateTo('home')" class="text-gray-600 hover:text-primary">
                            ← 홈으로
                        </button>
                        <span class="text-xl font-bold text-gray-900">📚 챌린지 목록</span>
                    </div>
                    <div class="flex items-center space-x-4">
                        <span class="text-sm text-gray-600">
                            완료: ${completed.length} / ${challenges.length}
                        </span>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Main Content -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <!-- Stats Cards -->
            <div class="grid md:grid-cols-4 gap-4 mb-8">
                <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                    <div class="text-3xl font-bold mb-2">${challenges.length}</div>
                    <div class="text-blue-100 text-sm">전체 챌린지</div>
                </div>
                <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                    <div class="text-3xl font-bold mb-2">${beginnerCompleted}/${beginnerChallenges.length}</div>
                    <div class="text-green-100 text-sm">초급 완료</div>
                </div>
                <div class="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
                    <div class="text-3xl font-bold mb-2">${intermediateCompleted}/${intermediateChallenges.length}</div>
                    <div class="text-yellow-100 text-sm">중급 완료</div>
                </div>
                <div class="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white">
                    <div class="text-3xl font-bold mb-2">${advancedCompleted}/${advancedChallenges.length}</div>
                    <div class="text-red-100 text-sm">고급 완료</div>
                </div>
            </div>

            <!-- Beginner Challenges -->
            <div class="mb-10">
                <div class="flex items-center justify-between mb-4">
                    <h2 class="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <span class="text-green-600">🟢</span>
                        초급 챌린지
                    </h2>
                    <span class="text-sm text-gray-600">${beginnerCompleted}/${beginnerChallenges.length} 완료</span>
                </div>
                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    ${beginnerChallenges.map((c, i) => renderChallengeCard(c, i)).join('')}
                </div>
            </div>

            <!-- Intermediate Challenges -->
            <div class="mb-10">
                <div class="flex items-center justify-between mb-4">
                    <h2 class="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <span class="text-yellow-600">🟡</span>
                        중급 챌린지
                    </h2>
                    <span class="text-sm text-gray-600">${intermediateCompleted}/${intermediateChallenges.length} 완료</span>
                </div>
                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    ${intermediateChallenges.map((c, i) => renderChallengeCard(c, beginnerChallenges.length + i)).join('')}
                </div>
            </div>

            <!-- Advanced Challenges -->
            <div class="mb-10">
                <div class="flex items-center justify-between mb-4">
                    <h2 class="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <span class="text-red-600">🔴</span>
                        고급 챌린지
                    </h2>
                    <span class="text-sm text-gray-600">${advancedCompleted}/${advancedChallenges.length} 완료</span>
                </div>
                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    ${advancedChallenges.map((c, i) => renderChallengeCard(c, beginnerChallenges.length + intermediateChallenges.length + i)).join('')}
                </div>
            </div>
        </div>
    `;
}

// 챌린지 시작
function startChallenge(index) {
    AppState.currentChallenge = index;
    navigateTo('challenge');
}

function renderChallenge() {
    const challenge = ChallengeData.challenges[AppState.currentChallenge];
    const progress = ((AppState.currentChallenge + 1) / ChallengeData.challenges.length * 100).toFixed(0);
    
    const levelColors = {
        'beginner': 'bg-green-100 text-green-800',
        'intermediate': 'bg-yellow-100 text-yellow-800',
        'advanced': 'bg-red-100 text-red-800'
    };
    
    const levelNames = {
        'beginner': '초급',
        'intermediate': '중급',
        'advanced': '고급'
    };
    
    const categoryIcons = {
        'teacher': '👨‍🏫',
        'general': '💼'
    };
    
    startTime = Date.now();
    hintsUsed = 0;
    
    return `
        <!-- Navigation -->
        <nav class="bg-white shadow-sm">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between h-16">
                    <div class="flex items-center space-x-4">
                        <button onclick="navigateTo('challenge-list')" class="text-gray-600 hover:text-primary">
                            ← 목록으로
                        </button>
                        <span class="text-xl font-bold text-gray-900">챌린지 모드</span>
                    </div>
                    <div class="flex items-center space-x-4">
                        <span class="text-sm text-gray-600">
                            문제 ${AppState.currentChallenge + 1} / ${ChallengeData.challenges.length}
                        </span>
                        <button onclick="navigateTo('home')" class="text-gray-600 hover:text-primary text-sm">
                            홈으로
                        </button>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Progress Bar -->
        <div class="bg-white border-b">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm font-semibold text-gray-700">전체 진행률</span>
                    <span class="text-sm font-semibold text-primary">${progress}%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5">
                    <div class="bg-primary h-2.5 rounded-full progress-bar" style="width: ${progress}%"></div>
                </div>
            </div>
        </div>

        <!-- Main Content -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div class="grid lg:grid-cols-3 gap-6">
                <!-- Left: Problem Description -->
                <div class="lg:col-span-1">
                    <div class="bg-white rounded-xl shadow-lg p-6 sticky top-4">
                        <div class="flex items-center justify-between mb-4">
                            <span class="px-3 py-1 rounded-full text-xs font-semibold ${levelColors[challenge.level]}">
                                ${levelNames[challenge.level]}
                            </span>
                            <span class="text-2xl">${categoryIcons[challenge.category] || '💡'}</span>
                        </div>
                        
                        <h2 class="text-2xl font-bold text-gray-900 mb-4">
                            ${challenge.title}
                        </h2>
                        
                        <div class="space-y-4">
                            <div>
                                <h3 class="text-sm font-bold text-gray-700 mb-2">📖 시나리오</h3>
                                <p class="text-sm text-gray-600">${challenge.scenario}</p>
                            </div>
                            
                            <div>
                                <h3 class="text-sm font-bold text-gray-700 mb-2">🎯 목표</h3>
                                <p class="text-sm text-gray-600">${challenge.goal}</p>
                            </div>
                            
                            <div>
                                <h3 class="text-sm font-bold text-gray-700 mb-2">⚠️ 제약조건</h3>
                                <ul class="text-sm text-gray-600 space-y-1">
                                    ${challenge.constraints.map(c => `<li>• ${c}</li>`).join('')}
                                </ul>
                            </div>
                            
                            ${challenge.example ? `
                            <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                                <button 
                                    onclick="toggleExamplePrompt()"
                                    class="w-full flex items-center justify-between mb-2 text-left"
                                >
                                    <h3 class="text-sm font-bold text-gray-900">💡 추천 예시 프롬프트</h3>
                                    <svg id="exampleToggleIcon" class="w-5 h-5 text-gray-600 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                                    </svg>
                                </button>
                                <div id="examplePromptContent" class="hidden">
                                    <p class="text-xs font-semibold text-green-800 mb-2">${challenge.example.title}</p>
                                    <div class="bg-white p-3 rounded-lg mb-3 max-h-48 overflow-y-auto">
                                        <pre class="text-xs text-gray-700 whitespace-pre-wrap font-sans leading-relaxed" id="examplePromptText">${challenge.example.prompt}</pre>
                                    </div>
                                    <button 
                                        onclick="copyExamplePrompt()"
                                        class="w-full px-3 py-2 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition font-medium flex items-center justify-center gap-2"
                                    >
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                                        </svg>
                                        복사하기
                                    </button>
                                </div>
                            </div>
                            ` : ''}
                        </div>
                        
                        <!-- Navigation Buttons -->
                        <div class="mt-6 pt-4 border-t flex gap-2">
                            ${AppState.currentChallenge > 0 ? `
                                <button onclick="previousChallenge()" 
                                    class="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium">
                                    ← 이전
                                </button>
                            ` : ''}
                            ${AppState.currentChallenge < ChallengeData.challenges.length - 1 ? `
                                <button onclick="skipChallenge()" 
                                    class="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium">
                                    건너뛰기 →
                                </button>
                            ` : ''}
                        </div>
                    </div>
                </div>

                <!-- Center: Editor -->
                <div class="lg:col-span-2">
                    <div class="bg-white rounded-xl shadow-lg overflow-hidden">
                        <div class="bg-gray-800 px-6 py-3 flex items-center justify-between">
                            <span class="text-white font-semibold">프롬프트 작성</span>
                            <span id="charCount" class="text-gray-400 text-sm">0자</span>
                        </div>
                        
                        <div class="p-6">
                            <textarea 
                                id="promptEditor"
                                class="w-full h-96 font-code text-sm p-4 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none resize-none"
                                placeholder="여기에 프롬프트를 작성하세요...

팁:
- 명확하고 구체적으로 작성하세요
- 예시가 필요하면 Few-shot 기법을 사용하세요
- 출력 형식을 명확히 지정하세요
- 제약조건을 잊지 마세요"
                                oninput="updateCharCount()"
                            ></textarea>
                            
                            <div class="mt-4 flex justify-between items-center">
                                <button 
                                    onclick="showHints()"
                                    class="px-4 py-2 text-sm bg-yellow-100 text-yellow-800 rounded-lg hover:bg-yellow-200 transition font-medium">
                                    💡 힌트 보기 (${3 - hintsUsed}개 남음)
                                </button>
                                
                                <div class="flex gap-3">
                                    <button 
                                        onclick="clearPrompt()"
                                        class="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium">
                                        초기화
                                    </button>
                                    <button 
                                        onclick="submitPrompt()"
                                        class="px-6 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition font-medium shadow-lg">
                                        제출하기
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Hints Panel (Initially Hidden) -->
                    <div id="hintsPanel" class="mt-6 bg-yellow-50 rounded-xl shadow-lg p-6 hidden">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="text-lg font-bold text-gray-900">💡 힌트</h3>
                            <button onclick="closeHints()" class="text-gray-500 hover:text-gray-700">✕</button>
                        </div>
                        <div id="hintsContent" class="space-y-3">
                            <!-- Hints will be added here dynamically -->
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

function updateCharCount() {
    const editor = document.getElementById('promptEditor');
    const counter = document.getElementById('charCount');
    if (editor && counter) {
        counter.textContent = `${editor.value.length}자`;
        currentPrompt = editor.value;
    }
}

function clearPrompt() {
    const editor = document.getElementById('promptEditor');
    if (editor) {
        if (confirm('작성한 내용을 모두 지우시겠습니까?')) {
            editor.value = '';
            updateCharCount();
        }
    }
}

function showHints() {
    const challenge = ChallengeData.challenges[AppState.currentChallenge];
    const panel = document.getElementById('hintsPanel');
    const content = document.getElementById('hintsContent');
    
    if (hintsUsed >= 3) {
        alert('모든 힌트를 사용했습니다!');
        return;
    }
    
    hintsUsed++;
    
    // Show hint
    content.innerHTML = '';
    for (let i = 0; i < hintsUsed; i++) {
        const hint = document.createElement('div');
        hint.className = 'bg-white p-4 rounded-lg border-l-4 border-yellow-500';
        hint.innerHTML = `
            <div class="font-semibold text-gray-900 mb-1">힌트 ${i + 1}</div>
            <div class="text-sm text-gray-600">${challenge.hints[i]}</div>
        `;
        content.appendChild(hint);
    }
    
    panel.classList.remove('hidden');
    panel.classList.add('slide-in');
}

function closeHints() {
    const panel = document.getElementById('hintsPanel');
    panel.classList.add('hidden');
}

function submitPrompt() {
    const editor = document.getElementById('promptEditor');
    if (!editor || !editor.value.trim()) {
        alert('프롬프트를 작성해주세요!');
        return;
    }
    
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    currentPrompt = editor.value;
    
    // Evaluate the prompt
    evaluatePrompt(currentPrompt, timeSpent);
}

function calculateSimilarity(text1, text2) {
    // Normalize texts: remove extra whitespace, newlines, and convert to lowercase
    const normalize = (text) => {
        return text
            .toLowerCase()
            .replace(/\n+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    };
    
    const t1 = normalize(text1);
    const t2 = normalize(text2);
    
    // If texts are exactly the same or very close
    if (t1 === t2) {
        return 1.0;
    }
    
    // Check length similarity (must be within 10% or 100 characters)
    const lengthDiff = Math.abs(t1.length - t2.length);
    const maxLength = Math.max(t1.length, t2.length);
    const lengthSimilarity = 1 - (lengthDiff / maxLength);
    
    // If lengths are very different, not similar
    if (lengthSimilarity < 0.7 && lengthDiff > 100) {
        return 0;
    }
    
    // Calculate word-level similarity
    const words1 = t1.split(' ').filter(w => w.length > 1);
    const words2 = t2.split(' ').filter(w => w.length > 1);
    
    // Count common words (longer than 2 characters to avoid common particles)
    const commonWords = words1.filter(w => w.length > 2 && words2.includes(w));
    const wordSimilarity = commonWords.length / Math.max(words1.length, words2.length);
    
    // Check if one text contains a significant portion of the other
    let containsSimilarity = 0;
    if (t1.length > 50 && t2.length > 50) {
        // Check first 100 characters
        const start1 = t1.substring(0, Math.min(100, t1.length));
        const start2 = t2.substring(0, Math.min(100, t2.length));
        
        if (start1 === start2 || t1.includes(start2) || t2.includes(start1)) {
            containsSimilarity = 0.9;
        } else {
            // Check middle portion
            const mid1 = t1.substring(Math.floor(t1.length / 3), Math.floor(t1.length * 2 / 3));
            const mid2 = t2.substring(Math.floor(t2.length / 3), Math.floor(t2.length * 2 / 3));
            if (mid1.length > 30 && mid2.length > 30 && (t1.includes(mid2) || t2.includes(mid1))) {
                containsSimilarity = 0.85;
            }
        }
    }
    
    // Return the highest similarity score
    return Math.max(wordSimilarity, containsSimilarity, lengthSimilarity * wordSimilarity);
}

function evaluatePrompt(prompt, timeSpent) {
    const challenge = ChallengeData.challenges[AppState.currentChallenge];
    
    // Check if using example prompt (high similarity)
    let exampleSimilarity = 0;
    let expertSimilarity = 0;
    
    if (challenge.example) {
        exampleSimilarity = calculateSimilarity(prompt, challenge.example.prompt);
        console.log('예시 프롬프트 유사도:', exampleSimilarity);
    }
    
    if (challenge.expertAnswer) {
        expertSimilarity = calculateSimilarity(prompt, challenge.expertAnswer);
        console.log('전문가 답안 유사도:', expertSimilarity);
    }
    
    // 유사도 임계값을 낮춤 (0.6 이상이면 예시로 인정)
    const isUsingExample = exampleSimilarity > 0.6;
    const isUsingExpertAnswer = expertSimilarity > 0.6;
    
    console.log('예시 사용:', isUsingExample, '전문가 답안 사용:', isUsingExpertAnswer);
    
    let scores;
    
    if (isUsingExample || isUsingExpertAnswer) {
        // Very high scores for example/expert prompt (95-100)
        scores = {
            clarity: Math.min(25, 23 + Math.floor(Math.random() * 3)),
            structure: Math.min(25, 23 + Math.floor(Math.random() * 3)),
            completeness: Math.min(25, 24 + Math.floor(Math.random() * 2)),
            creativity: Math.min(25, 23 + Math.floor(Math.random() * 3))
        };
    } else {
        // Enhanced evaluation logic
        let clarityScore = 10;
        let structureScore = 10;
        let completenessScore = 10;
        let creativityScore = 10;
        
        // Clarity: length and clear instructions
        if (prompt.length > 50) clarityScore += 3;
        if (prompt.length > 100) clarityScore += 4;
        if (prompt.length > 200) clarityScore += 3;
        if (prompt.includes('요구사항') || prompt.includes('조건')) clarityScore += 3;
        if (prompt.includes(':') || prompt.includes('•') || prompt.includes('-')) clarityScore += 2;
        
        // Structure: examples and format
        if (prompt.includes('예시') || prompt.includes('example')) structureScore += 5;
        if (prompt.includes('형식') || prompt.includes('출력') || prompt.includes('format')) structureScore += 4;
        if (prompt.includes('1.') || prompt.includes('1)') || prompt.includes('①')) structureScore += 4;
        const exampleCount = (prompt.match(/예시|example/gi) || []).length;
        if (exampleCount >= 2) structureScore += 3;
        
        // Completeness: constraints and details
        challenge.constraints.forEach(constraint => {
            const keywords = constraint.split(' ').filter(w => w.length > 2);
            if (keywords.some(k => prompt.includes(k))) {
                completenessScore += 2;
            }
        });
        if (prompt.length > 150) completenessScore += 3;
        if (prompt.includes('주의') || prompt.includes('중요') || prompt.includes('반드시')) completenessScore += 2;
        
        // Creativity: role playing, specific instructions
        if (prompt.includes('당신은') || prompt.includes('역할')) creativityScore += 4;
        if (prompt.includes('구체적') || prompt.includes('자세히') || prompt.includes('상세')) creativityScore += 3;
        if (prompt.split('\n').length > 5) creativityScore += 3;
        if (prompt.includes('단계') || prompt.includes('step')) creativityScore += 3;
        
        scores = {
            clarity: Math.min(25, clarityScore),
            structure: Math.min(25, structureScore),
            completeness: Math.min(25, completenessScore),
            creativity: Math.min(25, creativityScore)
        };
    }
    
    // Deduct points for hints used
    const hintPenalty = hintsUsed * 3;
    const totalScore = Math.max(0, Object.values(scores).reduce((a, b) => a + b, 0) - hintPenalty);
    
    // Save progress
    AppState.userProgress.challengesCompleted.push(challenge.id);
    AppState.userProgress.scores.push(totalScore);
    AppState.userProgress.averageScore = 
        AppState.userProgress.scores.reduce((a, b) => a + b, 0) / AppState.userProgress.scores.length;
    saveProgress();
    
    // Show feedback modal
    showFeedbackModal(scores, totalScore, timeSpent, challenge);
}

function showFeedbackModal(scores, totalScore, timeSpent, challenge) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 fade-in';
    modal.onclick = (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    };
    
    const grade = totalScore >= 90 ? 'A+' : totalScore >= 80 ? 'A' : totalScore >= 70 ? 'B+' : totalScore >= 60 ? 'B' : 'C';
    const gradeColor = totalScore >= 80 ? 'text-green-600' : totalScore >= 60 ? 'text-yellow-600' : 'text-orange-600';
    
    modal.innerHTML = `
        <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto" onclick="event.stopPropagation()">
            <div class="bg-gradient-to-r from-primary to-secondary text-white p-6 rounded-t-2xl">
                <div class="text-center">
                    <div class="text-6xl mb-2 celebrate">🎉</div>
                    <h2 class="text-3xl font-bold mb-2">평가 완료!</h2>
                    <div class="text-5xl font-bold ${gradeColor} mt-4">${totalScore}점 (${grade})</div>
                </div>
            </div>
            
            <div class="p-6 space-y-6">
                <!-- Score Breakdown -->
                <div>
                    <h3 class="font-bold text-lg mb-4 text-gray-900">📊 상세 점수</h3>
                    <div class="space-y-3">
                        ${Object.entries(scores).map(([key, value]) => {
                            const labels = {
                                clarity: '명확성',
                                structure: '구조화',
                                completeness: '완성도',
                                creativity: '창의성'
                            };
                            const percentage = (value / 25 * 100).toFixed(0);
                            return `
                                <div>
                                    <div class="flex justify-between text-sm mb-1">
                                        <span class="font-medium text-gray-700">${labels[key]}</span>
                                        <span class="font-bold text-primary">${value}/25</span>
                                    </div>
                                    <div class="w-full bg-gray-200 rounded-full h-2">
                                        <div class="bg-primary rounded-full h-2 progress-bar" style="width: ${percentage}%"></div>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                    ${hintsUsed > 0 ? `
                        <div class="mt-3 text-sm text-yellow-700 bg-yellow-50 p-3 rounded-lg">
                            💡 힌트 사용: -${hintsUsed * 3}점
                        </div>
                    ` : ''}
                </div>
                
                <!-- Time Spent -->
                <div class="bg-blue-50 p-4 rounded-lg">
                    <div class="flex items-center justify-between">
                        <span class="text-sm font-medium text-gray-700">⏱️ 소요 시간</span>
                        <span class="font-bold text-blue-600">${Math.floor(timeSpent / 60)}분 ${timeSpent % 60}초</span>
                    </div>
                </div>
                
                <!-- Feedback -->
                <div>
                    <h3 class="font-bold text-lg mb-3 text-gray-900">💬 피드백</h3>
                    <div class="bg-gray-50 p-4 rounded-lg space-y-2 text-sm text-gray-700">
                        <p><strong>잘한 점:</strong> ${getFeedback(totalScore, 'good')}</p>
                        <p><strong>개선할 점:</strong> ${getFeedback(totalScore, 'improve')}</p>
                        <p><strong>다음 단계:</strong> ${getFeedback(totalScore, 'next')}</p>
                    </div>
                </div>
                
                <!-- Expert Answer -->
                <div>
                    <h3 class="font-bold text-lg mb-3 text-gray-900">✅ 전문가 예시 답안</h3>
                    <div class="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                        <pre class="text-sm text-gray-700 whitespace-pre-wrap font-sans">${challenge.expertAnswer}</pre>
                    </div>
                </div>
                
                <!-- Actions -->
                <div class="flex gap-3">
                    <button 
                        onclick="retryChallenge()"
                        class="flex-1 px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition font-medium">
                        🔄 다시 시도
                    </button>
                    ${AppState.currentChallenge < ChallengeData.challenges.length - 1 ? `
                        <button 
                            onclick="nextChallenge()"
                            class="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-opacity-90 transition font-medium shadow-lg">
                            다음 문제 →
                        </button>
                    ` : `
                        <button 
                            onclick="completeChallenges()"
                            class="flex-1 px-6 py-3 bg-success text-white rounded-lg hover:bg-opacity-90 transition font-medium shadow-lg">
                            완료! 🎉
                        </button>
                    `}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function getFeedback(score, type) {
    if (type === 'good') {
        if (score >= 80) return '프롬프트가 명확하고 구조화되어 있습니다. 제약조건도 잘 반영했어요!';
        if (score >= 60) return '기본적인 요구사항을 잘 이해하고 작성했습니다.';
        return '프롬프트 작성을 시도한 것이 좋습니다. 계속 연습해봐요!';
    }
    
    if (type === 'improve') {
        if (score >= 80) return '더 구체적인 예시를 추가하면 완벽할 것 같아요.';
        if (score >= 60) return '출력 형식을 더 명확히 지정하고, 예시를 추가해보세요.';
        return '제약조건을 다시 확인하고, Few-shot 기법을 활용해보세요.';
    }
    
    if (type === 'next') {
        if (score >= 80) return '고급 기법들을 학습하고 더 복잡한 문제에 도전해보세요!';
        if (score >= 60) return '튜토리얼 모드에서 중급 기법들을 복습해보세요.';
        return '튜토리얼 모드로 돌아가서 기초를 다시 학습하는 것을 추천합니다.';
    }
}

function retryChallenge() {
    // Close modal
    const modal = document.querySelector('.fixed');
    if (modal) document.body.removeChild(modal);
    
    // Clear editor
    const editor = document.getElementById('promptEditor');
    if (editor) {
        editor.value = '';
        updateCharCount();
    }
    
    // Reset hints
    hintsUsed = 0;
    closeHints();
    
    // Restart timer
    startTime = Date.now();
}

function nextChallenge() {
    // Close modal
    const modal = document.querySelector('.fixed');
    if (modal) document.body.removeChild(modal);
    
    // Move to next challenge
    if (AppState.currentChallenge < ChallengeData.challenges.length - 1) {
        AppState.currentChallenge++;
        render();
    }
}

function previousChallenge() {
    if (AppState.currentChallenge > 0) {
        AppState.currentChallenge--;
        render();
    }
}

function skipChallenge() {
    if (confirm('이 문제를 건너뛰시겠습니까?')) {
        nextChallenge();
    }
}

function completeChallenges() {
    // Close modal
    const modal = document.querySelector('.fixed');
    if (modal) document.body.removeChild(modal);
    
    // Show completion message
    alert('🎉 축하합니다! 모든 챌린지를 완료했습니다!');
    navigateTo('dashboard');
}

// 예시 프롬프트 토글
function toggleExamplePrompt() {
    const content = document.getElementById('examplePromptContent');
    const icon = document.getElementById('exampleToggleIcon');
    
    if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        icon.style.transform = 'rotate(180deg)';
    } else {
        content.classList.add('hidden');
        icon.style.transform = 'rotate(0deg)';
    }
}

function copyExamplePrompt() {
    const textElement = document.getElementById('examplePromptText');
    if (!textElement) {
        alert('복사할 내용을 찾을 수 없습니다.');
        return;
    }
    
    const promptText = textElement.textContent;
    
    // 에디터에 바로 붙여넣기 (선택 사항)
    const editor = document.getElementById('promptEditor');
    if (editor && confirm('에디터에 바로 붙여넣으시겠습니까? (취소하면 클립보드에만 복사됩니다)')) {
        editor.value = promptText;
        editor.focus();
        
        // 글자 수 업데이트
        const charCount = document.getElementById('charCount');
        if (charCount) {
            charCount.textContent = `${promptText.length}자`;
        }
    }
    
    // 클립보드에 복사
    navigator.clipboard.writeText(promptText).then(() => {
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-green-600 text-white px-6 py-4 rounded-lg shadow-xl z-50 fade-in';
        notification.innerHTML = `
            <div class="flex items-center">
                <span class="text-2xl mr-3">✅</span>
                <div>
                    <div class="font-bold">예시 프롬프트가 복사되었습니다!</div>
                    <div class="text-sm opacity-90">에디터에 붙여넣고 제출하면 95점 이상 획득!</div>
                </div>
            </div>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }).catch((err) => {
        console.error('복사 실패:', err);
        alert('복사에 실패했습니다. 텍스트를 직접 선택해서 복사해주세요.');
    });
}

function copyChallengeExample(promptText) {
    navigator.clipboard.writeText(promptText).then(() => {
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-green-600 text-white px-6 py-4 rounded-lg shadow-xl z-50 fade-in';
        notification.innerHTML = `
            <div class="flex items-center">
                <span class="text-2xl mr-3">✅</span>
                <div>
                    <div class="font-bold">예시 프롬프트가 복사되었습니다!</div>
                    <div class="text-sm opacity-90">참고하여 나만의 프롬프트를 작성해보세요</div>
                </div>
            </div>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }).catch(() => {
        alert('복사에 실패했습니다');
    });
}
