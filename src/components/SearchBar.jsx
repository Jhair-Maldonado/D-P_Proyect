import { TextField, InputAdornment } from "@mui/material";
import { Search } from "@mui/icons-material";

export default function SearchBar({ onSearch }) {
  const handleChange = (event) => {
    if (onSearch) {
      onSearch(event.target.value);
    }
  };

  return (
    <TextField
      fullWidth
      variant="outlined"
      placeholder="Buscar productos..."
      onChange={handleChange}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <Search />
          </InputAdornment>
        ),
      }}
    />
  );
}
