import ky, { HTTPError, type Options } from 'ky'
import { API_BASE_URL } from '../env'
import { ApiError } from './errors'

const client = ky.create({
  prefixUrl: API_BASE_URL ? `${API_BASE_URL.replace(/\/$/, '')}/` : '/',
  retry: 0,
})

async function toApiError(err: unknown): Promise<never> {
  if (err instanceof HTTPError) {
    let message = err.message
    let details: unknown
    try {
      const body: unknown = await err.response.clone().json()
      if (body && typeof body === 'object') {
        if ('message' in body && typeof body.message === 'string') {
          message = body.message
        }
        if ('details' in body) {
          details = body.details
        }
      }
    } catch {
      // body wasn't JSON
    }

    throw new ApiError(err.response.status, message, details)
  }
  if (err instanceof Error) {
    throw new ApiError(0, err.message)
  }

  throw err
}

export async function api<T>(path: string, options?: Options): Promise<T> {
  try {
    return await client(path.replace(/^\//, ''), options).json<T>()
  } catch (err) {
    return toApiError(err)
  }
}
