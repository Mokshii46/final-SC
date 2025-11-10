// Database utility for interacting with Supabase backend
import { projectId, publicAnonKey } from './supabase/info';


const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-1a5138cd`;

async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${publicAnonKey}`,
    ...options.headers,
  };

  try {
    const response = await fetch(url, { ...options, headers });
    const data = await response.json();
    
    if (!data.success) {
      console.error(`API Error on ${endpoint}:`, data.error);
      throw new Error(data.error || 'API request failed');
    }
    
    return data.data;
  } catch (error) {
    console.error(`Failed to fetch ${endpoint}:`, error);
    throw error;
  }
}

// ========== MEMBERS ==========
export async function getMembers() {
  return await apiRequest('/members');
}

export async function getMember(id: string) {
  return await apiRequest(`/members/${id}`);
}

export async function createMember(member: any) {
  return await apiRequest('/members', {
    method: 'POST',
    body: JSON.stringify(member),
  });
}

export async function updateMember(id: string, updates: any) {
  return await apiRequest(`/members/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function deleteMember(id: string) {
  return await apiRequest(`/members/${id}`, {
    method: 'DELETE',
  });
}

// ========== EVENTS ==========
export async function getEvents() {
  return await apiRequest('/events');
}

export async function createEvent(event: any) {
  return await apiRequest('/events', {
    method: 'POST',
    body: JSON.stringify(event),
  });
}

export async function updateEvent(id: string, updates: any) {
  return await apiRequest(`/events/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function deleteEvent(id: string) {
  return await apiRequest(`/events/${id}`, {
    method: 'DELETE',
  });
}

// ========== EVENT REGISTRATIONS ==========
export async function getRegistrations() {
  return await apiRequest('/registrations');
}

export async function createRegistration(registration: any) {
  return await apiRequest('/registrations', {
    method: 'POST',
    body: JSON.stringify(registration),
  });
}

export async function deleteRegistration(eventId: string, userId: string) {
  return await apiRequest(`/registrations/${eventId}/${userId}`, {
    method: 'DELETE',
  });
}

// ========== FACILITIES ==========
export async function getFacilities() {
  return await apiRequest('/facilities');
}

export async function createFacility(facility: any) {
  return await apiRequest('/facilities', {
    method: 'POST',
    body: JSON.stringify(facility),
  });
}

export async function updateFacility(id: string, updates: any) {
  return await apiRequest(`/facilities/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function deleteFacility(id: string) {
  return await apiRequest(`/facilities/${id}`, {
    method: 'DELETE',
  });
}

// ========== BOOKINGS ==========
export async function getBookings() {
  return await apiRequest('/bookings');
}

export async function createBooking(booking: any) {
  return await apiRequest('/bookings', {
    method: 'POST',
    body: JSON.stringify(booking),
  });
}

export async function updateBooking(id: string, updates: any) {
  return await apiRequest(`/bookings/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

export async function deleteBooking(id: string) {
  return await apiRequest(`/bookings/${id}`, {
    method: 'DELETE',
  });
}

// ========== TRANSACTIONS ==========
export async function getTransactions() {
  return await apiRequest('/transactions');
}

export async function createTransaction(transaction: any) {
  return await apiRequest('/transactions', {
    method: 'POST',
    body: JSON.stringify(transaction),
  });
}

export async function deleteTransaction(id: string) {
  return await apiRequest(`/transactions/${id}`, {
    method: 'DELETE',
  });
}

// ========== MESSAGES ==========
export async function getMessages() {
  return await apiRequest('/messages');
}

export async function createMessage(message: any) {
  return await apiRequest('/messages', {
    method: 'POST',
    body: JSON.stringify(message),
  });
}

// ========== ANNOUNCEMENTS ==========
export async function getAnnouncements() {
  return await apiRequest('/announcements');
}

export async function createAnnouncement(announcement: any) {
  return await apiRequest('/announcements', {
    method: 'POST',
    body: JSON.stringify(announcement),
  });
}

export async function deleteAnnouncement(id: string) {
  return await apiRequest(`/announcements/${id}`, {
    method: 'DELETE',
  });
}

// ========== MAINTENANCE ==========
export async function getMaintenance() {
  return await apiRequest('/maintenance');
}

export async function createMaintenance(request: any) {
  return await apiRequest('/maintenance', {
    method: 'POST',
    body: JSON.stringify(request),
  });
}

export async function updateMaintenance(id: string, updates: any) {
  return await apiRequest(`/maintenance/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
}

// ========== SETTINGS ==========
export async function getSettings() {
  return await apiRequest('/settings');
}

export async function updateSettings(settings: any) {
  return await apiRequest('/settings', {
    method: 'PUT',
    body: JSON.stringify(settings),
  });
}
