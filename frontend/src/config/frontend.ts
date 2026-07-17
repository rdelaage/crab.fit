if (process.env.NEXT_PUBLIC_FRONTEND_BASE_URL === undefined) {
  throw new Error('Expected NEXT_PUBLIC_FRONTEND_BASE_URL environment variable')
}

export const FRONTEND_BASE_URL = process.env.NEXT_PUBLIC_FRONTEND_BASE_URL
