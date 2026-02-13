/**
 * Firestore Service for Admin Dashboard
 * Sode Matha Admin Portal - CRUD Operations
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  serverTimestamp,
  DocumentSnapshot,
  QueryConstraint,
  Timestamp,
  writeBatch
} from 'firebase/firestore';
import { db } from './config';

// ============ SECTION MANAGEMENT ============

export interface AppSection {
  id: string;
  name: string;
  displayName: string;
  isEnabled: boolean;
  order: number;
  icon: string;
  description: string;
  lastModified: Date;
  modifiedBy: string;
}

export const SECTION_TYPES = [
  'home',
  'artifacts',
  'branchDirectory',
  'contactUs',
  'devoteeRegistration',
  'gallery',
  'guruDetail',
  'history',
  'news',
  'panchanga',
  'sevas',
  'events',
  'donations',
  'livestream',
  'stotras',
  'notifications'
] as const;

export type SectionType = typeof SECTION_TYPES[number];

/**
 * Get all app sections
 */
export async function getSections(): Promise<AppSection[]> {
  try {
    const sectionsRef = collection(db, 'app_sections');
    const q = query(sectionsRef, orderBy('order'));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      lastModified: doc.data().lastModified?.toDate() || new Date()
    })) as AppSection[];
  } catch (error) {
    console.error('Error getting sections:', error);
    throw error;
  }
}

/**
 * Update section visibility
 */
export async function toggleSection(sectionId: string, isEnabled: boolean, adminId: string): Promise<void> {
  try {
    const sectionRef = doc(db, 'app_sections', sectionId);
    await updateDoc(sectionRef, {
      isEnabled,
      lastModified: serverTimestamp(),
      modifiedBy: adminId
    });
  } catch (error) {
    console.error('Error toggling section:', error);
    throw error;
  }
}

/**
 * Update section details
 */
export async function updateSection(sectionId: string, data: Partial<AppSection>, adminId: string): Promise<void> {
  try {
    const sectionRef = doc(db, 'app_sections', sectionId);
    await updateDoc(sectionRef, {
      ...data,
      lastModified: serverTimestamp(),
      modifiedBy: adminId
    });
  } catch (error) {
    console.error('Error updating section:', error);
    throw error;
  }
}

/**
 * Initialize default sections
 */
export async function initializeSections(adminId: string): Promise<void> {
  try {
    const batch = writeBatch(db);
    
    SECTION_TYPES.forEach((section, index) => {
      const sectionRef = doc(db, 'app_sections', section);
      batch.set(sectionRef, {
        name: section,
        displayName: section.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
        isEnabled: true,
        order: index,
        icon: getDefaultIcon(section),
        description: `${section} section content`,
        lastModified: serverTimestamp(),
        modifiedBy: adminId
      }, { merge: true });
    });
    
    await batch.commit();
  } catch (error) {
    console.error('Error initializing sections:', error);
    throw error;
  }
}

function getDefaultIcon(section: SectionType): string {
  const icons: Record<SectionType, string> = {
    home: 'bi-house',
    artifacts: 'bi-gem',
    branchDirectory: 'bi-geo-alt',
    contactUs: 'bi-envelope',
    devoteeRegistration: 'bi-person-plus',
    gallery: 'bi-images',
    guruDetail: 'bi-person-square',
    history: 'bi-book',
    news: 'bi-newspaper',
    panchanga: 'bi-calendar',
    sevas: 'bi-flower1',
    events: 'bi-calendar-event',
    donations: 'bi-heart',
    livestream: 'bi-broadcast',
    stotras: 'bi-music-note-list',
    notifications: 'bi-bell'
  };
  return icons[section] || 'bi-circle';
}

// ============ CONTENT MANAGEMENT ============

export interface ContentItem {
  id: string;
  type: string;
  title: string;
  content: string;
  imageUrl?: string;
  mediaUrls?: string[];
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  updatedBy: string;
  metadata?: Record<string, any>;
}

/**
 * Get content items by type
 */
export async function getContentByType(type: string, limitCount: number = 50): Promise<ContentItem[]> {
  try {
    const contentRef = collection(db, 'content');
    const q = query(
      contentRef,
      where('type', '==', type),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
      updatedAt: doc.data().updatedAt?.toDate() || new Date()
    })) as ContentItem[];
  } catch (error) {
    console.error('Error getting content:', error);
    throw error;
  }
}

/**
 * Create new content
 */
export async function createContent(data: Omit<ContentItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  try {
    const contentRef = collection(db, 'content');
    const docRef = await addDoc(contentRef, {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating content:', error);
    throw error;
  }
}

/**
 * Update content
 */
export async function updateContent(contentId: string, data: Partial<ContentItem>, adminId: string): Promise<void> {
  try {
    const contentRef = doc(db, 'content', contentId);
    await updateDoc(contentRef, {
      ...data,
      updatedAt: serverTimestamp(),
      updatedBy: adminId
    });
  } catch (error) {
    console.error('Error updating content:', error);
    throw error;
  }
}

/**
 * Delete content
 */
export async function deleteContent(contentId: string): Promise<void> {
  try {
    const contentRef = doc(db, 'content', contentId);
    await deleteDoc(contentRef);
  } catch (error) {
    console.error('Error deleting content:', error);
    throw error;
  }
}

// ============ ANNOUNCEMENTS ============

export interface Announcement {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'urgent' | 'celebration';
  isActive: boolean;
  startDate: Date;
  endDate?: Date;
  targetAudience: 'all' | 'devotees' | 'volunteers';
  createdAt: Date;
  createdBy: string;
}

export async function getAnnouncements(activeOnly: boolean = false): Promise<Announcement[]> {
  try {
    const announcementsRef = collection(db, 'announcements');
    let q;
    
    if (activeOnly) {
      q = query(
        announcementsRef,
        where('isActive', '==', true),
        orderBy('createdAt', 'desc')
      );
    } else {
      q = query(announcementsRef, orderBy('createdAt', 'desc'));
    }
    
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      startDate: doc.data().startDate?.toDate() || new Date(),
      endDate: doc.data().endDate?.toDate(),
      createdAt: doc.data().createdAt?.toDate() || new Date()
    })) as Announcement[];
  } catch (error) {
    console.error('Error getting announcements:', error);
    throw error;
  }
}

export async function createAnnouncement(data: Omit<Announcement, 'id' | 'createdAt'>): Promise<string> {
  try {
    const announcementsRef = collection(db, 'announcements');
    const docRef = await addDoc(announcementsRef, {
      ...data,
      startDate: Timestamp.fromDate(data.startDate),
      endDate: data.endDate ? Timestamp.fromDate(data.endDate) : null,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating announcement:', error);
    throw error;
  }
}

export async function updateAnnouncement(announcementId: string, data: Partial<Announcement>): Promise<void> {
  try {
    const announcementRef = doc(db, 'announcements', announcementId);
    const updateData: any = { ...data };
    
    if (data.startDate) {
      updateData.startDate = Timestamp.fromDate(data.startDate);
    }
    if (data.endDate) {
      updateData.endDate = Timestamp.fromDate(data.endDate);
    }
    
    await updateDoc(announcementRef, updateData);
  } catch (error) {
    console.error('Error updating announcement:', error);
    throw error;
  }
}

export async function deleteAnnouncement(announcementId: string): Promise<void> {
  try {
    const announcementRef = doc(db, 'announcements', announcementId);
    await deleteDoc(announcementRef);
  } catch (error) {
    console.error('Error deleting announcement:', error);
    throw error;
  }
}

// ============ MEDIA MANAGEMENT ============

export interface MediaItem {
  id: string;
  name: string;
  type: 'image' | 'video' | 'audio' | 'document';
  url: string;
  thumbnailUrl?: string;
  size: number;
  mimeType: string;
  category: string;
  tags: string[];
  uploadedAt: Date;
  uploadedBy: string;
}

export async function getMediaItems(category?: string): Promise<MediaItem[]> {
  try {
    const mediaRef = collection(db, 'media');
    let q;
    
    if (category) {
      q = query(
        mediaRef,
        where('category', '==', category),
        orderBy('uploadedAt', 'desc')
      );
    } else {
      q = query(mediaRef, orderBy('uploadedAt', 'desc'));
    }
    
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      uploadedAt: doc.data().uploadedAt?.toDate() || new Date()
    })) as MediaItem[];
  } catch (error) {
    console.error('Error getting media:', error);
    throw error;
  }
}

export async function createMediaRecord(data: Omit<MediaItem, 'id' | 'uploadedAt'>): Promise<string> {
  try {
    const mediaRef = collection(db, 'media');
    const docRef = await addDoc(mediaRef, {
      ...data,
      uploadedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating media record:', error);
    throw error;
  }
}

export async function deleteMediaRecord(mediaId: string): Promise<void> {
  try {
    const mediaRef = doc(db, 'media', mediaId);
    await deleteDoc(mediaRef);
  } catch (error) {
    console.error('Error deleting media record:', error);
    throw error;
  }
}

// ============ TIMINGS MANAGEMENT ============

export interface TempleTimings {
  id: string;
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  isHoliday: boolean;
  holidayName?: string;
  openTime: string;
  closeTime: string;
  poojaTimings: PoojaTime[];
  specialNotes?: string;
  updatedAt: Date;
  updatedBy: string;
}

export interface PoojaTime {
  name: string;
  startTime: string;
  endTime: string;
  description?: string;
}

export async function getTempleTimings(): Promise<TempleTimings[]> {
  try {
    const timingsRef = collection(db, 'temple_timings');
    const q = query(timingsRef, orderBy('dayOfWeek'));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      updatedAt: doc.data().updatedAt?.toDate() || new Date()
    })) as TempleTimings[];
  } catch (error) {
    console.error('Error getting timings:', error);
    throw error;
  }
}

export async function updateTempleTimings(timingsId: string, data: Partial<TempleTimings>, adminId: string): Promise<void> {
  try {
    const timingsRef = doc(db, 'temple_timings', timingsId);
    await updateDoc(timingsRef, {
      ...data,
      updatedAt: serverTimestamp(),
      updatedBy: adminId
    });
  } catch (error) {
    console.error('Error updating timings:', error);
    throw error;
  }
}

// ============ VOLUNTEERS MANAGEMENT ============

export interface Volunteer {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  status: 'pending' | 'approved' | 'rejected' | 'inactive';
  skills: string[];
  availability: string[];
  appliedAt: Date;
  reviewedAt?: Date;
  reviewedBy?: string;
  notes?: string;
}

export async function getVolunteers(status?: Volunteer['status']): Promise<Volunteer[]> {
  try {
    const volunteersRef = collection(db, 'volunteers');
    let q;
    
    if (status) {
      q = query(
        volunteersRef,
        where('status', '==', status),
        orderBy('appliedAt', 'desc')
      );
    } else {
      q = query(volunteersRef, orderBy('appliedAt', 'desc'));
    }
    
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      appliedAt: doc.data().appliedAt?.toDate() || new Date(),
      reviewedAt: doc.data().reviewedAt?.toDate()
    })) as Volunteer[];
  } catch (error) {
    console.error('Error getting volunteers:', error);
    throw error;
  }
}

export async function updateVolunteerStatus(
  volunteerId: string,
  status: Volunteer['status'],
  adminId: string,
  notes?: string
): Promise<void> {
  try {
    const volunteerRef = doc(db, 'volunteers', volunteerId);
    await updateDoc(volunteerRef, {
      status,
      reviewedAt: serverTimestamp(),
      reviewedBy: adminId,
      ...(notes && { notes })
    });
  } catch (error) {
    console.error('Error updating volunteer status:', error);
    throw error;
  }
}

// ============ DASHBOARD ANALYTICS ============

export interface DashboardStats {
  totalDevotees: number;
  sevasThisMonth: number;
  collectionsThisMonth: number;
  pendingVolunteers: number;
  devoteeTrend: number; // percentage change from last month
  sevaTrend: number;
  collectionTrend: number;
}

export interface SevaAnalytics {
  sevaType: string;
  bookings: number;
  amount: number;
}

export interface ChartData {
  labels: string[];
  datasets: {
    name: string;
    data: number[];
  }[];
}

/**
 * Get dashboard statistics
 */
export async function getDashboardStats(): Promise<DashboardStats> {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

    // Get devotee count
    const devoteesRef = collection(db, 'devotees');
    const devoteesSnapshot = await getDocs(devoteesRef);
    const totalDevotees = devoteesSnapshot.size;

    // Get sevas this month
    const sevasRef = collection(db, 'seva_bookings');
    const sevasThisMonthQuery = query(
      sevasRef,
      where('bookingDate', '>=', Timestamp.fromDate(startOfMonth))
    );
    const sevasThisMonthSnapshot = await getDocs(sevasThisMonthQuery);
    const sevasThisMonth = sevasThisMonthSnapshot.size;

    // Calculate collections this month
    let collectionsThisMonth = 0;
    sevasThisMonthSnapshot.forEach(doc => {
      collectionsThisMonth += doc.data().amount || 0;
    });

    // Get pending volunteers
    const volunteersRef = collection(db, 'volunteers');
    const pendingVolunteersQuery = query(
      volunteersRef,
      where('status', '==', 'pending')
    );
    const pendingVolunteersSnapshot = await getDocs(pendingVolunteersQuery);
    const pendingVolunteers = pendingVolunteersSnapshot.size;

    // Calculate trends (simplified - would need historical data in production)
    return {
      totalDevotees,
      sevasThisMonth,
      collectionsThisMonth,
      pendingVolunteers,
      devoteeTrend: 12.5, // placeholder
      sevaTrend: 8.3, // placeholder
      collectionTrend: 15.2 // placeholder
    };
  } catch (error) {
    console.error('Error getting dashboard stats:', error);
    // Return default values on error
    return {
      totalDevotees: 0,
      sevasThisMonth: 0,
      collectionsThisMonth: 0,
      pendingVolunteers: 0,
      devoteeTrend: 0,
      sevaTrend: 0,
      collectionTrend: 0
    };
  }
}

/**
 * Get seva analytics by type
 */
export async function getSevaAnalytics(period: 'week' | 'month' | 'year' = 'month'): Promise<SevaAnalytics[]> {
  try {
    const now = new Date();
    let startDate: Date;

    switch (period) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      case 'month':
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    }

    const sevasRef = collection(db, 'seva_bookings');
    const q = query(
      sevasRef,
      where('bookingDate', '>=', Timestamp.fromDate(startDate))
    );
    const snapshot = await getDocs(q);

    const analyticsMap = new Map<string, SevaAnalytics>();

    snapshot.forEach(doc => {
      const data = doc.data();
      const sevaType = data.sevaType || 'Unknown';
      const existing = analyticsMap.get(sevaType) || { sevaType, bookings: 0, amount: 0 };
      existing.bookings += 1;
      existing.amount += data.amount || 0;
      analyticsMap.set(sevaType, existing);
    });

    return Array.from(analyticsMap.values()).sort((a, b) => b.amount - a.amount);
  } catch (error) {
    console.error('Error getting seva analytics:', error);
    return [];
  }
}

/**
 * Get chart data for seva bookings over time
 */
export async function getSevaChartData(period: 'week' | 'month' | 'year' = 'week'): Promise<ChartData> {
  try {
    const now = new Date();
    let startDate: Date;
    let labels: string[] = [];

    switch (period) {
      case 'week':
        startDate = new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000);
        labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        labels = Array.from({ length: 4 }, (_, i) => `Week ${i + 1}`);
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        break;
    }

    const sevasRef = collection(db, 'seva_bookings');
    const q = query(
      sevasRef,
      where('bookingDate', '>=', Timestamp.fromDate(startDate)),
      orderBy('bookingDate')
    );
    const snapshot = await getDocs(q);

    // Process data based on period
    const bookingsData = new Array(labels.length).fill(0);
    const collectionsData = new Array(labels.length).fill(0);

    snapshot.forEach(doc => {
      const data = doc.data();
      const bookingDate = data.bookingDate?.toDate() || new Date();
      let index: number;

      if (period === 'week') {
        index = bookingDate.getDay();
        index = index === 0 ? 6 : index - 1; // Adjust for Monday start
      } else if (period === 'month') {
        index = Math.floor((bookingDate.getDate() - 1) / 7);
      } else {
        index = bookingDate.getMonth();
      }

      if (index >= 0 && index < labels.length) {
        bookingsData[index] += 1;
        collectionsData[index] += (data.amount || 0) / 1000; // Convert to thousands
      }
    });

    return {
      labels,
      datasets: [
        { name: 'Bookings', data: bookingsData },
        { name: 'Collections (₹K)', data: collectionsData }
      ]
    };
  } catch (error) {
    console.error('Error getting chart data:', error);
    return {
      labels: [],
      datasets: []
    };
  }
}

/**
 * Get recent activity for dashboard
 */
export interface ActivityItem {
  id: string;
  type: 'devotee' | 'seva' | 'content' | 'notification' | 'volunteer';
  action: string;
  description: string;
  timestamp: Date;
  userId?: string;
}

export async function getRecentActivity(limitCount: number = 10): Promise<ActivityItem[]> {
  try {
    const activityRef = collection(db, 'activity_log');
    const q = query(
      activityRef,
      orderBy('timestamp', 'desc'),
      limit(limitCount)
    );
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate() || new Date()
    })) as ActivityItem[];
  } catch (error) {
    console.error('Error getting recent activity:', error);
    return [];
  }
}

/**
 * Log an activity
 */
export async function logActivity(
  type: ActivityItem['type'],
  action: string,
  description: string,
  userId?: string
): Promise<void> {
  try {
    const activityRef = collection(db, 'activity_log');
    await addDoc(activityRef, {
      type,
      action,
      description,
      timestamp: serverTimestamp(),
      userId
    });
  } catch (error) {
    console.error('Error logging activity:', error);
  }
}
