// CMS 콘텐츠 서비스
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
    serverTimestamp,
    Timestamp
} from 'firebase/firestore';
import { db } from '../firebase';

// 타입 정의
export interface CMSContent {
    id?: string;
    section: 'services' | 'pages';
    sectionName: string;
    title: string;
    subtitle?: string;
    description: string;
    imageUrl?: string;
    status: 'active' | 'draft';
    order?: number;
    lastUpdated?: Timestamp;
    createdAt?: Timestamp;
}

export interface CMSSection {
    id: string;
    name: string;
    description: string;
    items: CMSContent[];
}

const COLLECTION_NAME = 'cms_content';

// 섹션별 콘텐츠 조회
export async function getCMSContentBySection(section: 'services' | 'pages'): Promise<CMSSection[]> {
    const q = query(
        collection(db, COLLECTION_NAME),
        where('section', '==', section),
        orderBy('order', 'asc')
    );

    const snapshot = await getDocs(q);
    const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    } as CMSContent));

    // 섹션별로 그룹화
    const sectionMap: Record<string, CMSSection> = {};

    items.forEach(item => {
        const sectionKey = item.sectionName || 'default';
        if (!sectionMap[sectionKey]) {
            sectionMap[sectionKey] = {
                id: sectionKey,
                name: item.sectionName || '기본 섹션',
                description: '',
                items: []
            };
        }
        sectionMap[sectionKey].items.push(item);
    });

    return Object.values(sectionMap);
}

// 활성화된 콘텐츠만 조회
export async function getActiveCMSContent(section?: 'services' | 'pages'): Promise<CMSContent[]> {
    let q = query(
        collection(db, COLLECTION_NAME),
        where('status', '==', 'active'),
        orderBy('order', 'asc')
    );

    if (section) {
        q = query(
            collection(db, COLLECTION_NAME),
            where('section', '==', section),
            where('status', '==', 'active'),
            orderBy('order', 'asc')
        );
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    } as CMSContent));
}

// 단일 콘텐츠 조회
export async function getCMSContentById(id: string): Promise<CMSContent | null> {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as CMSContent;
    }
    return null;
}

// 콘텐츠 생성
export async function createCMSContent(data: Omit<CMSContent, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
        ...data,
        createdAt: serverTimestamp(),
        lastUpdated: serverTimestamp()
    });
    return docRef.id;
}

// 콘텐츠 수정
export async function updateCMSContent(id: string, data: Partial<CMSContent>): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(docRef, {
        ...data,
        lastUpdated: serverTimestamp()
    });
}

// 콘텐츠 삭제
export async function deleteCMSContent(id: string): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);
}

// 콘텐츠 상태 변경 (active <-> draft)
export async function toggleCMSContentStatus(id: string): Promise<void> {
    const content = await getCMSContentById(id);
    if (content) {
        const newStatus = content.status === 'active' ? 'draft' : 'active';
        await updateCMSContent(id, { status: newStatus });
    }
}

// 콘텐츠 순서 변경
export async function reorderCMSContent(items: { id: string; order: number }[]): Promise<void> {
    const batch = items.map(item =>
        updateDoc(doc(db, COLLECTION_NAME, item.id), { order: item.order })
    );
    await Promise.all(batch);
}
