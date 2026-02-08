import React, { useCallback, useMemo, useState, useEffect } from 'react';
import {
  Dimensions,
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { getPanchangaForDate } from '@/data/mockData';

const SodeLogo = require('../../../assets/logo.png');
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const DATE_ITEM_SIZE = 52;
const ARC_RADIUS = SCREEN_WIDTH * 0.45;

const WEEKDAYS_KN = ['ಭಾ', 'ಸೋ', 'ಮಂ', 'ಬು', 'ಗು', 'ಶು', 'ಶ'];
const WEEKDAYS_EN = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTHS_KN = [
  'ಜನವರಿ', 'ಫೆಬ್ರವರಿ', 'ಮಾರ್ಚ್', 'ಏಪ್ರಿಲ್', 'ಮೇ', 'ಜೂನ್',
  'ಜುಲೈ', 'ಆಗಸ್ಟ್', 'ಸೆಪ್ಟೆಂಬರ್', 'ಅಕ್ಟೋಬರ್', 'ನವೆಂಬರ್', 'ಡಿಸೆಂಬರ್'
];
const MONTHS_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

// Calculate position on arc for each item
const getArcPosition = (index: number, selectedIndex: number) => {
  const offset = index - selectedIndex;
  const maxOffset = 3;
  
  // Clamp offset to visible range
  const clampedOffset = Math.max(-maxOffset, Math.min(maxOffset, offset));
  
  // Angle spread: items spread across 120 degrees (-60 to +60)
  const angle = (clampedOffset / maxOffset) * 60; // degrees from center
  const angleRad = (angle * Math.PI) / 180;
  
  // Calculate x and y position on arc
  const x = Math.sin(angleRad) * ARC_RADIUS;
  const y = (1 - Math.cos(angleRad)) * ARC_RADIUS * 0.35; // Flattened arc
  
  // Scale and opacity based on distance from center
  const distanceFactor = Math.abs(clampedOffset) / maxOffset;
  const scale = 1.1 - distanceFactor * 0.3;
  const opacity = 1 - distanceFactor * 0.5;
  
  return { x, y, scale, opacity, isVisible: Math.abs(offset) <= maxOffset };
};

// Panchanga Table Cell
interface TableCellProps {
  label: string;
  value: string;
  isLeft?: boolean;
}

const TableCell: React.FC<TableCellProps> = ({ label, value, isLeft }) => (
  <View style={[styles.tableCell, isLeft && styles.tableCellLeft]}>
    <Text style={styles.tableCellLabel}>{label}</Text>
    <Text style={styles.tableCellValue}>{value}</Text>
  </View>
);

export const Panchanga = () => {
  const [language, setLanguage] = useState<'en' | 'kn'>('en');
  const [showMonthView, setShowMonthView] = useState(false);
  
  const today = useMemo(() => new Date(), []);
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());
  
  // Generate dates for current month
  const monthDates = useMemo(() => {
    const dates: Date[] = [];
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    for (let d = 1; d <= daysInMonth; d++) {
      dates.push(new Date(viewYear, viewMonth, d));
    }
    return dates;
  }, [viewMonth, viewYear]);

  // Find today's index in current month
  const todayIndex = useMemo(() => {
    if (viewMonth === today.getMonth() && viewYear === today.getFullYear()) {
      return today.getDate() - 1;
    }
    return 0;
  }, [today, viewMonth, viewYear]);

  const [selectedIndex, setSelectedIndex] = useState(todayIndex);
  const selectedDate = monthDates[selectedIndex] || today;
  const selectedPanchanga = useMemo(() => getPanchangaForDate(selectedDate), [selectedDate]);

  // Reset selected index when month changes
  useEffect(() => {
    if (viewMonth === today.getMonth() && viewYear === today.getFullYear()) {
      setSelectedIndex(today.getDate() - 1);
    } else {
      setSelectedIndex(0);
    }
  }, [viewMonth, viewYear, today]);

  const isToday = useCallback((date: Date) => {
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  }, [today]);

  const goToPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  const goToToday = () => {
    setViewMonth(today.getMonth());
    setViewYear(today.getFullYear());
    setSelectedIndex(today.getDate() - 1);
  };

  // Calendar grid for month view modal
  const calendarDays = useMemo(() => {
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
    const days: (number | null)[] = [];
    
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      days.push(d);
    }
    return days;
  }, [viewMonth, viewYear]);

  const isTodayDay = (day: number) => {
    return (
      day === today.getDate() &&
      viewMonth === today.getMonth() &&
      viewYear === today.getFullYear()
    );
  };

  const isSelectedDay = (day: number) => {
    return day === selectedIndex + 1;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFCF5" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>
            {language === 'kn' ? 'ಪಂಚಾಂಗ' : 'Panchanga'}
          </Text>
          <View style={styles.goldenAccent} />
        </View>
        
        <View style={styles.headerRight}>
          <View style={styles.languageToggle}>
            <Pressable 
              style={[styles.langOption, language === 'en' && styles.langOptionActive]}
              onPress={() => setLanguage('en')}
            >
              <Text style={[styles.langText, language === 'en' && styles.langTextActive]}>EN</Text>
            </Pressable>
            <Pressable 
              style={[styles.langOption, language === 'kn' && styles.langOptionActive]}
              onPress={() => setLanguage('kn')}
            >
              <Text style={[styles.langText, language === 'kn' && styles.langTextActive]}>ಕ</Text>
            </Pressable>
          </View>
          <Image source={SodeLogo} style={styles.logo} resizeMode="contain" />
        </View>
      </View>

      {/* Month Navigation */}
      <View style={styles.monthNav}>
        <Pressable onPress={goToPrevMonth} style={styles.monthNavBtn}>
          <Icon name="chevron-left" size={26} color="#8B7355" />
        </Pressable>
        
        <Pressable onPress={() => setShowMonthView(true)} style={styles.monthTitleBtn}>
          <Text style={styles.monthTitle}>
            {language === 'kn' ? MONTHS_KN[viewMonth] : MONTHS_EN[viewMonth]} {viewYear}
          </Text>
          <Icon name="chevron-down" size={18} color="#8B7355" />
        </Pressable>
        
        <Pressable onPress={goToNextMonth} style={styles.monthNavBtn}>
          <Icon name="chevron-right" size={26} color="#8B7355" />
        </Pressable>
        
        <Pressable onPress={() => setShowMonthView(true)} style={styles.todayBtn}>
          <Icon name="calendar-today" size={18} color="#D4AF37" />
        </Pressable>
      </View>

      {/* Main Content */}
      <ScrollView 
        style={styles.mainContent} 
        showsVerticalScrollIndicator={true}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Sunrise/Sunset & Samvatsara */}
        <View style={styles.infoRow}>
          <View style={styles.sunInfo}>
            <Icon name="weather-sunny" size={18} color="#D4AF37" />
            <Text style={styles.sunTime}>{selectedPanchanga.sunriseTime}</Text>
          </View>
          <Text style={styles.samvatsara}>{selectedPanchanga.samvatsara}</Text>
          <View style={styles.sunInfo}>
            <Icon name="moon-waning-crescent" size={18} color="#8B7355" />
            <Text style={styles.sunTime}>{selectedPanchanga.sunsetTime}</Text>
          </View>
        </View>

        {/* Panchanga Table */}
        <View style={styles.panchangaTable}>
          <View style={styles.tableRow}>
            <TableCell 
              label={language === 'kn' ? 'ಆಯನ' : 'Ayana'} 
              value={selectedPanchanga.ayana} 
              isLeft 
            />
            <TableCell 
              label={language === 'kn' ? 'ಋತು' : 'Rutu'} 
              value={selectedPanchanga.rutu} 
            />
          </View>
          <View style={styles.tableRow}>
            <TableCell 
              label={language === 'kn' ? 'ಮಾಸ' : 'Masa'} 
              value={selectedPanchanga.masa} 
              isLeft 
            />
            <TableCell 
              label={language === 'kn' ? 'ಪಕ್ಷ' : 'Paksha'} 
              value={selectedPanchanga.paksha} 
            />
          </View>
          <View style={styles.tableRow}>
            <TableCell 
              label={language === 'kn' ? 'ತಿಥಿ' : 'Tithi'} 
              value={selectedPanchanga.tithi} 
              isLeft 
            />
            <TableCell 
              label={language === 'kn' ? 'ವಾಸರ' : 'Vasar'} 
              value={selectedPanchanga.vasar} 
            />
          </View>
          <View style={styles.tableRow}>
            <TableCell 
              label={language === 'kn' ? 'ನಕ್ಷತ್ರ' : 'Nakshatra'} 
              value={selectedPanchanga.nakshatra} 
              isLeft 
            />
            <TableCell 
              label={language === 'kn' ? 'ಯೋಗ' : 'Yoga'} 
              value={selectedPanchanga.yoga} 
            />
          </View>
          <View style={styles.tableRow}>
            <TableCell 
              label={language === 'kn' ? 'ಕರಣ' : 'Karana'} 
              value={selectedPanchanga.karana} 
              isLeft 
            />
            <TableCell 
              label={language === 'kn' ? 'ಮಾಸ ನಿಯಮಕ' : 'Masa Niyamaka'} 
              value="ಶ್ರೀಕಮಲಾಮಾಧವಃ" 
            />
          </View>
        </View>

        {/* Today's Special */}
        <View style={styles.specialSection}>
          <Text style={styles.specialTitle}>
            {language === 'kn' ? 'ಇಂದಿನ ವಿಶೇಷ' : "Today's Special"}
          </Text>
          <Text style={styles.specialText}>
            {language === 'kn' 
              ? 'ಯಾವುದೇ ವಿಶೇಷ ಘಟನೆ ಇಲ್ಲ' 
              : 'No special events today'}
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Arc Date Carousel */}
      <View style={styles.arcContainer}>
        {/* Arc background - golden curved shelf */}
        <View style={styles.arcShelf} />
        
        {/* Navigation arrows */}
        <Pressable 
          style={[styles.arcNavButton, styles.arcNavLeft]}
          onPress={() => setSelectedIndex(Math.max(0, selectedIndex - 1))}
        >
          <Icon name="chevron-left" size={28} color="#8B7355" />
        </Pressable>
        
        <Pressable 
          style={[styles.arcNavButton, styles.arcNavRight]}
          onPress={() => setSelectedIndex(Math.min(monthDates.length - 1, selectedIndex + 1))}
        >
          <Icon name="chevron-right" size={28} color="#8B7355" />
        </Pressable>
        
        {/* Date items positioned on arc */}
        <View style={styles.arcItemsContainer}>
          {monthDates.map((date, index) => {
            const { x, y, scale, opacity, isVisible } = getArcPosition(index, selectedIndex);
            if (!isVisible) {return null;}
            
            const isTodayDate = isToday(date);
            const isSelectedDate = index === selectedIndex;
            const hasEvent = date.getDate() === 20;
            
            return (
              <Pressable
                key={date.toISOString()}
                onPress={() => setSelectedIndex(index)}
                style={[
                  styles.arcDateItem,
                  {
                    transform: [
                      { translateX: x },
                      { translateY: y },
                      { scale },
                    ],
                    opacity,
                    zIndex: isSelectedDate ? 10 : 5 - Math.abs(index - selectedIndex),
                  },
                  isSelectedDate && styles.arcDateItemSelected,
                  isTodayDate && !isSelectedDate && styles.arcDateItemToday,
                ]}
              >
                <Text style={[
                  styles.arcDateNumber,
                  isSelectedDate && styles.arcDateTextSelected,
                ]}>
                  {date.getDate()}
                </Text>
                {hasEvent && (
                  <View style={[
                    styles.eventDot,
                    isSelectedDate && styles.eventDotSelected,
                  ]} />
                )}
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Month View Modal */}
      <Modal
        visible={showMonthView}
        transparent
        animationType="slide"
        onRequestClose={() => setShowMonthView(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            
            <View style={styles.modalHeader}>
              <Pressable onPress={goToPrevMonth} style={styles.modalNavBtn}>
                <Icon name="chevron-left" size={28} color="#4A3728" />
              </Pressable>
              <View style={styles.modalTitleContainer}>
                <Text style={styles.modalMonthText}>
                  {language === 'kn' ? MONTHS_KN[viewMonth] : MONTHS_EN[viewMonth]}
                </Text>
                <Text style={styles.modalYearText}>{viewYear}</Text>
              </View>
              <Pressable onPress={goToNextMonth} style={styles.modalNavBtn}>
                <Icon name="chevron-right" size={28} color="#4A3728" />
              </Pressable>
            </View>

            <View style={styles.weekdayHeader}>
              {(language === 'kn' ? WEEKDAYS_KN : WEEKDAYS_EN).map((day, idx) => (
                <Text key={`wday-${day}-${idx}`} style={styles.weekdayHeaderText}>{day}</Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {calendarDays.map((day, idx) => (
                <Pressable
                  key={`cday-${viewMonth}-${viewYear}-${idx}`}
                  style={[
                    styles.calendarDay,
                    day !== null && isSelectedDay(day) ? styles.calendarDaySelected : null,
                    day !== null && isTodayDay(day) && !isSelectedDay(day) ? styles.calendarDayToday : null,
                  ]}
                  onPress={() => {
                    if (day !== null) {
                      setSelectedIndex(day - 1);
                      setShowMonthView(false);
                    }
                  }}
                  disabled={day === null}
                >
                  {day !== null && (
                    <Text style={[
                      styles.calendarDayText,
                      isSelectedDay(day) && styles.calendarDayTextSelected,
                      isTodayDay(day) && !isSelectedDay(day) && styles.calendarDayTextToday,
                    ]}>
                      {day}
                    </Text>
                  )}
                </Pressable>
              ))}
            </View>

            <View style={styles.modalActions}>
              <Pressable style={styles.todayActionBtn} onPress={() => {
                goToToday();
                setShowMonthView(false);
              }}>
                <Text style={styles.todayActionText}>
                  {language === 'kn' ? 'ಇಂದು' : 'Today'}
                </Text>
              </Pressable>
              <Pressable style={styles.closeBtn} onPress={() => setShowMonthView(false)}>
                <Text style={styles.closeBtnText}>
                  {language === 'kn' ? 'ಮುಚ್ಚು' : 'Close'}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFCF5',
  },
  
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerLeft: {},
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#4A3728',
  },
  goldenAccent: {
    width: 40,
    height: 3,
    backgroundColor: '#D4AF37',
    borderRadius: 2,
    marginTop: 4,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  languageToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E8',
    borderRadius: 20,
    padding: 3,
    borderWidth: 1.5,
    borderColor: '#D4AF37',
  },
  langOption: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  langOptionActive: {
    backgroundColor: '#D4AF37',
  },
  langText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#8B7355',
  },
  langTextActive: {
    color: '#FFF',
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  
  // Month Nav
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    gap: 8,
  },
  monthNavBtn: {
    padding: 6,
  },
  monthTitleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#FFF9E8',
    borderRadius: 20,
    gap: 4,
    borderWidth: 1,
    borderColor: '#E8D48A',
  },
  monthTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A3728',
  },
  todayBtn: {
    padding: 8,
    backgroundColor: '#FFF9E8',
    borderRadius: 20,
    marginLeft: 8,
  },
  
  // Main Content
  mainContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: '#FFF9E8',
    borderRadius: 12,
    marginBottom: 16,
  },
  sunInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sunTime: {
    fontSize: 14,
    color: '#4A3728',
    fontWeight: '600',
  },
  samvatsara: {
    fontSize: 12,
    color: '#8B7355',
    fontWeight: '500',
    flex: 1,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  
  // Panchanga Table
  panchangaTable: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8D48A',
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E8D48A',
  },
  tableCell: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRightWidth: 1,
    borderRightColor: '#E8D48A',
  },
  tableCellLeft: {
    borderRightWidth: 1,
    borderRightColor: '#E8D48A',
  },
  tableCellLabel: {
    fontSize: 13,
    color: '#D4AF37',
    fontWeight: '600',
    marginBottom: 4,
  },
  tableCellValue: {
    fontSize: 15,
    color: '#4A3728',
    fontWeight: '500',
  },
  
  // Special Section
  specialSection: {
    marginTop: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#FFF9E8',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8D48A',
  },
  specialTitle: {
    fontSize: 15,
    color: '#4A3728',
    fontWeight: '600',
    marginBottom: 6,
  },
  specialText: {
    fontSize: 14,
    color: '#8B7355',
  },
  
  // Arc Container
  arcContainer: {
    height: 160,
    position: 'relative',
    overflow: 'visible',
  },
  arcShelf: {
    position: 'absolute',
    bottom: -80,
    left: -50,
    right: -50,
    height: 200,
    backgroundColor: '#E8D48A',
    borderTopLeftRadius: 1000,
    borderTopRightRadius: 1000,
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 10,
  },
  arcNavButton: {
    position: 'absolute',
    top: 45,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF9E8',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  arcNavLeft: {
    left: 20,
  },
  arcNavRight: {
    right: 20,
  },
  arcItemsContainer: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arcDateItem: {
    position: 'absolute',
    width: DATE_ITEM_SIZE,
    height: DATE_ITEM_SIZE,
    borderRadius: DATE_ITEM_SIZE / 2,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 1.5,
    borderColor: '#E8D48A',
  },
  arcDateItemSelected: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
    shadowOpacity: 0.2,
    elevation: 4,
  },
  arcDateItemToday: {
    borderWidth: 3,
    borderColor: '#D4AF37',
    backgroundColor: '#FFF9E8',
  },
  arcDateNumber: {
    fontSize: 16,
    color: '#4A3728',
    fontWeight: '600',
  },
  arcDateTextSelected: {
    color: '#FFFFFF',
  },
  eventDot: {
    position: 'absolute',
    bottom: 4,
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#C97B2A',
  },
  eventDotSelected: {
    backgroundColor: '#FFFFFF',
  },
  
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFCF5',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingBottom: 30,
    paddingTop: 12,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E8D48A',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  modalNavBtn: {
    padding: 8,
  },
  modalTitleContainer: {
    alignItems: 'center',
  },
  modalMonthText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4A3728',
  },
  modalYearText: {
    fontSize: 13,
    color: '#8B7355',
  },
  weekdayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  weekdayHeaderText: {
    fontSize: 13,
    color: '#8B7355',
    fontWeight: '600',
    width: 40,
    textAlign: 'center',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  calendarDay: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  calendarDaySelected: {
    backgroundColor: '#D4AF37',
  },
  calendarDayToday: {
    backgroundColor: '#FFF9E8',
    borderWidth: 1.5,
    borderColor: '#D4AF37',
  },
  calendarDayText: {
    fontSize: 15,
    color: '#4A3728',
    fontWeight: '500',
  },
  calendarDayTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  calendarDayTextToday: {
    color: '#D4AF37',
    fontWeight: '700',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  todayActionBtn: {
    flex: 1,
    backgroundColor: '#FFF9E8',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D4AF37',
  },
  todayActionText: {
    fontSize: 15,
    color: '#D4AF37',
    fontWeight: '600',
  },
  closeBtn: {
    flex: 1,
    backgroundColor: '#D4AF37',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeBtnText: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default Panchanga;
