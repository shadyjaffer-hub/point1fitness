import type { ReactNode } from 'react';
import { act, renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import i18n from '../i18n';
import gym from '../lib/mock/gym.json';
import { whatsappNumberSchema } from '../lib/schemas/gym';
import { useWhatsAppLink } from './useWhatsAppLink';

/** The number as links use it (the mock may hold the local 01… form). */
const studioNumber = whatsappNumberSchema.parse(gym.whatsapp);

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient();
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

const messageOf = (link: string | undefined) => new URL(link ?? '').searchParams.get('text');

describe('useWhatsAppLink', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('is undefined until the studio number is loaded, then links to it', async () => {
    const { result } = renderHook(() => useWhatsAppLink(), { wrapper });
    expect(result.current).toBeUndefined();
    await waitFor(() => expect(result.current).toBeDefined());
    expect(result.current).toMatch(new RegExp(`^https://wa\\.me/${studioNumber}\\?`));
  });

  it('uses the general message without a service', async () => {
    const { result } = renderHook(() => useWhatsAppLink(), { wrapper });
    await waitFor(() => expect(result.current).toBeDefined());
    expect(messageOf(result.current)).toBe(i18n.t('whatsapp.message.general'));
  });

  it('names the service, in the current language', async () => {
    const { result } = renderHook(() => useWhatsAppLink('personalTraining'), { wrapper });
    await waitFor(() => expect(result.current).toBeDefined());
    expect(messageOf(result.current)).toContain('personal training');

    await act(() => i18n.changeLanguage('ar'));
    expect(messageOf(result.current)).toContain('التدريب الشخصي');
  });

  it('uses a given message key instead of the service message', async () => {
    const { result } = renderHook(
      () => useWhatsAppLink('classes', { messageKey: 'whatsapp.message.classesSchedule' }),
      { wrapper },
    );
    await waitFor(() => expect(result.current).toBeDefined());
    expect(messageOf(result.current)).toBe(i18n.t('whatsapp.message.classesSchedule'));

    await act(() => i18n.changeLanguage('ar'));
    expect(messageOf(result.current)).toBe(
      i18n.t('whatsapp.message.classesSchedule', { lng: 'ar' }),
    );
  });

  it('fills a message key with values, e.g. the plan and offer names (005, 006)', async () => {
    const { result } = renderHook(
      () =>
        useWhatsAppLink(undefined, {
          messageKey: 'whatsapp.message.planOffer',
          values: { plan: '3 months', offer: 'Winter offer' },
        }),
      { wrapper },
    );
    await waitFor(() => expect(result.current).toBeDefined());
    expect(messageOf(result.current)).toBe(
      "Hi Point 1! I'd like to ask about the 3 months membership with the Winter offer.",
    );
  });
});
