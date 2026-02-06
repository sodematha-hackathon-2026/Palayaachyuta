import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { sampleQuestions, QuizQuestion, QuizCategory } from '@/data/quizData';

const { width } = Dimensions.get('window');

interface QuizPlayScreenProps {
  route: { params: { category: QuizCategory } };
  navigation: any;
}

const QuizPlayScreen = ({ route, navigation }: QuizPlayScreenProps) => {
  const { category } = route.params;
  
  // Filter questions by category
  const questions = sampleQuestions.filter(q => q.category === category.id);
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  
  const progressAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    // Reset timer for each question
    setTimeLeft(30);
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1 && !isAnswered) {
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestionIndex, isAnswered]);

  useEffect(() => {
    // Animate progress bar
    Animated.timing(progressAnim, {
      toValue: (currentQuestionIndex + 1) / questions.length,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [currentQuestionIndex]);

  const handleTimeout = () => {
    if (!isAnswered) {
      setIsAnswered(true);
      animateResult(false);
    }
  };

  const animateResult = (isCorrect: boolean) => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.05,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleSelectAnswer = (answerIndex: number) => {
    if (isAnswered) return;

    setSelectedAnswer(answerIndex);
    setIsAnswered(true);

    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + currentQuestion.points);
      setCorrectAnswers(prev => prev + 1);
    }
    animateResult(isCorrect);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const getOptionStyle = (index: number) => {
    if (!isAnswered) {
      return selectedAnswer === index ? styles.optionSelected : styles.option;
    }
    if (index === currentQuestion.correctAnswer) {
      return styles.optionCorrect;
    }
    if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
      return styles.optionWrong;
    }
    return styles.option;
  };

  const getOptionTextStyle = (index: number) => {
    if (!isAnswered && selectedAnswer !== index) return styles.optionText;
    if (index === currentQuestion.correctAnswer) return styles.optionTextCorrect;
    if (index === selectedAnswer) return styles.optionTextWrong;
    return styles.optionText;
  };

  const renderResult = () => {
    const percentage = Math.round((correctAnswers / questions.length) * 100);
    let resultMessage = '';
    let resultIcon = '';
    let resultColor = '';

    if (percentage >= 80) {
      resultMessage = 'Excellent!';
      resultIcon = 'trophy';
      resultColor = '#FFD700';
    } else if (percentage >= 60) {
      resultMessage = 'Good Job!';
      resultIcon = 'star';
      resultColor = '#D4AF37';
    } else if (percentage >= 40) {
      resultMessage = 'Keep Learning!';
      resultIcon = 'book-open-variant';
      resultColor = '#27AE60';
    } else {
      resultMessage = 'Try Again!';
      resultIcon = 'refresh';
      resultColor = '#922B3E';
    }

    return (
      <View style={styles.resultContainer}>
        <View style={[styles.resultIconContainer, { backgroundColor: resultColor }]}>
          <Icon name={resultIcon} size={60} color="#FFF" />
        </View>
        <Text style={styles.resultMessage}>{resultMessage}</Text>
        <Text style={styles.resultCategory}>{category.name}</Text>
        
        <View style={styles.resultStats}>
          <View style={styles.resultStatItem}>
            <Text style={styles.resultStatValue}>{score}</Text>
            <Text style={styles.resultStatLabel}>Points</Text>
          </View>
          <View style={styles.resultStatDivider} />
          <View style={styles.resultStatItem}>
            <Text style={styles.resultStatValue}>{correctAnswers}/{questions.length}</Text>
            <Text style={styles.resultStatLabel}>Correct</Text>
          </View>
          <View style={styles.resultStatDivider} />
          <View style={styles.resultStatItem}>
            <Text style={styles.resultStatValue}>{percentage}%</Text>
            <Text style={styles.resultStatLabel}>Accuracy</Text>
          </View>
        </View>

        <View style={styles.resultActions}>
          <TouchableOpacity 
            style={styles.retryButton}
            onPress={() => {
              setCurrentQuestionIndex(0);
              setSelectedAnswer(null);
              setIsAnswered(false);
              setScore(0);
              setCorrectAnswers(0);
              setShowResult(false);
              setTimeLeft(30);
            }}
          >
            <Icon name="refresh" size={20} color="#922B3E" />
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.doneButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="check" size={20} color="#FFF" />
            <Text style={styles.doneButtonText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  if (showResult) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        {renderResult()}
      </SafeAreaView>
    );
  }

  if (questions.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.emptyContainer}>
          <Icon name="help-circle-outline" size={60} color="#D4AF37" />
          <Text style={styles.emptyText}>No questions available for this category</Text>
          <TouchableOpacity 
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backBtnText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeButton}>
          <Icon name="close" size={24} color="#4A3728" />
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <Animated.View 
            style={[
              styles.progressBar,
              {
                width: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]}
          />
        </View>
        <View style={styles.timerContainer}>
          <Icon 
            name="timer-outline" 
            size={18} 
            color={timeLeft <= 10 ? '#E74C3C' : '#4A3728'} 
          />
          <Text style={[styles.timerText, timeLeft <= 10 && styles.timerTextWarning]}>
            {timeLeft}s
          </Text>
        </View>
      </View>

      {/* Question Counter & Score */}
      <View style={styles.metaRow}>
        <View style={styles.questionCounter}>
          <Text style={styles.questionCounterText}>
            Question {currentQuestionIndex + 1}/{questions.length}
          </Text>
        </View>
        <View style={styles.scoreDisplay}>
          <Icon name="star" size={16} color="#D4AF37" />
          <Text style={styles.scoreText}>{score}</Text>
        </View>
      </View>

      {/* Difficulty Badge */}
      <View style={styles.difficultyContainer}>
        <View style={[
          styles.difficultyBadge,
          currentQuestion.difficulty === 'easy' && styles.difficultyEasy,
          currentQuestion.difficulty === 'medium' && styles.difficultyMedium,
          currentQuestion.difficulty === 'hard' && styles.difficultyHard,
        ]}>
          <Text style={styles.difficultyText}>
            {currentQuestion.difficulty.toUpperCase()}
          </Text>
        </View>
        <Text style={styles.pointsText}>+{currentQuestion.points} pts</Text>
      </View>

      {/* Question */}
      <Animated.View style={[styles.questionContainer, { transform: [{ scale: scaleAnim }] }]}>
        <Text style={styles.questionText}>{currentQuestion.question}</Text>
        {currentQuestion.questionKannada && (
          <Text style={styles.questionTextKannada}>{currentQuestion.questionKannada}</Text>
        )}
      </Animated.View>

      {/* Options */}
      <View style={styles.optionsContainer}>
        {currentQuestion.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={getOptionStyle(index)}
            onPress={() => handleSelectAnswer(index)}
            disabled={isAnswered}
            activeOpacity={0.8}
          >
            <View style={styles.optionIndexContainer}>
              <Text style={styles.optionIndex}>
                {String.fromCharCode(65 + index)}
              </Text>
            </View>
            <Text style={getOptionTextStyle(index)}>{option}</Text>
            {isAnswered && index === currentQuestion.correctAnswer && (
              <Icon name="check-circle" size={22} color="#27AE60" style={styles.optionIcon} />
            )}
            {isAnswered && index === selectedAnswer && index !== currentQuestion.correctAnswer && (
              <Icon name="close-circle" size={22} color="#E74C3C" style={styles.optionIcon} />
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Explanation (when answered) */}
      {isAnswered && currentQuestion.explanation && (
        <View style={styles.explanationContainer}>
          <Icon name="lightbulb-on" size={20} color="#D4AF37" />
          <Text style={styles.explanationText}>{currentQuestion.explanation}</Text>
        </View>
      )}

      {/* Next Button */}
      {isAnswered && (
        <TouchableOpacity style={styles.nextButton} onPress={handleNextQuestion}>
          <Text style={styles.nextButtonText}>
            {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
          </Text>
          <Icon name="arrow-right" size={20} color="#FFF" />
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFEF7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  closeButton: {
    padding: 8,
  },
  progressContainer: {
    flex: 1,
    height: 8,
    backgroundColor: '#F0E6D3',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#D4AF37',
    borderRadius: 4,
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFF9E8',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  timerText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4A3728',
  },
  timerTextWarning: {
    color: '#E74C3C',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 8,
  },
  questionCounter: {
    backgroundColor: '#FFF9E8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  questionCounterText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8B7355',
  },
  scoreDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  scoreText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4A3728',
  },
  difficultyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 16,
    gap: 12,
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  difficultyEasy: {
    backgroundColor: '#27AE60',
  },
  difficultyMedium: {
    backgroundColor: '#F39C12',
  },
  difficultyHard: {
    backgroundColor: '#E74C3C',
  },
  difficultyText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFF',
  },
  pointsText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#D4AF37',
  },
  questionContainer: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  questionText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A3728',
    lineHeight: 26,
  },
  questionTextKannada: {
    fontSize: 15,
    color: '#8B7355',
    marginTop: 8,
    lineHeight: 22,
  },
  optionsContainer: {
    paddingHorizontal: 16,
    gap: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#F0E6D3',
  },
  optionSelected: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E8',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#D4AF37',
  },
  optionCorrect: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#27AE60',
  },
  optionWrong: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEBEE',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#E74C3C',
  },
  optionIndexContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F0E6D3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  optionIndex: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4A3728',
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    color: '#4A3728',
  },
  optionTextCorrect: {
    flex: 1,
    fontSize: 15,
    color: '#27AE60',
    fontWeight: '600',
  },
  optionTextWrong: {
    flex: 1,
    fontSize: 15,
    color: '#E74C3C',
    fontWeight: '600',
  },
  optionIcon: {
    marginLeft: 8,
  },
  explanationContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF9E8',
    marginHorizontal: 16,
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D4AF37',
    gap: 10,
  },
  explanationText: {
    flex: 1,
    fontSize: 13,
    color: '#4A3728',
    lineHeight: 20,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#922B3E',
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  resultContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  resultIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  resultMessage: {
    fontSize: 28,
    fontWeight: '700',
    color: '#4A3728',
  },
  resultCategory: {
    fontSize: 16,
    color: '#8B7355',
    marginTop: 8,
  },
  resultStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 32,
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#FFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0E6D3',
  },
  resultStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  resultStatValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#4A3728',
  },
  resultStatLabel: {
    fontSize: 12,
    color: '#8B7355',
    marginTop: 4,
  },
  resultStatDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#F0E6D3',
  },
  resultActions: {
    flexDirection: 'row',
    marginTop: 32,
    gap: 16,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#922B3E',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  retryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#922B3E',
  },
  doneButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#922B3E',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  doneButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 16,
    color: '#8B7355',
    marginTop: 16,
    textAlign: 'center',
  },
  backBtn: {
    marginTop: 24,
    backgroundColor: '#922B3E',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  backBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF',
  },
});

export default QuizPlayScreen;
