import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
import styles from './MapView.module.css'

type LatLng = {
  lat: number
  lng: number
}

type MapPickerProps = {
  value: LatLng | null
  onChange: (value: LatLng) => void
}

const DEFAULT_CENTER: LatLng = { lat: -12.0464, lng: -77.0428 }

function ClickHandler({ onChange }: { onChange: (value: LatLng) => void }) {
  useMapEvents({
    click(e) {
      onChange({ lat: e.latlng.lat, lng: e.latlng.lng })
    },
  })
  return null
}

function MapPicker({ value, onChange }: MapPickerProps) {
  const center = value ?? DEFAULT_CENTER

  return (
    <MapContainer center={center} zoom={13} className={styles.map}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {value && <Marker position={value} />}
      <ClickHandler onChange={onChange} />
    </MapContainer>
  )
}

export default MapPicker
