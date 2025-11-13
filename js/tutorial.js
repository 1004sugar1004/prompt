// ============================================
// 튜토리얼 모드 - 학습 콘텐츠 데이터
// ============================================

const TutorialChapters = [
    // 기초 레벨
    {
        id: 'basic-1',
        level: 'basic',
        title: '프롬프트란 무엇인가?',
        description: 'AI와 대화하는 방법의 기초를 이해합니다',
        content: `
            <h3 class="text-2xl font-bold mb-4">프롬프트의 정의</h3>
            <p class="mb-4 text-gray-700">
                프롬프트(Prompt)는 AI 언어 모델에게 전달하는 <strong>입력 텍스트</strong>입니다. 
                마치 질문을 하거나 지시를 내리는 것처럼, 프롬프트를 통해 AI가 어떤 응답을 생성할지 결정됩니다.
            </p>
            
            <div class="bg-blue-50 p-4 rounded-lg mb-4">
                <h4 class="font-bold mb-2">💡 핵심 개념</h4>
                <ul class="list-disc list-inside space-y-1 text-gray-700">
                    <li>프롬프트 = AI에게 주는 지시사항</li>
                    <li>명확한 프롬프트 → 정확한 결과</li>
                    <li>모호한 프롬프트 → 예측 불가능한 결과</li>
                </ul>
            </div>

            <h4 class="font-bold mb-3 mt-6">좋은 프롬프트의 특징</h4>
            <div class="grid md:grid-cols-2 gap-4 mb-6">
                <div class="border border-green-300 bg-green-50 p-4 rounded-lg">
                    <div class="text-xl mb-2">✅ 좋은 예시</div>
                    <div class="font-code text-sm bg-white p-3 rounded">
                        "초등학교 5학년 학생들을 위한 광합성 설명을 3문장으로 작성해주세요. 쉬운 단어를 사용해주세요."
                    </div>
                    <div class="mt-2 text-xs text-gray-600">
                        👍 대상, 주제, 길이, 스타일이 명확함
                    </div>
                </div>
                <div class="border border-red-300 bg-red-50 p-4 rounded-lg">
                    <div class="text-xl mb-2">❌ 나쁜 예시</div>
                    <div class="font-code text-sm bg-white p-3 rounded">
                        "광합성 설명해줘"
                    </div>
                    <div class="mt-2 text-xs text-gray-600">
                        👎 너무 모호하고 구체적이지 않음
                    </div>
                </div>
            </div>
        `,
        examples: [
            {
                title: '학급 규칙 작성',
                prompt: '초등학교 3학년 학급 규칙 5가지를 작성해주세요.\n\n요구사항:\n- 긍정적인 표현 사용\n- 학생들이 이해하기 쉬운 문장\n- 각 규칙은 한 문장으로\n- 존중, 책임, 협력 등의 가치 포함',
                note: '긍정적 표현과 명확한 기준이 포함됨'
            },
            {
                title: '학부모 상담 일정 안내문',
                prompt: '학부모 상담 주간 안내문을 작성해주세요.\n\n포함 사항:\n- 기간: 11월 20일~24일\n- 상담 시간: 1인당 15분\n- 신청 방법: 알림장 회신\n- 신청 마감: 11월 15일\n\n톤: 정중하고 명확하게',
                note: '필수 정보가 구조화되어 있음'
            },
            {
                title: '독서 감상문 작성 안내',
                prompt: '초등학교 5학년 학생들을 위한 독서 감상문 작성 가이드를 3단계로 만들어주세요.\n\n각 단계는:\n- 단계 제목\n- 구체적인 설명 (2-3문장)\n- 예시 질문 1개',
                note: '단계별 구조와 예시 요청이 명확함'
            }
        ],
        exercise: {
            prompt: '다음 상황에 맞는 프롬프트를 작성해보세요:\n\n상황: 중학생들에게 피타고라스 정리를 설명하는 짧은 글이 필요합니다.',
            placeholder: '여기에 프롬프트를 작성하세요...',
            hint: '대상(중학생), 주제(피타고라스 정리), 형식(짧은 글), 스타일(이해하기 쉬운)을 명시해보세요.',
            evaluation: (userPrompt) => {
                const includes = {
                    target: userPrompt.includes('중학생') || userPrompt.includes('학생'),
                    topic: userPrompt.includes('피타고라스'),
                    format: userPrompt.includes('짧') || userPrompt.includes('간단') || userPrompt.includes('요약'),
                    style: userPrompt.includes('쉽') || userPrompt.includes('이해')
                };
                const score = Object.values(includes).filter(v => v).length * 25;
                return {
                    score,
                    feedback: `
                        ${includes.target ? '✅' : '❌'} 대상 명시 (중학생)<br>
                        ${includes.topic ? '✅' : '❌'} 주제 포함 (피타고라스 정리)<br>
                        ${includes.format ? '✅' : '❌'} 형식 지정 (짧은 글)<br>
                        ${includes.style ? '✅' : '❌'} 스타일 요청 (쉬운 설명)
                    `
                };
            }
        }
    },
    {
        id: 'basic-2',
        level: 'basic',
        title: '제로샷 프롬프팅',
        description: '예시 없이 AI에게 작업을 요청하는 방법',
        content: `
            <h3 class="text-2xl font-bold mb-4">제로샷(Zero-shot) 프롬프팅</h3>
            <p class="mb-4 text-gray-700">
                제로샷 프롬프팅은 <strong>예시를 제공하지 않고</strong> 작업 지시만으로 AI가 응답하도록 하는 가장 기본적인 방법입니다.
            </p>

            <div class="bg-purple-50 p-4 rounded-lg mb-6">
                <h4 class="font-bold mb-2">📌 특징</h4>
                <ul class="list-disc list-inside space-y-1 text-gray-700">
                    <li>가장 간단하고 빠른 방법</li>
                    <li>AI의 사전 학습 지식에 의존</li>
                    <li>간단한 작업에 효과적</li>
                    <li>복잡한 작업은 결과가 불안정할 수 있음</li>
                </ul>
            </div>

            <h4 class="font-bold mb-3">실전 예시</h4>
            <div class="space-y-4 mb-6">
                <div class="border-l-4 border-blue-500 bg-gray-50 p-4">
                    <div class="text-sm text-gray-600 mb-2">프롬프트</div>
                    <div class="font-code text-sm">
                        다음 영화 리뷰의 감정을 POSITIVE, NEGATIVE, NEUTRAL 중 하나로 분류하세요.<br><br>
                        리뷰: "영상미는 훌륭했지만 스토리가 너무 평범했어요."<br>
                        감정:
                    </div>
                </div>
                <div class="border-l-4 border-green-500 bg-gray-50 p-4">
                    <div class="text-sm text-gray-600 mb-2">예상 출력</div>
                    <div class="font-code text-sm">NEUTRAL</div>
                </div>
            </div>

            <div class="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                <h4 class="font-bold mb-2">⚠️ 주의사항</h4>
                <p class="text-sm text-gray-700">
                    제로샷은 AI가 작업을 "이미 알고 있다"고 가정합니다. 
                    AI가 이해하지 못하는 특수한 규칙이나 형식이 필요하다면 퓨샷 프롬프팅을 사용하세요.
                </p>
            </div>
        `,
        examples: [
            {
                title: '수업 자료 요약',
                prompt: '다음 역사 자료를 중학생이 이해할 수 있도록 3문장으로 요약해주세요.\n\n[자료 내용]\n\n요구사항:\n- 핵심 내용만 포함\n- 어려운 용어는 쉽게 풀어서\n- 연도와 중요 인물 명시',
                note: '예시 없이 작업만 명확히 지시'
            },
            {
                title: '학생 행동 관찰 기록',
                prompt: '다음 관찰 내용을 객관적으로 기록해주세요.\n\n관찰: [학생 행동 설명]\n\n형식:\n- 날짜와 시간\n- 상황 설명 (객관적 사실)\n- 특이사항',
                note: '형식을 명확히 지정하여 일관성 확보'
            },
            {
                title: '과학 실험 보고서 검토',
                prompt: '다음 실험 보고서의 문제점을 찾아 3가지 개선 방안을 제시해주세요.\n\n[보고서 내용]\n\n평가 기준:\n- 실험 과정의 논리성\n- 결과 기록의 정확성\n- 결론의 타당성',
                note: '평가 기준을 제시하여 정확한 분석 유도'
            }
        ],
        exercise: {
            prompt: '제로샷 프롬프팅으로 다음 작업을 수행하는 프롬프트를 작성하세요:\n\n작업: 학생 성적(점수)을 A, B, C, D, F 등급으로 변환',
            placeholder: '예: "다음 점수를 등급으로 변환하세요. 90점 이상 A, 80점 이상 B..."',
            hint: '작업 설명, 등급 기준, 출력 형식을 명확히 지정하세요.',
            evaluation: (userPrompt) => {
                const includes = {
                    task: userPrompt.includes('등급') || userPrompt.includes('변환'),
                    criteria: /\d{2}/.test(userPrompt), // 숫자 기준 포함
                    format: userPrompt.includes('A') && userPrompt.includes('B'),
                    clear: userPrompt.length > 30
                };
                const score = Object.values(includes).filter(v => v).length * 25;
                return {
                    score,
                    feedback: `
                        ${includes.task ? '✅' : '❌'} 작업 명시 (등급 변환)<br>
                        ${includes.criteria ? '✅' : '❌'} 등급 기준 제시 (점수 범위)<br>
                        ${includes.format ? '✅' : '❌'} 출력 형식 지정 (A, B, C...)<br>
                        ${includes.clear ? '✅' : '❌'} 충분히 상세한 설명
                    `
                };
            }
        }
    },
    {
        id: 'basic-3',
        level: 'basic',
        title: '원샷 & 퓨샷 프롬프팅',
        description: '예시를 제공하여 AI의 이해도를 높입니다',
        content: `
            <h3 class="text-2xl font-bold mb-4">원샷 & 퓨샷 프롬프팅</h3>
            <p class="mb-4 text-gray-700">
                <strong>원샷(One-shot)</strong>은 1개의 예시를, <strong>퓨샷(Few-shot)</strong>은 여러 개의 예시를 제공하여 
                AI가 패턴을 학습하도록 합니다.
            </p>

            <div class="grid md:grid-cols-2 gap-4 mb-6">
                <div class="bg-blue-50 p-4 rounded-lg">
                    <h4 class="font-bold mb-2">🎯 원샷 (1개 예시)</h4>
                    <ul class="text-sm space-y-1 text-gray-700">
                        <li>• 간단한 패턴 제시</li>
                        <li>• 빠르고 효율적</li>
                        <li>• 명확한 작업에 적합</li>
                    </ul>
                </div>
                <div class="bg-purple-50 p-4 rounded-lg">
                    <h4 class="font-bold mb-2">🎯 퓨샷 (3-5개 예시)</h4>
                    <ul class="text-sm space-y-1 text-gray-700">
                        <li>• 복잡한 패턴 학습</li>
                        <li>• 일관성 향상</li>
                        <li>• 다양한 케이스 대응</li>
                    </ul>
                </div>
            </div>

            <h4 class="font-bold mb-3">퓨샷 프롬프팅 예시</h4>
            <div class="border bg-gray-50 p-4 rounded-lg font-code text-sm mb-4">
                <div class="text-gray-600 mb-2">프롬프트:</div>
                학생의 출석 상태를 이모지로 변환해주세요.<br><br>
                예시 1:<br>
                입력: 출석<br>
                출력: ✅ 출석<br><br>
                예시 2:<br>
                입력: 지각<br>
                출력: ⏰ 지각<br><br>
                예시 3:<br>
                입력: 결석<br>
                출력: ❌ 결석<br><br>
                이제 변환해주세요:<br>
                입력: 조퇴<br>
                출력:
            </div>

            <div class="bg-green-50 border border-green-200 p-4 rounded-lg">
                <h4 class="font-bold mb-2">✨ 언제 사용하나요?</h4>
                <ul class="text-sm space-y-2 text-gray-700">
                    <li><strong>✓ 특정 형식</strong> - JSON, 표, 특수 구조</li>
                    <li><strong>✓ 도메인 특화</strong> - 전문 용어, 특수 규칙</li>
                    <li><strong>✓ 일관성 필요</strong> - 여러 항목 처리 시</li>
                    <li><strong>✓ 제로샷 실패</strong> - 결과가 불안정할 때</li>
                </ul>
            </div>
        `,
        exercise: {
            prompt: '퓨샷 프롬프팅으로 학생 과제 평가를 작성하는 프롬프트를 만드세요.\n\n요구사항: 2-3개의 예시 포함, 평가 기준과 형식 명시',
            placeholder: '예시를 포함한 프롬프트를 작성하세요...',
            hint: '좋은 예시, 보통 예시, 미흡한 예시를 각각 제시하고, 일관된 형식을 보여주세요.',
            evaluation: (userPrompt) => {
                const exampleCount = (userPrompt.match(/예시|example/gi) || []).length;
                const includes = {
                    examples: exampleCount >= 2,
                    criteria: userPrompt.includes('평가') || userPrompt.includes('기준'),
                    format: userPrompt.includes('입력') && userPrompt.includes('출력'),
                    variety: userPrompt.length > 100
                };
                const score = Object.values(includes).filter(v => v).length * 25;
                return {
                    score,
                    feedback: `
                        ${includes.examples ? '✅' : '❌'} 2개 이상 예시 제공 (${exampleCount}개)<br>
                        ${includes.criteria ? '✅' : '❌'} 평가 기준 명시<br>
                        ${includes.format ? '✅' : '❌'} 입력-출력 형식 제시<br>
                        ${includes.variety ? '✅' : '❌'} 충분히 상세한 설명
                    `
                };
            }
        }
    },
    
    // 중급 레벨
    {
        id: 'intermediate-1',
        level: 'intermediate',
        title: '역할 프롬프팅',
        description: 'AI에게 특정 전문가 역할을 부여합니다',
        content: `
            <h3 class="text-2xl font-bold mb-4">역할(Role) 프롬프팅</h3>
            <p class="mb-4 text-gray-700">
                AI에게 <strong>특정 역할이나 페르소나</strong>를 부여하면, 해당 역할에 맞는 지식과 어조로 응답합니다.
            </p>

            <div class="bg-indigo-50 p-4 rounded-lg mb-6">
                <h4 class="font-bold mb-2">🎭 역할의 효과</h4>
                <ul class="list-disc list-inside space-y-1 text-gray-700">
                    <li>전문성 향상 - 해당 분야의 깊이 있는 답변</li>
                    <li>어조 조정 - 역할에 맞는 말투와 스타일</li>
                    <li>관점 제공 - 특정 시각에서의 분석</li>
                    <li>신뢰도 증가 - 일관된 캐릭터 유지</li>
                </ul>
            </div>

            <h4 class="font-bold mb-3">역할 프롬프팅 구조</h4>
            <div class="border-l-4 border-primary bg-gray-50 p-4 rounded-lg mb-4 font-code text-sm">
                당신은 [역할/직업]입니다.<br>
                [추가 배경 정보나 전문성]<br><br>
                [구체적인 작업 요청]
            </div>

            <h4 class="font-bold mb-3">교사를 위한 실전 예시</h4>
            <div class="space-y-3">
                <div class="border bg-blue-50 p-4 rounded-lg">
                    <div class="font-bold text-sm mb-2">예시 1: 상담 교사</div>
                    <div class="font-code text-xs">
                        당신은 10년 경력의 학교 상담 교사입니다. 학생들의 고민을 공감적으로 경청하고, 
                        실질적인 조언을 제공하는 것이 전문입니다.<br><br>
                        다음 학생의 고민에 대해 조언해주세요: "친구들과 잘 어울리지 못해서 힘들어요."
                    </div>
                </div>
                <div class="border bg-green-50 p-4 rounded-lg">
                    <div class="font-bold text-sm mb-2">예시 2: 수학 교사</div>
                    <div class="font-code text-xs">
                        당신은 중학교 수학 교사입니다. 복잡한 개념을 일상생활의 예시를 들어 
                        쉽게 설명하는 것이 특기입니다.<br><br>
                        함수의 개념을 중학생이 이해하기 쉽게 설명해주세요.
                    </div>
                </div>
            </div>

            <div class="mt-6 bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                <h4 class="font-bold mb-2">💡 팁</h4>
                <p class="text-sm text-gray-700">
                    역할을 부여할 때는 <strong>구체적인 경력, 전문성, 특징</strong>을 함께 명시하면 
                    더 풍부하고 정확한 답변을 얻을 수 있습니다.
                </p>
            </div>
        `,
        exercise: {
            prompt: '초등학교 과학 교사 역할로 "계절이 왜 바뀌는지" 설명하는 프롬프트를 작성하세요.',
            placeholder: '역할 설정과 함께 작성하세요...',
            hint: '교사의 경력, 특기, 대상 학년, 설명 방식 등을 구체적으로 명시하세요.',
            evaluation: (userPrompt) => {
                const includes = {
                    role: userPrompt.includes('교사') || userPrompt.includes('선생님'),
                    expertise: userPrompt.includes('과학') || userPrompt.includes('초등'),
                    task: userPrompt.includes('계절'),
                    detail: userPrompt.length > 50 && (userPrompt.includes('경력') || userPrompt.includes('특기') || userPrompt.includes('쉽게'))
                };
                const score = Object.values(includes).filter(v => v).length * 25;
                return {
                    score,
                    feedback: `
                        ${includes.role ? '✅' : '❌'} 역할 명시 (교사)<br>
                        ${includes.expertise ? '✅' : '❌'} 전문 분야 지정 (과학, 초등)<br>
                        ${includes.task ? '✅' : '❌'} 작업 명확화 (계절 설명)<br>
                        ${includes.detail ? '✅' : '❌'} 구체적인 특성 추가
                    `
                };
            }
        }
    },
    {
        id: 'intermediate-2',
        level: 'intermediate',
        title: '시스템 프롬프팅',
        description: '출력 형식과 제약 조건을 명확히 지정합니다',
        content: `
            <h3 class="text-2xl font-bold mb-4">시스템 프롬프팅</h3>
            <p class="mb-4 text-gray-700">
                시스템 프롬프팅은 AI의 <strong>전체적인 동작 방식, 출력 형식, 제약 조건</strong>을 설정합니다.
            </p>

            <div class="bg-purple-50 p-4 rounded-lg mb-6">
                <h4 class="font-bold mb-2">⚙️ 시스템 프롬프트의 구성 요소</h4>
                <ul class="list-disc list-inside space-y-1 text-gray-700">
                    <li><strong>출력 형식</strong> - JSON, Markdown, 표 등</li>
                    <li><strong>제약 조건</strong> - 길이, 톤, 스타일 제한</li>
                    <li><strong>금지 사항</strong> - 하지 말아야 할 것</li>
                    <li><strong>우선순위</strong> - 무엇을 먼저 고려할지</li>
                </ul>
            </div>

            <h4 class="font-bold mb-3">실전 예시: JSON 형식 출력</h4>
            <div class="border bg-gray-50 p-4 rounded-lg font-code text-xs mb-4">
                <div class="text-gray-600 mb-2">프롬프트:</div>
                학생 성적 데이터를 다음 JSON 형식으로 변환하세요.<br>
                반드시 유효한 JSON만 출력하고, 다른 텍스트는 포함하지 마세요.<br><br>
                형식:<br>
                {<br>
                &nbsp;&nbsp;"name": "학생명",<br>
                &nbsp;&nbsp;"score": 점수(숫자),<br>
                &nbsp;&nbsp;"grade": "등급"<br>
                }<br><br>
                변환할 데이터: 김철수, 85점, B등급
            </div>

            <h4 class="font-bold mb-3">제약 조건 예시</h4>
            <div class="grid md:grid-cols-2 gap-4">
                <div class="border-l-4 border-blue-500 bg-blue-50 p-3">
                    <div class="font-bold text-sm mb-1">길이 제한</div>
                    <div class="text-xs">100단어 이내, 3문장 이내</div>
                </div>
                <div class="border-l-4 border-green-500 bg-green-50 p-3">
                    <div class="font-bold text-sm mb-1">어조 제한</div>
                    <div class="text-xs">공식적, 친근한, 전문적인</div>
                </div>
                <div class="border-l-4 border-purple-500 bg-purple-50 p-3">
                    <div class="font-bold text-sm mb-1">형식 제한</div>
                    <div class="text-xs">불릿 포인트, 번호 목록, 표</div>
                </div>
                <div class="border-l-4 border-red-500 bg-red-50 p-3">
                    <div class="font-bold text-sm mb-1">금지 사항</div>
                    <div class="text-xs">비속어 금지, 개인정보 제외</div>
                </div>
            </div>

            <div class="mt-6 bg-green-50 border border-green-200 p-4 rounded-lg">
                <h4 class="font-bold mb-2">🎯 활용 팁</h4>
                <p class="text-sm text-gray-700 mb-2">
                    시스템 프롬프트는 프로그램에서 사용할 때 특히 유용합니다. 
                    일관된 형식의 출력을 보장하여 파싱과 처리가 쉬워집니다.
                </p>
            </div>
        `,
        exercise: {
            prompt: '학생 출결 데이터를 표 형식으로 정리하는 시스템 프롬프트를 작성하세요.\n\n요구사항: 출력 형식, 제약 조건, 금지 사항을 모두 포함',
            placeholder: '형식, 제약, 금지사항을 명시하여 작성하세요...',
            hint: 'Markdown 표 형식을 지정하고, 어떤 정보를 포함/제외할지 명확히 하세요.',
            evaluation: (userPrompt) => {
                const includes = {
                    format: userPrompt.includes('형식') || userPrompt.includes('표') || userPrompt.includes('format'),
                    constraint: userPrompt.includes('제약') || userPrompt.includes('조건') || userPrompt.includes('이내'),
                    prohibition: userPrompt.includes('금지') || userPrompt.includes('제외') || userPrompt.includes('하지'),
                    specific: userPrompt.length > 60
                };
                const score = Object.values(includes).filter(v => v).length * 25;
                return {
                    score,
                    feedback: `
                        ${includes.format ? '✅' : '❌'} 출력 형식 지정<br>
                        ${includes.constraint ? '✅' : '❌'} 제약 조건 명시<br>
                        ${includes.prohibition ? '✅' : '❌'} 금지 사항 포함<br>
                        ${includes.specific ? '✅' : '❌'} 충분히 구체적인 지시
                    `
                };
            }
        }
    },
    {
        id: 'intermediate-3',
        level: 'intermediate',
        title: 'Chain-of-Thought (CoT)',
        description: '단계별 사고 과정을 통해 복잡한 문제를 해결합니다',
        content: `
            <h3 class="text-2xl font-bold mb-4">Chain-of-Thought (사고 연쇄)</h3>
            <p class="mb-4 text-gray-700">
                CoT는 AI가 <strong>중간 추론 단계를 명시적으로 보여주도록</strong> 유도하여, 
                복잡한 문제를 단계별로 해결하게 합니다.
            </p>

            <div class="bg-orange-50 p-4 rounded-lg mb-6">
                <h4 class="font-bold mb-2">🧠 CoT의 장점</h4>
                <ul class="list-disc list-inside space-y-1 text-gray-700">
                    <li>복잡한 추론 문제에서 정확도 향상</li>
                    <li>사고 과정이 투명하여 검증 가능</li>
                    <li>오류 발견과 수정이 용이</li>
                    <li>학습 자료로 활용 가능</li>
                </ul>
            </div>

            <h4 class="font-bold mb-3">CoT 프롬프팅 방법</h4>
            <div class="border-l-4 border-primary bg-gray-50 p-4 rounded-lg mb-4 font-code text-sm">
                [문제 제시]<br><br>
                단계별로 생각해봅시다:<br>
                1. [첫 번째 단계]<br>
                2. [두 번째 단계]<br>
                3. [세 번째 단계]<br><br>
                따라서 답은: [최종 답변]
            </div>

            <h4 class="font-bold mb-3">교사를 위한 실전 예시</h4>
            <div class="border bg-blue-50 p-4 rounded-lg mb-4">
                <div class="font-bold text-sm mb-2">수학 문제 풀이</div>
                <div class="font-code text-xs mb-3">
                    <strong>프롬프트:</strong><br>
                    다음 문제를 단계별로 풀어주세요.<br><br>
                    문제: 사과 3개는 4,500원입니다. 사과 7개는 얼마일까요?<br><br>
                    단계별로 생각해봅시다:
                </div>
                <div class="bg-white p-3 rounded text-xs">
                    <strong>AI 응답:</strong><br>
                    단계별로 풀어보겠습니다:<br><br>
                    1단계: 사과 1개의 가격 구하기<br>
                    &nbsp;&nbsp;→ 4,500원 ÷ 3개 = 1,500원<br><br>
                    2단계: 사과 7개의 가격 계산<br>
                    &nbsp;&nbsp;→ 1,500원 × 7개 = 10,500원<br><br>
                    따라서 사과 7개의 가격은 10,500원입니다.
                </div>
            </div>

            <div class="bg-green-50 border border-green-200 p-4 rounded-lg mb-4">
                <h4 class="font-bold mb-2">✨ 언제 사용하나요?</h4>
                <ul class="text-sm space-y-2 text-gray-700">
                    <li>✓ <strong>수학/논리 문제</strong> - 다단계 계산이 필요할 때</li>
                    <li>✓ <strong>분석 작업</strong> - 복잡한 정보를 분해할 때</li>
                    <li>✓ <strong>의사결정</strong> - 여러 요소를 고려해야 할 때</li>
                    <li>✓ <strong>학습 자료</strong> - 과정을 보여줘야 할 때</li>
                </ul>
            </div>

            <div class="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                <h4 class="font-bold mb-2">💡 마법의 주문</h4>
                <p class="text-sm text-gray-700">
                    "<strong>단계별로 생각해봅시다</strong>" 또는 "<strong>Let's think step by step</strong>"을 
                    추가하는 것만으로도 CoT 효과를 얻을 수 있습니다!
                </p>
            </div>
        `,
        exercise: {
            prompt: 'CoT를 활용하여 다음 문제를 풀도록 하는 프롬프트를 작성하세요:\n\n문제: 학급에 학생이 24명입니다. 남학생이 여학생보다 4명 많습니다. 남학생은 몇 명일까요?',
            placeholder: '단계별 사고 과정을 요청하는 프롬프트를 작성하세요...',
            hint: '"단계별로 생각해봅시다" 문구를 포함하고, 각 단계에서 무엇을 계산해야 하는지 가이드를 제공하세요.',
            evaluation: (userPrompt) => {
                const includes = {
                    cot: userPrompt.includes('단계') || userPrompt.includes('step'),
                    problem: userPrompt.includes('24') || userPrompt.includes('학생'),
                    guide: userPrompt.includes('1') || userPrompt.includes('첫'),
                    clear: userPrompt.length > 50
                };
                const score = Object.values(includes).filter(v => v).length * 25;
                return {
                    score,
                    feedback: `
                        ${includes.cot ? '✅' : '❌'} CoT 키워드 사용 (단계별)<br>
                        ${includes.problem ? '✅' : '❌'} 문제 포함<br>
                        ${includes.guide ? '✅' : '❌'} 단계 가이드 제공<br>
                        ${includes.clear ? '✅' : '❌'} 명확한 지시사항
                    `
                };
            }
        }
    },

    // 고급 레벨
    {
        id: 'advanced-1',
        level: 'advanced',
        title: 'ReAct 프롬프팅',
        description: '추론(Reasoning)과 행동(Acting)을 결합합니다',
        content: `
            <h3 class="text-2xl font-bold mb-4">ReAct (Reasoning + Acting)</h3>
            <p class="mb-4 text-gray-700">
                ReAct는 AI가 <strong>생각(Thought) → 행동(Action) → 관찰(Observation)</strong>을 
                반복하며 복잡한 작업을 수행하도록 합니다.
            </p>

            <div class="bg-red-50 p-4 rounded-lg mb-6">
                <h4 class="font-bold mb-2">🔄 ReAct 사이클</h4>
                <div class="space-y-2 text-sm text-gray-700">
                    <div class="flex items-start">
                        <span class="font-bold mr-2">1. Thought:</span>
                        <span>현재 상황 분석 및 다음 행동 결정</span>
                    </div>
                    <div class="flex items-start">
                        <span class="font-bold mr-2">2. Action:</span>
                        <span>구체적인 행동 실행</span>
                    </div>
                    <div class="flex items-start">
                        <span class="font-bold mr-2">3. Observation:</span>
                        <span>행동 결과 관찰 및 평가</span>
                    </div>
                    <div class="text-center text-gray-500 my-1">↓ 필요시 반복 ↓</div>
                    <div class="flex items-start">
                        <span class="font-bold mr-2">4. Answer:</span>
                        <span>최종 답변 제시</span>
                    </div>
                </div>
            </div>

            <h4 class="font-bold mb-3">실전 예시: 정보 검색 작업</h4>
            <div class="border bg-gray-50 p-4 rounded-lg font-code text-xs mb-4">
                <div class="mb-3">
                    <strong class="text-blue-600">Thought 1:</strong> 학생의 과학 성적 향상을 위해 먼저 현재 성적과 어려워하는 단원을 파악해야 합니다.<br>
                    <strong class="text-green-600">Action 1:</strong> 최근 3회 시험 성적 데이터 조회<br>
                    <strong class="text-purple-600">Observation 1:</strong> 평균 72점, 특히 '화학 반응식' 단원에서 낮은 점수<br><br>
                    
                    <strong class="text-blue-600">Thought 2:</strong> 화학 반응식이 취약하다는 것을 확인했으므로, 이 단원에 특화된 학습 자료가 필요합니다.<br>
                    <strong class="text-green-600">Action 2:</strong> 화학 반응식 기초 개념 복습 자료 및 연습 문제 검색<br>
                    <strong class="text-purple-600">Observation 2:</strong> 적합한 자료 3종 발견 (기초 영상, 문제집, 인터랙티브 시뮬레이션)<br><br>
                    
                    <strong class="text-orange-600">Answer:</strong> 학생에게 다음 3단계 학습 계획을 추천합니다...<br>
                </div>
            </div>

            <div class="bg-purple-50 border border-purple-200 p-4 rounded-lg mb-4">
                <h4 class="font-bold mb-2">🎯 ReAct의 강점</h4>
                <ul class="text-sm space-y-1 text-gray-700">
                    <li>✓ 복잡한 다단계 작업 처리</li>
                    <li>✓ 동적 정보 검색 및 활용</li>
                    <li>✓ 사고 과정 투명성</li>
                    <li>✓ 중간 결과에 따른 전략 조정</li>
                </ul>
            </div>

            <div class="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                <h4 class="font-bold mb-2">⚠️ 주의사항</h4>
                <p class="text-sm text-gray-700">
                    ReAct는 강력하지만 프롬프트가 길어지고 복잡해집니다. 
                    단순한 작업에는 과도할 수 있으니, CoT나 기본 프롬프팅과 비교하여 선택하세요.
                </p>
            </div>
        `,
        exercise: {
            prompt: 'ReAct 패턴을 사용하여 "학생의 수학 실력 향상 계획 수립" 작업을 수행하는 프롬프트를 작성하세요.',
            placeholder: 'Thought, Action, Observation 패턴을 포함하세요...',
            hint: '최소 2번의 Think-Act-Observe 사이클을 보여주고, 최종 Answer로 마무리하세요.',
            evaluation: (userPrompt) => {
                const includes = {
                    thought: userPrompt.includes('Thought') || userPrompt.includes('생각') || userPrompt.includes('사고'),
                    action: userPrompt.includes('Action') || userPrompt.includes('행동') || userPrompt.includes('실행'),
                    observation: userPrompt.includes('Observation') || userPrompt.includes('관찰') || userPrompt.includes('결과'),
                    cycle: userPrompt.length > 100
                };
                const score = Object.values(includes).filter(v => v).length * 25;
                return {
                    score,
                    feedback: `
                        ${includes.thought ? '✅' : '❌'} Thought 포함<br>
                        ${includes.action ? '✅' : '❌'} Action 포함<br>
                        ${includes.observation ? '✅' : '❌'} Observation 포함<br>
                        ${includes.cycle ? '✅' : '❌'} 충분한 사이클 구성
                    `
                };
            }
        }
    },
    {
        id: 'advanced-2',
        level: 'advanced',
        title: 'Tree-of-Thought',
        description: '여러 가능성을 탐색하며 최선의 해결책을 찾습니다',
        content: `
            <h3 class="text-2xl font-bold mb-4">Tree-of-Thought (사고의 나무)</h3>
            <p class="mb-4 text-gray-700">
                ToT는 <strong>여러 사고 경로를 동시에 탐색</strong>하고 평가하여, 
                가장 유망한 방향을 선택하는 고급 추론 방법입니다.
            </p>

            <div class="bg-teal-50 p-4 rounded-lg mb-6">
                <h4 class="font-bold mb-2">🌳 ToT의 특징</h4>
                <ul class="list-disc list-inside space-y-1 text-gray-700">
                    <li>여러 가능한 접근법 동시 고려</li>
                    <li>각 경로의 장단점 평가</li>
                    <li>가지치기를 통한 효율적 탐색</li>
                    <li>최적해 발견 확률 증가</li>
                </ul>
            </div>

            <h4 class="font-bold mb-3">ToT 프롬프팅 구조</h4>
            <div class="border bg-gray-50 p-4 rounded-lg font-code text-xs mb-4">
                [문제 제시]<br><br>
                이 문제에 대해 3가지 다른 접근 방법을 고려해봅시다:<br><br>
                <strong>접근 1:</strong> [첫 번째 방법]<br>
                장점: ...<br>
                단점: ...<br>
                예상 결과: ...<br><br>
                <strong>접근 2:</strong> [두 번째 방법]<br>
                장점: ...<br>
                단점: ...<br>
                예상 결과: ...<br><br>
                <strong>접근 3:</strong> [세 번째 방법]<br>
                장점: ...<br>
                단점: ...<br>
                예상 결과: ...<br><br>
                <strong>평가:</strong> [각 접근법 비교]<br>
                <strong>최선의 선택:</strong> [선택한 방법과 이유]
            </div>

            <h4 class="font-bold mb-3">교육 현장 적용 예시</h4>
            <div class="border bg-blue-50 p-4 rounded-lg mb-4 text-sm">
                <strong>문제:</strong> 학급에서 수학 성적 격차가 큽니다. 어떻게 해결할까요?<br><br>
                
                <div class="space-y-3 mt-3">
                    <div class="bg-white p-3 rounded">
                        <strong>접근 1: 수준별 분반</strong><br>
                        <span class="text-xs text-gray-600">
                        장점: 각 수준에 맞는 수업<br>
                        단점: 심리적 위축 가능성<br>
                        평가: ⭐⭐⭐☆☆
                        </span>
                    </div>
                    <div class="bg-white p-3 rounded">
                        <strong>접근 2: 또래 튜터링</strong><br>
                        <span class="text-xs text-gray-600">
                        장점: 협력 학습, 자존감 향상<br>
                        단점: 우수 학생 부담 증가<br>
                        평가: ⭐⭐⭐⭐☆
                        </span>
                    </div>
                    <div class="bg-white p-3 rounded">
                        <strong>접근 3: 개별화 학습 플랫폼</strong><br>
                        <span class="text-xs text-gray-600">
                        장점: 개인 맞춤, 자기주도<br>
                        단점: 초기 비용, 관리 필요<br>
                        평가: ⭐⭐⭐⭐⭐
                        </span>
                    </div>
                </div>
            </div>

            <div class="bg-green-50 border border-green-200 p-4 rounded-lg">
                <h4 class="font-bold mb-2">✨ 언제 사용하나요?</h4>
                <ul class="text-sm space-y-1 text-gray-700">
                    <li>✓ 정답이 여러 개 있을 수 있는 열린 문제</li>
                    <li>✓ 창의적 해결책이 필요한 상황</li>
                    <li>✓ 장단점 비교가 중요한 의사결정</li>
                    <li>✓ 다양한 관점에서 분석해야 할 때</li>
                </ul>
            </div>
        `,
        exercise: {
            prompt: 'ToT를 활용하여 "학급 내 괴롭힘 문제 해결" 방안을 모색하는 프롬프트를 작성하세요.\n\n최소 3가지 접근법을 비교 평가하도록 요청하세요.',
            placeholder: '여러 접근법과 평가 기준을 포함하세요...',
            hint: '각 접근법마다 장단점을 분석하고, 평가 기준(효과성, 실행 가능성, 지속성 등)을 명시하세요.',
            evaluation: (userPrompt) => {
                const approachCount = (userPrompt.match(/접근|방법|방안/g) || []).length;
                const includes = {
                    multiple: approachCount >= 3,
                    pros: userPrompt.includes('장점') || userPrompt.includes('pros'),
                    cons: userPrompt.includes('단점') || userPrompt.includes('cons'),
                    evaluation: userPrompt.includes('평가') || userPrompt.includes('비교') || userPrompt.includes('최선')
                };
                const score = Object.values(includes).filter(v => v).length * 25;
                return {
                    score,
                    feedback: `
                        ${includes.multiple ? '✅' : '❌'} 3가지 이상 접근법 요청 (${approachCount}개 발견)<br>
                        ${includes.pros ? '✅' : '❌'} 장점 분석 요청<br>
                        ${includes.cons ? '✅' : '❌'} 단점 분석 요청<br>
                        ${includes.evaluation ? '✅' : '❌'} 평가 및 선택 요청
                    `
                };
            }
        }
    },
    {
        id: 'advanced-3',
        level: 'advanced',
        title: '파라미터 튜닝',
        description: 'Temperature, Top-K, Top-P로 출력을 제어합니다',
        content: `
            <h3 class="text-2xl font-bold mb-4">파라미터 튜닝</h3>
            <p class="mb-4 text-gray-700">
                AI 모델의 <strong>샘플링 파라미터</strong>를 조정하여 
                창의성, 일관성, 다양성을 제어할 수 있습니다.
            </p>

            <div class="bg-indigo-50 p-4 rounded-lg mb-6">
                <h4 class="font-bold mb-2">⚙️ 주요 파라미터</h4>
                <div class="space-y-3 mt-3">
                    <div class="bg-white p-3 rounded-lg">
                        <strong>Temperature (온도)</strong>
                        <div class="text-sm text-gray-600 mt-1">
                            출력의 무작위성 제어 (0.0 ~ 2.0)<br>
                            • 낮음(0.1): 안정적, 예측 가능, 정확<br>
                            • 높음(0.9): 창의적, 다양, 예측 불가
                        </div>
                    </div>
                    <div class="bg-white p-3 rounded-lg">
                        <strong>Top-K</strong>
                        <div class="text-sm text-gray-600 mt-1">
                            상위 K개 토큰만 고려<br>
                            • 낮음(10): 안전하고 일관된 선택<br>
                            • 높음(40): 더 다양한 표현
                        </div>
                    </div>
                    <div class="bg-white p-3 rounded-lg">
                        <strong>Top-P (Nucleus Sampling)</strong>
                        <div class="text-sm text-gray-600 mt-1">
                            누적 확률 P까지의 토큰만 고려 (0.0 ~ 1.0)<br>
                            • 낮음(0.5): 보수적 선택<br>
                            • 높음(0.95): 다양한 가능성 탐색
                        </div>
                    </div>
                </div>
            </div>

            <h4 class="font-bold mb-3">작업별 권장 설정</h4>
            <div class="grid md:grid-cols-2 gap-4 mb-6">
                <div class="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-lg">
                    <strong class="text-sm">📊 정확성 중심 작업</strong>
                    <div class="text-xs mt-2 space-y-1">
                        <div>• Temperature: 0.1 - 0.3</div>
                        <div>• Top-K: 10 - 20</div>
                        <div>• Top-P: 0.9</div>
                    </div>
                    <div class="text-xs mt-2 text-gray-600">
                        예: 분류, 데이터 추출, 번역
                    </div>
                </div>
                
                <div class="border-l-4 border-green-500 bg-green-50 p-4 rounded-lg">
                    <strong class="text-sm">🎨 창의성 중심 작업</strong>
                    <div class="text-xs mt-2 space-y-1">
                        <div>• Temperature: 0.7 - 0.9</div>
                        <div>• Top-K: 40</div>
                        <div>• Top-P: 0.95</div>
                    </div>
                    <div class="text-xs mt-2 text-gray-600">
                        예: 브레인스토밍, 스토리 생성
                    </div>
                </div>

                <div class="border-l-4 border-purple-500 bg-purple-50 p-4 rounded-lg">
                    <strong class="text-sm">⚖️ 균형 잡힌 작업</strong>
                    <div class="text-xs mt-2 space-y-1">
                        <div>• Temperature: 0.4 - 0.6</div>
                        <div>• Top-K: 30</div>
                        <div>• Top-P: 0.92</div>
                    </div>
                    <div class="text-xs mt-2 text-gray-600">
                        예: 에세이, 보고서, 설명문
                    </div>
                </div>

                <div class="border-l-4 border-red-500 bg-red-50 p-4 rounded-lg">
                    <strong class="text-sm">🎯 결정론적 작업</strong>
                    <div class="text-xs mt-2 space-y-1">
                        <div>• Temperature: 0.0</div>
                        <div>• Top-K: 1</div>
                        <div>• Top-P: 0.0</div>
                    </div>
                    <div class="text-xs mt-2 text-gray-600">
                        예: 수학 계산, 코드 디버깅
                    </div>
                </div>
            </div>

            <div class="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-4">
                <h4 class="font-bold mb-2">⚠️ 주의사항</h4>
                <ul class="text-sm space-y-1 text-gray-700">
                    <li>• Temperature가 너무 높으면 무의미한 출력 생성</li>
                    <li>• Temperature가 0이면 항상 같은 답변 (캐싱에 유리)</li>
                    <li>• Top-K와 Top-P를 함께 사용하면 AND 조건</li>
                    <li>• 프롬프트가 명확하면 파라미터 영향 감소</li>
                </ul>
            </div>

            <div class="bg-green-50 border border-green-200 p-4 rounded-lg">
                <h4 class="font-bold mb-2">💡 실전 팁</h4>
                <p class="text-sm text-gray-700">
                    교사의 경우 <strong>학습 자료 생성</strong>은 Temperature 0.5, 
                    <strong>학생 평가</strong>는 Temperature 0.2, 
                    <strong>수업 아이디어</strong>는 Temperature 0.8로 시작하세요.
                </p>
            </div>
        `,
        exercise: {
            prompt: '다음 두 시나리오에 적합한 파라미터를 설정하고 그 이유를 설명하세요:\n\n1. 학생 과제 표절 검사\n2. 창의적 수업 활동 아이디어 생성',
            placeholder: '각 시나리오별 Temperature, Top-K, Top-P 값과 이유를 작성하세요...',
            hint: '표절 검사는 정확성이 중요하고, 아이디어 생성은 다양성이 중요합니다.',
            evaluation: (userPrompt) => {
                const includes = {
                    scenario1: userPrompt.includes('표절') || userPrompt.includes('검사'),
                    scenario2: userPrompt.includes('창의') || userPrompt.includes('아이디어'),
                    params: (userPrompt.match(/temperature|top-k|top-p/gi) || []).length >= 3,
                    reasoning: userPrompt.includes('이유') || userPrompt.includes('왜') || userPrompt.length > 80
                };
                const score = Object.values(includes).filter(v => v).length * 25;
                return {
                    score,
                    feedback: `
                        ${includes.scenario1 ? '✅' : '❌'} 시나리오 1 다룸 (표절 검사)<br>
                        ${includes.scenario2 ? '✅' : '❌'} 시나리오 2 다룸 (아이디어 생성)<br>
                        ${includes.params ? '✅' : '❌'} 파라미터 구체적 언급<br>
                        ${includes.reasoning ? '✅' : '❌'} 이유/근거 제시
                    `
                };
            }
        }
    }
];

// 튜토리얼 렌더링 함수
function renderTutorial() {
    const currentChapter = AppState.currentChapter 
        ? TutorialChapters.find(c => c.id === AppState.currentChapter)
        : TutorialChapters[0];
    
    if (!currentChapter) {
        AppState.currentChapter = TutorialChapters[0].id;
        return renderTutorial();
    }

    const chaptersByLevel = {
        basic: TutorialChapters.filter(c => c.level === 'basic'),
        intermediate: TutorialChapters.filter(c => c.level === 'intermediate'),
        advanced: TutorialChapters.filter(c => c.level === 'advanced')
    };

    return `
        <div class="flex h-screen bg-gray-50">
            <!-- Sidebar -->
            <div class="w-80 bg-white shadow-lg overflow-y-auto">
                <div class="p-6 border-b">
                    <button onclick="navigateTo('home')" class="text-primary hover:text-secondary flex items-center mb-4">
                        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
                        </svg>
                        홈으로
                    </button>
                    <h2 class="text-2xl font-bold">학습 목차</h2>
                </div>

                ${renderChapterList('기초', 'basic', chaptersByLevel.basic, currentChapter.id)}
                ${renderChapterList('중급', 'intermediate', chaptersByLevel.intermediate, currentChapter.id)}
                ${renderChapterList('고급', 'advanced', chaptersByLevel.advanced, currentChapter.id)}
            </div>

            <!-- Main Content -->
            <div class="flex-1 overflow-y-auto">
                <div class="max-w-4xl mx-auto p-8">
                    <!-- Chapter Header -->
                    <div class="mb-8">
                        <div class="text-sm text-gray-500 mb-2">
                            ${currentChapter.level === 'basic' ? '📘 기초' : currentChapter.level === 'intermediate' ? '📗 중급' : '📕 고급'}
                        </div>
                        <h1 class="text-4xl font-bold mb-3">${currentChapter.title}</h1>
                        <p class="text-gray-600 text-lg">${currentChapter.description}</p>
                    </div>

                    <!-- Content -->
                    <div class="bg-white rounded-xl shadow-sm p-8 mb-8">
                        ${currentChapter.content}
                    </div>

                    <!-- Recommended Examples -->
                    ${currentChapter.examples ? `
                    <div class="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl shadow-lg p-8 mb-8 border-2 border-green-200">
                        <h3 class="text-2xl font-bold mb-4 text-gray-900">💡 추천 예시</h3>
                        <p class="text-gray-700 mb-6">실제 교육 현장에서 활용할 수 있는 프롬프트 예시입니다</p>
                        
                        <div class="space-y-4">
                            ${currentChapter.examples.map((example, idx) => `
                                <div class="bg-white rounded-lg p-5 shadow-sm">
                                    <div class="flex items-start justify-between mb-3">
                                        <h4 class="font-bold text-gray-900">${idx + 1}. ${example.title}</h4>
                                        <button 
                                            onclick="copyExamplePrompt('${example.prompt.replace(/'/g, "\\'").replace(/\n/g, '\\n')}')"
                                            class="px-3 py-1 bg-primary text-white text-xs rounded hover:bg-secondary transition"
                                        >
                                            📋 복사
                                        </button>
                                    </div>
                                    <div class="bg-gray-50 p-4 rounded border-l-4 border-primary">
                                        <pre class="text-sm text-gray-800 whitespace-pre-wrap font-sans">${example.prompt}</pre>
                                    </div>
                                    <div class="mt-2 text-xs text-gray-600">
                                        💡 ${example.note}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}

                    <!-- Exercise -->
                    <div class="bg-gradient-to-br from-primary to-secondary rounded-xl shadow-lg p-8 text-white mb-8">
                        <h3 class="text-2xl font-bold mb-4">✍️ 실습 과제</h3>
                        <p class="mb-4 opacity-90">${currentChapter.exercise.prompt}</p>
                        
                        <textarea 
                            id="exerciseInput"
                            class="w-full h-40 p-4 rounded-lg text-gray-900 font-code text-sm"
                            placeholder="${currentChapter.exercise.placeholder}"
                        ></textarea>

                        <div class="flex gap-3 mt-4">
                            <button 
                                onclick="submitExercise('${currentChapter.id}')"
                                class="bg-white text-primary px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
                            >
                                제출하기
                            </button>
                            <button 
                                onclick="showHint('${currentChapter.exercise.hint}')"
                                class="bg-white bg-opacity-20 text-white px-6 py-3 rounded-lg font-bold hover:bg-opacity-30 transition"
                            >
                                💡 힌트 보기
                            </button>
                        </div>

                        <div id="exerciseResult" class="mt-4"></div>
                    </div>

                    <!-- Navigation -->
                    <div class="flex justify-between">
                        <button 
                            onclick="navigateToPrevChapter()"
                            class="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                        >
                            ← 이전 챕터
                        </button>
                        <button 
                            onclick="navigateToNextChapter()"
                            class="px-6 py-3 bg-primary text-white rounded-lg hover:bg-secondary transition"
                        >
                            다음 챕터 →
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderChapterList(title, level, chapters, currentId) {
    return `
        <div class="p-6 border-b">
            <h3 class="font-bold text-gray-900 mb-3">${title}</h3>
            <div class="space-y-2">
                ${chapters.map(chapter => `
                    <button
                        onclick="selectChapter('${chapter.id}')"
                        class="w-full text-left p-3 rounded-lg transition ${
                            chapter.id === currentId 
                                ? 'bg-primary text-white' 
                                : 'hover:bg-gray-100'
                        }"
                    >
                        <div class="flex items-center justify-between">
                            <span class="font-medium text-sm">${chapter.title}</span>
                            ${AppState.userProgress.tutorialCompleted.includes(chapter.id) ? '✅' : ''}
                        </div>
                    </button>
                `).join('')}
            </div>
        </div>
    `;
}

// 튜토리얼 관련 함수들
function selectChapter(chapterId) {
    AppState.currentChapter = chapterId;
    render();
}

function navigateToPrevChapter() {
    const currentIndex = TutorialChapters.findIndex(c => c.id === AppState.currentChapter);
    if (currentIndex > 0) {
        AppState.currentChapter = TutorialChapters[currentIndex - 1].id;
        render();
    }
}

function navigateToNextChapter() {
    const currentIndex = TutorialChapters.findIndex(c => c.id === AppState.currentChapter);
    if (currentIndex < TutorialChapters.length - 1) {
        AppState.currentChapter = TutorialChapters[currentIndex + 1].id;
        render();
    } else {
        alert('🎉 모든 튜토리얼을 완료했습니다! 이제 챌린지 모드에 도전해보세요!');
        navigateTo('challenge');
    }
}

function copyExamplePrompt(promptText) {
    navigator.clipboard.writeText(promptText).then(() => {
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-green-600 text-white px-6 py-4 rounded-lg shadow-xl z-50 fade-in';
        notification.innerHTML = `
            <div class="flex items-center">
                <span class="text-2xl mr-3">✅</span>
                <div>
                    <div class="font-bold">예시 프롬프트가 복사되었습니다!</div>
                    <div class="text-sm opacity-90">실습 과제나 실제 업무에 활용해보세요</div>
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

function showHint(hint) {
    const resultDiv = document.getElementById('exerciseResult');
    resultDiv.innerHTML = `
        <div class="bg-white bg-opacity-20 p-4 rounded-lg mt-4">
            <strong>💡 힌트:</strong><br>
            ${hint}
        </div>
    `;
}

function submitExercise(chapterId) {
    const chapter = TutorialChapters.find(c => c.id === chapterId);
    const userPrompt = document.getElementById('exerciseInput').value.trim();
    
    if (!userPrompt) {
        alert('프롬프트를 작성해주세요!');
        return;
    }

    const result = chapter.exercise.evaluation(userPrompt);
    const resultDiv = document.getElementById('exerciseResult');
    
    resultDiv.innerHTML = `
        <div class="bg-white p-6 rounded-lg mt-4 text-gray-900">
            <div class="flex items-center justify-between mb-4">
                <h4 class="text-xl font-bold">평가 결과</h4>
                <div class="text-3xl font-bold ${result.score >= 75 ? 'text-green-600' : result.score >= 50 ? 'text-yellow-600' : 'text-red-600'}">
                    ${result.score}점
                </div>
            </div>
            <div class="mb-4">
                ${result.feedback}
            </div>
            ${result.score >= 75 ? `
                <div class="bg-green-50 border border-green-200 p-4 rounded-lg">
                    <strong class="text-green-700">🎉 훌륭합니다!</strong>
                    <p class="text-sm text-gray-700 mt-1">이 챕터를 완료했습니다. 다음 챕터로 넘어가세요!</p>
                </div>
            ` : `
                <div class="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                    <strong class="text-yellow-700">💪 조금 더 노력해보세요!</strong>
                    <p class="text-sm text-gray-700 mt-1">힌트를 참고하여 다시 시도해보세요.</p>
                </div>
            `}
        </div>
    `;

    if (result.score >= 75 && !AppState.userProgress.tutorialCompleted.includes(chapterId)) {
        AppState.userProgress.tutorialCompleted.push(chapterId);
        saveProgress();
        
        // 축하 애니메이션
        resultDiv.querySelector('div').classList.add('celebrate');
    }
}
