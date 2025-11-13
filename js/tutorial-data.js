// ============================================
// 튜토리얼 데이터
// ============================================

const TutorialData = {
    chapters: [
        // 기초 레벨
        {
            id: 'basic-1',
            level: 'basic',
            title: '프롬프트란 무엇인가?',
            icon: '💡',
            theory: `
                <h3 class="text-2xl font-bold mb-4">프롬프트의 기본 개념</h3>
                <p class="mb-4">프롬프트(Prompt)는 AI 모델에게 내리는 <strong>명령어 또는 질문</strong>입니다. 좋은 프롬프트는 AI로부터 더 정확하고 유용한 답변을 이끌어냅니다.</p>
                
                <h4 class="text-xl font-bold mt-6 mb-3">왜 프롬프트 엔지니어링이 중요한가?</h4>
                <ul class="list-disc list-inside space-y-2 mb-4">
                    <li>같은 AI 모델이라도 프롬프트에 따라 결과가 완전히 달라집니다</li>
                    <li>명확하고 구체적인 프롬프트는 시간과 비용을 절약합니다</li>
                    <li>교사, 마케터, 개발자 등 모든 직업군에서 필수 스킬이 되고 있습니다</li>
                </ul>
                
                <div class="bg-blue-50 p-4 rounded-lg mb-4">
                    <h5 class="font-bold mb-2">📌 핵심 원칙</h5>
                    <ol class="list-decimal list-inside space-y-1">
                        <li><strong>명확성:</strong> 모호한 표현 피하기</li>
                        <li><strong>구체성:</strong> 원하는 결과를 상세히 설명</li>
                        <li><strong>맥락 제공:</strong> 필요한 배경 정보 포함</li>
                        <li><strong>형식 지정:</strong> 출력 형식 명시</li>
                    </ol>
                </div>
            `,
            example: {
                bad: '글 써줘',
                good: `초등학교 5학년 학생들을 위한 "환경 보호" 주제의 짧은 이야기를 작성해주세요.

요구사항:
- 길이: 300자 내외
- 톤: 친근하고 교육적
- 주인공: 초등학생
- 교훈: 작은 실천의 중요성`,
                explanation: '나쁜 예시는 너무 모호합니다. 좋은 예시는 대상, 주제, 길이, 톤, 내용 요구사항을 명확히 제시합니다.'
            },
            examples: [
                {
                    title: '학급 규칙 작성',
                    prompt: `초등학교 3학년 학급 규칙 5가지를 작성해주세요.

요구사항:
- 긍정적인 표현 사용 ("~하지 마세요" 대신 "~해요")
- 초등학생이 이해하기 쉬운 표현
- 실천 가능한 구체적인 행동`,
                    note: '긍정적 표현과 명확한 기준이 포함됨'
                },
                {
                    title: '가정통신문 작성',
                    prompt: `학부모님께 보낼 현장학습 가정통신문을 작성해주세요.

정보:
- 날짜: 11월 25일(금)
- 장소: 국립중앙박물관
- 준비물: 도시락, 물통, 필기도구
- 비용: 15,000원

요구사항:
- 정중한 톤
- 중요 정보 강조
- 200자 내외`,
                    note: '필수 정보가 구조화되어 제시됨'
                },
                {
                    title: '수업 자료 설명',
                    prompt: `"광합성" 단원 수업 자료에 대한 설명을 작성해주세요.

요구사항:
- 대상: 초등학교 5학년
- 학습 목표 포함
- 활동 내용 간단히 설명
- 150자 내외
- 학부모가 이해하기 쉽게`,
                    note: '대상과 목적이 명확히 정의됨'
                }
            ]
        },
        {
            id: 'basic-2',
            level: 'basic',
            title: '제로샷 프롬프팅',
            icon: '🎯',
            theory: `
                <h3 class="text-2xl font-bold mb-4">제로샷(Zero-shot) 프롬프팅</h3>
                <p class="mb-4"><strong>제로샷</strong>은 예시 없이 직접적인 질문이나 명령만으로 AI에게 작업을 요청하는 방법입니다.</p>
                
                <h4 class="text-xl font-bold mt-6 mb-3">언제 사용하나?</h4>
                <ul class="list-disc list-inside space-y-2 mb-4">
                    <li>간단하고 일반적인 작업</li>
                    <li>AI가 이미 잘 알고 있는 주제</li>
                    <li>빠른 결과가 필요할 때</li>
                </ul>
                
                <div class="bg-yellow-50 p-4 rounded-lg mb-4">
                    <h5 class="font-bold mb-2">⚠️ 주의사항</h5>
                    <p>복잡한 작업이나 특정 형식이 필요한 경우 제로샷만으로는 부족할 수 있습니다. 이럴 때는 퓨샷 프롬프팅이 필요합니다.</p>
                </div>
            `,
            example: {
                bad: '이거 번역해',
                good: `다음 영어 문장을 자연스러운 한국어로 번역해주세요:
"The early bird catches the worm."`,
                explanation: '좋은 제로샷 프롬프트는 예시 없이도 작업 내용과 요구사항을 명확히 전달합니다.'
            },
            examples: [
                {
                    title: '학생 평가 코멘트 생성',
                    prompt: `다음 학생의 과제에 대한 평가 코멘트를 작성해주세요. 잘한 점 1가지와 개선할 점 1가지를 포함하여 100자 내외로 작성하세요.`,
                    note: '예시 없이도 작업 내용이 명확함'
                },
                {
                    title: '업무 메시지 요약',
                    prompt: `다음 공문서의 핵심 내용을 3줄로 요약해주세요. 마감일과 담당 부서를 반드시 포함하세요.`,
                    note: '간단한 요약 작업에는 제로샷이 효과적'
                },
                {
                    title: '수업 활동 아이디어',
                    prompt: `"물의 순환" 단원을 위한 체험 활동 아이디어 5가지를 제안해주세요. 초등학교 4학년 수준에 맞춰 주세요.`,
                    note: '일반적인 교육 주제는 예시 없이도 가능'
                }
            ]
        },
        {
            id: 'basic-3',
            level: 'basic',
            title: '원샷 & 퓨샷 프롬프팅',
            icon: '🎪',
            theory: `
                <h3 class="text-2xl font-bold mb-4">원샷(One-shot) & 퓨샷(Few-shot) 프롬프팅</h3>
                <p class="mb-4"><strong>원샷</strong>은 1개, <strong>퓨샷</strong>은 여러 개(보통 3-5개)의 예시를 제공하여 AI가 패턴을 학습하도록 하는 방법입니다.</p>
                
                <h4 class="text-xl font-bold mt-6 mb-3">언제 사용하나?</h4>
                <ul class="list-disc list-inside space-y-2 mb-4">
                    <li>특정 형식이나 스타일을 따라야 할 때</li>
                    <li>일관된 출력이 필요할 때</li>
                    <li>제로샷으로 원하는 결과가 나오지 않을 때</li>
                </ul>
                
                <div class="bg-green-50 p-4 rounded-lg mb-4">
                    <h5 class="font-bold mb-2">💡 팁</h5>
                    <p class="mb-2">예시는 다양하고 대표성이 있어야 합니다:</p>
                    <ul class="list-disc list-inside space-y-1">
                        <li>긍정적/부정적/중립적 케이스 포함</li>
                        <li>간단한 것과 복잡한 것 모두 포함</li>
                        <li>엣지 케이스(특이한 경우)도 포함</li>
                    </ul>
                </div>
            `,
            example: {
                bad: `리뷰를 긍정/부정으로 분류해줘
"이 식당 정말 최고예요!"`,
                good: `다음 예시를 참고하여 영화 리뷰를 긍정/부정/중립으로 분류해주세요.

예시 1:
리뷰: "연기가 훌륭하고 스토리가 감동적이었어요!"
분류: 긍정

예시 2:
리뷰: "지루하고 이해하기 어려웠습니다."
분류: 부정

예시 3:
리뷰: "볼만했지만 특별한 건 없었어요."
분류: 중립

이제 분류해주세요:
리뷰: "영상미는 뛰어나지만 스토리가 아쉬웠어요."
분류:`,
                explanation: '여러 예시를 통해 AI가 분류 기준과 형식을 명확히 이해할 수 있습니다.'
            },
            examples: [
                {
                    title: '학생 피드백 형식 통일',
                    prompt: `다음 예시 형식을 따라 학생 과제에 피드백을 작성해주세요.

예시 1:
과제: 독서 감상문
피드백: 👍 잘한 점: 주인공의 감정 변화를 잘 표현했어요. 💡 개선점: 자신의 경험과 연결하면 더 좋겠어요.

예시 2:
과제: 수학 문제 풀이
피드백: 👍 잘한 점: 계산 과정을 단계별로 명확히 적었어요. 💡 개선점: 답에 단위를 꼭 써주세요.

이제 작성해주세요:
과제: [과제 내용]
피드백:`,
                    note: '일관된 형식으로 피드백 작성 가능'
                },
                {
                    title: '공문서 분류 자동화',
                    prompt: `다음 예시를 참고하여 공문을 분류해주세요.

예시 1:
공문: "내일까지 코로나 검사 결과 제출"
분류: 긴급

예시 2:
공문: "다음 달 교직원 회의 안내"
분류: 일반

예시 3:
공문: "타 학교 우수 사례 참고 자료"
분류: 참고

이제 분류해주세요:
공문: [공문 내용]
분류:`,
                    note: '업무 우선순위 파악에 유용'
                },
                {
                    title: '수업 자료 난이도 표시',
                    prompt: `예시를 참고하여 학습 자료의 난이도를 표시해주세요.

예시 1:
자료: "1-10까지 숫자 쓰기 연습"
난이도: ⭐ (기초)

예시 2:
자료: "두 자리 수 덧셈 문제 20개"
난이도: ⭐⭐ (보통)

예시 3:
자료: "분수의 곱셈과 나눗셈 응용문제"
난이도: ⭐⭐⭐ (심화)

이제 판단해주세요:
자료: [자료 내용]
난이도:`,
                    note: '학습 자료 정리 시 도움'
                }
            ]
        },
        
        // 중급 레벨
        {
            id: 'intermediate-1',
            level: 'intermediate',
            title: '역할 프롬프팅',
            icon: '🎭',
            theory: `
                <h3 class="text-2xl font-bold mb-4">역할(Role) 프롬프팅</h3>
                <p class="mb-4">AI에게 특정 <strong>전문가나 캐릭터의 역할</strong>을 부여하여 답변의 관점과 스타일을 조정하는 기법입니다.</p>
                
                <h4 class="text-xl font-bold mt-6 mb-3">효과적인 역할 설정</h4>
                <ul class="list-disc list-inside space-y-2 mb-4">
                    <li><strong>전문성:</strong> "10년 경력의 초등학교 교사로서"</li>
                    <li><strong>관점:</strong> "학생의 입장에서 쉽게 설명해주세요"</li>
                    <li><strong>톤:</strong> "친근하고 격려하는 어조로"</li>
                </ul>
                
                <div class="bg-purple-50 p-4 rounded-lg mb-4">
                    <h5 class="font-bold mb-2">🎯 교사에게 유용한 역할들</h5>
                    <ul class="list-disc list-inside space-y-1">
                        <li>교육 전문가 (교육과정 설계)</li>
                        <li>상담 교사 (학생 상담)</li>
                        <li>과목별 전문 교사 (수학, 과학 등)</li>
                        <li>학부모 커뮤니케이션 전문가</li>
                    </ul>
                </div>
            `,
            example: {
                bad: '광합성에 대해 설명해줘',
                good: `당신은 초등학교 5학년 과학 교사입니다. 학생들이 처음 배우는 개념이므로, 쉬운 비유와 예시를 사용하여 친근하게 설명해주세요.

주제: 광합성
요구사항:
- 어려운 용어는 쉽게 풀어서 설명
- 일상생활의 예시 포함
- 3-4문장으로 간단히`,
                explanation: '역할을 명확히 설정하면 대상(초등학생)에 맞는 적절한 수준과 스타일의 설명을 얻을 수 있습니다.'
            },
            examples: [
                {
                    title: '학부모 상담 전문가',
                    prompt: `당신은 15년 경력의 초등학교 교사이자 학부모 상담 전문가입니다. 학부모의 고민을 들어주고 공감하면서, 교육학적 근거를 바탕으로 실천 가능한 조언을 제공하세요. 200자 내외로 따뜻하고 전문적인 톤으로 답변해주세요.`,
                    note: '역할+전문성+톤을 명확히 정의'
                },
                {
                    title: '초등 저학년 수학 교사',
                    prompt: `당신은 초등학교 1-2학년 수학을 가르치는 베테랑 교사입니다. 학생들이 처음 배우는 개념을 설명할 때는 구체물이나 일상 속 예시를 들어주세요. 한 문장은 10단어 이내로 짧게, 긍정적이고 격려하는 표현을 사용하세요.`,
                    note: '학년 수준에 맞는 설명 스타일 지정'
                },
                {
                    title: '학급 규칙 제정 퍼실리테이터',
                    prompt: `당신은 민주적 학급 운영 전문가입니다. 학생들이 스스로 학급 규칙을 만들도록 돕는 역할입니다. 질문을 통해 학생들의 생각을 이끌어내고, 규칙은 긍정적 표현으로 바꿔주세요. 학생들의 자율성을 존중하는 톤으로 대화하세요.`,
                    note: '퍼실리테이터 역할로 학생 주도 활동 지원'
                }
            ]
        },
        {
            id: 'intermediate-2',
            level: 'intermediate',
            title: '시스템 프롬프팅',
            icon: '⚙️',
            theory: `
                <h3 class="text-2xl font-bold mb-4">시스템 프롬프팅</h3>
                <p class="mb-4"><strong>시스템 프롬프트</strong>는 AI의 전반적인 행동, 제약사항, 출력 형식을 정의하는 "규칙"입니다.</p>
                
                <h4 class="text-xl font-bold mt-6 mb-3">시스템 프롬프트의 구성 요소</h4>
                <ol class="list-decimal list-inside space-y-2 mb-4">
                    <li><strong>역할 정의:</strong> AI의 정체성과 전문성</li>
                    <li><strong>행동 규칙:</strong> 해야 할 것과 하지 말아야 할 것</li>
                    <li><strong>출력 형식:</strong> JSON, Markdown, 표 등</li>
                    <li><strong>제약 조건:</strong> 길이, 언어, 톤 등</li>
                </ol>
                
                <div class="bg-blue-50 p-4 rounded-lg mb-4">
                    <h5 class="font-bold mb-2">📌 실전 팁</h5>
                    <p>시스템 프롬프트는 여러 번의 대화에서 일관되게 적용됩니다. 챗봇이나 자동화 시스템을 만들 때 매우 유용합니다.</p>
                </div>
            `,
            example: {
                bad: '학생 정보를 정리해줘',
                good: `# 시스템 프롬프트
당신은 학급 관리 보조 시스템입니다.

규칙:
- 모든 학생 정보는 JSON 형식으로만 출력
- 개인정보는 익명화 처리
- 긍정적이고 존중하는 언어 사용
- 150자 이내로 간결하게

출력 형식:
{
  "name": "학생 이름 (익명)",
  "grade": "학년",
  "summary": "특징 요약"
}

입력된 정보를 위 형식으로 변환해주세요.`,
                explanation: '시스템 프롬프트로 일관된 형식과 규칙을 강제할 수 있습니다.'
            },
            examples: [
                {
                    title: '공문 요약 시스템',
                    prompt: `# 시스템 프롬프트
당신은 학교 공문 요약 시스템입니다.

규칙:
- 모든 공문을 3줄로 요약
- 첫 줄: 주제, 둘째 줄: 핵심 내용, 셋째 줄: 마감일/담당
- 긴급 공문은 🔴, 일반 공문은 🔵 표시
- 100자 이내로 간결하게

입력된 공문을 위 형식으로 처리하세요.`,
                    note: '일관된 형식으로 자동 처리'
                },
                {
                    title: '학생 출결 관리 봇',
                    prompt: `# 시스템 프롬프트
당신은 학급 출결 관리 보조 시스템입니다.

규칙:
- 입력: 학생명, 날짜, 상태(출석/결석/지각/조퇴/결과)
- 출력: JSON 형식 {"name": "", "date": "YYYY-MM-DD", "status": "", "reason": ""}
- reason이 없으면 null
- 날짜는 반드시 YYYY-MM-DD 형식
- 개인정보 보호: 구체적 병명은 "건강상 이유"로 처리

입력된 출결 정보를 위 규칙으로 변환하세요.`,
                    note: 'JSON 형식 강제와 개인정보 보호 규칙'
                },
                {
                    title: '평가 코멘트 생성기',
                    prompt: `# 시스템 프롬프트
당신은 학생 평가 코멘트 생성 시스템입니다.

규칙:
- 구조: [긍정 피드백 1개] + [개선점 1개] + [격려 메시지]
- 길이: 100-150자
- 톤: 따뜻하고 격려적
- 금지 표현: "하지만", "그러나", "아쉽게도" (부정적 연결어 사용 안 함)
- 개선점은 "~하면 더 좋겠어요" 형식

학생 과제 정보를 받으면 위 형식으로 코멘트를 생성하세요.`,
                    note: '긍정적 피드백 문화 구축'
                }
            ]
        },
        {
            id: 'intermediate-3',
            level: 'intermediate',
            title: 'Chain-of-Thought (CoT)',
            icon: '🔗',
            theory: `
                <h3 class="text-2xl font-bold mb-4">Chain-of-Thought (사고의 연쇄)</h3>
                <p class="mb-4"><strong>CoT</strong>는 AI가 답변하기 전에 <strong>단계별로 생각하는 과정</strong>을 보여주도록 하는 기법입니다.</p>
                
                <h4 class="text-xl font-bold mt-6 mb-3">언제 사용하나?</h4>
                <ul class="list-disc list-inside space-y-2 mb-4">
                    <li>수학 문제나 논리적 추론이 필요할 때</li>
                    <li>복잡한 문제를 단계별로 풀어야 할 때</li>
                    <li>AI의 사고 과정을 이해하고 싶을 때</li>
                    <li>교육 목적으로 풀이 과정을 보여줘야 할 때</li>
                </ul>
                
                <div class="bg-green-50 p-4 rounded-lg mb-4">
                    <h5 class="font-bold mb-2">💡 마법의 문구</h5>
                    <p class="font-mono text-sm">"단계별로 생각해봅시다" 또는 "Let's think step by step"</p>
                    <p class="mt-2 text-sm">이 한 문장만 추가해도 AI의 정확도가 크게 향상됩니다!</p>
                </div>
            `,
            example: {
                bad: '사과 3개에 배 5개를 더하면?',
                good: `다음 문제를 단계별로 풀어주세요:

문제: 철수는 사과 3개를 가지고 있었습니다. 엄마가 배 5개를 더 주셨어요. 철수는 친구에게 과일 2개를 나눠주었습니다. 철수에게 남은 과일은 몇 개인가요?

각 단계를 명확히 설명하면서 풀이해주세요.`,
                explanation: 'CoT를 사용하면 AI가 계산 과정을 단계별로 보여줘서 학생들이 이해하기 쉽습니다.'
            },
            examples: [
                {
                    title: '초등 수학 문장제 풀이',
                    prompt: `다음 문제를 단계별로 생각하며 풀어주세요.

문제: 민지는 사탕 12개를 가지고 있었습니다. 엄마가 사탕 8개를 더 주셨고, 민지는 동생에게 5개를 나눠줬습니다. 민지에게 남은 사탕은 몇 개인가요?

각 단계를 명확히 설명하면서 풀어주세요.`,
                    note: '단계별 사고로 복잡한 문제도 쉽게'
                },
                {
                    title: '학급 문제 해결 전략',
                    prompt: `단계별로 생각하며 해결책을 찾아봅시다.

상황: 학급에서 일부 학생들이 청소를 하지 않아 다른 학생들이 불만을 표시하고 있습니다.

1단계: 문제의 원인을 3가지 측면에서 분석하세요 (학생/교사/시스템)
2단계: 각 원인에 대한 해결 방법을 생각하세요
3단계: 가장 효과적인 해결책을 선택하고 이유를 설명하세요
4단계: 실행 계획을 구체적으로 작성하세요`,
                    note: '복잡한 문제를 체계적으로 분석'
                },
                {
                    title: '수업 계획 논리적 설계',
                    prompt: `다음 수업 주제에 대해 단계별로 생각하며 계획을 세워봅시다.

주제: "광합성" (초등 5학년 과학)

1단계: 학생들이 이미 알고 있을 내용은 무엇인가요?
2단계: 이번 시간에 꼭 가르쳐야 할 핵심 개념은?
3단계: 개념을 이해시키기 위한 최적의 활동은?
4단계: 학습 목표 달성 여부를 어떻게 확인할까요?

각 단계를 명확히 설명하면서 답해주세요.`,
                    note: '역산 설계로 효과적인 수업 계획'
                }
            ]
        },
        
        // 고급 레벨
        {
            id: 'advanced-1',
            level: 'advanced',
            title: 'ReAct 프롬프팅',
            icon: '🤖',
            theory: `
                <h3 class="text-2xl font-bold mb-4">ReAct (Reasoning + Acting)</h3>
                <p class="mb-4"><strong>ReAct</strong>는 추론(Reasoning)과 행동(Acting)을 번갈아가며 문제를 해결하는 고급 기법입니다.</p>
                
                <h4 class="text-xl font-bold mt-6 mb-3">ReAct의 3단계 순환</h4>
                <ol class="list-decimal list-inside space-y-2 mb-4">
                    <li><strong>Thought (생각):</strong> 현재 상황 분석</li>
                    <li><strong>Action (행동):</strong> 다음에 할 행동 결정</li>
                    <li><strong>Observation (관찰):</strong> 행동의 결과 확인</li>
                </ol>
                
                <div class="bg-purple-50 p-4 rounded-lg mb-4">
                    <h5 class="font-bold mb-2">🎯 활용 예시</h5>
                    <ul class="list-disc list-inside space-y-1">
                        <li>복잡한 연구 과제 수행</li>
                        <li>다단계 문제 해결</li>
                        <li>정보 검색과 분석의 반복</li>
                    </ul>
                </div>
            `,
            example: {
                bad: '한국의 수도에 대해 알려줘',
                good: `다음 형식으로 질문에 답해주세요:

Thought: [현재 상황 분석]
Action: [다음 행동]
Observation: [결과]

질문: 한국의 수도는 어디이며, 그곳의 주요 특징 3가지는 무엇인가요?

위 형식을 반복하며 답변을 완성해주세요.`,
                explanation: 'ReAct 형식을 명시하면 AI가 체계적으로 정보를 탐색하고 정리합니다.'
            },
            examples: [
                {
                    title: '수업 자료 조사',
                    prompt: `다음 형식으로 수업 자료를 조사하고 정리해주세요.

Thought: [현재 상황 분석]
Action: [다음 행동]
Observation: [결과]

주제: 초등 4학년 "물의 상태 변화" 수업을 위한 실험 자료 찾기

위 형식을 반복하며 3가지 실험 자료를 찾고 정리해주세요.`,
                    note: '체계적인 정보 탐색과 정리'
                },
                {
                    title: '학생 행동 분석',
                    prompt: `ReAct 형식으로 학생 행동의 원인을 분석해주세요.

Thought: [현재까지 알게 된 정보와 다음에 파악할 것]
Action: [정보 수집/분석/검증/결론]
Observation: [얻은 정보나 인사이트]

상황: 학생 A가 최근 수업 중 자주 졸고 과제를 제출하지 않습니다.

위 형식으로 최대 5번 반복하며 원인을 파악하고 해결책을 제시하세요.`,
                    note: '다각도 분석으로 근본 원인 파악'
                },
                {
                    title: '학급 프로젝트 기획',
                    prompt: `다음 형식으로 학급 프로젝트를 단계별로 기획해주세요.

Thought: [현재 단계와 필요한 것]
Action: [아이디어 수집/평가/선택/구체화/완성]
Observation: [각 단계의 결과]

프로젝트 주제: 우리 동네 환경 보호 캠페인 (초등 6학년)

ReAct 형식으로 완전한 프로젝트 계획을 만들어주세요.`,
                    note: '사고와 행동의 순환으로 완성도 높은 기획'
                }
            ]
        },
        {
            id: 'advanced-2',
            level: 'advanced',
            title: 'Tree-of-Thought',
            icon: '🌳',
            theory: `
                <h3 class="text-2xl font-bold mb-4">Tree-of-Thought (사고의 나무)</h3>
                <p class="mb-4"><strong>ToT</strong>는 여러 가능성을 탐색하고 최선의 경로를 선택하는 고급 추론 기법입니다.</p>
                
                <h4 class="text-xl font-bold mt-6 mb-3">어떻게 작동하나?</h4>
                <ol class="list-decimal list-inside space-y-2 mb-4">
                    <li>문제에 대한 여러 접근 방법 생성</li>
                    <li>각 접근 방법의 장단점 평가</li>
                    <li>가장 유망한 경로 선택</li>
                    <li>선택한 경로로 문제 해결</li>
                </ol>
                
                <div class="bg-yellow-50 p-4 rounded-lg mb-4">
                    <h5 class="font-bold mb-2">⚡ 언제 사용?</h5>
                    <p>창의적인 문제 해결, 전략 수립, 복잡한 의사결정이 필요할 때 매우 효과적입니다.</p>
                </div>
            `,
            example: {
                bad: '학급 규칙을 만들어줘',
                good: `학급 규칙을 만들기 위해 Tree-of-Thought 방식을 사용해주세요:

1단계: 3가지 다른 접근 방법 제시
  - 방법 A, B, C

2단계: 각 방법의 장단점 분석

3단계: 가장 효과적인 방법 선택 (이유 포함)

4단계: 선택한 방법으로 학급 규칙 5개 작성

상황: 초등학교 4학년, 학생 25명, 활발하고 창의적인 분위기`,
                explanation: 'ToT로 다양한 가능성을 검토한 후 최선의 방안을 선택할 수 있습니다.'
            },
            examples: [
                {
                    title: '학급 행사 기획',
                    prompt: `Tree-of-Thought 방식으로 학급 행사를 기획해주세요.

주제: 학기말 학급 발표회

1단계: 3가지 다른 접근 방법 제시
- 방법 A: 개인 발표 중심
- 방법 B: 모둠 협력 공연
- 방법 C: 전시회 형식

2단계: 각 방법의 장단점 분석

3단계: 학생 참여도, 준비 시간, 학습 효과를 고려하여 최선의 방법 선택

4단계: 선택한 방법으로 구체적인 행사 계획 작성`,
                    note: '여러 대안 비교 후 최적 선택'
                },
                {
                    title: '수업 모형 선택',
                    prompt: `Tree-of-Thought로 최적의 수업 모형을 선택해봅시다.

단원: 초등 5학년 사회 "우리나라의 경제 발전"

1단계: 가능한 수업 모형 3가지
- 강의식 수업
- 프로젝트 기반 학습
- 토의·토론 수업

2단계: 각 모형의 장점과 단점

3단계: 학습 목표, 학생 수준, 활용 가능한 자원을 고려하여 평가

4단계: 최종 선택과 이유, 구체적 수업 흐름`,
                    note: '교육적 의사결정의 근거 마련'
                },
                {
                    title: '학생 상벌 제도 설계',
                    prompt: `다양한 방안을 비교하여 최선의 상벌 제도를 만들어봅시다.

상황: 새 학년 시작, 학급 규칙과 상벌 제도 필요

1단계: 3가지 상벌 제도 접근법
- 전통적 방식 (별점, 스티커)
- 긍정적 행동 지원 (PBS)
- 학생 자치 평가제

2단계: 각 방식의 교육적 효과와 실행 가능성 분석

3단계: 학생 자율성, 공정성, 교사 부담을 고려하여 평가

4단계: 최종 제도 설계 (규칙, 상벌 기준, 운영 방법)`,
                    note: '교육 철학을 반영한 제도 설계'
                }
            ]
        },
        {
            id: 'advanced-3',
            level: 'advanced',
            title: '파라미터 튜닝',
            icon: '🎛️',
            theory: `
                <h3 class="text-2xl font-bold mb-4">파라미터 튜닝 (Temperature, Top-K, Top-P)</h3>
                <p class="mb-4">프롬프트 외에도 AI의 <strong>출력 특성을 조절하는 파라미터</strong>들이 있습니다.</p>
                
                <h4 class="text-xl font-bold mt-6 mb-3">주요 파라미터</h4>
                
                <div class="space-y-4 mb-4">
                    <div class="bg-blue-50 p-3 rounded">
                        <h5 class="font-bold">🌡️ Temperature (온도)</h5>
                        <p class="text-sm mt-1">출력의 무작위성 조절</p>
                        <ul class="text-sm list-disc list-inside mt-1">
                            <li>0에 가까울수록: 일관되고 예측 가능 (사실 전달)</li>
                            <li>1에 가까울수록: 창의적이고 다양함 (창작 활동)</li>
                        </ul>
                    </div>
                    
                    <div class="bg-green-50 p-3 rounded">
                        <h5 class="font-bold">🎯 Top-K</h5>
                        <p class="text-sm mt-1">고려할 상위 단어 개수</p>
                        <ul class="text-sm list-disc list-inside mt-1">
                            <li>낮을수록: 보수적, 안전한 출력</li>
                            <li>높을수록: 다양한 표현 가능</li>
                        </ul>
                    </div>
                    
                    <div class="bg-purple-50 p-3 rounded">
                        <h5 class="font-bold">📊 Top-P (Nucleus Sampling)</h5>
                        <p class="text-sm mt-1">누적 확률 기준으로 단어 선택</p>
                        <ul class="text-sm list-disc list-inside mt-1">
                            <li>0.9: 상위 90% 확률 단어만 사용 (균형)</li>
                            <li>0.95-1.0: 더 다양한 표현</li>
                        </ul>
                    </div>
                </div>
                
                <div class="bg-yellow-50 p-4 rounded-lg mb-4">
                    <h5 class="font-bold mb-2">💡 상황별 권장 설정</h5>
                    <ul class="list-disc list-inside space-y-1 text-sm">
                        <li><strong>사실 전달, 번역:</strong> Temperature 0.1-0.3</li>
                        <li><strong>일반 대화:</strong> Temperature 0.5-0.7</li>
                        <li><strong>창작, 브레인스토밍:</strong> Temperature 0.8-1.0</li>
                    </ul>
                </div>
            `,
            example: {
                bad: '이야기 써줘',
                good: `창의적인 동화를 작성해주세요.

[권장 파라미터 설정]
- Temperature: 0.85 (높은 창의성)
- Top-P: 0.95
- Top-K: 40

요구사항:
- 주제: 우주 탐험
- 대상: 초등 저학년
- 길이: 200자
- 톤: 모험적이고 신나는`,
                explanation: '작업의 특성에 맞게 파라미터를 조절하면 더 적절한 결과를 얻을 수 있습니다.'
            },
            examples: [
                {
                    title: '창의적 동화 창작',
                    prompt: `초등학교 2학년 학생들을 위한 창의적인 동화를 작성해주세요.

[권장 파라미터 설정]
- Temperature: 0.9 (높은 창의성)
- Top-P: 0.95
- Top-K: 50

요구사항:
- 주제: 친구 간의 우정
- 길이: 300자
- 톤: 밝고 즐거운
- 교훈: 협력의 중요성`,
                    note: '창작 활동은 높은 Temperature로'
                },
                {
                    title: '정확한 수업 지도안',
                    prompt: `과학 실험 수업 지도안을 작성해주세요.

[권장 파라미터 설정]
- Temperature: 0.3 (일관성과 정확성)
- Top-P: 0.9
- Top-K: 30

요구사항:
- 학년: 초등 4학년
- 주제: 물의 상태 변화
- 시간: 40분
- 단계별 시간 배분과 활동 정확히 기술`,
                    note: '정확성이 중요한 문서는 낮은 Temperature'
                },
                {
                    title: '학급 게임 아이디어',
                    prompt: `학급 레크리에이션을 위한 재미있는 게임 아이디어 5가지를 제안해주세요.

[권장 파라미터 설정]
- Temperature: 0.85 (창의성과 다양성)
- Top-P: 0.95
- Top-K: 45

요구사항:
- 대상: 초등 3학년 25명
- 장소: 교실 또는 운동장
- 시간: 각 게임 10-15분
- 안전하고 모두 참여 가능한 활동`,
                    note: '브레인스토밍은 중간~높은 Temperature'
                }
            ]
        }
    ]
};
