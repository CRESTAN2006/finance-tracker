export class IProfileRepository {
	async getAll() {
		throw new Error('method getAll() has to be implemented')
	}

	async save(profile) {
		throw new Error('method save() has to be implemented')
	}

	async update(id, profile) {
		throw new Error('method update() has to be implemented')
	}

	async delete(id) {
		throw new Error('method delete() has to be implemented')
	}
}
