// **************************************************************************
// Репозиторій імітує шар підключення до бази данних. Данні знаходяться в data.ts
// **************************************************************************

import { injectable } from 'inversify';
import { IContract, IDeveloper, ContractStatus } from '../types'
import { contracts, developers } from './data'

@injectable()
export class DevelopersRepository {

	async getDevelopers(): Promise<IDeveloper[]>{
		return deepCopy(developers)
	}

	async getDeveloperById(id: string): Promise<IDeveloper>{
		const developer = developers.find(d => d.id === id)
		return developer != null ? deepCopy(developer) : developer
	}

	async getDeveloperRevenue(
		developerIds: string[],
		groupBy: keyof IContract,
		status: ContractStatus,
	): Promise<Record<string, IContract[]>> {
		let result = deepCopy(contracts)

		// WHERE clause emulation
		if (status != null)
			result = result.filter(c => c.status == status)
		if (developerIds.length > 0)
			result = result.filter(c => developerIds.includes(c.developerId))

		// GROUP BY clause emulation
		return result.reduce((acc, contract) => {
			acc[contract[groupBy]] ??= []
			acc[contract[groupBy]].push(contract)
			return acc
		}, {})
	}

}

function deepCopy(data) {
	// The purpose of this mapping here to emulate data retrival
	// which would return a new data snapshot on each query into db.
	return JSON.parse(JSON.stringify(data))
}
