import { Transaction } from '../../core/entities/Transaction'

export function jsonToTransaction(json) {
	return new Transaction({
		id: json.id,
		amount: json.amount,
		type: json.type,
		category: json.category,
		date: new Date(json.date),
		profileId: json.profileId,
	})
}

export function transactionToJson(transaction) {
	return {
		id: transaction.id,
		amount: transaction.amount,
		type: transaction.type,
		category: transaction.category,
		date: transaction.date.toISOString(),
		profileId: transaction.profileId,
	}
}
