import React from "react";
import { Box, Button, Stack } from "@mui/material";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";

export const Paginator = ({ totalPages, currentPage }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  // Function to change the current page and update the query string
  const changePage = (page) => {
    searchParams.set("page", page.toString());

    navigate({
      pathname: location.pathname,
      search: searchParams.toString(),
    });
  };

  return (
    <Stack direction="row" gap={1.2}>
      {/* Previous Page Button */}
      <Button
        onClick={() => changePage(Math.max(1, currentPage - 1))}
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          minWidth: "50px",
          borderRadius: "10px",
        }}
        disabled={currentPage === 1}
      >
        <NavigateBeforeIcon />
      </Button>

      {/* Current Page Display */}
      <Box
        p="8px 20px"
        borderRadius="10px"
        border="2px solid #E4E9F81A"
        sx={{
          background:
            "radial-gradient(117.03% 100% at 51.3% 100%, #141931 0%, #0F1328 56.5%, #05091E 100%)",
        }}
        display="flex"
        alignItems="center"
      >
        {currentPage}
      </Box>

      {/* Next Page Button */}
      <Button
        onClick={() => changePage(Math.min(totalPages, currentPage + 1))}
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          minWidth: "50px",
          borderRadius: "10px",
        }}
        disabled={currentPage === totalPages}
      >
        <NavigateNextIcon />
      </Button>
    </Stack>
  );
};
