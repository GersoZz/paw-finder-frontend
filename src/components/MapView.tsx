import { MapContainer, TileLayer, Marker } from 'react-leaflet'
import styles from './MapView.module.css'

type MapViewProps = {
  lat: number
  lng: number
}

function MapView({ lat, lng }: MapViewProps) {
  return (
    <MapContainer center={[lat, lng]} zoom={15} className={styles.map}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={[lat, lng]} />
    </MapContainer>
  )
}

export default MapView
