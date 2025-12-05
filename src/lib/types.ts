// User Types
export type UserRole = 'admin' | 'school' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  school?: string;
}

// Transportation Module Types
export type BusStatus = 'available' | 'in-transit' | 'maintenance';
export type BusType = 'light' | 'heavy' | 'standard';

export interface Bus {
  id: string;
  plateNumber: string;
  type: BusType;
  capacity: number;
  status: BusStatus;
  driverId?: string;
  currentRoute?: string;
  currentRouteAr?: string;
  lastMaintenance?: Date;
  nextMaintenance?: Date;
}

export interface Driver {
  id: string;
  name: string;
  nameAr: string;
  licenseNumber: string;
  licenseExpiry: Date;
  phone: string;
  assignedBusId?: string;
  assignedRoute?: string;
  assignedRouteAr?: string;
  status: 'active' | 'inactive' | 'expired';
}

export interface Student {
  id: string;
  name: string;
  nameAr: string;
  grade: string;
  school: string;
  assignedBusId?: string;
  parentPhone: string;
}

export interface Trip {
  id: string;
  busId: string;
  driverId: string;
  route: string;
  routeAr?: string;
  startTime: Date;
  endTime?: Date;
  status: 'scheduled' | 'in-progress' | 'completed' | 'delayed';
  studentsOnboard: string[];
  attendance: {
    studentId: string;
    onboardTime?: Date;
    offboardTime?: Date;
    status: 'onboard' | 'offboard' | 'absent';
  }[];
}

// Facilities Module Types
export type FacilityType = 'classroom' | 'lab' | 'playground' | 'cafeteria' | 'library' | 'office' | 'other';
export type AssetType = 'ac' | 'fire-extinguisher' | 'it-equipment' | 'furniture' | 'other';
export type MaintenanceStatus = 'new' | 'in-progress' | 'completed' | 'cancelled';
export type Priority = 'low' | 'medium' | 'high' | 'critical';

export interface Facility {
  id: string;
  name: string;
  nameAr: string;
  type: FacilityType;
  school: string;
  area: number; // in square meters
  capacity?: number;
  status: 'operational' | 'maintenance' | 'closed';
  lastInspection?: Date;
  region?: string;
  regionAr?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface Asset {
  id: string;
  name: string;
  nameAr: string;
  type: AssetType;
  facilityId: string;
  school: string;
  purchaseDate?: Date;
  warrantyExpiry?: Date;
  status: 'operational' | 'faulty' | 'under-repair';
}

export interface MaintenanceRequest {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  school: string;
  facilityId?: string;
  assetId?: string;
  priority: Priority;
  status: MaintenanceStatus;
  reportedBy: string;
  reportedDate: Date;
  assignedTo?: string;
  startDate?: Date;
  completedDate?: Date;
  photos?: string[];
  notes?: string;
}

// Dashboard Types
export interface DashboardStats {
  transportation: {
    activeBuses: number;
    studentsTransported: number;
    onTimeTrips: number;
    delayedTrips: number;
    maintenanceDue: number;
  };
  facilities: {
    totalFacilities: number;
    operationalFacilities: number;
    openIssues: number;
    criticalIssues: number;
    readinessScore: number;
  };
  alerts: Alert[];
}

export interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  title: string;
  titleAr: string;
  message: string;
  messageAr: string;
  timestamp: Date;
  module: 'transportation' | 'facilities' | 'system';
}

// Report Types
export interface TransportReport {
  date: Date;
  totalTrips: number;
  studentsTransported: number;
  onTimePercentage: number;
  averageDelay: number; // in minutes
  busUtilization: {
    busId: string;
    trips: number;
    students: number;
  }[];
}

export interface FacilityReport {
  date: Date;
  totalIssues: number;
  resolvedIssues: number;
  averageResolutionTime: number; // in hours
  issuesByPriority: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  facilityReadiness: {
    school: string;
    score: number;
    issues: number;
  }[];
}
