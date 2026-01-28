// 리포트 서비스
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
    Timestamp
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase';

// 타입 정의
export interface Report {
    id?: string;
    title: string;
    type: '월간' | '분기' | '연간' | 'AI분석' | '공정분석' | '특별분석';
    targetPeriod: string;
    createdBy: string;
    createdByName: string;
    createdAt?: Timestamp;
    status: 'approved' | 'pending' | 'rejected';
    fileUrl?: string;
    format: 'PDF' | 'XLS' | 'PDF,XLS';
    approvedBy?: string;
    approvedAt?: Timestamp;
    rejectedReason?: string;
}

export interface ReportFilter {
    type?: string;
    status?: 'approved' | 'pending' | 'rejected';
    createdBy?: string;
    startDate?: Date;
    endDate?: Date;
}

const COLLECTION_NAME = 'reports';

// 리포트 목록 조회
export async function getReports(filters: ReportFilter = {}, maxCount = 50): Promise<Report[]> {
    let constraints: any[] = [];

    if (filters.type) {
        constraints.push(where('type', '==', filters.type));
    }

    if (filters.status) {
        constraints.push(where('status', '==', filters.status));
    }

    if (filters.createdBy) {
        constraints.push(where('createdBy', '==', filters.createdBy));
    }

    constraints.push(orderBy('createdAt', 'desc'));
    constraints.push(limit(maxCount));

    const q = query(collection(db, COLLECTION_NAME), ...constraints);
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    } as Report));
}

// 단일 리포트 조회
export async function getReportById(id: string): Promise<Report | null> {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Report;
    }
    return null;
}

// 리포트 생성
export async function createReport(data: Omit<Report, 'id' | 'createdAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
        ...data,
        createdAt: serverTimestamp(),
        status: 'pending'
    });
    return docRef.id;
}

// 리포트 상태 업데이트
export async function updateReportStatus(
    id: string,
    status: 'approved' | 'rejected',
    approvedBy?: string,
    rejectedReason?: string
): Promise<void> {
    const updateData: any = { status };

    if (status === 'approved') {
        updateData.approvedBy = approvedBy;
        updateData.approvedAt = serverTimestamp();
    } else if (status === 'rejected') {
        updateData.rejectedReason = rejectedReason;
    }

    const docRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(docRef, updateData);
}

// 리포트 삭제
export async function deleteReport(id: string): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);
}

// 리포트 파일 업로드
export async function uploadReportFile(
    reportId: string,
    file: File,
    format: 'PDF' | 'XLS'
): Promise<string> {
    const extension = format.toLowerCase();
    const fileName = `reports/${reportId}/${Date.now()}.${extension}`;
    const storageRef = ref(storage, fileName);

    await uploadBytes(storageRef, file);
    const downloadUrl = await getDownloadURL(storageRef);

    // 리포트 문서에 파일 URL 업데이트
    await updateDoc(doc(db, COLLECTION_NAME, reportId), {
        fileUrl: downloadUrl
    });

    return downloadUrl;
}

// 리포트 다운로드 URL 조회
export async function getReportDownloadUrl(reportId: string): Promise<string | null> {
    const report = await getReportById(reportId);
    return report?.fileUrl || null;
}

// 최근 리포트 조회
export async function getRecentReports(count = 10): Promise<Report[]> {
    return getReports({ status: 'approved' }, count);
}

// 리포트 통계
export async function getReportStats(): Promise<{
    total: number;
    approved: number;
    pending: number;
    rejected: number;
}> {
    const all = await getReports({});

    return {
        total: all.length,
        approved: all.filter(r => r.status === 'approved').length,
        pending: all.filter(r => r.status === 'pending').length,
        rejected: all.filter(r => r.status === 'rejected').length
    };
}
