import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, ImageBackground, StyleSheet } from 'react-native';
import { Gift, Star, CreditCard, Zap, Crown, Smartphone, TrendingUp, Trophy, X } from 'lucide-react-native';

interface DailyRewardsWheelProps {
  isOpen: boolean;
  currentUser?: any;
  onClose: () => void;
  onPlayGame?: () => void;
  onShowUpgradeAccount?: () => void;
  onPlayNow?: () => void;
}

export default function DailyRewardsWheel({
  isOpen,
  currentUser,
  onClose,
  onPlayGame,
  onShowUpgradeAccount,
  onPlayNow,
}: DailyRewardsWheelProps) {
  if (!isOpen) return null;

  const [currentDay, setCurrentDay] = useState(Math.floor(Math.random() * 7) + 1);
  const [canPlay, setCanPlay] = useState(true);
  const [lastPlayDate, setLastPlayDate] = useState<string | null>(null);

  useEffect(() => {
    const today = new Date().toDateString();
    setCanPlay(lastPlayDate !== today);
  }, [lastPlayDate]);

  const getDayStatus = (day: number) => {
    if (day <= currentDay) return 'completed';
    if (day === currentDay + 1) return 'current';
    return 'locked';
  };

  const getDayIcon = (day: number) => {
    const status = getDayStatus(day);
    if (status === 'completed') return '✓';
    if (day === 7) return '🎁';
    return day.toString();
  };

  const getDayColor = (day: number) => {
    const status = getDayStatus(day);
    switch (status) {
      case 'completed': return styles.completedDay;
      case 'current': return styles.currentDay;
      case 'locked': return styles.lockedDay;
      default: return styles.lockedDay;
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/daily-rewards-bg-img.png')}
      style={styles.container}
      imageStyle={{ borderRadius: 20 }}
    >
      {/* Close Button */}
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <X color="white" size={24} />
      </TouchableOpacity>

      <View style={styles.header}>
        {currentDay !== 7 && (
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Récompense quotidienne</Text>
            <Text style={styles.subtitle}>vous avez reçu</Text>
            <View style={styles.pointsContainer}>
              <Text style={styles.pointsText}>+ {currentUser?.dailyCheckinPoints || 0}</Text>
              <View style={styles.coinContainer}>
                <Image source={require('../../assets/Image+Background.png')} style={{ width: 20, height: 20 }} />
              </View>
            </View>
          </View>
        )}

        {currentDay === 7 && (
          <TouchableOpacity style={{ flex: 1 }} onPress={onPlayNow}>
            <Text style={styles.title}>Bravo!</Text>
            <Text style={styles.subtitle}>Récompense pour votre série de 7 jours</Text>
            <View style={styles.pointsContainer}>
              <Text style={styles.pointsText}>2000</Text>
              <View style={styles.coinContainer}>
                <Image source={require('../../assets/Image+Background.png')} style={{ width: 20, height: 20 }} />
              </View>
            </View>
            <View style={styles.spinButton}>
              <Text style={{ fontWeight: '600' }}>Tournez la roue</Text>
            </View>
          </TouchableOpacity>
        )}

        {/* Wheel */}
        <View style={styles.wheelContainer}>
          <Image source={require('../../assets/Image+Background.png')} style={{ width: 128, height: 128 }} />
          <View style={styles.pointer} />
          <View style={styles.giftBox}>
            <Gift color="white" size={24} />
          </View>
        </View>
      </View>

      {/* 7-Day Progress */}
      {currentDay !== 7 && (
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            Plus que <Text style={{ fontWeight: 'bold', color: '#FACC15' }}>{7 - currentDay} jours</Text> pour accéder au GRAND PRIX
          </Text>
          <View style={styles.chain}>
            {[1, 2, 3, 4, 5, 6, 7].map((day, idx) => (
              <React.Fragment key={day}>
                <View style={[styles.dayCircle, getDayColor(day)]}>
                  <Text style={styles.dayText}>{getDayIcon(day)}</Text>
                </View>
                {idx < 6 && <View style={[styles.chainLine, day <= currentDay ? { backgroundColor: '#FACC15' } : { backgroundColor: '#4B5563' }]} />}
              </React.Fragment>
            ))}
          </View>
          <View style={styles.grandPrize}>
            <Trophy color="#1F2937" size={16} />
            <Text style={styles.grandPrizeText}>GRAND PRIX: jusqu'à 2000 pts</Text>
          </View>
        </View>
      )}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 16,
    borderRadius: 20,
    padding: 16,
    overflow: 'hidden',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 50,
  },
  header: { zIndex: 10 },
  title: { color: 'white', fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  subtitle: { color: 'white', fontSize: 16, marginBottom: 8 },
  pointsContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  pointsText: { color: 'white', fontSize: 28, fontWeight: 'bold', marginRight: 8 },
  coinContainer: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#FACC15', justifyContent: 'center', alignItems: 'center' },
  spinButton: { backgroundColor: 'white', padding: 8, borderRadius: 16, alignItems: 'center', marginTop: 8 },
  wheelContainer: { alignItems: 'center', marginTop: 16 },
  pointer: {
    position: 'absolute',
    top: -6,
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderBottomWidth: 12,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'white',
  },
  giftBox: {
    position: 'absolute',
    bottom: -8,
    right: -8,
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: '12deg' }],
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  progressContainer: { backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 12, padding: 16, marginTop: 16 },
  progressText: { color: 'white', fontSize: 14, marginBottom: 8 },
  chain: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dayCircle: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  dayText: { color: 'white', fontWeight: 'bold' },
  completedDay: { backgroundColor: '#FACC15' },
  currentDay: { backgroundColor: 'white', borderWidth: 2, borderColor: '#FACC15' },
  lockedDay: { backgroundColor: '#4B5563' },
  chainLine: { flex: 1, height: 4, marginHorizontal: 4 },
  grandPrize: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 8, paddingVertical: 4, paddingHorizontal: 8, borderRadius: 16, backgroundColor: '#FACC15' },
  grandPrizeText: { fontSize: 12, fontWeight: 'bold', color: '#1F2937', marginLeft: 4 },
});
