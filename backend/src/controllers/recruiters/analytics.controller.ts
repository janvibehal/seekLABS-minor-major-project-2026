import type { Request, Response } from 'express'
import type { AuthenticatedRequest } from '../../middleware/auth.middleware.js'
import prisma from '../../lib/prisma.js'

// Minimum overall score counted as a pass.
const PASS_SCORE = 70

export const getAnalyticsController = async (req: Request, res: Response) => {
  const recruiterId = (req as AuthenticatedRequest).user.userId

  const interviews = await prisma.interview.findMany({
    where: { recruiterId, status: 'COMPLETED' },
    select: {
      evaluation: { select: { overallScore: true } },
      session: { select: { durationSeconds: true } },
    },
  })

  const scores = interviews.flatMap((i) => (i.evaluation ? [i.evaluation.overallScore] : []))
  const durations = interviews.flatMap((i) =>
    i.session?.durationSeconds != null ? [i.session.durationSeconds] : [],
  )
  const average = (values: number[]) =>
    values.length ? values.reduce((sum, v) => sum + v, 0) / values.length : 0

  return res.status(200).json({
    success: true,
    data: {
      interviewsCompleted: interviews.length,
      averageScore: Math.round(average(scores)),
      passRate: scores.length
        ? Math.round((scores.filter((s) => s >= PASS_SCORE).length / scores.length) * 100)
        : 0,
      averageInterviewTime: Math.round(average(durations) / 60),
    },
  })
}
