import { Profile } from '../../core/entities/Profile'

export function jsonToProfile(json) {
	return new Profile({
		id: json.id,
		name: json.name,
	})
}

export function profileToJson(profile) {
	return {
		id: profile.id,
		name: profile.name,
	}
}
