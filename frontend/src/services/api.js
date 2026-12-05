const API_BASE = '/api/v1';

function getAuthHeaders(customHeaders = {}) {
  const token = localStorage.getItem('hti_token');
  const headers = { 'Content-Type': 'application/json', ...customHeaders };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export const api = {
  // Public
  async getInstituteInfo() {
    const res = await fetch(`${API_BASE}/institute-info`);
    return res.json();
  },

  async getDepartments() {
    const res = await fetch(`${API_BASE}/departments`);
    return res.json();
  },

  async getCourses(type) {
    const url = type ? `${API_BASE}/courses?type=${type}` : `${API_BASE}/courses`;
    const res = await fetch(url);
    return res.json();
  },

  async getNews(category) {
    const url = category && category !== 'الكل' ? `${API_BASE}/news?category=${encodeURIComponent(category)}` : `${API_BASE}/news`;
    const res = await fetch(url);
    return res.json();
  },

  async getCareers() {
    const res = await fetch(`${API_BASE}/careers`);
    return res.json();
  },

  async checkEligibility(data) {
    const res = await fetch(`${API_BASE}/admission/check-eligibility`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async submitAdmission(data) {
    const res = await fetch(`${API_BASE}/admission/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async submitContact(data) {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // Auth
  async login(login, password) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login, password }),
    });
    return res.json();
  },

  // Student Portal (Authenticated via Sanctum)
  async getStudentDashboard() {
    const res = await fetch(`${API_BASE}/student/dashboard`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getStudentGrades() {
    const res = await fetch(`${API_BASE}/student/grades`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getStudentSchedule() {
    const res = await fetch(`${API_BASE}/student/schedule`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getStudentFees() {
    const res = await fetch(`${API_BASE}/student/fees`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getDocumentRequests() {
    const res = await fetch(`${API_BASE}/student/document-requests`, { headers: getAuthHeaders() });
    return res.json();
  },

  async requestDocument(data) {
    const res = await fetch(`${API_BASE}/student/document-requests`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // Admin ERP (Authenticated Admin via Sanctum)
  async getAdminOverview() {
    const res = await fetch(`${API_BASE}/admin/overview`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getAdminStudents() {
    const res = await fetch(`${API_BASE}/admin/students`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getAdminAdmissions() {
    const res = await fetch(`${API_BASE}/admin/admissions`, { headers: getAuthHeaders() });
    return res.json();
  },

  async updateAdmissionStatus(id, status, notes) {
    const res = await fetch(`${API_BASE}/admin/admissions/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status, review_notes: notes }),
    });
    return res.json();
  },

  async getAdminMessages() {
    const res = await fetch(`${API_BASE}/admin/messages`, { headers: getAuthHeaders() });
    return res.json();
  },

  async replyMessage(id, reply) {
    const res = await fetch(`${API_BASE}/admin/messages/${id}/reply`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ reply }),
    });
    return res.json();
  },
};

