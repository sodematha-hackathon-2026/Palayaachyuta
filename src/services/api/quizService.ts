/**
 * Quiz Service
 * API service for youth quiz competitions
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type {
  ApiResponse,
  PageResponse,
  QuizDTO,
  QuizQuestionDTO,
  QuizSubmitRequest,
  QuizResultDTO,
} from './types';

export interface QuizLeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  score: number;
  timeTaken: number;
  submittedAt: string;
}

export const quizService = {
  /**
   * Get all available quizzes
   */
  getAll: async (page = 0, size = 20): Promise<PageResponse<QuizDTO>> => {
    const response = await apiClient.get<ApiResponse<PageResponse<QuizDTO>>>(
      `${ENDPOINTS.quiz.list}?page=${page}&size=${size}`,
      false
    );
    return response.data;
  },

  /**
   * Get quiz details with questions
   */
  getById: async (id: number): Promise<{ quiz: QuizDTO; questions: QuizQuestionDTO[] }> => {
    const response = await apiClient.get<
      ApiResponse<{ quiz: QuizDTO; questions: QuizQuestionDTO[] }>
    >(ENDPOINTS.quiz.detail(id));
    return response.data;
  },

  /**
   * Submit quiz answers
   */
  submitAnswers: async (quizId: number, request: QuizSubmitRequest): Promise<QuizResultDTO> => {
    const response = await apiClient.post<ApiResponse<QuizResultDTO>>(
      ENDPOINTS.quiz.submit(quizId),
      request
    );
    return response.data;
  },

  /**
   * Get quiz leaderboard
   */
  getLeaderboard: async (
    quizId?: number,
    limit = 50
  ): Promise<QuizLeaderboardEntry[]> => {
    const endpoint = quizId
      ? `${ENDPOINTS.quiz.leaderboard}?quizId=${quizId}&limit=${limit}`
      : `${ENDPOINTS.quiz.leaderboard}?limit=${limit}`;
    
    const response = await apiClient.get<ApiResponse<QuizLeaderboardEntry[]>>(
      endpoint,
      false
    );
    return response.data;
  },

  /**
   * Get current user's quiz results
   */
  getMyResults: async (): Promise<QuizResultDTO[]> => {
    const response = await apiClient.get<ApiResponse<QuizResultDTO[]>>(
      ENDPOINTS.quiz.myResults
    );
    return response.data;
  },

  /**
   * Get active/ongoing quizzes
   */
  getActive: async (): Promise<QuizDTO[]> => {
    const response = await apiClient.get<ApiResponse<QuizDTO[]>>(
      `${ENDPOINTS.quiz.list}/active`,
      false
    );
    return response.data;
  },
};

export default quizService;
