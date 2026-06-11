import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import socket from './socket';

const LOCATION_TASK_NAME = 'background-location-task';

export const requestPermissions = async () => {
  const { status: foregroundStatus } = await Location.requestForegroundPermissionsAsync();
  if (foregroundStatus !== 'granted') return false;

  const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
  return backgroundStatus === 'granted';
};

export const startLocationTracking = async (deliveryId) => {
  const hasPermissions = await requestPermissions();
  if (!hasPermissions) {
    throw new Error('Permisos de ubicación denegados para segundo plano');
  }

  await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
    accuracy: Location.Accuracy.High,
    timeInterval: 3000,
    distanceInterval: 0,
    foregroundService: {
      notificationTitle: "ugo Delivery",
      notificationBody: "Tu ubicación se está compartiendo en tiempo real",
      notificationColor: "#e67e22"
    }
  });

  // También guardamos el deliveryId en algún lugar global para que la tarea de fondo pueda acceder
  global.currentDeliveryId = deliveryId;
};

export const stopLocationTracking = async () => {
  const isRegistered = await TaskManager.isTaskRegisteredAsync(LOCATION_TASK_NAME);
  if (isRegistered) {
    await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
  }
};

TaskManager.defineTask(LOCATION_TASK_NAME, ({ data, error }) => {
  if (error) {
    console.error('Error en tarea de ubicación:', error);
    return;
  }
  if (data) {
    const { locations } = data;
    const location = locations[0];
    if (location && global.currentDeliveryId) {
      socket.emit('updateLocation', {
        id_delivery: global.currentDeliveryId,
        lat: location.coords.latitude,
        lng: location.coords.longitude
      });
      console.log('Background location sent:', location.coords.latitude, location.coords.longitude);
    }
  }
});
