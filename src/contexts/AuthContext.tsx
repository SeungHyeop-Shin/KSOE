import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
    User,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    createUserWithEmailAndPassword,
    updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';

// 사용자 역할 타입
export type UserRole = 'admin' | 'user' | 'viewer';

// 확장된 사용자 정보 타입
export interface UserData {
    uid: string;
    email: string | null;
    displayName: string | null;
    role: UserRole;
    company?: string;
    department?: string;
}

// Context 타입
interface AuthContextType {
    user: User | null;
    userData: UserData | null;
    isLoading: boolean;
    isAdmin: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    register: (email: string, password: string, displayName: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Auth Provider 컴포넌트
export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [userData, setUserData] = useState<UserData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // 사용자 데이터 Firestore에서 가져오기
    const fetchUserData = async (uid: string): Promise<UserData | null> => {
        try {
            const userDoc = await getDoc(doc(db, 'users', uid));
            if (userDoc.exists()) {
                return userDoc.data() as UserData;
            }
            return null;
        } catch (error) {
            console.error('사용자 데이터 조회 실패:', error);
            return null;
        }
    };

    // 새 사용자 Firestore에 저장
    const createUserDocument = async (user: User, additionalData?: Partial<UserData>) => {
        const userRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userRef);

        if (!userDoc.exists()) {
            const newUserData: UserData = {
                uid: user.uid,
                email: user.email,
                displayName: user.displayName || additionalData?.displayName || null,
                role: 'user', // 기본 역할
                company: additionalData?.company,
                department: additionalData?.department,
            };

            await setDoc(userRef, {
                ...newUserData,
                createdAt: serverTimestamp(),
                lastLogin: serverTimestamp(),
            });

            return newUserData;
        }

        // 마지막 로그인 시간 업데이트
        await setDoc(userRef, { lastLogin: serverTimestamp() }, { merge: true });
        return userDoc.data() as UserData;
    };

    // 인증 상태 변화 감지
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            setUser(firebaseUser);

            if (firebaseUser) {
                const data = await fetchUserData(firebaseUser.uid);
                setUserData(data);
            } else {
                setUserData(null);
            }

            setIsLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // 로그인
    const login = async (email: string, password: string) => {
        setIsLoading(true);
        try {
            const result = await signInWithEmailAndPassword(auth, email, password);
            const data = await createUserDocument(result.user);
            setUserData(data);
        } catch (error: any) {
            console.error('로그인 실패:', error);
            throw new Error(getAuthErrorMessage(error.code));
        } finally {
            setIsLoading(false);
        }
    };

    // 로그아웃
    const logout = async () => {
        try {
            await signOut(auth);
            setUserData(null);
        } catch (error) {
            console.error('로그아웃 실패:', error);
            throw error;
        }
    };

    // 회원가입
    const register = async (email: string, password: string, displayName: string) => {
        setIsLoading(true);
        try {
            const result = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(result.user, { displayName });
            const data = await createUserDocument(result.user, { displayName });
            setUserData(data);
        } catch (error: any) {
            console.error('회원가입 실패:', error);
            throw new Error(getAuthErrorMessage(error.code));
        } finally {
            setIsLoading(false);
        }
    };

    const isAdmin = userData?.role === 'admin';

    const value = {
        user,
        userData,
        isLoading,
        isAdmin,
        login,
        logout,
        register,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// Custom Hook
export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

// Firebase Auth 에러 메시지 한글화
function getAuthErrorMessage(errorCode: string): string {
    const errorMessages: Record<string, string> = {
        'auth/invalid-email': '유효하지 않은 이메일 형식입니다.',
        'auth/user-disabled': '비활성화된 계정입니다.',
        'auth/user-not-found': '등록되지 않은 이메일입니다.',
        'auth/wrong-password': '비밀번호가 일치하지 않습니다.',
        'auth/email-already-in-use': '이미 사용 중인 이메일입니다.',
        'auth/weak-password': '비밀번호는 6자 이상이어야 합니다.',
        'auth/too-many-requests': '너무 많은 로그인 시도가 있었습니다. 잠시 후 다시 시도해주세요.',
        'auth/invalid-credential': '이메일 또는 비밀번호가 올바르지 않습니다.',
    };
    return errorMessages[errorCode] || '인증 오류가 발생했습니다.';
}
