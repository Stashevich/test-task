import { inject, injectable } from 'inversify';
import { DevelopersRepository } from '../repositories/developers.repository';
import { IDeveloper, IContract } from '../types'

@injectable()
export class DevelopersService {

	constructor(
		@inject('DevelopersRepository') private developersRepository: DevelopersRepository,
	) {}

	async getDevelopers(displayRevenue: string): Promise<IDeveloper[]> {
		const developers = await this.developersRepository.getDevelopers()
		if (displayRevenue != 'true')
			return developers

		const developerRevenue = await this.developersRepository.getDeveloperRevenue(
			developers.map(developer => developer.id),
			'developerId',
			'completed',
		)

		developers.forEach(developer => {
			if (developerRevenue[developer.id])
				developer.revenue = developerRevenue[developer.id]
					.reduce((acc, { amount }: IContract) => acc + amount, 0)
		})

		return developers
	}

	async getDeveloperById(id: string): Promise<IDeveloper> {
		return this.developersRepository.getDeveloperById(id)
	}

}
