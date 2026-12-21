export class ILimitRepository {
	async getAll() {
		throw new Error('method getAll() has to be implemented')
	}

	async save(limit) {
		throw new Error('method save() has to be implemented')
	}

	async update(id, limit) {
		throw new Error('method update() has to be implemented')
	}

	async delete(id) {
		throw new Error('method delete() has to be implemented')
	}
}
