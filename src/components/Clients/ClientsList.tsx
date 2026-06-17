

import { List, ListItem, Box } from "@mui/material";
import ClientItemCard from "./ClientItemCard";

interface Props {
  clients: any[];
  selectedClient: any;
  onSelect: (client: any) => void;
}

export default function ClientsList({
  clients,
  selectedClient,
  onSelect,
}: Props) {
  return (
    <List sx={{ maxHeight: "67vh", overflowY: "auto" }}>
      {clients.map((client) => (
        <ListItem
          key={client.id}
          disableGutters
          onClick={() => onSelect(client)}
          sx={{
            px: 2,
            py: 1.5,
            borderBottom: "1px solid #f5f5f5",
            cursor: "pointer",
            backgroundColor:
              selectedClient?.id === client.id ? "#fafafa" : "transparent",
            "&:hover": { backgroundColor: "#fafafa" },
          }}
        >
          <ClientItemCard client={client} showButton={client.canAttend} />
        </ListItem>
      ))}

      {clients.length === 0 && (
        <Box
          sx={{
            textAlign: "center",
            py: 8,
            color: "#999",
            fontSize: 14,
          }}
        >
          No hay alertas en esta categoría.
        </Box>
      )}
    </List>
  );
}
