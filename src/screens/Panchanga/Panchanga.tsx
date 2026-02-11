import React, { useCallback, useMemo, useState, useEffect, useRef } from 'react';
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
  FlatList,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

import { getPanchangaForDate } from '@/data/mockData';

const SodeLogo = require('../../../assets/logo.png');
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const DATE_ITEM_WIDTH = 56;
const ITEM_SPACING = 8;

const WEEKDAYS_FULL_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEKDAYS_FULL_KN = ['ಭಾನು', 'ಸೋಮ', 'ಮಂಗಳ', 'ಬುಧ', 'ಗುರು', 'ಶುಕ್ರ', 'ಶನಿ'];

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
  const navigation = useNavigation<any>();
  const [language, setLanguage] = useState<'en' | 'kn'>('en');
  const [showMonthView, setShowMonthView] = useState(false);
  
  const openDrawer = () => {
    navigation.openDrawer();
  };
  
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

  // Ref for the date carousel FlatList
  const dateListRef = useRef<FlatList>(null);

  // Reset to current date when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      // Reset to today when page is focused
      const currentDate = new Date();
      setViewMonth(currentDate.getMonth());
      setViewYear(currentDate.getFullYear());
      setSelectedIndex(currentDate.getDate() - 1);
    }, [])
  );

  // Reset selected index when month changes
  useEffect(() => {
    if (viewMonth === today.getMonth() && viewYear === today.getFullYear()) {
      setSelectedIndex(today.getDate() - 1);
    } else {
      setSelectedIndex(0);
    }
  }, [viewMonth, viewYear, today]);

  // Scroll to selected index when it changes
  useEffect(() => {
    if (dateListRef.current && monthDates.length > 0) {
      const offset = selectedIndex * (DATE_ITEM_WIDTH + ITEM_SPACING);
      dateListRef.current.scrollToOffset({ offset, animated: true });
    }
  }, [selectedIndex, monthDates.length]);

  // Handle scroll end to snap to nearest date
  const handleScrollEnd = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const newIndex = Math.round(offsetX / (DATE_ITEM_WIDTH + ITEM_SPACING));
    const clampedIndex = Math.max(0, Math.min(monthDates.length - 1, newIndex));
    if (clampedIndex !== selectedIndex) {
      setSelectedIndex(clampedIndex);
    }
  }, [selectedIndex, monthDates.length]);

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
        <Pressable onPress={openDrawer} style={styles.menuButton}>
          <Icon name="menu" size={24} color="#4A3728" />
        </Pressable>
        
        <Text style={styles.headerTitle}>
          {language === 'kn' ? 'ಪಂಚಾಂಗ' : 'Panchanga'}
        </Text>
        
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

      {/* Bottom Date Carousel Spinner */}
      <View style={styles.carouselContainer}>
        {/* Left navigation arrow */}
        <Pressable 
          onPress={() => setSelectedIndex(prev => Math.max(0, prev - 1))}
          style={[styles.carouselNavBtn, styles.carouselNavLeft]}
          disabled={selectedIndex === 0}
        >
          <Icon name="chevron-left" size={24} color={selectedIndex === 0 ? '#D4C4B0' : '#4A3728'} />
        </Pressable>

        {/* Date carousel wheel */}
        <View style={styles.carouselWrapper}>
          <FlatList
            ref={dateListRef}
            data={monthDates}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={DATE_ITEM_WIDTH + ITEM_SPACING}
            decelerationRate="fast"
            contentContainerStyle={styles.carouselContent}
            onMomentumScrollEnd={handleScrollEnd}
            getItemLayout={(_, index) => ({
              length: DATE_ITEM_WIDTH + ITEM_SPACING,
              offset: (DATE_ITEM_WIDTH + ITEM_SPACING) * index,
              index,
            })}
            keyExtractor={(item) => item.toISOString()}
            renderItem={({ item: date, index }) => {
              const isTodayDate = isToday(date);
              const isSelectedDate = index === selectedIndex;
              const distance = Math.abs(index - selectedIndex);
              const hasEvent = date.getDate() === 20;
              
              // Calculate scale and opacity based on distance from center
              const scale = isSelectedDate ? 1.15 : Math.max(0.75, 1 - distance * 0.1);
              const opacity = isSelectedDate ? 1 : Math.max(0.4, 1 - distance * 0.2);
              
              return (
                <Pressable
                  onPress={() => setSelectedIndex(index)}
                  style={[
                    styles.dateItem,
                    {
                      transform: [{ scale }],
                      opacity,
                    },
                    isSelectedDate && styles.dateItemSelected,
                    isTodayDate && !isSelectedDate && styles.dateItemToday,
                  ]}
                >
                  <Text style={[
                    styles.dateDayName,
                    isSelectedDate && styles.dateTextSelected,
                  ]}>
                    {language === 'kn' 
                      ? WEEKDAYS_FULL_KN[date.getDay()]?.slice(0, 2) 
                      : WEEKDAYS_FULL_EN[date.getDay()]}
                  </Text>
                  <Text style={[
                    styles.dateNumber,
                    isSelectedDate && styles.dateTextSelected,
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
            }}
          />
        </View>

        {/* Right navigation arrow */}
        <Pressable 
          onPress={() => setSelectedIndex(prev => Math.min(monthDates.length - 1, prev + 1))}
          style={[styles.carouselNavBtn, styles.carouselNavRight]}
          disabled={selectedIndex === monthDates.length - 1}
        >
          <Icon name="chevron-right" size={24} color={selectedIndex === monthDates.length - 1 ? '#D4C4B0' : '#4A3728'} />
        </Pressable>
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
    backgroundColor: '#FFFCF5',
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D3',
  },
  menuButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#4A3728',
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
  
  // Date Carousel Spinner
  carouselContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E8',
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderTopWidth: 1,
    borderTopColor: '#E8D48A',
  },
  carouselNavBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E8D48A',
  },
  carouselNavLeft: {
    marginRight: 4,
  },
  carouselNavRight: {
    marginLeft: 4,
  },
  carouselWrapper: {
    flex: 1,
    height: 80,
    justifyContent: 'center',
  },
  carouselContent: {
    paddingHorizontal: (SCREEN_WIDTH - DATE_ITEM_WIDTH - 100) / 2,
    alignItems: 'center',
  },
  dateItem: {
    width: DATE_ITEM_WIDTH,
    height: 68,
    marginHorizontal: ITEM_SPACING / 2,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4A3728',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E8D48A',
  },
  dateItemSelected: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
    shadowOpacity: 0.15,
    elevation: 4,
  },
  dateItemToday: {
    borderWidth: 2,
    borderColor: '#D4AF37',
    backgroundColor: '#FFF9E8',
  },
  dateDayName: {
    fontSize: 11,
    color: '#8B7355',
    fontWeight: '500',
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  dateNumber: {
    fontSize: 18,
    color: '#4A3728',
    fontWeight: '700',
  },
  dateTextSelected: {
    color: '#FFFFFF',
  },
  eventDot: {
    position: 'absolute',
    bottom: 6,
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
