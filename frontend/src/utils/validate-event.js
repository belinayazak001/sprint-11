export function validateEvent(data) {
  const errors = {};

  if (!data.title || data.title.trim().length < 3) {
    errors.title = "En az 3 karakter olmalı.";
  }

  if (!data.category || data.category === "" || data.category === "Seçiniz") {
    errors.category = "Bir kategori seçin.";
  }

  if (!data.date) {
    errors.date = "Tarih seçin.";
  }

  if (!data.time) {
    errors.time = "Saat seçin.";
  }

  if (!data.location || !data.location.trim()) {
    errors.location = "Yer boş olamaz.";
  }

  const capacityNum = Number(data.quota);
  if (!data.quota || isNaN(capacityNum) || capacityNum < 1 || capacityNum > 1000) {
    errors.quota = "1 ile 1000 arası tam sayı.";
  }

  if (!data.description || data.description.trim().length < 10) {
    errors.description = "En az 10 karakter olmalı.";
  }

  return errors;
}