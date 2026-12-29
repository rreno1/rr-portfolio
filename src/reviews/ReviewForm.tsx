import { type FormEvent } from 'react';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { profile } from '../content/profile';

export function ReviewForm() {
    function openReviewEmail(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const reviewForm = new FormData(event.currentTarget);
        const body = [
            'Name: ' + reviewForm.get('name'),
            'Relationship: ' + reviewForm.get('relationship'),
            '',
            String(reviewForm.get('message')),
            '',
            'I agree to the publication of my name, relationship and review on ritzreno.online after approval.',
        ].join('\n');
        window.location.href = 'mailto:' + profile.email +
            '?subject=' + encodeURIComponent('Portfolio review') +
            '&body=' + encodeURIComponent(body);
    }

    return (
        <Section id="leave-review" title="Leave a review">
            <Reveal>
                <p className="review-intro">Worked with me before? I’d love to hear about your experience.</p>
                <form className="glass-surface review-form" onSubmit={openReviewEmail}>
                    <div className="review-fields">
                        <label>
                            Your name
                            <input className="field-control" name="name" autoComplete="name" maxLength={100} required />
                        </label>
                        <label>
                            How we know each other
                            <input className="field-control" name="relationship" placeholder="Client, former student, colleague..." maxLength={100} required />
                        </label>
                    </div>
                    <label>
                        Your review
                        <textarea className="field-control" name="message" rows={5} maxLength={1000} required />
                    </label>
                    <label className="review-consent">
                        <input type="checkbox" required />
                        <span>I agree to have my name, relationship and review published after approval.</span>
                    </label>
                    <button className="button primary" type="submit">Send review via email</button>
                    <p className="review-note">Your email app will open with the recipient and review already filled in. Simply send the prepared message.</p>
                </form>
            </Reveal>
        </Section>
    );
}
