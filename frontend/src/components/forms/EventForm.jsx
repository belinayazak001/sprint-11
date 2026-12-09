import React, { useState, useEffect } from 'react';
import { validateEvent } from '../../utils/validate-event';
import { toInputDate } from '../../utils/format-date';

export default function EventForm({ initialData = {}, submitText = "Kaydet", submitting = false, onSubmit }) {
  const [data, setData] = useState({
    title: initialData.title || '',
    category: initialData.category || '',
    date: toInputDate(initialData.date) || '',
    time: initialData.time || '',
    location: initialData.location || '',
    quota: initialData.quota !== undefined && initialData.quota !== null
      ? String(initialData.quota).replace(' kişi', '')
      : '',
    description: initialData.description || ''
  });

  useEffect(() => {
    if (initialData && (initialData._id || initialData.title)) {
      setData({
        title: initialData.title || '',
        category: initialData.category || '',
        date: toInputDate(initialData.date) || '',
        time: initialData.time || '',
        location: initialData.location || '',
        quota: initialData.quota !== undefined && initialData.quota !== null
          ? String(initialData.quota).replace(' kişi', '')
          : '',
        description: initialData.description || ''
      });
    }
  }, [initialData]);

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting) return;
    const foundErrors = validateEvent(data);
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length === 0) {
      onSubmit(data);
    }
  };

  const getInputStyle = (hasErr) => ({
    width: '100%',
    padding: '10px 12px',
    borderRadius: '6px',
    border: hasErr ? '1.5px solid #b83227' : '1px solid #ccc',
    backgroundColor: hasErr ? '#fdf2f2' : '#ffffff',
    boxSizing: 'border-box',
    fontSize: '14px',
    outline: 'none',
    fontFamily: 'Georgia, serif'
  });

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <label htmlFor="title" style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px' }}>Etkinlik Başlığı</label>
        <input
          id="title"
          type="text"
          name="title"
          value={data.title}
          onChange={handleChange}
          aria-invalid={errors.title ? true : undefined}
          style={getInputStyle(!!errors.title)}
        />
        {errors.title && <span className="hata-metni" style={{ color: '#c0392b', fontSize: '13px', marginTop: '5px', display: 'block' }}>{errors.title}</span>}
      </div>

      <div>
        <label htmlFor="category" style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px' }}>Kategori</label>
        <select
          id="category"
          name="category"
          value={data.category}
          onChange={handleChange}
          aria-invalid={errors.category ? true : undefined}
          style={getInputStyle(!!errors.category)}
        >
          <option value="">Seçiniz</option>
          <option value="Seminer">Seminer</option>
          <option value="Atölye">Atölye</option>
          <option value="Söyleşi">Söyleşi</option>
          <option value="Yarışma">Yarışma</option>
        </select>
        {errors.category && <span className="hata-metni" style={{ color: '#c0392b', fontSize: '13px', marginTop: '5px', display: 'block' }}>{errors.category}</span>}
      </div>

      <div>
        <label htmlFor="date" style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px' }}>Tarih</label>
        <input
          id="date"
          type="date"
          name="date"
          value={data.date}
          onChange={handleChange}
          aria-invalid={errors.date ? true : undefined}
          style={getInputStyle(!!errors.date)}
        />
        {errors.date && <span className="hata-metni" style={{ color: '#c0392b', fontSize: '13px', marginTop: '5px', display: 'block' }}>{errors.date}</span>}
      </div>

      <div>
        <label htmlFor="time" style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px' }}>Saat</label>
        <input
          id="time"
          type="time"
          name="time"
          value={data.time}
          onChange={handleChange}
          aria-invalid={errors.time ? true : undefined}
          style={getInputStyle(!!errors.time)}
        />
        {errors.time && <span className="hata-metni" style={{ color: '#c0392b', fontSize: '13px', marginTop: '5px', display: 'block' }}>{errors.time}</span>}
      </div>

      <div>
        <label htmlFor="location" style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px' }}>Yer</label>
        <input
          id="location"
          type="text"
          name="location"
          value={data.location}
          onChange={handleChange}
          aria-invalid={errors.location ? true : undefined}
          style={getInputStyle(!!errors.location)}
        />
        {errors.location && <span className="hata-metni" style={{ color: '#c0392b', fontSize: '13px', marginTop: '5px', display: 'block' }}>{errors.location}</span>}
      </div>

      <div>
        <label htmlFor="quota" style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px' }}>Kontenjan</label>
        <input
          id="quota"
          type="number"
          name="quota"
          value={data.quota}
          onChange={handleChange}
          aria-invalid={errors.quota ? true : undefined}
          style={getInputStyle(!!errors.quota)}
        />
        {errors.quota && <span className="hata-metni" style={{ color: '#c0392b', fontSize: '13px', marginTop: '5px', display: 'block' }}>{errors.quota}</span>}
      </div>

      <div>
        <label htmlFor="description" style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px' }}>Açıklama</label>
        <textarea
          id="description"
          name="description"
          value={data.description}
          onChange={handleChange}
          aria-invalid={errors.description ? true : undefined}
          style={{ ...getInputStyle(!!errors.description), minHeight: '100px' }}
        />
        {errors.description && <span className="hata-metni" style={{ color: '#c0392b', fontSize: '13px', marginTop: '5px', display: 'block' }}>{errors.description}</span>}
      </div>

      <div>
        <button
          type="submit"
          disabled={submitting}
          style={{
            backgroundColor: submitting ? '#8fa368' : '#556b2f',
            color: '#ffffff',
            border: 'none',
            padding: '10px 24px',
            borderRadius: '6px',
            cursor: submitting ? 'not-allowed' : 'pointer',
            fontWeight: 'bold',
            fontSize: '15px'
          }}
        >
          {submitting ? 'Gönderiliyor...' : submitText}
        </button>
      </div>
    </form>
  );
}