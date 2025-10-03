import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert, Dimensions } from 'react-native';
import { Camera, Recycle, Award, CircleCheck as CheckCircle } from 'lucide-react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  withSequence,
  withDelay,
  runOnJS
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

// Simulated materials database
const materials = [
  { 
    name: 'Botella de Plástico PET',
    bin: 'Azul - Reciclables',
    points: 15,
    color: '#3B82F6',
    co2Saved: 0.5,
    image: 'https://images.pexels.com/photos/1693095/pexels-photo-1693095.jpeg'
  },
  { 
    name: 'Lata de Aluminio',
    bin: 'Azul - Reciclables', 
    points: 20,
    color: '#3B82F6',
    co2Saved: 0.8,
    image: 'https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg'
  },
  { 
    name: 'Caja de Cartón',
    bin: 'Gris - Papel',
    points: 10,
    color: '#6B7280',
    co2Saved: 0.3,
    image: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg'
  },
  { 
    name: 'Botella de Vidrio',
    bin: 'Verde - Vidrio',
    points: 25,
    color: '#10B981',
    co2Saved: 1.2,
    image: 'https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg'
  }
];

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);
  const [scannedItem, setScannedItem] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  
  const scaleValue = useSharedValue(1);
  const rotateValue = useSharedValue(0);
  const pointsScale = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scaleValue.value },
        { rotate: `${rotateValue.value}deg` }
      ],
    };
  });

  const pointsAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pointsScale.value }],
    };
  });

  const simulateScan = () => {
    setIsScanning(true);
    
    // Animation for scanning
    scaleValue.value = withSequence(
      withSpring(1.1),
      withSpring(0.9),
      withSpring(1)
    );
    
    rotateValue.value = withSequence(
      withSpring(5),
      withSpring(-5),
      withSpring(0)
    );

    // Simulate AI recognition after 2 seconds
    setTimeout(() => {
      const randomMaterial = materials[Math.floor(Math.random() * materials.length)];
      setScannedItem(randomMaterial);
      setIsScanning(false);
      setShowCamera(false);
      
      // Animate points
      pointsScale.value = withSequence(
        withDelay(500, withSpring(1.3)),
        withSpring(1)
      );
    }, 2000);
  };

  const handleStartScan = async () => {
    if (!permission) {
      const result = await requestPermission();
      if (!result.granted) {
        Alert.alert('Permisos de Cámara', 'Necesitamos acceso a la cámara para escanear objetos');
        return;
      }
    }
    
    if (!permission.granted) {
      Alert.alert('Permisos de Cámara', 'Necesitamos acceso a la cámara para escanear objetos');
      return;
    }
    
    setShowCamera(true);
    setScannedItem(null);
  };

  const confirmRecycle = () => {
    // Here you would save to local storage or send to backend
    Alert.alert(
      '¡Excelente! 🌱', 
      `Has ganado ${scannedItem.points} puntos ecológicos y ahorrado ${scannedItem.co2Saved} kg de CO₂`,
      [{ text: 'Continuar', onPress: () => setScannedItem(null) }]
    );
  };

  if (showCamera) {
    return (
      <View style={styles.cameraContainer}>
        <CameraView style={styles.camera} facing="back">
          <View style={styles.cameraOverlay}>
            <Animated.View style={[styles.scanFrame, animatedStyle]}>
              <View style={styles.scanCorners} />
            </Animated.View>
            
            {isScanning && (
              <View style={styles.scanningIndicator}>
                <Text style={styles.scanningText}>Analizando objeto...</Text>
              </View>
            )}
            
            <View style={styles.cameraControls}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setShowCamera(false)}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.scanButton}
                onPress={simulateScan}
                disabled={isScanning}
              >
                <Camera size={30} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        </CameraView>
      </View>
    );
  }

  if (scannedItem) {
    return (
      <View style={styles.resultContainer}>
        <View style={styles.resultCard}>
          <Image source={{ uri: scannedItem.image }} style={styles.itemImage} />
          
          <View style={styles.resultInfo}>
            <Text style={styles.itemName}>{scannedItem.name}</Text>
            
            <View style={styles.binInfo}>
              <View style={[styles.binColor, { backgroundColor: scannedItem.color }]} />
              <Text style={styles.binText}>{scannedItem.bin}</Text>
            </View>
            
            <Animated.View style={[styles.pointsInfo, pointsAnimatedStyle]}>
              <Award size={20} color="#F59E0B" />
              <Text style={styles.pointsText}>+{scannedItem.points} puntos</Text>
            </Animated.View>
            
            <View style={styles.impactInfo}>
              <Text style={styles.impactText}>
                🌍 Ahorro de CO₂: {scannedItem.co2Saved} kg
              </Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.confirmButton} onPress={confirmRecycle}>
            <CheckCircle size={20} color="#FFFFFF" />
            <Text style={styles.confirmButtonText}>Confirmar Reciclaje</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.retryButton}
            onPress={() => setScannedItem(null)}
          >
            <Text style={styles.retryButtonText}>Escanear Otro Objeto</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>EcoScan 🌱</Text>
        <Text style={styles.subtitle}>Tu asistente inteligente de reciclaje</Text>
      </View>

      <View style={styles.mainCard}>
        <Recycle size={80} color="#10B981" />
        <Text style={styles.instructionTitle}>¿Cómo reciclar este objeto?</Text>
        <Text style={styles.instructionText}>
          Usa la cámara para escanear cualquier objeto y descubre en qué caneca depositarlo correctamente.
        </Text>
        
        <TouchableOpacity style={styles.scanButtonMain} onPress={handleStartScan}>
          <Camera size={24} color="#FFFFFF" />
          <Text style={styles.scanButtonText}>Escanear Objeto</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tipsContainer}>
        <Text style={styles.tipsTitle}>💡 Consejos rápidos</Text>
        <View style={styles.tipItem}>
          <Text style={styles.tipText}>🔵 Azul: Plásticos y metales</Text>
        </View>
        <View style={styles.tipItem}>
          <Text style={styles.tipText}>🟢 Verde: Vidrio</Text>
        </View>
        <View style={styles.tipItem}>
          <Text style={styles.tipText}>⚫ Gris: Papel y cartón</Text>
        </View>
        <View style={styles.tipItem}>
          <Text style={styles.tipText}>🟤 Café: Residuos orgánicos</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FDF4',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#065F46',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#059669',
    textAlign: 'center',
  },
  mainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  instructionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  instructionText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  scanButtonMain: {
    backgroundColor: '#10B981',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    gap: 10,
  },
  scanButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  tipsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#1F2937',
  },
  tipItem: {
    paddingVertical: 8,
  },
  tipText: {
    fontSize: 16,
    color: '#4B5563',
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 100,
    paddingBottom: 50,
  },
  scanFrame: {
    width: 250,
    height: 250,
    borderWidth: 3,
    borderColor: '#10B981',
    borderRadius: 20,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
  },
  scanCorners: {
    position: 'absolute',
    top: -10,
    left: -10,
    right: -10,
    bottom: -10,
    borderWidth: 2,
    borderColor: '#10B981',
    borderRadius: 25,
  },
  scanningIndicator: {
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  scanningText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  cameraControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 40,
  },
  cancelButton: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  scanButton: {
    backgroundColor: '#10B981',
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultContainer: {
    flex: 1,
    backgroundColor: '#F0FDF4',
    padding: 20,
    justifyContent: 'center',
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  itemImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  resultInfo: {
    alignItems: 'center',
    marginBottom: 30,
  },
  itemName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 15,
  },
  binInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 15,
    gap: 10,
  },
  binColor: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  binText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  pointsInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 10,
    gap: 8,
  },
  pointsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#92400E',
  },
  impactInfo: {
    marginTop: 10,
  },
  impactText: {
    fontSize: 14,
    color: '#059669',
    textAlign: 'center',
  },
  confirmButton: {
    backgroundColor: '#10B981',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 15,
    gap: 10,
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  retryButtonText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '500',
  },
});