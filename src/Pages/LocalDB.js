// Helper module for storing and retrieving tickets from localStorage.
// Provides a simple CRUD API used by the app's ticket pages.

const STORAGE_KEY = 'tickets';

/**
 * Get all tickets from localStorage.
 * @returns {Array<Object>} list of tickets
 */
function getTickets() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch (e) {
    console.error('Failed to parse tickets from localStorage', e);
    return [];
  }
}

/**
 * Persist tickets array to localStorage.
 * @param {Array<Object>} tickets
 */
function saveTickets(tickets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
}

/**
 * Add a new ticket.
 * @param {Object} ticket - { title, description, priority }
 * @returns {Object} created ticket
 */
function addTicket(ticket) {
  const tickets = getTickets();
  const newTicket = {
    id: Date.now(),
    title: ticket.title || 'Untitled',
    description: ticket.description || '',
    priority: ticket.priority || 'low',
    status: ticket.status || 'open',
    createdAt: new Date().toISOString(),
  };
  tickets.push(newTicket);
  saveTickets(tickets);
  return newTicket;
}

/**
 * Update an existing ticket by id.
 * @param {number} id
 * @param {Object} updates
 * @returns {Object|null} updated ticket or null if not found
 */
function updateTicket(id, updates) {
  const tickets = getTickets();
  const idx = tickets.findIndex(t => t.id === id);
  if (idx === -1) return null;
  tickets[idx] = { ...tickets[idx], ...updates };
  saveTickets(tickets);
  return tickets[idx];
}

/**
 * Delete a ticket by id.
 * @param {number} id
 * @returns {boolean} true if deleted
 */
function deleteTicket(id) {
  const tickets = getTickets();
  const filtered = tickets.filter(t => t.id !== id);
  saveTickets(filtered);
  return filtered.length !== tickets.length;
}

/**
 * Remove all tickets (useful for tests / reset).
 */
function clearTickets() {
  localStorage.removeItem(STORAGE_KEY);
}

export default {
  getTickets,
  saveTickets,
  addTicket,
  updateTicket,
  deleteTicket,
  clearTickets,
};