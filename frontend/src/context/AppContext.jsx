import React, { createContext, useState, useContext, useEffect } from 'react';
import {
  getEvents,
  createEvent as apiCreateEvent,
  updateEvent as apiUpdateEvent,
  deleteEvent as apiDeleteEvent,
} from '../api/event-service';
import { getErrorMessage } from '../api/client';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tümü');

  useEffect(() => {
    let isMounted = true;
    const fetchEvents = async () => {
      setLoading(true);
      setError('');
      try {
        const params = {};
        if (searchTerm.trim()) params.search = searchTerm.trim();
        if (selectedCategory && selectedCategory !== 'Tümü') {
          params.category = selectedCategory;
        }
        const data = await getEvents(params);
        if (isMounted) {
          setEvents(Array.isArray(data) ? data : data.events || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchEvents();
    return () => {
      isMounted = false;
    };
  }, [searchTerm, selectedCategory]);

  const addEvent = async (newEvent) => {
    const created = await apiCreateEvent(newEvent);
    const createdEvent = created.event || created;
    setEvents((prev) => [...prev, createdEvent]);
    return createdEvent;
  };

  const updateEvent = async (id, updatedData) => {
    const updated = await apiUpdateEvent(id, updatedData);
    const updatedEvent = updated.event || updated;
    setEvents((prev) =>
      prev.map((ev) => (ev._id === id ? updatedEvent : ev))
    );
    return updatedEvent;
  };

  const deleteEvent = async (id) => {
    if (!window.confirm('Bu etkinliği silmek istediğinize emin misiniz?')) {
      return false;
    }
    await apiDeleteEvent(id);
    setEvents((prev) => prev.filter((ev) => ev._id !== id));
    return true;
  };

  return (
    <AppContext.Provider
      value={{
        events,
        allEvents: events,
        loading,
        error,
        addEvent,
        updateEvent,
        deleteEvent,
        searchTerm,
        setSearchTerm,
        selectedCategory,
        setSelectedCategory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);