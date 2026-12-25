import { ILimitRepository } from '../../core/repositories/ILimitRepository'
import { jsonToLimit, limitToJson } from '../mappers/limitMapper'

const STORAGE_KEY = 'limits'

export class LocalStorageLimitRepository extends ILimitRepository {
	async getAll() {
		const limits = localStorage.getItem(STORAGE_KEY) ?? '[]'
		const parsedLimits = JSON.parse(limits)
		return parsedLimits.map(lim => jsonToLimit(lim))
	}

	async add(limit) {
		if (!limit.id) {
			throw new Error('Limit must have an id')
		}
		const limits = await this.getAll()
		const newLimits = [limit, ...limits]
		const jsonLimits = newLimits.map(lim => limitToJson(lim))
		localStorage.setItem(STORAGE_KEY, JSON.stringify(jsonLimits))
		return limit
	}

	async update(id, limit) {
		const limits = await this.getAll()
		const existing = limits.find(lim => lim.id === id)
		if (!existing) {
			throw new Error('limit was not found')
		}
		const updatedLimit = { ...limit, id: id }
		const newLimits = limits.map(lim => (lim.id === id ? updatedLimit : lim))
		const jsonLimits = newLimits.map(lim => limitToJson(lim))
		localStorage.setItem(STORAGE_KEY, JSON.stringify(jsonLimits))
		return jsonToLimit(updatedLimit)
	}

	async delete(id) {
		const limits = await this.getAll()
		const newLimits = limits.filter(lim => lim.id !== id)
		if (limits.length === newLimits.length) {
			throw new Error('limit was not found')
		}
		const jsonLimits = newLimits.map(lim => limitToJson(lim))
		localStorage.setItem(STORAGE_KEY, JSON.stringify(jsonLimits))
	}
}
