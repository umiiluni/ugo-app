import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const deliveryIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/2972/2972185.png',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

const MapaDeliveries = ({ deliveries, center }) => {
  return (
    <div className="h-[500px] w-full rounded-xl overflow-hidden shadow-lg border border-gray-200">
      <MapContainer center={center || [-12.046374, -77.042793]} zoom={13} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {deliveries.map((delivery) => (
          <Marker 
            key={delivery.id_delivery} 
            position={[delivery.ubicacion.coordinates[1], delivery.ubicacion.coordinates[0]]}
            icon={deliveryIcon}
          >
            <Popup>
              <div className="text-center">
                <p className="font-bold">{delivery.User?.nombre || 'Repartidor'}</p>
                <p className="text-xs text-gray-500">Última act: {new Date(delivery.ultima_actualizacion).toLocaleTimeString()}</p>
                {delivery.id_pedido && <p className="text-orange-600 font-semibold mt-1">En pedido #{delivery.id_pedido.split('-')[0]}</p>}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapaDeliveries;
