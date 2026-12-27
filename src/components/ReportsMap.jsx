import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Same pin-image fix as the location picker (safe to run twice)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Zooms the map so every pin is in view
function FitBounds({ pins }) {
  const map = useMap();
  useEffect(() => {
    if (pins.length === 1) {
      map.setView([pins[0].latitude, pins[0].longitude], 15);
    } else {
      map.fitBounds(
        pins.map((p) => [p.latitude, p.longitude]),
        { padding: [40, 40] }
      );
    }
  }, [pins, map]);
  return null;
}

function ReportsMap({ reports }) {
  // Only reports that have a pin. useMemo keeps this list stable between
  // renders, so the map doesn't jump back while someone is typing in the form.
  const pins = useMemo(
    () => reports.filter((r) => r.latitude != null && r.longitude != null),
    [reports]
  );

  if (pins.length === 0) return null;

  return (
    <div className="mt-3">
      <MapContainer
        center={[pins[0].latitude, pins[0].longitude]}
        zoom={12}
        className="h-80 w-full rounded-lg border border-gray-300"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds pins={pins} />
        {pins.map((report) => (
          <Marker key={report.id} position={[report.latitude, report.longitude]}>
            <Popup>
              <p className="font-semibold">
                {report.product_name_text || "Unnamed product"}
              </p>
              <p className="mt-1 text-sm">{report.description}</p>
              <p className="mt-1 text-xs text-gray-500">
                {report.location ? `${report.location} · ` : ""}
                {report.created_at
                  ? new Date(report.created_at).toLocaleDateString()
                  : ""}
              </p>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <p className="mt-2 text-xs text-gray-500">
        {pins.length} pinned report{pins.length === 1 ? "" : "s"}. Pins show
        where reporters say they saw the product. These are unverified
        community reports.
      </p>
    </div>
  );
}

export default ReportsMap;