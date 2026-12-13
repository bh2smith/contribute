import { createNmsPreviewConfig } from './config.ts';
import type { CatalogConfig } from '../../src/core/config.ts';

// Injected by vite.config.ts in nms-live mode from the git-ignored .env.nms-live.
declare const __NMS_LIVE_LINKS__: Record<string, string>;

/** Environment variable for each payment option, such as NMS_LIVE_BASIC_ANNUAL. */
export function nmsLiveLinkVariables(): Record<string, string> {
  const variables: Record<string, string> = {};
  for (const offering of createNmsPreviewConfig().offerings) {
    for (const option of offering.options) {
      const name = `NMS_LIVE_${offering.id}_${option.id}`.toUpperCase().replace(/-/g, '_');
      variables[`${offering.id}/${option.id}`] = name;
    }
  }
  return variables;
}

/** Live links by option key; throws naming each missing or non-live variable. */
export function readNmsLiveLinks(env: Record<string, string>): Record<string, string> {
  const links: Record<string, string> = {};
  const problems: string[] = [];
  for (const [key, name] of Object.entries(nmsLiveLinkVariables())) {
    const url = env[name]?.trim() ?? '';
    if (!/^https:\/\/buy\.stripe\.com\/(?!test_)[A-Za-z0-9]+$/.test(url)) problems.push(name);
    else links[key] = url;
  }
  if (problems.length > 0) {
    throw new Error(
      `Set these to live https://buy.stripe.com/... links in .env.nms-live: ${problems.join(', ')}`,
    );
  }
  return links;
}

/** Production catalog with the intended merchant's live Payment Links. */
export function createNmsLiveConfig(): CatalogConfig {
  const preview = createNmsPreviewConfig();
  return {
    ...preview,
    title: { en: 'Friends of NMS memberships', de: 'Mitgliedschaften bei Friends of NMS' },
    offerings: preview.offerings.map((offering) => ({
      ...offering,
      options: offering.options.map((option) => {
        const checkoutUrl = __NMS_LIVE_LINKS__[`${offering.id}/${option.id}`];
        if (!checkoutUrl) throw new Error('Missing consumer live payment link.');
        return { ...option, providerConfig: { checkoutUrl } };
      }),
    })),
  };
}
