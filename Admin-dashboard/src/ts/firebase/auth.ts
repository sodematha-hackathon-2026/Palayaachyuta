/**
 * Firebase Authentication Service for Admin Dashboard
 * Sode Matha Admin Portal
 */

import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
  sendPasswordResetEmail,
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './config';

// Admin role types
export type AdminRole = 'super_admin' | 'admin' | 'content_manager' | 'analytics_viewer';

export interface AdminUser {
  uid: string;
  email: string;
  displayName: string;
  role: AdminRole;
  permissions: string[];
  lastLogin: Date;
  createdAt: Date;
  isActive: boolean;
}

// Role permissions mapping
export const ROLE_PERMISSIONS: Record<AdminRole, string[]> = {
  super_admin: [
    'manage_admins',
    'manage_sections',
    'manage_content',
    'view_analytics',
    'export_data',
    'send_notifications',
    'approve_volunteers',
    'manage_settings'
  ],
  admin: [
    'manage_sections',
    'manage_content',
    'view_analytics',
    'export_data',
    'send_notifications',
    'approve_volunteers'
  ],
  content_manager: [
    'manage_content',
    'view_analytics'
  ],
  analytics_viewer: [
    'view_analytics'
  ]
};

/**
 * Sign in with email and password
 */
export async function loginAdmin(email: string, password: string): Promise<AdminUser> {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Check if user is an admin
    const adminDoc = await getDoc(doc(db, 'admins', user.uid));
    
    if (!adminDoc.exists()) {
      await signOut(auth);
      throw new Error('Access denied. You are not authorized as an admin.');
    }
    
    const adminData = adminDoc.data();
    
    if (!adminData.isActive) {
      await signOut(auth);
      throw new Error('Your admin account has been deactivated.');
    }
    
    // Update last login
    await updateDoc(doc(db, 'admins', user.uid), {
      lastLogin: serverTimestamp()
    });
    
    return {
      uid: user.uid,
      email: user.email || '',
      displayName: adminData.displayName || user.email?.split('@')[0] || '',
      role: adminData.role as AdminRole,
      permissions: ROLE_PERMISSIONS[adminData.role as AdminRole] || [],
      lastLogin: new Date(),
      createdAt: adminData.createdAt?.toDate() || new Date(),
      isActive: adminData.isActive
    };
  } catch (error: any) {
    console.error('Login error:', error);
    throw new Error(error.message || 'Failed to login');
  }
}

/**
 * Sign out current admin
 */
export async function logoutAdmin(): Promise<void> {
  try {
    await signOut(auth);
  } catch (error: any) {
    console.error('Logout error:', error);
    throw new Error(error.message || 'Failed to logout');
  }
}

/**
 * Get current admin user
 */
export async function getCurrentAdmin(): Promise<AdminUser | null> {
  const user = auth.currentUser;
  
  if (!user) {
    return null;
  }
  
  try {
    const adminDoc = await getDoc(doc(db, 'admins', user.uid));
    
    if (!adminDoc.exists()) {
      return null;
    }
    
    const adminData = adminDoc.data();
    
    return {
      uid: user.uid,
      email: user.email || '',
      displayName: adminData.displayName || user.email?.split('@')[0] || '',
      role: adminData.role as AdminRole,
      permissions: ROLE_PERMISSIONS[adminData.role as AdminRole] || [],
      lastLogin: adminData.lastLogin?.toDate() || new Date(),
      createdAt: adminData.createdAt?.toDate() || new Date(),
      isActive: adminData.isActive
    };
  } catch (error) {
    console.error('Error getting current admin:', error);
    return null;
  }
}

/**
 * Check if user has specific permission
 */
export function hasPermission(admin: AdminUser, permission: string): boolean {
  return admin.permissions.includes(permission);
}

/**
 * Subscribe to auth state changes
 */
export function onAdminAuthStateChanged(callback: (admin: AdminUser | null) => void): () => void {
  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      const admin = await getCurrentAdmin();
      callback(admin);
    } else {
      callback(null);
    }
  });
}

/**
 * Send password reset email
 */
export async function sendAdminPasswordReset(email: string): Promise<void> {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error: any) {
    console.error('Password reset error:', error);
    throw new Error(error.message || 'Failed to send password reset email');
  }
}

/**
 * Change admin password
 */
export async function changeAdminPassword(currentPassword: string, newPassword: string): Promise<void> {
  const user = auth.currentUser;
  
  if (!user || !user.email) {
    throw new Error('No user is currently signed in');
  }
  
  try {
    // Re-authenticate user
    const credential = EmailAuthProvider.credential(user.email, currentPassword);
    await reauthenticateWithCredential(user, credential);
    
    // Update password
    await updatePassword(user, newPassword);
  } catch (error: any) {
    console.error('Change password error:', error);
    throw new Error(error.message || 'Failed to change password');
  }
}

/**
 * Create new admin (super_admin only)
 */
export async function createAdmin(
  email: string,
  displayName: string,
  role: AdminRole
): Promise<void> {
  try {
    // This would typically be done via Cloud Functions for security
    // Here we just create the Firestore document
    // The actual user creation should be done via Cloud Functions
    
    const adminRef = doc(db, 'pending_admins', email);
    await setDoc(adminRef, {
      email,
      displayName,
      role,
      createdAt: serverTimestamp(),
      isActive: true,
      status: 'pending'
    });
  } catch (error: any) {
    console.error('Create admin error:', error);
    throw new Error(error.message || 'Failed to create admin');
  }
}
