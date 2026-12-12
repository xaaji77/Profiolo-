import { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Copy, Sparkles } from 'lucide-react';
import { enquiryBudgets, enquiryTypes, site } from '../data/site';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const messagePlaceholders = {
  Website: 'A little about your site, the goal, the pages you need, and your timeline...',
  'Product UI/UX': 'Tell me about the product, the main screens, who uses it, and what needs to improve...',
  'Brand identity': 'Tell me about the brand, where it will appear, and the timeline you have in mind...',
  'Something else': 'A little about your idea, goals, and timeline...',
};

function validateField(field, value) {
  const trimmed = value.trim();

  if (field === 'name') {
    if (!trimmed) return 'Please add your name.';
    if (trimmed.length < 2) return 'Please use at least two characters.';
  }

  if (field === 'email') {
    if (!trimmed) return 'Please add an email address so I can reply.';
    if (!EMAIL_PATTERN.test(trimmed)) return 'Check the address — it looks incomplete (name@domain.com).';
  }

  if (field === 'message') {
    if (!trimmed) return 'Please add a short description of the project.';
    if (trimmed.length < 20) return `A little more detail, please — ${trimmed.length} of 20 characters.`;
  }

  return '';
}

export default function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [type, setType] = useState(enquiryTypes[0]);
  const [budget, setBudget] = useState(enquiryBudgets[0]);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [announcement, setAnnouncement] = useState('');
  const [draftCopied, setDraftCopied] = useState(false);

  const successRef = useRef(null);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const timers = useRef([]);

  const fieldRefs = { name: nameRef, email: emailRef, message: messageRef };

  const draft = `Hi Apdow Jr,

${values.message}

Project type: ${type}
Budget: ${budget}
Name: ${values.name}
Email: ${values.email}`;

  const subject = `New ${type} enquiry${values.name ? ` — ${values.name}` : ''}`;
  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draft)}`;

  useEffect(() => {
    if (status === 'ready') successRef.current?.focus();
  }, [status]);

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
    },
    []
  );

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (!['name', 'email', 'message'].includes(name)) return;
    // Don't scold someone who simply tabs past an untouched field, but do
    // revalidate a field that already has an error so stale messages clear.
    if (!value.trim() && !errors[name]) return;
    setErrors((current) => ({ ...current, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    };
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors).find((field) => nextErrors[field]);
    if (firstInvalid) {
      const count = Object.values(nextErrors).filter(Boolean).length;
      setAnnouncement(`${count} field${count > 1 ? 's need' : ' needs'} attention.`);
      fieldRefs[firstInvalid].current?.focus();
      return;
    }

    setStatus('ready');
    setAnnouncement('Your email draft is ready. Nothing has been sent automatically.');
    window.location.href = mailtoHref;
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setDraftCopied(true);
      setAnnouncement('Draft copied to your clipboard.');
      timers.current.push(window.setTimeout(() => setDraftCopied(false), 2500));
    } catch {
      setAnnouncement(`Copying failed. You can email me directly at ${site.email}.`);
    }
  };

  const resetForm = () => {
    setValues({ name: '', email: '', message: '' });
    setType(enquiryTypes[0]);
    setBudget(enquiryBudgets[0]);
    setErrors({});
    setStatus('idle');
    setDraftCopied(false);
    setAnnouncement('Form cleared.');
    window.requestAnimationFrame(() => nameRef.current?.focus());
  };

  if (status === 'ready') {
    return (
      <div
        ref={successRef}
        className="contact-form form-success"
        role="status"
        tabIndex={-1}
        aria-labelledby="contact-success-heading"
      >
        <span className="success-icon" aria-hidden="true">
          <CheckCircle2 size={26} />
        </span>
        <h3 id="contact-success-heading">Your email draft is ready.</h3>
        <p>
          Your email app should have opened with everything filled in. <strong>Nothing has been sent
          automatically</strong> — press send there and it reaches me at{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <p>If no email app opened, copy the draft and send it to me directly.</p>

        <div className="success-actions">
          <a href={mailtoHref} className="button primary">
            Open email app <ArrowUpRight aria-hidden="true" size={17} />
          </a>
          <button type="button" className="button ghost" onClick={copyDraft}>
            {draftCopied ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
            {draftCopied ? 'Copied to clipboard' : 'Copy the draft'}
          </button>
        </div>

        <button type="button" className="success-reset" onClick={resetForm}>
          Start another enquiry
        </button>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-top">
        <span>THE START OF SOMETHING GOOD</span>
        <Sparkles aria-hidden="true" size={18} />
      </div>
      <h3>Tell me a little about it.</h3>
      <p className="form-required">Fields marked * are required.</p>

      <fieldset className="form-fieldset">
        <legend className="group-label">I&apos;m interested in...</legend>
        <div className="chips">
          {enquiryTypes.map((option) => (
            <button
              key={option}
              type="button"
              className={type === option ? 'selected' : ''}
              aria-pressed={type === option}
              onClick={() => setType(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="form-fieldset">
        <legend className="group-label">Estimated budget</legend>
        <div className="chips">
          {enquiryBudgets.map((option) => (
            <button
              key={option}
              type="button"
              className={budget === option ? 'selected' : ''}
              aria-pressed={budget === option}
              onClick={() => setBudget(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-name">
            Your name <span aria-hidden="true">*</span>
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            value={values.name}
            onChange={update}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Jane Smith"
            required
          />
          {errors.name ? (
            <span className="field-error" id="contact-name-error">
              <AlertCircle aria-hidden="true" size={15} />
              {errors.name}
            </span>
          ) : null}
        </div>

        <div className="form-field">
          <label htmlFor="contact-email">
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={254}
            value={values.email}
            onChange={update}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="jane@company.com"
            required
          />
          {errors.email ? (
            <span className="field-error" id="contact-email-error">
              <AlertCircle aria-hidden="true" size={15} />
              {errors.email}
            </span>
          ) : null}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message">
          Project details <span aria-hidden="true">*</span>
        </label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          rows="4"
          maxLength={2000}
          value={values.message}
          onChange={update}
          onBlur={handleBlur}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-hint'}
          placeholder={messagePlaceholders[type] ?? messagePlaceholders['Something else']}
          required
        />
        {errors.message ? (
          <span className="field-error" id="contact-message-error">
            <AlertCircle aria-hidden="true" size={15} />
            {errors.message}
          </span>
        ) : (
          <span className="field-hint" id="contact-message-hint">
            A sentence or two is enough. No attachment needed at this stage.
          </span>
        )}
      </div>

      <button className="button primary submit" type="submit">
        Start the conversation <ArrowUpRight aria-hidden="true" size={17} />
      </button>
      <small className="form-note">
        This opens your email app with your project details — nothing is sent automatically.
      </small>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </form>
  );
}
