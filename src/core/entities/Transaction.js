export class Transaction {
	constructor({ id, amount, type, category, date, profileId }) {
		this.id = id
		this.amount = amount
		this.type = type
		this.category = category
		this.date = date
		this.profileId = profileId
	}
}
