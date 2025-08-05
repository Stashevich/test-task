import 'reflect-metadata'
import { request } from './setup/shortcuts'
import { createRequestWithContainerOverrides } from './setup/helpers'
import { DevelopersRepository } from '../src/domain/developers/repositories/developers.repository'

describe('Developers API tests examples', () => {

	it('should BAT fetch developers (e2e, real repository used)', async () => {

		const result = await request.get(`/api/developers`)

		expect(result.status).toBe(200)
		expect(result.body?.length).toBeGreaterThan(0)

		for( const developer of result.body ){
			expect(developer).toHaveProperty('id')
			expect(developer).toHaveProperty('firstName')
			expect(developer).toHaveProperty('lastName')
			expect(developer).toHaveProperty('email')
			expect(developer).not.toHaveProperty('revenue')
		}

	})

	it('should BAT fetch developers revenue (e2e, real repository used)', async () => {

		const result = await request.get(`/api/developers?revenue=true`)

		expect(result.status).toBe(200)
		expect(result.body?.length).toBeGreaterThan(0)

		for( const developer of result.body ){
			expect(developer).toHaveProperty('id')
			expect(developer).toHaveProperty('firstName')
			expect(developer).toHaveProperty('lastName')
			expect(developer).toHaveProperty('email')
			if (developer.revenue)
				expect(developer.revenue).toEqual(expect.any(Number))
		}

	})

	it('should BAT fetch developers revenue (mocked repository used)', async () => {
		const req = await createRequestWithContainerOverrides({
			'DevelopersRepository': {
				toConstantValue: {
					getDevelopers: async (_id) => ([{
						"id": "65de346a255f31cb84bd0e01",
						"email": "testdev@hotmail.com",
						"firstName": "Name Mock",
						"lastName": "Lastname Mock",
					}]),
					getDeveloperRevenue: async () => ({
						"65de346a255f31cb84bd0e01": [
							{
								id: 5,
								developerId: '65de346a255f31cb84bd0e01',
								status: 'completed',
								amount: 2000
							},
							{
								id: 5,
								developerId: '65de346a255f31cb84bd0e01',
								status: 'completed',
								amount: 5000
							},
						]
					}),
				} as any as Partial<DevelopersRepository>,
			}
		})

		const result = await req.get(`/api/developers?revenue=true`)
		expect(result.status).toBe(200)
		expect(result.body?.length).toBeGreaterThan(0)
		expect(result.body[0].revenue).toEqual(7000)
	})

	it('should BAT get developer by id (mocked repository used)', async () => {

		const req = await createRequestWithContainerOverrides({
			'DevelopersRepository': {
				toConstantValue: {
					getDeveloperById: async (_id) => ({
						"id": "65de346c255f31cb84bd10e9",
						"email": "Brandon30@hotmail.com",
						"firstName": "Brandon",
						"lastName": "D'Amore"
					})
				} as Partial<DevelopersRepository>
			}
		})

		const result = await req.get(`/api/developers/65de346c255f31cb84bd10e9`)

		expect(result.status).toBe(200)

		const developer = result.body
		expect(developer).toHaveProperty('id')
		expect(developer).toHaveProperty('firstName')
		expect(developer).toHaveProperty('lastName')
		expect(developer).toHaveProperty('email')

	})

})
