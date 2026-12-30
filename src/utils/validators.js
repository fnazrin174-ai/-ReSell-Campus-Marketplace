const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email || '').trim());
}

export function validateLogin({ email, password }) {
  const errors = {};
  if (!String(email || '').trim()) {
    errors.email = 'Please enter your campus email address.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!password) {
    errors.password = 'Please enter your password.';
  }
  return errors;
}

export function validateSignup({ name, email, campusYear, department, password, confirmPassword }) {
  const errors = {};
  if (!String(name || '').trim() || name.trim().length < 2) {
    errors.name = 'Enter your full name (at least 2 characters).';
  }
  if (!String(email || '').trim()) {
    errors.email = 'Enter your email address.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!String(campusYear || '').trim()) {
    errors.campusYear = 'Select your year on campus.';
  }
  if (!String(department || '').trim()) {
    errors.department = 'Enter your major or department.';
  }
  if (!password || password.length < 6) {
    errors.password = 'Password must be at least 6 characters (demo rule).';
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
}

export function validateProductListing(values) {
  const errors = {};
  const title = String(values.title || '').trim();
  const description = String(values.description || '').trim();
  const price = Number(values.price);
  const originalPrice = values.originalPrice !== '' && values.originalPrice !== undefined ? Number(values.originalPrice) : null;

  if (title.length < 4) {
    errors.title = 'Give your listing a clear title (at least 4 characters).';
  } else if (title.length > 90) {
    errors.title = 'Keep the title under 90 characters.';
  }

  if (!values.category) {
    errors.category = 'Choose a category.';
  }

  if (!values.condition) {
    errors.condition = 'Select the item condition.';
  }

  if (values.price === '' || values.price === null || Number.isNaN(price) || price <= 0) {
    errors.price = 'Enter a valid price greater than $0.';
  } else if (price > 20000) {
    errors.price = 'For safety, demo listing prices cannot exceed $20,000.';
  }

  if (originalPrice !== null && (Number.isNaN(originalPrice) || originalPrice < 0)) {
    errors.originalPrice = 'Enter a valid retail price.';
  } else if (originalPrice !== null && originalPrice > 0 && originalPrice < price) {
    errors.originalPrice = 'Original price should be higher than or equal to your asking price.';
  }

  if (!values.location) {
    errors.location = 'Pick a preferred campus meetup spot.';
  }

  if (description.length < 15) {
    errors.description = 'Add a short description (at least 15 characters) so buyers know what to expect.';
  } else if (description.length > 1500) {
    errors.description = 'Keep the description under 1,500 characters.';
  }

  if (!Array.isArray(values.images) || values.images.length === 0) {
    errors.images = 'Add at least one photo (upload an image or paste an image URL).';
  }

  return errors;
}

export function validateContactForm({ name, email, subject, message }) {
  const errors = {};
  if (!String(name || '').trim()) errors.name = 'Please enter your name.';
  if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
  if (!String(subject || '').trim()) errors.subject = 'Please enter a subject.';
  if (String(message || '').trim().length < 10) {
    errors.message = 'Please write at least 10 characters.';
  }
  return errors;
}
