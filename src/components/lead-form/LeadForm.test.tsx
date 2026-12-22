import { act, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import i18n from '../../i18n';
import { fetchGymInfo } from '../../lib/api/gym';
import { submitLead } from '../../lib/api/leads';
import gym from '../../lib/mock/gym.json';
import { gymInfoSchema } from '../../lib/schemas/gym';
import type { LeadInterest } from '../../lib/schemas/lead';
import { renderWithProviders } from '../../test/render';
import { LeadForm } from './LeadForm';

vi.mock('../../lib/api/leads', { spy: true });
vi.mock('../../lib/api/gym', { spy: true });

const copy = {
  title: 'Form title',
  intro: 'Form intro',
  submit: 'Submit it',
  privacy: 'Privacy line',
  sent: (number: string) => `We call ${number}`,
};
const form = <LeadForm interest="online-coaching" whatsAppService="onlineCoaching" copy={copy} />;

const LABELS = {
  en: { name: 'Your name', phone: 'Phone number' },
  ar: { name: 'اسمك', phone: 'رقم الموبايل' },
};
const nameField = (language: 'en' | 'ar' = 'en') => screen.getByLabelText(LABELS[language].name);
const phoneField = (language: 'en' | 'ar' = 'en') => screen.getByLabelText(LABELS[language].phone);
const submitButton = () => screen.getByRole('button', { name: 'Submit it' });

async function fillAndSend(name: string, phone: string, language: 'en' | 'ar' = 'en') {
  if (name) await userEvent.type(nameField(language), name);
  if (phone) await userEvent.type(phoneField(language), phone);
  await userEvent.click(submitButton());
}

/** A submitLead that settles when told to. */
function heldSubmit() {
  let settle: { resolve: () => void; reject: (reason: Error) => void };
  vi.mocked(submitLead).mockImplementation(
    () => new Promise<void>((resolve, reject) => (settle = { resolve, reject })),
  );
  return {
    resolve: () => act(async () => settle.resolve()),
    reject: () => act(async () => settle.reject(new Error('offline'))),
  };
}

describe('LeadForm', () => {
  beforeEach(async () => {
    vi.mocked(submitLead).mockReset().mockResolvedValue();
    vi.mocked(fetchGymInfo).mockReset().mockResolvedValue(gymInfoSchema.parse(gym));
    await i18n.changeLanguage('en');
  });

  describe('sending (US2)', () => {
    it.each([
      ['en', 'Thanks, \u2068Ahmed\u2069!'],
      ['ar', 'شكرًا يا \u2068Ahmed\u2069!'],
    ] as const)('hands over the lead and thanks by name (%s)', async (language, thanks) => {
      await i18n.changeLanguage(language);
      renderWithProviders(form);
      await fillAndSend('  Ahmed ', '٠١٠ ١٢٣٤ ٥٦٧٨', language);
      const heading = await screen.findByRole('heading', { level: 3, name: thanks });
      expect(heading).toHaveFocus();
      expect(heading).toHaveAccessibleDescription('We call 010\u00a01234\u00a05678');
      expect(screen.queryByRole('form')).not.toBeInTheDocument();
      expect(vi.mocked(submitLead).mock.calls).toEqual([
        [{ name: 'Ahmed', phone: '01012345678', interest: 'online-coaching', locale: language }],
      ]);
    });

    it.each(['en', 'ar'] as const)('keeps the phone field left to right (%s)', async (language) => {
      await i18n.changeLanguage(language);
      renderWithProviders(form);
      expect(phoneField(language)).toHaveAttribute('dir', 'ltr');
    });

    it('shows that it is sending and ignores further submits', async () => {
      const held = heldSubmit();
      renderWithProviders(form);
      await userEvent.type(nameField(), 'Ahmed');
      await userEvent.type(phoneField(), '01012345678');
      const button = submitButton();
      act(() => {
        button.click();
        button.click(); // before React has had a chance to render "Sending…"
      });
      await waitFor(() => expect(button).toHaveTextContent('Sending…'));
      expect(button).toHaveAttribute('aria-disabled', 'true');
      await userEvent.click(button);
      await userEvent.type(phoneField(), '{Enter}');
      expect(screen.queryByText(/Thanks/)).not.toBeInTheDocument();
      await held.resolve();
      expect(await screen.findByText(/Thanks/)).toBeInTheDocument();
      expect(submitLead).toHaveBeenCalledTimes(1);
    });

    it.each([
      [
        'en',
        'Prefer WhatsApp? Message us (opens in a new tab)',
        "Hi Point 1! I'm interested in online coaching. Can you tell me more?",
      ],
      [
        'ar',
        'تفضّل واتساب؟ ابعتلنا رسالة (بيفتح في تاب جديدة)',
        'أهلاً Point 1! عندي اهتمام بـالأونلاين كوتشينج، ممكن تفاصيل أكتر؟',
      ],
    ] as const)('offers WhatsApp without opening it (%s)', async (language, name, message) => {
      const open = vi.spyOn(window, 'open').mockReturnValue(null);
      await i18n.changeLanguage(language);
      renderWithProviders(form);
      await fillAndSend('Ahmed', '01012345678', language);
      const link = await screen.findByRole('link', { name });
      expect(link).toHaveAttribute(
        'href',
        `https://wa.me/201029180407?text=${encodeURIComponent(message)}`,
      );
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(open).not.toHaveBeenCalled();
      open.mockRestore();
    });

    it("still works without the studio's WhatsApp number", async () => {
      vi.mocked(fetchGymInfo).mockRejectedValue(new Error('offline'));
      renderWithProviders(form);
      await fillAndSend('Ahmed', '01012345678');
      expect(await screen.findByText(/Thanks/)).toBeInTheDocument();
      expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });

    it('brings back an empty form to send another request', async () => {
      renderWithProviders(form);
      await fillAndSend('Ahmed', '01012345678');
      await userEvent.click(await screen.findByRole('button', { name: 'Send another request' }));
      expect(nameField()).toHaveValue('');
      expect(nameField()).toHaveFocus();
      expect(phoneField()).toHaveValue('');
      expect(nameField()).not.toHaveAttribute('aria-invalid');
      expect(submitButton()).not.toHaveAttribute('aria-disabled');

      await fillAndSend('Sara', '01112345678');
      expect(await screen.findByText('We call 011 1234 5678')).toBeInTheDocument();
      expect(submitLead).toHaveBeenCalledTimes(2);
    });

    it('thanks again for the same number without a second lead', async () => {
      renderWithProviders(form);
      await fillAndSend('Ahmed', '01012345678');
      await userEvent.click(await screen.findByRole('button', { name: 'Send another request' }));
      await fillAndSend('Ahmed', '+20 10 1234 5678');
      expect(await screen.findByText('We call 010 1234 5678')).toBeInTheDocument();
      expect(submitLead).toHaveBeenCalledTimes(1);
    });

    it('stops the name at 80 characters and shows all of it', async () => {
      renderWithProviders(form);
      await fillAndSend('a'.repeat(90), '01012345678');
      expect(await screen.findByText(`Thanks, \u2068${'a'.repeat(80)}\u2069!`)).toBeInTheDocument();
    });

    it('follows a language switch on the thank-you', async () => {
      renderWithProviders(form);
      await fillAndSend('Ahmed', '01012345678');
      await screen.findByText(/Thanks/);
      await act(() => i18n.changeLanguage('ar'));
      expect(screen.getByRole('heading', { name: 'شكرًا يا \u2068Ahmed\u2069!' })).toBeVisible();
    });

    it('drops what a bot sends, with the same thank-you', async () => {
      const { container } = renderWithProviders(form);
      const trap = container.querySelector<HTMLInputElement>('input[name="p1f_leave_empty"]');
      expect(trap).toHaveAttribute('tabindex', '-1');
      trap!.value = 'https://spam.example';
      await fillAndSend('Bot', '01012345678');
      expect(await screen.findByText(/Thanks/)).toBeInTheDocument();
      expect(submitLead).not.toHaveBeenCalled();
    });

    it('keeps nothing in the browser and logs nothing', async () => {
      const log = (['log', 'info', 'warn', 'error'] as const).map((method) =>
        vi.spyOn(console, method).mockImplementation(() => {}),
      );
      const before = window.location.href;
      renderWithProviders(form);
      await fillAndSend('Ahmed', '01012345678');
      await screen.findByText(/Thanks/);
      const kept = JSON.stringify([{ ...localStorage }, { ...sessionStorage }, document.cookie]);
      expect(kept).not.toMatch(/Ahmed|1012345678/);
      expect(window.location.href).toBe(before);
      for (const spy of log) {
        expect(spy).not.toHaveBeenCalled();
        spy.mockRestore();
      }
    });

    it('takes another interest and an extra field, as the call-back form will (010)', async () => {
      vi.mocked(submitLead).mockResolvedValue();
      renderWithProviders(
        <LeadForm interest={'classes' as LeadInterest} whatsAppService="onlineCoaching" copy={copy}>
          <label>
            Extra <input />
          </label>
        </LeadForm>,
      );
      expect(screen.getByLabelText('Extra')).toBeInTheDocument();
      await fillAndSend('Ahmed', '01012345678');
      await screen.findByText(/Thanks/);
      expect(submitLead).toHaveBeenCalledWith(expect.objectContaining({ interest: 'classes' }));
    });
  });

  describe('mistakes (US3)', () => {
    const ERRORS = {
      en: {
        name: 'Enter your name.',
        phone:
          'Enter an 11-digit Egyptian mobile number, e.g. \u2066010\u00a01234\u00a05678\u2069.',
      },
      ar: {
        name: 'اكتب اسمك.',
        phone: 'اكتب رقم موبايل مصري من 11 رقم، مثلاً \u2066010\u00a01234\u00a05678\u2069.',
      },
    };

    it.each(['en', 'ar'] as const)('says what is missing in an empty form (%s)', async (lang) => {
      await i18n.changeLanguage(lang);
      renderWithProviders(form);
      await fillAndSend('', '', lang);
      await waitFor(() => expect(nameField(lang)).toHaveFocus());
      expect(nameField(lang)).toBeInvalid();
      expect(nameField(lang)).toHaveAccessibleDescription(ERRORS[lang].name);
      expect(phoneField(lang)).toBeInvalid();
      expect(phoneField(lang)).toHaveAccessibleDescription(ERRORS[lang].phone);
      expect(submitLead).not.toHaveBeenCalled();
    });

    it('treats a name of only spaces as empty', async () => {
      renderWithProviders(form);
      await fillAndSend('   ', '01012345678');
      expect(await screen.findByText(ERRORS.en.name)).toBeInTheDocument();
      expect(submitLead).not.toHaveBeenCalled();
    });

    it('keeps a wrong number, focuses it, and clears the error once it is right', async () => {
      renderWithProviders(form);
      await fillAndSend('Ahmed', '0101 234');
      await waitFor(() => expect(phoneField()).toHaveFocus());
      expect(phoneField()).toHaveValue('0101 234');
      expect(phoneField()).toHaveAccessibleDescription(ERRORS.en.phone);
      expect(nameField()).not.toHaveAttribute('aria-invalid');
      await userEvent.type(phoneField(), '5678');
      await waitFor(() => expect(phoneField()).toHaveAccessibleDescription(''));
      expect(phoneField()).not.toHaveAttribute('aria-invalid');
      expect(submitLead).not.toHaveBeenCalled();
    });

    it('changes the language of a visible error and keeps what was typed', async () => {
      renderWithProviders(form);
      await fillAndSend('Ahmed', '0101 234');
      await waitFor(() => expect(phoneField()).toBeInvalid());
      await act(() => i18n.changeLanguage('ar'));
      expect(phoneField('ar')).toHaveAccessibleDescription(ERRORS.ar.phone);
      expect(phoneField('ar')).toHaveValue('0101 234');
      expect(nameField('ar')).toHaveValue('Ahmed');
    });

    it('says when it could not send, keeps the fields, and can try again', async () => {
      const held = heldSubmit();
      renderWithProviders(form);
      await fillAndSend('Ahmed', '01012345678');
      await held.reject();
      expect(await screen.findByRole('alert')).toHaveTextContent(
        "That didn't send. Please try again.",
      );
      expect(screen.getByRole('link', { name: /Prefer WhatsApp/ })).toBeInTheDocument();
      expect(screen.queryByText(/Thanks/)).not.toBeInTheDocument();
      expect(nameField()).toHaveValue('Ahmed');
      expect(phoneField()).toHaveValue('01012345678');

      await userEvent.click(submitButton());
      await waitFor(() => expect(submitLead).toHaveBeenCalledTimes(2));
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
      await held.resolve();
      expect(await screen.findByText(/Thanks/)).toBeInTheDocument();
    });
  });
});
