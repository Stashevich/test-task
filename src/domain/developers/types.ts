export interface IDeveloper {

	id: string

	firstName?: string
	lastName?: string

	email: string

	revenue?: number
}

export type ContractStatus = 'pending' | 'completed' | 'ongoing'

export interface IContract {
	id: number
	developerId: string
	status: ContractStatus
	amount: number
}
