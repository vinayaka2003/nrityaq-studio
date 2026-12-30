import { useState } from 'react';
import Icon from '../Icon/Icon';
import Button from '../Button/Button';
import './ContactForm.css';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  programme: 'Membership Inquiry',
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    const digits = form.phone.replace(/\D/g, '');
    if (!/^[+\d\s()-]+$/.test(form.phone.trim()) || digits.length < 7 || digits.length > 15) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="nq-contact-form nq-contact-form--success">
        <Icon name="check_circle" size={34} className="nq-contact-form__icon" />
        <h3 className="nq-contact-form__success-title">Message Received</h3>
        <p className="nq-contact-form__success-text">
          Thank you, <strong>{form.name}</strong>. Your inquiry regarding{' '}
          <strong>{form.programme}</strong> has been recorded.
        </p>
        <Button
          variant="secondary"
          onClick={() => {
            setForm(initialForm);
            setSubmitted(false);
          }}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form className="nq-contact-form" onSubmit={handleSubmit} noValidate>
      <div className="nq-contact-form__grid">
        <div className="nq-field">
          <label htmlFor="nq-name" className="nq-field__label">
            FULL NAME
          </label>
          <input
            id="nq-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={`nq-field__input ${errors.name ? 'is-error' : ''}`}
          />
          {errors.name && <span className="nq-field__error">{errors.name}</span>}
        </div>

        <div className="nq-field">
          <label htmlFor="nq-phone" className="nq-field__label">
            PHONE NUMBER
          </label>
          <input
            id="nq-phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="Your phone number"
            className={`nq-field__input ${errors.phone ? 'is-error' : ''}`}
          />
          {errors.phone && <span className="nq-field__error">{errors.phone}</span>}
        </div>

        <div className="nq-field nq-field--full">
          <label htmlFor="nq-email" className="nq-field__label">
            EMAIL ADDRESS
          </label>
          <input
            id="nq-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your email address"
            className={`nq-field__input ${errors.email ? 'is-error' : ''}`}
          />
          {errors.email && <span className="nq-field__error">{errors.email}</span>}
        </div>

        <div className="nq-field nq-field--full">
          <label htmlFor="nq-programme" className="nq-field__label">
            SUBJECT
          </label>
          <select
            id="nq-programme"
            name="programme"
            value={form.programme}
            onChange={handleChange}
            className="nq-field__input"
          >
            <option value="Membership Inquiry">Membership Inquiry</option>
            <option value="Dance Training">Dance Training</option>
            <option value="Fitness Programmes">Fitness Programmes</option>
            <option value="Wellness Experiences">Wellness Experiences</option>
            <option value="Recreational Activities">Recreational Activities</option>
          </select>
        </div>

        <div className="nq-field nq-field--full">
          <label htmlFor="nq-message" className="nq-field__label">
            YOUR MESSAGE
          </label>
          <textarea
            id="nq-message"
            name="message"
            rows={2}
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message..."
            className="nq-field__input nq-field__textarea"
          />
        </div>
      </div>

      <Button type="submit" variant="primary" fullWidth>
        Send
      </Button>
    </form>
  );
}
