import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { getEventById } from '../api/event-service';
import { toApiDate } from '../utils/format-date';
import { getErrorMessage } from '../api/client';
import EventForm from "../components/forms/EventForm";

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, updateEvent } = useApp();
  const { user } = useAuth();

  const existingEvent = events.find((e) => String(e._id) === String(id));
  const [event, setEvent] = useState(existingEvent || null);
  const [loading, setLoading] = useState(!existingEvent);
  const [loadError, setLoadError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    if (existingEvent) {
      setEvent(existingEvent);
      setLoading(false);
      return;
    }

    let isMounted = true;
    const fetchEvent = async () => {
      setLoading(true);
      try {
        const data = await getEventById(id);
        if (isMounted) {
          setEvent(data.event || data);
        }
      } catch (err) {
        if (isMounted) {
          setLoadError(getErrorMessage(err));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchEvent();
    return () => {
      isMounted = false;
    };
  }, [id, existingEvent]);

  if (loading) {
    return <p style={{ padding: '20px', color: '#556b2f', fontWeight: 'bold' }}>Yükleniyor...</p>;
  }

  if (loadError) {
    return (
      <div
        role="alert"
        style={{
          margin: '20px 0',
          padding: '15px 20px',
          backgroundColor: '#fdf2f2',
          border: '1px solid #e0a8a8',
          borderRadius: '6px',
          color: '#a94442',
          fontSize: '15px'
        }}
      >
        {loadError}
      </div>
    );
  }

  if (!event) return <h2>Kayıt bulunamadı.</h2>;

  const isOwner = user && event.owner && String(event.owner) === String(user._id);
  if (!isOwner) {
    return (
      <div
        role="alert"
        style={{
          margin: '20px 0',
          padding: '15px 20px',
          backgroundColor: '#fdf2f2',
          border: '1px solid #e0a8a8',
          borderRadius: '6px',
          color: '#a94442',
          fontSize: '15px'
        }}
      >
        Bu etkinlik size ait değil.
      </div>
    );
  }

  const handleSubmit = async (formData) => {
    setApiError('');
    setSubmitting(true);
    try {
      const payload = {
        title: formData.title.trim(),
        category: formData.category,
        date: toApiDate(formData.date),
        time: formData.time,
        location: formData.location.trim(),
        quota: Number(formData.quota),
        description: formData.description.trim(),
      };
      await updateEvent(event._id, payload);
      navigate("/management");
    } catch (err) {
      setApiError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: '650px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '25px' }}>Etkinlik Düzenle</h2>

      {apiError && (
        <div
          role="alert"
          style={{
            marginBottom: '20px',
            padding: '12px 16px',
            backgroundColor: '#fdf2f2',
            border: '1px solid #b83227',
            borderRadius: '6px',
            color: '#c0392b',
            fontSize: '14px'
          }}
        >
          {apiError}
        </div>
      )}

      <EventForm initialData={event} submitText="Güncelle" submitting={submitting} onSubmit={handleSubmit} />
    </div>
  );
}