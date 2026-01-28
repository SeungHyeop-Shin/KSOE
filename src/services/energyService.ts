// 에너지 데이터 서비스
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
    Timestamp,
    serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase';

// 타입 정의
export interface EnergyData {
    id?: string;
    company: string;
    businessUnit: string;
    process: string;
    energyType: '전력' | '도시가스' | '유류' | '유틸리티' | '시운전유';
    value: number;
    unit: 'TJ' | 'TOE';
    date: Timestamp;
    month: string;
    cost: number;
    co2Emission: number;
    createdAt?: Timestamp;
    updatedAt?: Timestamp;
}

export interface EnergyFilter {
    company?: string;
    businessUnit?: string;
    process?: string;
    energyType?: string;
    startDate?: Date;
    endDate?: Date;
    month?: string;
}

const COLLECTION_NAME = 'energy_data';

// 에너지 데이터 조회 (필터링)
export async function getEnergyData(filters: EnergyFilter = {}): Promise<EnergyData[]> {
    let q = collection(db, COLLECTION_NAME);
    const constraints: any[] = [];

    if (filters.company && filters.company !== '전체 계열사') {
        constraints.push(where('company', '==', filters.company));
    }

    if (filters.businessUnit && filters.businessUnit !== '전체 사업부') {
        constraints.push(where('businessUnit', '==', filters.businessUnit));
    }

    if (filters.energyType) {
        constraints.push(where('energyType', '==', filters.energyType));
    }

    if (filters.month) {
        constraints.push(where('month', '==', filters.month));
    }

    constraints.push(orderBy('date', 'desc'));

    const queryRef = query(q, ...constraints);
    const snapshot = await getDocs(queryRef);

    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    } as EnergyData));
}

// 월별 에너지 사용량 조회
export async function getMonthlyEnergyData(year: number): Promise<EnergyData[]> {
    const q = query(
        collection(db, COLLECTION_NAME),
        where('month', '>=', `${year}-01`),
        where('month', '<=', `${year}-12`),
        orderBy('month', 'asc')
    );

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    } as EnergyData));
}

// 회사별 에너지 사용량 집계
export async function getEnergyByCompany(month?: string): Promise<Record<string, number>> {
    const filters: EnergyFilter = month ? { month } : {};
    const data = await getEnergyData(filters);

    const result: Record<string, number> = {};
    data.forEach(item => {
        if (!result[item.company]) {
            result[item.company] = 0;
        }
        result[item.company] += item.value;
    });

    return result;
}

// 에너지원별 사용량 집계
export async function getEnergyByType(filters: EnergyFilter = {}): Promise<Record<string, number>> {
    const data = await getEnergyData(filters);

    const result: Record<string, number> = {};
    data.forEach(item => {
        if (!result[item.energyType]) {
            result[item.energyType] = 0;
        }
        result[item.energyType] += item.value;
    });

    return result;
}

// 단일 에너지 데이터 조회
export async function getEnergyDataById(id: string): Promise<EnergyData | null> {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as EnergyData;
    }
    return null;
}

// 에너지 데이터 추가
export async function addEnergyData(data: Omit<EnergyData, 'id'>): Promise<string> {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
    });
    return docRef.id;
}

// 에너지 데이터 수정
export async function updateEnergyData(id: string, data: Partial<EnergyData>): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp()
    });
}

// 에너지 데이터 삭제
export async function deleteEnergyData(id: string): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);
}

// KPI 데이터 계산
export async function getKPIData(filters: EnergyFilter = {}): Promise<{
    totalEnergy: number;
    totalCost: number;
    totalCO2: number;
    renewableRatio: number;
}> {
    const data = await getEnergyData(filters);

    const totalEnergy = data.reduce((sum, item) => sum + item.value, 0);
    const totalCost = data.reduce((sum, item) => sum + item.cost, 0);
    const totalCO2 = data.reduce((sum, item) => sum + item.co2Emission, 0);

    // 재생에너지 비율 (Mock: 실제로는 별도 필드 필요)
    const renewableRatio = 18.5;

    return {
        totalEnergy,
        totalCost,
        totalCO2,
        renewableRatio
    };
}
