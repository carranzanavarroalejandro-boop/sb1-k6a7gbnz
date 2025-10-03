import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { TrendingUp, Award, Leaf, Droplets, Zap } from 'lucide-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withDelay } from 'react-native-reanimated';
import { useEffect } from 'react';

const StatCard = ({ icon: Icon, title, value, unit, color, delay = 0 }) => {
  const scaleValue = useSharedValue(0);
  
  useEffect(() => {
    scaleValue.value = withDelay(delay, withSpring(1));
  }, []);
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleValue.value }],
  }));
  
  return (
    <Animated.View style={[styles.statCard, animatedStyle]}>
      <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
        <Icon size={24} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statUnit}>{unit}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </Animated.View>
  );
};

const AchievementBadge = ({ title, description, earned = false, delay = 0 }) => {
  const scaleValue = useSharedValue(0);
  
  useEffect(() => {
    scaleValue.value = withDelay(delay, withSpring(1));
  }, []);
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleValue.value }],
  }));
  
  return (
    <Animated.View style={[
      styles.achievementBadge,
      earned ? styles.achievementEarned : styles.achievementLocked,
      animatedStyle
    ]}>
      <Award 
        size={20} 
        color={earned ? '#F59E0B' : '#9CA3AF'} 
      />
      <View style={styles.achievementText}>
        <Text style={[
          styles.achievementTitle,
          { color: earned ? '#1F2937' : '#9CA3AF' }
        ]}>
          {title}
        </Text>
        <Text style={[
          styles.achievementDesc,
          { color: earned ? '#6B7280' : '#9CA3AF' }
        ]}>
          {description}
        </Text>
      </View>
    </Animated.View>
  );
};

export default function StatsScreen() {
  // Simulated user data
  const stats = {
    totalPoints: 1247,
    itemsRecycled: 89,
    co2Saved: 15.6,
    waterSaved: 234,
    energySaved: 45.8,
    streak: 12
  };

  const achievements = [
    { title: 'Primer Escáner', description: 'Escanea tu primer objeto', earned: true },
    { title: 'Eco Warrior', description: 'Recicla 50 objetos', earned: true },
    { title: 'Streak Master', description: '7 días consecutivos', earned: true },
    { title: 'Punto Verde', description: 'Alcanza 1000 puntos', earned: true },
    { title: 'Amigo del Mar', description: 'Recicla 100 plásticos', earned: false },
    { title: 'Guardian Verde', description: 'Recicla 200 objetos', earned: false }
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mis Estadísticas 📊</Text>
        <View style={styles.pointsContainer}>
          <Text style={styles.totalPoints}>{stats.totalPoints}</Text>
          <Text style={styles.pointsLabel}>Puntos Ecológicos</Text>
        </View>
      </View>

      <View style={styles.statsGrid}>
        <StatCard
          icon={TrendingUp}
          title="Objetos Reciclados"
          value={stats.itemsRecycled}
          unit="objetos"
          color="#10B981"
          delay={100}
        />
        <StatCard
          icon={Leaf}
          title="CO₂ Ahorrado"
          value={stats.co2Saved}
          unit="kg"
          color="#059669"
          delay={200}
        />
        <StatCard
          icon={Droplets}
          title="Agua Ahorrada"
          value={stats.waterSaved}
          unit="litros"
          color="#0EA5E9"
          delay={300}
        />
        <StatCard
          icon={Zap}
          title="Energía Ahorrada"
          value={stats.energySaved}
          unit="kWh"
          color="#F59E0B"
          delay={400}
        />
      </View>

      <View style={styles.impactSection}>
        <Text style={styles.sectionTitle}>Tu Impacto Ambiental 🌍</Text>
        <View style={styles.impactCard}>
          <View style={styles.impactItem}>
            <Text style={styles.impactNumber}>🌱 {stats.co2Saved} kg CO₂</Text>
            <Text style={styles.impactText}>Equivale a plantar {Math.round(stats.co2Saved * 0.8)} árboles</Text>
          </View>
          <View style={styles.impactItem}>
            <Text style={styles.impactNumber}>💧 {stats.waterSaved} litros</Text>
            <Text style={styles.impactText}>Suficiente para {Math.round(stats.waterSaved / 10)} duchas</Text>
          </View>
          <View style={styles.impactItem}>
            <Text style={styles.impactNumber}>⚡ {stats.energySaved} kWh</Text>
            <Text style={styles.impactText}>Ilumina tu casa por {Math.round(stats.energySaved / 3)} días</Text>
          </View>
        </View>
      </View>

      <View style={styles.achievementsSection}>
        <Text style={styles.sectionTitle}>Logros Desbloqueados 🏆</Text>
        <View style={styles.achievementsList}>
          {achievements.map((achievement, index) => (
            <AchievementBadge
              key={index}
              title={achievement.title}
              description={achievement.description}
              earned={achievement.earned}
              delay={500 + (index * 100)}
            />
          ))}
        </View>
      </View>

      <View style={styles.streakSection}>
        <Text style={styles.sectionTitle}>Racha Actual 🔥</Text>
        <View style={styles.streakCard}>
          <Text style={styles.streakNumber}>{stats.streak}</Text>
          <Text style={styles.streakText}>días consecutivos reciclando</Text>
          <Text style={styles.streakMotivation}>¡Sigue así para mantener tu racha!</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FDF4',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#065F46',
    marginBottom: 20,
  },
  pointsContainer: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 30,
    paddingVertical: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  totalPoints: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#10B981',
  },
  pointsLabel: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 5,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 20,
    gap: 15,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    width: '47%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  statUnit: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 5,
  },
  statTitle: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 15,
  },
  impactSection: {
    padding: 20,
  },
  impactCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
  },
  impactItem: {
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  impactNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#059669',
    marginBottom: 5,
  },
  impactText: {
    fontSize: 14,
    color: '#6B7280',
  },
  achievementsSection: {
    padding: 20,
  },
  achievementsList: {
    gap: 10,
  },
  achievementBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    gap: 12,
  },
  achievementEarned: {
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  achievementLocked: {
    opacity: 0.6,
  },
  achievementText: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  achievementDesc: {
    fontSize: 14,
  },
  streakSection: {
    padding: 20,
    paddingBottom: 40,
  },
  streakCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
  },
  streakNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#EF4444',
  },
  streakText: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 10,
  },
  streakMotivation: {
    fontSize: 14,
    color: '#059669',
    fontWeight: '500',
    textAlign: 'center',
  },
});