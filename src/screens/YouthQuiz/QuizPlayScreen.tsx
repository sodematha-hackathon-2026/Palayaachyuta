import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Animated, {
  FadeInDown,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import { sampleQuestions } from '@/data/quizData';

// Import Matha logo
const MathaLogo = require('../../../assets/logo.png');

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Shuffle array function
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Sparkle particle component
const SparkleParticle = ({ delay, left, size }: { delay: number; left: number; size: number }) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(0);

  useEffect(() => {
    const animate = () => {
      opacity.value = 0;
      translateY.value = 0;
      opacity.value = withTiming(0.8, { duration: 1000 }, () => {
        opacity.value = withTiming(0, { duration: 1000 });
      });
      translateY.value = withTiming(-100, { duration: 2000 });
    };

    const timeout = setTimeout(animate, delay);
    const interval = setInterval(animate, 3000 + delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [delay, opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View
      style={[
        styles.sparkle,
        { left: `${left}%`, width: size, height: size },
        animatedStyle,
      ]}
    />
  );
};

const QuizPlayScreen = ({ navigation }: { navigation: any }) => {
  const [questions] = useState(() => shuffleArray(sampleQuestions).slice(0, 10));
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [questionKey, setQuestionKey] = useState(0);

  const cardTranslateX = useSharedValue(0);

  const currentQuestion = questions[currentQuestionIndex];

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: cardTranslateX.value }],
  }));

  const handleSelectAnswer = (answerIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    
    setIsSubmitted(true);
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + currentQuestion.points);
      setCorrectAnswers(prev => prev + 1);
    }
  };

  const handleNext = () => {
    // Animate card sliding out
    cardTranslateX.value = withTiming(-SCREEN_WIDTH, { duration: 250 }, () => {
      runOnJS(moveToNextQuestion)();
    });
  };

  const moveToNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsSubmitted(false);
      setQuestionKey(prev => prev + 1);
      // Reset card position from right
      cardTranslateX.value = SCREEN_WIDTH;
      cardTranslateX.value = withSpring(0, { damping: 20, stiffness: 100 });
    } else {
      setShowResult(true);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0 && !isSubmitted) {
      // Animate card sliding out right
      cardTranslateX.value = withTiming(SCREEN_WIDTH, { duration: 250 }, () => {
        runOnJS(moveToPrevQuestion)();
      });
    } else if (currentQuestionIndex === 0) {
      navigation.navigate('YouthQuiz' as never);
    }
  };

  const moveToPrevQuestion = () => {
    setCurrentQuestionIndex(prev => prev - 1);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setQuestionKey(prev => prev + 1);
    cardTranslateX.value = -SCREEN_WIDTH;
    cardTranslateX.value = withSpring(0, { damping: 20, stiffness: 100 });
  };

  const renderProgressDots = () => (
    <View style={styles.progressDotsContainer}>
      {questions.map((_, index) => (
        <View
          key={`dot-${index}`}
          style={[
            styles.progressDot,
            index === currentQuestionIndex && styles.progressDotActive,
            index < currentQuestionIndex && styles.progressDotCompleted,
          ]}
        />
      ))}
    </View>
  );

  const getOptionStyle = (index: number) => {
    if (!isSubmitted) {
      return selectedAnswer === index ? styles.radioButtonSelected : styles.radioButton;
    }
    if (index === currentQuestion.correctAnswer) {
      return styles.radioButtonCorrect;
    }
    if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
      return styles.radioButtonWrong;
    }
    return styles.radioButton;
  };

  const getOptionTextStyle = (index: number) => {
    if (!isSubmitted) {
      return selectedAnswer === index ? styles.optionTextSelected : styles.optionText;
    }
    if (index === currentQuestion.correctAnswer) {
      return styles.optionTextCorrect;
    }
    if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
      return styles.optionTextWrong;
    }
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
      resultColor = '#C97B2A';
    }

    return (
      <View style={styles.resultContainer}>
        <Animated.View entering={FadeInDown.duration(400).delay(100)}>
          <LinearGradient
            colors={[resultColor, `${resultColor}CC`]}
            style={styles.resultIconContainer}
          >
            <Icon name={resultIcon} size={60} color="#FFF" />
          </LinearGradient>
        </Animated.View>

        <Animated.Text entering={FadeInDown.duration(400).delay(200)} style={styles.resultMessage}>
          {resultMessage}
        </Animated.Text>

        <Animated.View entering={FadeInDown.duration(400).delay(300)} style={styles.resultStats}>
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
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(400).delay(400)} style={styles.resultActions}>
          <Pressable
            style={styles.retryButton}
            onPress={() => {
              setCurrentQuestionIndex(0);
              setSelectedAnswer(null);
              setIsSubmitted(false);
              setScore(0);
              setCorrectAnswers(0);
              setShowResult(false);
              setQuestionKey(0);
              cardTranslateX.value = 0;
            }}
          >
            <Icon name="refresh" size={20} color="#D4AF37" />
            <Text style={styles.retryButtonText}>Try Again</Text>
          </Pressable>

          <Pressable
            style={styles.doneButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.doneButtonText}>Done</Text>
            <Icon name="check" size={20} color="#FFF" />
          </Pressable>
        </Animated.View>
      </View>
    );
  };

  if (showResult) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <LinearGradient
          colors={['#FAF3E0', '#F5E6C8', '#EFD9B0']}
          style={styles.backgroundGradient}
        >
          {[...Array(15)].map((_, i) => (
            <SparkleParticle
              key={`sparkle-result-${i}`}
              delay={i * 200}
              left={Math.random() * 100}
              size={4 + Math.random() * 4}
            />
          ))}
          {renderResult()}
        </LinearGradient>
      </SafeAreaView>
    );
  }

  if (questions.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.emptyContainer}>
          <Icon name="help-circle-outline" size={60} color="#D4AF37" />
          <Text style={styles.emptyText}>No questions available</Text>
          <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backBtnText}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient
        colors={['#FAF3E0', '#F5E6C8', '#EFD9B0']}
        style={styles.backgroundGradient}
      >
        {/* Sparkle particles */}
        {[...Array(15)].map((_, i) => (
          <SparkleParticle
            key={`sparkle-${i}`}
            delay={i * 150}
            left={Math.random() * 100}
            size={3 + Math.random() * 5}
          />
        ))}

        {/* Header with close button, logo, and score */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.navigate('YouthQuiz' as never)} style={styles.closeButton}>
            <Icon name="close" size={24} color="#8B7355" />
          </Pressable>
          
          {/* Center Matha Logo */}
          <Image 
            source={MathaLogo} 
            style={styles.headerLogo} 
            resizeMode="contain" 
          />
          
          <View style={styles.scoreContainer}>
            <Icon name="star" size={18} color="#D4AF37" />
            <Text style={styles.scoreText}>{score}</Text>
          </View>
        </View>

        {/* Progress Dots */}
        {renderProgressDots()}

        {/* Question Card */}
        <ScrollView 
          style={styles.scrollContainer}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            key={questionKey}
            style={[styles.questionCard, animatedCardStyle]}
          >
            {/* Question Number */}
            <Text style={styles.questionNumber}>Q.{String(currentQuestionIndex + 1).padStart(2, '0')}</Text>

            {/* Question Text */}
            <Text style={styles.questionText}>{currentQuestion.question}</Text>

            {/* Select Only Label */}
            <Text style={styles.selectLabel}>SELECT ONLY 1</Text>

            {/* Options with Radio Buttons */}
            <View style={styles.optionsContainer}>
              {currentQuestion.options.map((option, index) => (
                <Pressable
                  key={`option-${currentQuestionIndex}-${index}`}
                  style={styles.optionRow}
                  onPress={() => handleSelectAnswer(index)}
                  disabled={isSubmitted}
                >
                  <View style={getOptionStyle(index)}>
                    {isSubmitted && index === currentQuestion.correctAnswer && (
                      <Icon name="check" size={14} color="#FFF" />
                    )}
                    {isSubmitted && index === selectedAnswer && index !== currentQuestion.correctAnswer && (
                      <Icon name="close" size={14} color="#FFF" />
                    )}
                    {!isSubmitted && selectedAnswer === index && (
                      <Icon name="check" size={14} color="#FFF" />
                    )}
                  </View>
                  <Text style={getOptionTextStyle(index)}>{option}</Text>
                </Pressable>
              ))}
            </View>

            {/* Feedback after submission */}
            {isSubmitted && (
              <Animated.View entering={FadeInUp.duration(300)} style={styles.feedbackContainer}>
                {selectedAnswer === currentQuestion.correctAnswer ? (
                  <View style={styles.feedbackCorrect}>
                    <Icon name="check-circle" size={20} color="#27AE60" />
                    <Text style={styles.feedbackTextCorrect}>Correct! +{currentQuestion.points} points</Text>
                  </View>
                ) : (
                  <View style={styles.feedbackWrong}>
                    <Icon name="close-circle" size={20} color="#E74C3C" />
                    <Text style={styles.feedbackTextWrong}>
                      Wrong! The correct answer is: {currentQuestion.options[currentQuestion.correctAnswer]}
                    </Text>
                  </View>
                )}
              </Animated.View>
            )}

            {/* Navigation Buttons */}
            <View style={styles.navigationRow}>
              <Pressable 
                style={styles.backButton} 
                onPress={handleBack}
                disabled={isSubmitted && currentQuestionIndex > 0}
              >
                <Text style={[
                  styles.backButtonText,
                  isSubmitted && currentQuestionIndex > 0 && styles.buttonTextDisabled
                ]}>Back</Text>
              </Pressable>

              {!isSubmitted ? (
                <Pressable
                  style={[
                    styles.submitButton,
                    selectedAnswer === null && styles.buttonDisabled,
                  ]}
                  onPress={handleSubmit}
                  disabled={selectedAnswer === null}
                >
                  <Text style={styles.submitButtonText}>Submit</Text>
                </Pressable>
              ) : (
                <Pressable style={styles.nextButton} onPress={handleNext}>
                  <Text style={styles.nextButtonText}>
                    {currentQuestionIndex < questions.length - 1 ? 'Next' : 'Finish'}
                  </Text>
                </Pressable>
              )}
            </View>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF3E0',
  },
  backgroundGradient: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  sparkle: {
    position: 'absolute',
    bottom: '20%',
    borderRadius: 50,
    backgroundColor: '#D4AF37',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  headerLogo: {
    width: 50,
    height: 50,
    borderRadius: 8,
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  scoreText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  progressDotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#D4AF37',
    opacity: 0.3,
  },
  progressDotActive: {
    opacity: 1,
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  progressDotCompleted: {
    opacity: 0.8,
    backgroundColor: '#27AE60',
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 40,
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 12,
    minHeight: 400,
  },
  questionNumber: {
    fontSize: 13,
    fontWeight: '600',
    color: '#B0B0B0',
    letterSpacing: 1,
    marginBottom: 16,
  },
  questionText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2D2D2D',
    lineHeight: 28,
    marginBottom: 24,
  },
  selectLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8B7355',
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  optionsContainer: {
    gap: 8,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 14,
  },
  radioButton: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2.5,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    backgroundColor: '#4285F4',
    borderColor: '#4285F4',
  },
  radioButtonCorrect: {
    backgroundColor: '#27AE60',
    borderColor: '#27AE60',
  },
  radioButtonWrong: {
    backgroundColor: '#E74C3C',
    borderColor: '#E74C3C',
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: '#4A4A4A',
    lineHeight: 22,
  },
  optionTextSelected: {
    fontWeight: '600',
    color: '#2D2D2D',
  },
  optionTextCorrect: {
    fontWeight: '600',
    color: '#27AE60',
  },
  optionTextWrong: {
    fontWeight: '600',
    color: '#E74C3C',
  },
  feedbackContainer: {
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  feedbackCorrect: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F8F0',
    padding: 14,
    borderRadius: 12,
    gap: 10,
  },
  feedbackWrong: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FDEDED',
    padding: 14,
    borderRadius: 12,
    gap: 10,
  },
  feedbackTextCorrect: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#27AE60',
  },
  feedbackTextWrong: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#E74C3C',
    lineHeight: 20,
  },
  navigationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 28,
    gap: 16,
  },
  backButton: {
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#8B7355',
  },
  buttonTextDisabled: {
    color: '#D0D0D0',
  },
  submitButton: {
    backgroundColor: '#D4AF37',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 28,
    shadowColor: '#B8860B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
  },
  nextButton: {
    backgroundColor: '#3A2A1E',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  buttonDisabled: {
    backgroundColor: '#D8D8D8',
    shadowOpacity: 0,
    elevation: 0,
  },
  // Result styles
  resultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  resultIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  resultMessage: {
    fontSize: 32,
    fontWeight: '700',
    color: '#3A2A1E',
    marginBottom: 8,
  },
  resultStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 24,
    marginTop: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  resultStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  resultStatValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#3A2A1E',
  },
  resultStatLabel: {
    fontSize: 12,
    color: '#8B7355',
    marginTop: 4,
  },
  resultStatDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E8E0D0',
  },
  resultActions: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 32,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#D4AF37',
    gap: 8,
  },
  retryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#D4AF37',
  },
  doneButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D4AF37',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 24,
    gap: 8,
  },
  doneButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 18,
    color: '#8B7355',
    marginTop: 16,
    marginBottom: 24,
  },
  backBtn: {
    backgroundColor: '#D4AF37',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 24,
  },
  backBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
});

export default QuizPlayScreen;
