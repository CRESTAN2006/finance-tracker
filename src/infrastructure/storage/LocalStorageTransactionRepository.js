import { ITransactionRepository } from '../../core/repositories/ITransactionRepository'
import {
	jsonToTransaction,
	transactionToJson,
} from '../mappers/transactionMapper'

const STORAGE_KEY = 'transactions'

export class LocalStorageTransactionRepository extends ITransactionRepository {
	async getAll() {
		const transactions = localStorage.getItem(STORAGE_KEY) ?? '[]'
		const parsedTransactions = JSON.parse(transactions)
		return parsedTransactions.map(transaction => jsonToTransaction(transaction))
	}

	async getById(id) {
		const transactions = await this.getAll()
		const existingTransaction = transactions.find(
			transaction => transaction.id === id,
		)
		if (!existingTransaction) {
			throw new Error('transaction was not found')
		}
		return existingTransaction
	}

	async add(transaction) {
		if (!transaction.id) {
			throw new Error('Transaction must have an id')
		}
		const transactions = await this.getAll()
		const newTransactions = [...transactions, transaction]
		const jsonTransactions = newTransactions.map(tr => transactionToJson(tr))
		localStorage.setItem(STORAGE_KEY, JSON.stringify(jsonTransactions))
		return transaction
	}

	async update(id, transaction) {
		const transactions = await this.getAll()
		const existing = transactions.find(tr => tr.id === id)
		if (!existing) {
			throw new Error('updated transaction was not found')
		}
		const updatedTransaction = { ...transaction, id: id }
		const newTransactions = transactions.map(tr =>
			tr.id === id ? updatedTransaction : tr,
		)
		const jsonTransactions = newTransactions.map(tr => transactionToJson(tr))
		localStorage.setItem(STORAGE_KEY, JSON.stringify(jsonTransactions))
		return jsonToTransaction(updatedTransaction)
	}

	async delete(id) {
		const transactions = await this.getAll()
		const newTransactions = transactions.filter(
			transaction => transaction.id !== id,
		)
		if (transactions.length === newTransactions.length) {
			throw new Error('delete transaction was not found')
		}
		const jsonTransactions = newTransactions.map(tr => transactionToJson(tr))
		localStorage.setItem(STORAGE_KEY, JSON.stringify(jsonTransactions))
	}
}
