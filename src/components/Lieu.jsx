import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { lieu } from '../config.js'
import Section from './Section.jsx'
import { useLang } from '../i18n.jsx'

const pin = L.divIcon({
  className: 'map-pin',
  html: '<span>♥</span>',
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -34],
})

export default function Lieu() {
  const { t } = useLang()
  const q = encodeURIComponent(`${lieu.lat},${lieu.lng}`)
  return (
    <Section id="lieu" title={t({ fr: 'Comment venir', en: 'Getting there' })} alt>
      <div className="lieu">
        <div className="lieu__text">
          <h3>{lieu.nom}</h3>
          <p className="lieu__adresse">{lieu.adresse}</p>
          <p>{t(lieu.description)}</p>
          <div className="lieu__actions">
            <a className="btn btn--outline" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noreferrer">
              {t({ fr: 'Itinéraire Google Maps', en: 'Directions in Google Maps' })}
            </a>
            <a className="btn btn--outline" href={`https://waze.com/ul?ll=${q}&navigate=yes`} target="_blank" rel="noreferrer">
              {t({ fr: 'Ouvrir dans Waze', en: 'Open in Waze' })}
            </a>
          </div>
        </div>
        <div className="lieu__map">
          <MapContainer center={[lieu.lat, lieu.lng]} zoom={lieu.zoom} scrollWheelZoom={false}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[lieu.lat, lieu.lng]} icon={pin}>
              <Popup>
                <strong>{lieu.nom}</strong><br />{lieu.adresse}
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </Section>
  )
}
