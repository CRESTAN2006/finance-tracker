import { IProfileRepository } from '../../core/repositories/IProfileRepository'
import { jsonToProfile, profileToJson } from '../mappers/profileMapper'

const STORAGE_KEY = 'profiles'

export class LocalStorageProfileRepository extends IProfileRepository {
	async getAll() {
		const profiles = localStorage.getItem(STORAGE_KEY) ?? '[]'
		const parsedProfiles = JSON.parse(profiles)
		return parsedProfiles.map(prof => jsonToProfile(prof))
	}

	async add(profile) {
		if (!profile.id) {
			throw new Error('profile must have an id')
		}
		const profiles = await this.getAll()
		const newProfiles = [profile, ...profiles]
		const jsonProfiles = newProfiles.map(prof => profileToJson(prof))
		localStorage.setItem(STORAGE_KEY, JSON.stringify(jsonProfiles))
		return profile
	}

	async update(id, profile) {
		const profiles = await this.getAll()
		const existing = profiles.find(prof => prof.id === id)
		if (!existing) {
			throw new Error('profile was not found')
		}
		const updatedProfile = { ...profile, id: id }
		const newProfiles = profiles.map(prof =>
			prof.id === id ? updatedProfile : prof,
		)
		const jsonProfiles = newProfiles.map(prof => profileToJson(prof))
		localStorage.setItem(STORAGE_KEY, JSON.stringify(jsonProfiles))
		return jsonToProfile(updatedProfile)
	}

	async delete(id) {
		const profiles = await this.getAll()
		const newProfiles = profiles.filter(prof => prof.id !== id)
		if (profiles.length === newProfiles.length) {
			throw new Error('profile was not found')
		}
		const jsonProfiles = newProfiles.map(prof => profileToJson(prof))
		localStorage.setItem(STORAGE_KEY, JSON.stringify(jsonProfiles))
	}
}
