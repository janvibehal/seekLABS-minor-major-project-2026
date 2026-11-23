
import type { Response } from 'express'

const REFRESH_TOKEN_COOKIE = 'refreshToken'

const isProduction = process.env.NODE_ENV === 'production'

const refreshCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? ('none' as const) : ('lax' as const),
  path: '/api/v1/auth',
  maxAge: 7 * 24 * 60 * 60 * 1000,
}

export const setRefreshTokenCookie = (
  res: Response,
  refreshToken: string,
): void => {
  res.cookie(REFRESH_TOKEN_COOKIE, refreshToken, refreshCookieOptions)
}

export const clearRefreshTokenCookie = (
  res: Response,
): void => {
  res.clearCookie(REFRESH_TOKEN_COOKIE, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? ('none' as const) : ('lax' as const),
    path: '/api/v1/auth',
  })
}

export { REFRESH_TOKEN_COOKIE }
