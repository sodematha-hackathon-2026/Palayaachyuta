/**
 * Auth Guard - Client-side route protection for Admin Dashboard
 * Sode Matha Admin Portal
 */

import { onAdminAuthStateChanged, getCurrentAdmin, AdminUser, hasPermission } from '../firebase/auth';

interface AuthGuardOptions {
  requiredPermission?: string;
  redirectUrl?: string;
  onAuthSuccess?: (admin: AdminUser) => void;
  onAuthFailure?: (reason: string) => void;
}

/**
 * Initialize auth guard on a protected page
 * This should be called on every protected page to verify authentication
 */
export function initAuthGuard(options: AuthGuardOptions = {}): () => void {
  const {
    requiredPermission,
    redirectUrl = './auth/login.html',
    onAuthSuccess,
    onAuthFailure
  } = options;

  // Show loading state
  const appWrapper = document.querySelector('.app-wrapper');
  if (appWrapper) {
    appWrapper.classList.add('auth-loading');
  }

  // Subscribe to auth state
  const unsubscribe = onAdminAuthStateChanged((admin) => {
    // Hide loading state
    if (appWrapper) {
      appWrapper.classList.remove('auth-loading');
    }

    if (!admin) {
      // Not authenticated
      if (onAuthFailure) {
        onAuthFailure('Not authenticated');
      }
      // Clear session
      sessionStorage.clear();
      // Redirect to login
      window.location.href = redirectUrl;
      return;
    }

    // Check if account is active
    if (!admin.isActive) {
      if (onAuthFailure) {
        onAuthFailure('Account deactivated');
      }
      sessionStorage.clear();
      window.location.href = redirectUrl + '?error=deactivated';
      return;
    }

    // Check required permission
    if (requiredPermission && !hasPermission(admin, requiredPermission)) {
      if (onAuthFailure) {
        onAuthFailure('Insufficient permissions');
      }
      // Redirect to dashboard with error
      window.location.href = './index.html?error=unauthorized';
      return;
    }

    // Update session storage
    sessionStorage.setItem('adminRole', admin.role);
    sessionStorage.setItem('adminName', admin.displayName);
    sessionStorage.setItem('adminEmail', admin.email);
    sessionStorage.setItem('adminPermissions', JSON.stringify(admin.permissions));

    // Auth successful
    if (onAuthSuccess) {
      onAuthSuccess(admin);
    }

    // Update UI with admin info
    updateAdminUI(admin);
  });

  return unsubscribe;
}

/**
 * Update UI elements with admin information
 */
export function updateAdminUI(admin: AdminUser): void {
  // Update username displays
  const usernameElements = document.querySelectorAll('[data-admin-name]');
  usernameElements.forEach(el => {
    el.textContent = admin.displayName;
  });

  // Update email displays
  const emailElements = document.querySelectorAll('[data-admin-email]');
  emailElements.forEach(el => {
    el.textContent = admin.email;
  });

  // Update role displays
  const roleElements = document.querySelectorAll('[data-admin-role]');
  roleElements.forEach(el => {
    el.textContent = formatRole(admin.role);
  });

  // Update role badge
  const roleBadges = document.querySelectorAll('[data-admin-role-badge]');
  roleBadges.forEach(el => {
    el.textContent = formatRole(admin.role);
    el.className = `badge ${getRoleBadgeClass(admin.role)}`;
  });

  // Show/hide elements based on permissions
  document.querySelectorAll('[data-require-permission]').forEach(el => {
    const permission = el.getAttribute('data-require-permission');
    if (permission && !hasPermission(admin, permission)) {
      (el as HTMLElement).style.display = 'none';
    } else {
      (el as HTMLElement).style.display = '';
    }
  });

  // Show elements for specific roles
  document.querySelectorAll('[data-require-role]').forEach(el => {
    const roles = el.getAttribute('data-require-role')?.split(',') || [];
    if (!roles.includes(admin.role)) {
      (el as HTMLElement).style.display = 'none';
    } else {
      (el as HTMLElement).style.display = '';
    }
  });
}

/**
 * Format role for display
 */
export function formatRole(role: string): string {
  const roleNames: Record<string, string> = {
    super_admin: 'Super Admin',
    admin: 'Administrator',
    content_manager: 'Content Manager',
    analytics_viewer: 'Analytics Viewer'
  };
  return roleNames[role] || role;
}

/**
 * Get badge class for role
 */
export function getRoleBadgeClass(role: string): string {
  const badgeClasses: Record<string, string> = {
    super_admin: 'bg-danger',
    admin: 'bg-primary',
    content_manager: 'bg-success',
    analytics_viewer: 'bg-info'
  };
  return badgeClasses[role] || 'bg-secondary';
}

/**
 * Check if current user has permission (from session)
 */
export function checkPermission(permission: string): boolean {
  const permissions = JSON.parse(sessionStorage.getItem('adminPermissions') || '[]');
  return permissions.includes(permission);
}

/**
 * Get current admin role from session
 */
export function getCurrentRole(): string | null {
  return sessionStorage.getItem('adminRole');
}

/**
 * Get current admin name from session
 */
export function getCurrentAdminName(): string | null {
  return sessionStorage.getItem('adminName');
}

export default initAuthGuard;
