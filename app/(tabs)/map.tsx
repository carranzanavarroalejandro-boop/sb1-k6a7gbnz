import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { MapPin, Navigation, Clock, Phone, ExternalLink } from 'lucide-react-native';

// Simulated recycling points data
const recyclingPoints = [
  {
    id: 1,
    name: 'Centro Comercial Andino',
    address: 'Carrera 11 #82-71, Bogotá',
    distance: '0.8 km',
    hours: '8:00 AM - 10:00 PM',
    phone: '+57 1 555-0123',
    types: ['Plástico', 'Vidrio', 'Papel', 'Metal'],
    featured: true
  },
  {
    id: 2,
    name: 'Plaza de Mercado Paloquemao',
    address: 'Calle 19 #25-04, Bogotá',
    distance: '1.2 km',
    hours: '6:00 AM - 4:00 PM',
    phone: '+57 1 555-0124',
    types: ['Orgánico', 'Papel'],
    featured: false
  },
  {
    id: 3,
    name: 'Universidad Nacional',
    address: 'Carrera 30 #45-03, Bogotá',
    distance: '1.5 km',
    hours: '7:00 AM - 6:00 PM',
    phone: '+57 1 555-0125',
    types: ['Plástico', 'Papel', 'Electrónicos'],
    featured: true
  },
  {
    id: 4,
    name: 'Parque Simón Bolívar',
    address: 'Calle 63 #47-06, Bogotá',
    distance: '2.1 km',
    hours: '5:00 AM - 8:00 PM',
    phone: '+57 1 555-0126',
    types: ['Vidrio', 'Metal'],
    featured: false
  },
  {
    id: 5,
    name: 'Centro Histórico La Candelaria',
    address: 'Carrera 8 #9-83, Bogotá',
    distance: '2.8 km',
    hours: '9:00 AM - 5:00 PM',
    phone: '+57 1 555-0127',
    types: ['Plástico', 'Vidrio', 'Papel'],
    featured: false
  }
];

const typeColors = {
  'Plástico': '#3B82F6',
  'Vidrio': '#10B981',
  'Papel': '#6B7280',
  'Metal': '#F59E0B',
  'Orgánico': '#92400E',
  'Electrónicos': '#8B5CF6'
};

const RecyclingPointCard = ({ point }) => {
  return (
    <View style={[styles.pointCard, point.featured && styles.featuredCard]}>
      {point.featured && (
        <View style={styles.featuredBadge}>
          <Text style={styles.featuredText}>Recomendado</Text>
        </View>
      )}
      
      <View style={styles.cardHeader}>
        <Text style={styles.pointName}>{point.name}</Text>
        <View style={styles.distanceContainer}>
          <Navigation size={16} color="#6B7280" />
          <Text style={styles.distance}>{point.distance}</Text>
        </View>
      </View>
      
      <View style={styles.addressContainer}>
        <MapPin size={16} color="#6B7280" />
        <Text style={styles.address}>{point.address}</Text>
      </View>
      
      <View style={styles.infoContainer}>
        <View style={styles.infoItem}>
          <Clock size={16} color="#6B7280" />
          <Text style={styles.infoText}>{point.hours}</Text>
        </View>
        <View style={styles.infoItem}>
          <Phone size={16} color="#6B7280" />
          <Text style={styles.infoText}>{point.phone}</Text>
        </View>
      </View>
      
      <View style={styles.typesContainer}>
        <Text style={styles.typesLabel}>Acepta:</Text>
        <View style={styles.typesList}>
          {point.types.map((type, index) => (
            <View 
              key={index}
              style={[styles.typeTag, { backgroundColor: typeColors[type] + '20' }]}
            >
              <View 
                style={[styles.typeIndicator, { backgroundColor: typeColors[type] }]}
              />
              <Text style={[styles.typeText, { color: typeColors[type] }]}>
                {type}
              </Text>
            </View>
          ))}
        </View>
      </View>
      
      <View style={styles.cardActions}>
        <TouchableOpacity style={styles.directionButton}>
          <Navigation size={18} color="#10B981" />
          <Text style={styles.actionButtonText}>Cómo llegar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.infoButton}>
          <ExternalLink size={18} color="#6B7280" />
          <Text style={styles.infoButtonText}>Más info</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default function MapScreen() {
  const [selectedFilter, setSelectedFilter] = useState('Todos');
  
  const filters = ['Todos', 'Plástico', 'Vidrio', 'Papel', 'Metal', 'Orgánico'];
  
  const filteredPoints = selectedFilter === 'Todos' 
    ? recyclingPoints 
    : recyclingPoints.filter(point => point.types.includes(selectedFilter));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Puntos de Reciclaje 📍</Text>
        <Text style={styles.subtitle}>Encuentra el punto más cercano a ti</Text>
      </View>

      {/* Map placeholder */}
      <View style={styles.mapPlaceholder}>
        <MapPin size={40} color="#10B981" />
        <Text style={styles.mapText}>Mapa Interactivo</Text>
        <Text style={styles.mapSubtext}>
          En la versión completa aquí aparecería un mapa real con todos los puntos de reciclaje
        </Text>
      </View>

      {/* Filters */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filtersContainer}
      >
        {filters.map((filter, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.filterButton,
              selectedFilter === filter && styles.activeFilter
            ]}
            onPress={() => setSelectedFilter(filter)}
          >
            <Text style={[
              styles.filterText,
              selectedFilter === filter && styles.activeFilterText
            ]}>
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Points list */}
      <ScrollView style={styles.pointsList} showsVerticalScrollIndicator={false}>
        <Text style={styles.listTitle}>
          {filteredPoints.length} punto(s) cercano(s)
        </Text>
        
        {filteredPoints.map((point) => (
          <RecyclingPointCard key={point.id} point={point} />
        ))}
        
        <View style={styles.addPointSection}>
          <Text style={styles.addPointTitle}>¿Conoces otro punto de reciclaje?</Text>
          <TouchableOpacity style={styles.addPointButton}>
            <Text style={styles.addPointButtonText}>Agregar Punto</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#059669',
    textAlign: 'center',
  },
  mapPlaceholder: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    height: 200,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  mapText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 10,
  },
  mapSubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  filtersContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  activeFilter: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  pointsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 15,
  },
  pointCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  featuredCard: {
    borderWidth: 2,
    borderColor: '#10B981',
  },
  featuredBadge: {
    position: 'absolute',
    top: -8,
    right: 15,
    backgroundColor: '#10B981',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  featuredText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  pointName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    flex: 1,
    marginRight: 10,
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  distance: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  address: {
    fontSize: 14,
    color: '#6B7280',
    flex: 1,
  },
  infoContainer: {
    gap: 8,
    marginBottom: 15,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#6B7280',
  },
  typesContainer: {
    marginBottom: 15,
  },
  typesLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  typesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  typeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  typeIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  typeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  cardActions: {
    flexDirection: 'row',
    gap: 15,
  },
  directionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    backgroundColor: '#ECFDF5',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    gap: 8,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10B981',
  },
  infoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 8,
  },
  infoButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  addPointSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  addPointTitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 15,
    textAlign: 'center',
  },
  addPointButton: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  addPointButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
});