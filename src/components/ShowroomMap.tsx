import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './ShowroomMap.css';
import { BRAND_CONFIG } from '../config/brand';

const SHOWROOM = BRAND_CONFIG.showroomCoordinates;

const TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const TILE_ATTRIBUTION = '&copy; OpenStreetMap contributors';

const showroomIcon: L.DivIcon = L.divIcon({
  className: 'showroom-marker-icon',
  html: '<span class="showroom-marker__pulse"></span><span class="showroom-marker__dot"></span>',
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -22],
});

function MapResize(): null {
  const map = useMap();

  useEffect(() => {
    const container = map.getContainer();
    const invalidate = (): void => {
      map.invalidateSize();
    };

    invalidate();
    if (typeof ResizeObserver === 'undefined') {
      return undefined;
    }

    const observer = new ResizeObserver(invalidate);
    observer.observe(container);

    return () => observer.disconnect();
  }, [map]);

  return null;
}

export default function ShowroomMap() {
  const name = BRAND_CONFIG.nameEN;
  const address = BRAND_CONFIG.locationEN;

  return (
    <MapContainer
      center={[SHOWROOM.lat, SHOWROOM.lng]}
      zoom={16}
      minZoom={11}
      maxZoom={19}
      scrollWheelZoom
      className="showroom-map"
    >
      <TileLayer
        url={TILE_URL}
        attribution={TILE_ATTRIBUTION}
        subdomains="abc"
        maxZoom={19}
      />

      <Marker
        position={[SHOWROOM.lat, SHOWROOM.lng]}
        icon={showroomIcon}
        title={name}
        alt={`${name} showroom location`}
      >
        <Popup>
          <div className="showroom-popup">
            <p className="showroom-popup__eyebrow">Showroom</p>
            <p className="showroom-popup__name">{name}</p>
            <p className="showroom-popup__address">{address}</p>
            <a
              href={BRAND_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="showroom-popup__link"
            >
              Directions
            </a>
          </div>
        </Popup>
      </Marker>

      <MapResize />
    </MapContainer>
  );
}
