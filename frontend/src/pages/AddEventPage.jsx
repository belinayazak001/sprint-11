import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { toApiDate } from '../utils/format-date';
import { getErrorMessage } from '../api/client';
import EventForm from "../components/forms/EventForm";

export default function AddEvent() {
  const { addEvent } = useApp();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  const emptyForm = {
    title: "", category: "", date: "", time: "", location: "", quota: "", description: ""
  };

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
      await addEvent(payload);
      navigate("/management");
    } catch (err) {
      setApiError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: '650px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '25px' }}>Yeni Etkinlik Ekle</h2>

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

      <EventForm initialData={emptyForm} submitText="Kaydet" submitting={submitting} onSubmit={handleSubmit} />
    </div>
  );
}