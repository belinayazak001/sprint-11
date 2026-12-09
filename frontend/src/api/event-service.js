import client from './client';

export async function getEvents(params = {}) {
  const response = await client.get('/events', { params });
  return response.data;
}

export async function getUpcomingEvents() {
  const response = await client.get('/events/upcoming');
  return response.data;
}

export async function getEventById(id) {
  const response = await client.get(`/events/${id}`);
  return response.data;
}

export async function createEvent(eventData) {
  const response = await client.post('/events', eventData);
  return response.data;
}

export async function updateEvent(id, eventData) {
  const response = await client.put(`/events/${id}`, eventData);
  return response.data;
}

export async function deleteEvent(id) {
  const response = await client.delete(`/events/${id}`);
  return response.data;
}