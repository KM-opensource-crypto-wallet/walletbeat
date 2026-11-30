import type { CorporateEntity, OffchainDataProvider } from '@/schema/entity'

export const oneSignal: CorporateEntity & OffchainDataProvider = {
	id: 'onesignal',
	name: 'OneSignal',
	legalName: { name: 'OneSignal, Inc.', soundsDifferent: false },
	type: {
		chainDataProvider: false,
		corporate: true,
		dataBroker: false,
		exchange: false,
		infrastructureProvider: false,
		offchainDataProvider: true,
		securityAuditor: false,
		transactionBroadcastProvider: false,
		walletDeveloper: false,
	},
	crunchbase: { type: 'NO_CRUNCHBASE_URL' },
	farcaster: { type: 'NO_FARCASTER_PROFILE' },
	icon: 'NO_ICON',
	jurisdiction: 'San Mateo, California, United States',
	linkedin: { type: 'NO_LINKEDIN_URL' },
	privacyPolicy: 'https://onesignal.com/privacy_policy',
	repoUrl: 'https://github.com/OneSignal',
	twitter: { type: 'NO_TWITTER_URL' },
	url: 'https://onesignal.com/',
}
