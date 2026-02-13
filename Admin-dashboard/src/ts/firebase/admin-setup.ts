/**
 * Admin Setup Script
 * Run this script to initialize the admin collection and app sections in Firestore
 * 
 * Usage:
 * 1. First create an admin user in Firebase Auth (Email/Password)
 * 2. Copy the UID of that user
 * 3. Run this script with the UID: initializeAdmin('USER_UID', 'admin@sodematha.org', 'Admin Name', 'super_admin')
 */

import { doc, setDoc, serverTimestamp, collection, writeBatch } from 'firebase/firestore';
import { db } from './config';
import { AdminRole, ROLE_PERMISSIONS } from './auth';
import { SECTION_TYPES } from './firestore';

/**
 * Initialize an admin user in Firestore
 * This should be called after creating the user in Firebase Auth
 */
export async function initializeAdmin(
  uid: string,
  email: string,
  displayName: string,
  role: AdminRole = 'admin'
): Promise<void> {
  try {
    const adminRef = doc(db, 'admins', uid);
    await setDoc(adminRef, {
      email,
      displayName,
      role,
      permissions: ROLE_PERMISSIONS[role],
      isActive: true,
      createdAt: serverTimestamp(),
      lastLogin: null
    });
    console.log(`✅ Admin user created: ${email} with role ${role}`);
  } catch (error) {
    console.error('❌ Error creating admin:', error);
    throw error;
  }
}

/**
 * Initialize default app sections
 */
export async function initializeAppSections(adminId: string): Promise<void> {
  try {
    const batch = writeBatch(db);
    
    const sectionConfigs: Record<string, { displayName: string; icon: string; description: string }> = {
      home: { displayName: 'Home', icon: 'house', description: 'Main home screen content' },
      artifacts: { displayName: 'Artifacts', icon: 'gem', description: 'Temple artifacts and treasures' },
      branchDirectory: { displayName: 'Branch Directory', icon: 'geo-alt', description: 'List of temple branches' },
      contactUs: { displayName: 'Contact Us', icon: 'envelope', description: 'Contact information' },
      devoteeRegistration: { displayName: 'Devotee Registration', icon: 'person-plus', description: 'Devotee registration form' },
      gallery: { displayName: 'Gallery', icon: 'images', description: 'Photo and video gallery' },
      guruDetail: { displayName: 'Guru Details', icon: 'person-badge', description: 'Information about Gurus' },
      history: { displayName: 'History', icon: 'clock-history', description: 'Temple history' },
      news: { displayName: 'News', icon: 'newspaper', description: 'News and updates' },
      panchanga: { displayName: 'Panchanga', icon: 'calendar3', description: 'Hindu calendar and timings' },
      sevas: { displayName: 'Sevas', icon: 'flower1', description: 'Seva booking' },
      events: { displayName: 'Events', icon: 'calendar-event', description: 'Temple events' },
      donations: { displayName: 'Donations', icon: 'heart', description: 'Donation portal' },
      livestream: { displayName: 'Live Stream', icon: 'broadcast', description: 'Live darshan streaming' },
      stotras: { displayName: 'Stotras', icon: 'music-note-list', description: 'Prayer and stotra collection' },
      notifications: { displayName: 'Notifications', icon: 'bell', description: 'Push notifications' }
    };

    SECTION_TYPES.forEach((section, index) => {
      const config = sectionConfigs[section] || { 
        displayName: section, 
        icon: 'circle', 
        description: `${section} section` 
      };
      
      const sectionRef = doc(db, 'app_sections', section);
      batch.set(sectionRef, {
        name: section,
        displayName: config.displayName,
        icon: config.icon,
        description: config.description,
        isEnabled: true,
        order: index,
        lastModified: serverTimestamp(),
        modifiedBy: adminId
      }, { merge: true });
    });

    await batch.commit();
    console.log('✅ App sections initialized successfully');
  } catch (error) {
    console.error('❌ Error initializing sections:', error);
    throw error;
  }
}

/**
 * Full setup - run once to initialize everything
 */
export async function runFullSetup(
  adminUid: string,
  adminEmail: string,
  adminName: string
): Promise<void> {
  console.log('🚀 Starting Sode Matha Admin Setup...\n');
  
  // Create super admin
  await initializeAdmin(adminUid, adminEmail, adminName, 'super_admin');
  
  // Initialize app sections
  await initializeAppSections(adminUid);
  
  console.log('\n✨ Setup complete! You can now login to the admin dashboard.');
}

// Export for use in browser console
if (typeof window !== 'undefined') {
  (window as any).adminSetup = {
    initializeAdmin,
    initializeAppSections,
    runFullSetup
  };
}
