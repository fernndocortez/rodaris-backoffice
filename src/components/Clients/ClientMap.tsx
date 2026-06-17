import { GoogleMap, Marker } from "@react-google-maps/api";
import { Box } from "@mui/material";

export default function ClientMap({
  isLoaded,
  locations,
}: {
  isLoaded: boolean;
  locations: any[];
}) {
  if (!isLoaded)
    return <Box sx={{ p: 3 }}>Cargando mapa…</Box>;

  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "100%" }}
      zoom={12}
      center={{
        lat: locations[0].lat,
        lng: locations[0].lng,
      }}
      options={{
        disableDefaultUI: true,
        clickableIcons: false,
        styles: [
          {
            featureType: "road",
            elementType: "labels",
            stylers: [{ visibility: "off" }],
          },
          {
            featureType: "poi",
            elementType: "labels",
            stylers: [{ visibility: "off" }],
          },
          {
            featureType: "transit",
            elementType: "labels",
            stylers: [{ visibility: "off" }],
          },
        ]
      }}
    >
      {locations.map((loc) => (
        <Marker
          key={loc.id}
          position={{ lat: loc.lat, lng: loc.lng }}
        />
      ))}
    </GoogleMap>
  );
}
