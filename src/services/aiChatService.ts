// AI 채팅 서비스
import {
    collection,
    query,
    where,
    getDocs,
    doc,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    orderBy,
    limit,
    serverTimestamp,
    Timestamp,
    arrayUnion
} from 'firebase/firestore';
import { db } from '../firebase';

// 타입 정의
export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
    timestamp: Timestamp;
    sources?: RAGSource[];
}

export interface RAGSource {
    title: string;
    description: string;
    relevance: number;
    url?: string;
}

export interface ChatSession {
    id?: string;
    userId: string;
    title: string;
    messages: ChatMessage[];
    createdAt?: Timestamp;
    updatedAt?: Timestamp;
}

const COLLECTION_NAME = 'ai_chat_history';

// 사용자의 채팅 세션 목록 조회
export async function getChatSessions(userId: string): Promise<ChatSession[]> {
    const q = query(
        collection(db, COLLECTION_NAME),
        where('userId', '==', userId),
        orderBy('updatedAt', 'desc'),
        limit(50)
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    } as ChatSession));
}

// 단일 채팅 세션 조회
export async function getChatSessionById(sessionId: string): Promise<ChatSession | null> {
    const docRef = doc(db, COLLECTION_NAME, sessionId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as ChatSession;
    }
    return null;
}

// 새 채팅 세션 생성
export async function createChatSession(
    userId: string,
    initialMessage: string
): Promise<string> {
    // 제목 자동 생성 (첫 메시지 기반)
    const title = initialMessage.length > 30
        ? `${initialMessage.substring(0, 30)}...`
        : initialMessage;

    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
        userId,
        title,
        messages: [{
            role: 'user',
            content: initialMessage,
            timestamp: Timestamp.now()
        }],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
    });

    return docRef.id;
}

// 채팅 세션에 메시지 추가
export async function addMessageToSession(
    sessionId: string,
    message: Omit<ChatMessage, 'timestamp'>
): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, sessionId);

    await updateDoc(docRef, {
        messages: arrayUnion({
            ...message,
            timestamp: Timestamp.now()
        }),
        updatedAt: serverTimestamp()
    });
}

// AI 응답 시뮬레이션 (실제로는 AI API 호출)
export async function generateAIResponse(
    sessionId: string,
    userMessage: string
): Promise<ChatMessage> {
    // 실제 AI API 연동 전 Mock 응답
    const mockResponses: Record<string, string> = {
        '비용': `분석 결과를 공유드립니다.

이번 달 에너지 비용 증가의 주요 원인:
1. HD현대중공업 생산량 12.4% 증가 → 에너지 사용량 45,678 TOE 증가
2. 도시가스 단가 8.5% 상승 → 비용 8.7억원 증가
3. 크레인 가동 시간 234시간 증가 → 피크전력 18% 상승

예상 절감 방안:
• 크레인 가동 시간 분산: 월 2.3억원 절감 가능
• OT 작업 시간 최적화: 월 1.2억원 절감 가능`,
        '최적화': `크레인 가동 최적화 방안을 제안드립니다.

1. 피크시간대(14-17시) 가동 분산
   - 예상 효과: 전력요금 15% 절감

2. 야간 시간대 활용 확대
   - 예상 효과: 심야전력 요금 적용으로 20% 절감

3. 예방정비 스케줄 최적화
   - 예상 효과: 비계획 정지 시간 30% 감소`,
        '분석': `에너지 사용 패턴 분석 결과입니다.

주요 발견사항:
• 조선사업부가 전체 에너지의 55% 사용
• 도장공정에서 가장 높은 원단위 기록
• 야간 대비 주간 전력 사용량 3.2배

개선 권고사항:
1. 도장공정 설비 효율화 검토
2. 생산 스케줄과 에너지 사용 연계 강화
3. 재생에너지 도입 확대 (현재 18.5% → 목표 25%)`
    };

    // 키워드 기반 응답 선택
    let responseContent = '질문을 분석 중입니다. 에너지 사용량, 비용 분석, 최적화 방안 등에 대해 더 구체적으로 질문해주시면 상세한 분석을 제공해드리겠습니다.';

    for (const [keyword, response] of Object.entries(mockResponses)) {
        if (userMessage.includes(keyword)) {
            responseContent = response;
            break;
        }
    }

    const aiMessage: ChatMessage = {
        role: 'assistant',
        content: responseContent,
        timestamp: Timestamp.now(),
        sources: [
            { title: '운영 매뉴얼', description: '크레인 최적 가동 가이드라인', relevance: 95 },
            { title: '과거 사례', description: '2025년 8월 피크전력 관리 사례', relevance: 88 },
            { title: '정책 문서', description: '에너지 절감 추진 지침 (2026)', relevance: 82 },
        ]
    };

    // 세션에 메시지 추가
    await addMessageToSession(sessionId, aiMessage);

    return aiMessage;
}

// 채팅 세션 삭제
export async function deleteChatSession(sessionId: string): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, sessionId);
    await deleteDoc(docRef);
}

// 채팅 세션 제목 변경
export async function updateChatSessionTitle(sessionId: string, title: string): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, sessionId);
    await updateDoc(docRef, {
        title,
        updatedAt: serverTimestamp()
    });
}
