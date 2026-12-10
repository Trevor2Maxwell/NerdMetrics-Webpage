import { useRef, useState, type FormEvent } from 'react';
import { supportEndpoint, supportLimits, supportTopics } from './support-request';

const supportEmail = 'trevor@nerdmetrics.tech';

type Submission = {
  state: 'idle' | 'sending' | 'sent' | 'error';
  message?: string;
};

export default function SupportForm() {
  const pending = useRef(false);
  const [submission, setSubmission] = useState<Submission>({ state: 'idle' });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    const { name, email, topic, description } = Object.fromEntries(new FormData(form));
    pending.current = true;
    setSubmission({ state: 'sending' });

    try {
      const response = await fetch(supportEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, description }),
      });
      const result: { message: string } = await response.json();
      if (response.ok) {
        form.reset();
        setSubmission({ state: 'sent', message: result.message });
      } else {
        setSubmission({ state: 'error', message: result.message });
      }
    } catch {
      setSubmission({
        state: 'error',
        message: 'We couldn’t send your request. Try again or email support directly.',
      });
    } finally {
      pending.current = false;
    }
  }

  return (
    <section id="support" className="doc-content game-documentation doc-folder-content doc-security" aria-labelledby="support-title">
      <h2 id="support-title">Contact Nerd Metrics support</h2>
      <p>Send us a support request for Light Cycle Battle, another Nerd Metrics game, or the website.</p>
      <p><strong>Support hours</strong> are Monday–Friday, 9 a.m.–5 p.m. Pacific. We review and respond within 24 hours.</p>
      <p>For common fixes, see the <a href="/documentation#troubleshooting">Light Cycle Battle troubleshooting guide</a>.</p>
      <form className="support-form" onSubmit={submit}>
        <fieldset disabled={submission.state === 'sending'}>
          <label htmlFor="support-name">
            Name
            <input id="support-name" name="name" autoComplete="name" maxLength={supportLimits.name} required />
          </label>
          <label htmlFor="support-email">
            Email address
            <input id="support-email" name="email" type="email" autoComplete="email" maxLength={supportLimits.email} required />
          </label>
          <label className="support-form-wide" htmlFor="support-topic">
            Request type
            <select id="support-topic" name="topic" defaultValue="" required>
              <option value="" disabled>Select a request type</option>
              {Object.entries(supportTopics).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label className="support-form-wide" htmlFor="support-description">
            Description
            <textarea id="support-description" name="description" rows={5} maxLength={supportLimits.description} aria-describedby="support-description-help" required />
          </label>
          <p id="support-description-help" className="support-form-wide">Include the game and the step you were on. Leave out passwords, sign-in codes, and payment card details.</p>
          <button className="button-primary" type="submit">{submission.state === 'sending' ? 'Sending…' : 'Send support request'}</button>
        </fieldset>
        <div role="status" className="support-form-status">
          {submission.message && <p>{submission.message}</p>}
        </div>
      </form>
      <p>You can also email <a href={'mailto:' + supportEmail}>{supportEmail}</a>.</p>
    </section>
  );
}
