import { initializeApp, FirebaseApp } from 'firebase/app';
import {
  getAuth,
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  User as FirebaseUser,
  onAuthStateChanged,
  sendPasswordResetEmail,
} from 'firebase/auth';
import {
  getFirestore,
  Firestore,
  collection,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  query,
  getDocs,
  DocumentData,
  QueryConstraint,
} from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import { FIREBASE_CONFIG } from '../constants/index';
import { logger } from '../utils/logger';
import type { User, AuthCredentials } from '../types/index';

class FirebaseService {
  private app: FirebaseApp;
  private auth: Auth;
  private firestore: Firestore;
  private storage: FirebaseStorage;

  constructor() {
    try {
      this.app = initializeApp(FIREBASE_CONFIG);
      this.auth = getAuth(this.app);
      this.firestore = getFirestore(this.app);
      this.storage = getStorage(this.app);
      logger.info('Firebase initialized successfully');
    } catch (error) {
      logger.error('Firebase initialization failed', error);
      throw error;
    }
  }

  // Auth Methods
  async registerWithEmail(credentials: AuthCredentials, userData: Partial<User>): Promise<User> {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        this.auth,
        credentials.email,
        credentials.password
      );

      const user: User = {
        uid: userCredential.user.uid,
        email: credentials.email,
        role: userData.role || 'freelancer',
        profile: userData.profile || {
          name: '',
          avatar: '',
          location: '',
          timezone: '',
        },
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      await setDoc(doc(this.firestore, 'users', user.uid), user);
      logger.info('User registered successfully', { uid: user.uid });
      return user;
    } catch (error) {
      logger.error('Registration failed', error);
      throw error;
    }
  }

  async loginWithEmail(credentials: AuthCredentials): Promise<User> {
    try {
      const userCredential = await signInWithEmailAndPassword(
        this.auth,
        credentials.email,
        credentials.password
      );

      const userDoc = await getDoc(doc(this.firestore, 'users', userCredential.user.uid));
      if (!userDoc.exists()) {
        throw new Error('User profile not found');
      }

      logger.info('User logged in successfully', { uid: userCredential.user.uid });
      return userDoc.data() as User;
    } catch (error) {
      logger.error('Login failed', error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      await signOut(this.auth);
      logger.info('User logged out successfully');
    } catch (error) {
      logger.error('Logout failed', error);
      throw error;
    }
  }

  async resetPassword(email: string): Promise<void> {
    try {
      await sendPasswordResetEmail(this.auth, email);
      logger.info('Password reset email sent', { email });
    } catch (error) {
      logger.error('Password reset failed', error);
      throw error;
    }
  }

  onAuthStateChanged(callback: (user: FirebaseUser | null) => void): () => void {
    return onAuthStateChanged(this.auth, callback);
  }

  getCurrentUser(): FirebaseUser | null {
    return this.auth.currentUser;
  }

  // Firestore Methods
  async getUser(uid: string): Promise<User | null> {
    try {
      const userDoc = await getDoc(doc(this.firestore, 'users', uid));
      return userDoc.exists() ? (userDoc.data() as User) : null;
    } catch (error) {
      logger.error('Failed to get user', error);
      throw error;
    }
  }

  async updateUser(uid: string, data: Partial<User>): Promise<void> {
    try {
      await updateDoc(doc(this.firestore, 'users', uid), {
        ...data,
        updatedAt: Date.now(),
      });
      logger.info('User updated successfully', { uid });
    } catch (error) {
      logger.error('Failed to update user', error);
      throw error;
    }
  }

  async queryCollection<T extends DocumentData>(
    collectionName: string,
    constraints: QueryConstraint[]
  ): Promise<T[]> {
    try {
      const q = query(collection(this.firestore, collectionName), ...constraints);
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map((doc) => doc.data() as T);
    } catch (error) {
      logger.error('Query failed', error);
      throw error;
    }
  }

  async getDocument<T extends DocumentData>(
    collectionName: string,
    docId: string
  ): Promise<T | null> {
    try {
      const docSnapshot = await getDoc(doc(this.firestore, collectionName, docId));
      return docSnapshot.exists() ? (docSnapshot.data() as T) : null;
    } catch (error) {
      logger.error('Failed to get document', error);
      throw error;
    }
  }

  async setDocument<T extends DocumentData>(
    collectionName: string,
    docId: string,
    data: T
  ): Promise<void> {
    try {
      await setDoc(doc(this.firestore, collectionName, docId), data);
      logger.info('Document set successfully', { collectionName, docId });
    } catch (error) {
      logger.error('Failed to set document', error);
      throw error;
    }
  }

  async updateDocument<T extends DocumentData>(
    collectionName: string,
    docId: string,
    data: Partial<T>
  ): Promise<void> {
    try {
      await updateDoc(doc(this.firestore, collectionName, docId), data as DocumentData);
      logger.info('Document updated successfully', { collectionName, docId });
    } catch (error) {
      logger.error('Failed to update document', error);
      throw error;
    }
  }

  // Getters
  getFirestore(): Firestore {
    return this.firestore;
  }

  getStorage(): FirebaseStorage {
    return this.storage;
  }

  getAuth(): Auth {
    return this.auth;
  }
}

export const firebaseService = new FirebaseService();
