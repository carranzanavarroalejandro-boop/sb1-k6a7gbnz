import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { User, Award, Settings, Bell, Share2, CircleHelp as HelpCircle, LogOut, CreditCard as Edit3 } from 'lucide-react-native';

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  
  // Simulated user data
  const user = {
    name: 'Ana García',
    email: 'ana.garcia@email.com',
    joinDate: 'Marzo 2024',
    level: 'Eco Warrior',
    totalPoints: 1247,
    rank: 'Top 15%',
    avatar: '🌱'
  };

  const achievements = [
    { name: 'Primer Escáner', icon: '🎯', earned: true },
    { name: 'Eco Warrior', icon: '⚔️', earned: true },
    { name: 'Streak Master', icon: '🔥', earned: true },
    { name: 'Punto Verde', icon: '💎', earned: true },
  ];

  const MenuSection = ({ title, children }) => (
    <View style={styles.menuSection}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );

  const MenuItem = ({ icon: Icon, title, subtitle, onPress, rightElement }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuItemLeft}>
        <View style={styles.menuIcon}>
          <Icon size={20} color="#059669" />
        </View>
        <View style={styles.menuText}>
          <Text style={styles.menuTitle}>{title}</Text>
          {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {rightElement}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Mi Perfil 👤</Text>
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatar}>{user.avatar}</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          <View style={styles.userLevel}>
            <Award size={16} color="#F59E0B" />
            <Text style={styles.levelText}>{user.level}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.editButton}>
          <Edit3 size={16} color="#6B7280" />
        </TouchableOpacity>
      </View>

      {/* Stats Summary */}
      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{user.totalPoints}</Text>
          <Text style={styles.statLabel}>Puntos</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{user.rank}</Text>
          <Text style={styles.statLabel}>Ranking</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{user.joinDate}</Text>
          <Text style={styles.statLabel}>Miembro desde</Text>
        </View>
      </View>

      {/* Recent Achievements */}
      <View style={styles.achievementsCard}>
        <Text style={styles.achievementsTitle}>Logros Recientes 🏆</Text>
        <View style={styles.achievementsList}>
          {achievements.map((achievement, index) => (
            <View key={index} style={styles.achievementItem}>
              <Text style={styles.achievementIcon}>{achievement.icon}</Text>
              <Text style={styles.achievementName}>{achievement.name}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Menu Sections */}
      <MenuSection title="Configuración">
        <MenuItem
          icon={Bell}
          title="Notificaciones"
          subtitle="Recibe recordatorios para reciclar"
          rightElement={
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#E5E7EB', true: '#10B981' }}
              thumbColor={notificationsEnabled ? '#FFFFFF' : '#FFFFFF'}
            />
          }
        />
        <MenuItem
          icon={Settings}
          title="Preferencias"
          subtitle="Personaliza tu experiencia"
          onPress={() => {}}
        />
      </MenuSection>

      <MenuSection title="Comunidad">
        <MenuItem
          icon={Share2}
          title="Compartir App"
          subtitle="Invita amigos a unirse"
          onPress={() => {}}
        />
        <MenuItem
          icon={Award}
          title="Tabla de Líderes"
          subtitle="Ve tu posición global"
          onPress={() => {}}
        />
      </MenuSection>

      <MenuSection title="Soporte">
        <MenuItem
          icon={HelpCircle}
          title="Ayuda y FAQ"
          subtitle="Encuentra respuestas"
          onPress={() => {}}
        />
        <MenuItem
          icon={User}
          title="Contactar Soporte"
          subtitle="Envíanos tus comentarios"
          onPress={() => {}}
        />
      </MenuSection>

      <MenuSection title="Cuenta">
        <MenuItem
          icon={LogOut}
          title="Cerrar Sesión"
          onPress={() => {}}
        />
      </MenuSection>

      <View style={styles.footer}>
        <Text style={styles.footerText}>EcoScan v1.0.0</Text>
        <Text style={styles.footerSubtext}>
          Desarrollado con 💚 para un planeta más verde
        </Text>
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
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    backgroundColor: '#ECFDF5',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  avatar: {
    fontSize: 30,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  userLevel: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    gap: 4,
  },
  levelText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#92400E',
  },
  editButton: {
    padding: 8,
  },
  statsCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10B981',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#E5E7EB',
  },
  achievementsCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 15,
    padding: 20,
  },
  achievementsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 15,
  },
  achievementsList: {
    flexDirection: 'row',
    gap: 15,
  },
  achievementItem: {
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    flex: 1,
  },
  achievementIcon: {
    fontSize: 20,
    marginBottom: 5,
  },
  achievementName: {
    fontSize: 10,
    color: '#6B7280',
    textAlign: 'center',
    fontWeight: '500',
  },
  menuSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 10,
  },
  menuItem: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    marginBottom: 1,
    borderRadius: 12,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 36,
    height: 36,
    backgroundColor: '#ECFDF5',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  footer: {
    alignItems: 'center',
    padding: 30,
  },
  footerText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 5,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});