import { matanKelly } from '@/data/contributors/matan-kelly'
import type { SoftwareWallet } from '@/data/software-wallets'
import { notSupported } from '@/schema/features/support'
import { Variant } from '@/schema/variants'

import {
	dokBrowserTransactionLegibility,
	dokErc4361,
	dokErc7730,
	dokMobileErc8213,
	dokWallet,
	mobileTransactionDetailsDisplay,
} from './dok-wallet'

export const kimlWallet: SoftwareWallet = {
	metadata: {
		id: 'kiml-wallet',
		displayName: 'KIML Wallet',
		tableName: 'KIML Wallet',
		coinspectId: null,
		contributors: [matanKelly],
		iconExtension: 'svg',
		lastUpdated: '2026-11-26',
		urls: {
			appstore: 'https://apps.apple.com/app/kiml-wallet/id6746929530',
			playstore: 'https://play.google.com/store/apps/details?id=com.kimlwallet',
			repositories: [
				'https://github.com/KM-opensource-crypto-wallet/mobile_app',
				'https://github.com/KM-opensource-crypto-wallet/web_wallet',
				'https://github.com/KM-opensource-crypto-wallet/blockchains',
			],
			socials: {
				telegram: 'https://t.me/kiml_wallet_community',
			},
			webapps: ['https://app.kimlwallet.com'],
			websites: ['https://kimlwallet.com'],
		},
	},
	features: {
		...dokWallet.features,
		privacy: {
			...dokWallet.features.privacy,
			privacyPolicy: 'https://kimlwallet.com/privacy-policy',
		},
		security: {
			...dokWallet.features.security,
			transactionLegibility: {
				[Variant.BROWSER]: dokBrowserTransactionLegibility,
				[Variant.MOBILE]: {
					ref: [
						{
							explanation:
								'The confirmation screen shows the amount, chain, sender, recipient, estimated and max fee, and nonce before the user confirms.',
							file: 'public/references/wallets/kiml-wallet/screenshots/2026-11-25-kiml-wallet-ios-erc20-transfer-confirmation.png',
							label: 'KIML Wallet confirmation screen for an ERC-20 transfer',
						},
					],
					erc4361: dokErc4361,
					erc7730: dokErc7730,
					erc8213: dokMobileErc8213,
					transactionDetailsDisplay: mobileTransactionDetailsDisplay,
					transactionSimulations: notSupported,
				},
			},
		},
	},
	variants: {
		[Variant.MOBILE]: true,
	},
}
