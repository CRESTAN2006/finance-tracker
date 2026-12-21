import { Limit } from '../../core/entities/Limit'

export function jsonToLimit(json) {
	return new Limit({
		id: json.id,
		amount: json.amount,
		category: json.category,
		profileId: json.profileId,
	})
}

export function limitToJson(limit) {
	return {
		id: limit.id,
		amount: limit.amount,
		category: limit.category,
		profileId: limit.profileId,
	}
}
