import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'firebase/auth';
import { auth } from './firebase';

export const loginUser = async (email: string, password: string) => {
  console.log('authService: Starting login for', email);
  
  try {
    console.log('authService: Calling Firebase...');
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log('authService: Firebase success!', userCredential.user.email);
    
    return { 
      success: true, 
      user: userCredential.user 
    };
  } catch (error: any) {
    console.error('authService: Firebase error:', error.code, error.message);
    
    let errorMessage = 'Giriş başarısız';
    
    if (error.code === 'auth/user-not-found') {
      errorMessage = 'Kullanıcı bulunamadı';
    } else if (error.code === 'auth/wrong-password') {
      errorMessage = 'Hatalı şifre';
    } else if (error.code === 'auth/invalid-email') {
      errorMessage = 'Geçersiz email';
    } else if (error.code === 'auth/network-request-failed') {
      errorMessage = 'Ağ bağlantısı hatası';
    } else if (error.code === 'auth/invalid-credential') {
      errorMessage = 'Email veya şifre hatalı';
    }
    
    return { 
      success: false, 
      error: errorMessage 
    };
  }
};

export const registerUser = async (email: string, password: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return { 
      success: true, 
      user: userCredential.user 
    };
  } catch (error: any) {
    let errorMessage = 'Kayıt başarısız';
    
    if (error.code === 'auth/email-already-in-use') {
      errorMessage = 'Bu email zaten kullanılıyor';
    } else if (error.code === 'auth/weak-password') {
      errorMessage = 'Şifre en az 6 karakter olmalı';
    } else if (error.code === 'auth/invalid-email') {
      errorMessage = 'Geçersiz email';
    }
    
    return { 
      success: false, 
      error: errorMessage 
    };
  }
};