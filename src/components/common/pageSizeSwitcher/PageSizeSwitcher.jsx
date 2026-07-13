import { useEffect } from "react";
import {
  FormControl,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useLanguage } from "../../../features/localisation/useLanguage";
import { useCommonMediaQueries } from "../../../features/common_funcs/useCommonMediaQueries";

export const PageSizeSwitcher = () => {
  const {
    languagePack: {
      pack: { common: lang },
    },
  } = useLanguage();

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { smallScreen } = useCommonMediaQueries();

  const DEFAULT_PAGE_SIZE = "10";
  const sizes = ["10", "20", "30", "40"];

  useEffect(() => {
    
    const currentPageSize = searchParams.get("pageSize");
    const currentPage = searchParams.get("page");
    const newParams = new URLSearchParams(searchParams);
    if (!currentPageSize || !currentPage) {
      
      if (!currentPageSize) newParams.set("pageSize", DEFAULT_PAGE_SIZE);
      if (!currentPage) newParams.set("page", "1");
      
      navigate({
        pathname: location.pathname,
        search: newParams.toString(),
      });
    }
    
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location, searchParams]);

  const handleSelect = (event) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("pageSize", event.target.value);
    newParams.set("page", "1");

    navigate({
      pathname: location.pathname,
      search: newParams.toString(),
    });
  };

  return (
    <Stack
      direction="row"
      minWidth={smallScreen ? "200px" : "230px"}
      gap={2}
      alignItems="center"
    >
      <Typography
        whiteSpace="nowrap"
        variant={smallScreen ? "body1" : "h6"}
        color={smallScreen ? "#AEC2FF4D" : undefined}
      >
        {lang.pageSizeSwitcherLabel}:
      </Typography>

      <FormControl fullWidth>
        <Select
          value={searchParams.get("pageSize") || DEFAULT_PAGE_SIZE}
          onChange={handleSelect}
          sx={{
            background: "linear-gradient(180deg, #1C223F 0%, #282F4F 100%)",
            borderRadius: "10px",
          }}
          {...(smallScreen && {
            inputProps: {
              sx: { padding: "10px 14px" },
            },
          })}
        >
          {sizes.map((size) => (
            <MenuItem key={"page_size_" + size} value={size}>
              {size}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Stack>
  );
};
