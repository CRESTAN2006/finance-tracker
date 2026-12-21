export class ITransactionRepository {
	async getAll() {
		throw new Error('method getAll() has to be implemented')
	}

	async getById(id) {
		throw new Error('method getById() has to be implemented')
	}

	async add(transaction) {
		throw new Error('method save() has to be implemented')
	}

	async update(id, transaction) {
		throw new Error('method update() has to be implemented')
	}

	async delete(id) {
		throw new Error('method delete() has to be implemented')
	}
}
