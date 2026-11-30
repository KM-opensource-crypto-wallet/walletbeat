import { kimlView } from '@/data/entities/kiml-view'
import { moreover4u2 } from '@/data/entities/moreover4u2'
import type { Contributor } from '@/schema/wallet'

export const matanKelly: Contributor = {
	name: 'Matan Kelly',
	affiliation: [
		{ developer: moreover4u2, hasEquity: true, role: 'FOUNDER' },
		{ developer: kimlView, hasEquity: true, role: 'FOUNDER' },
	],
	url: 'https://github.com/mklakers',
}
