import { useState, useEffect, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Calendar from 'react-calendar';
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import { AppContext } from "../../AppContext";
import { callApi } from "../../utils/Utils";
import { useLanguage } from "../../features/localisation/useLanguage";
import { Stack, Typography } from "@mui/material";
import SentimentVeryDissatisfiedIcon from "@mui/icons-material/SentimentVeryDissatisfied";
import { useAppDispatch } from "../../utils/store";
import DivLoading from "../../components/DivLoading";

import {
  clearToken,
  clearUser,
} from "../../features/user/userSlice";
import IconChevronLeft from "../../assets/svg/chevron-left.svg";

export const GameHistoryTable = () => {
  const {
    languagePack: {
      pack: { transactionsTable },
    },
  } = useLanguage();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  let searchParams = new URLSearchParams(location.search);

  let pageSize = searchParams.get("pageSize") ?? undefined;
  const { contextData } = useContext(AppContext);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      return window.innerWidth <= 767;
    };

    setIsMobile(checkIsMobile());

    const handleResize = () => {
      setIsMobile(checkIsMobile());
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {    
    setPagination((prev) => ({ ...prev, start: 0, length: `${pageSize}` }));
    fetchHistory();
  }, [location]);

  const getDefaultDates = () => {
    const now = new Date();
    const currentMonthFirst = new Date(now.getFullYear(), now.getMonth(), 1);
    const nextMonthFirst = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    return { dateFrom: currentMonthFirst, dateTo: nextMonthFirst };
  };

  const [filters, setFilters] = useState(getDefaultDates());
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    start: 0,
    length: 10,
    totalRecords: 0,
    currentPage: 1,
  });

  const [showFromCalendar, setShowFromCalendar] = useState(false);
  const [showToCalendar, setShowToCalendar] = useState(false);

  const formatDate = (date) => {
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).replace(/\//g, '.');
  };

  const CustomFromInput = () => (
    <button className="date-picker-wrapper_datePickerButton" onClick={() => setShowFromCalendar(!showFromCalendar)}>
      <span className="date-picker-wrapper_datePickerButtonContent date-picker-wrapper_hasValue">
        <span className="date-picker-wrapper_datePickerButtonLabel">Desde</span><span className="date-picker-wrapper_datePickerButtonValue">{formatDate(filters.dateFrom)}</span>
      </span>
      <span className="date-picker-wrapper_datePickerButtonArrow">
        <img src={IconChevronLeft} />
      </span>
    </button>
  );

  const CustomToInput = () => (
    <button className="date-picker-wrapper_datePickerButton" onClick={() => setShowToCalendar(!showToCalendar)}>
      <span className="date-picker-wrapper_datePickerButtonContent date-picker-wrapper_hasValue">
        <span className="date-picker-wrapper_datePickerButtonLabel">Hasta</span><span className="date-picker-wrapper_datePickerButtonValue">{formatDate(filters.dateTo)}</span>
      </span>
      <span className="date-picker-wrapper_datePickerButtonArrow">
        <img src={IconChevronLeft} />
      </span>
    </button>
  );

  const handleDateChange = (date, name) => {
    setFilters((prev) => ({ ...prev, [name]: date }));
  };

  const fetchHistory = () => {
    setLoading(true);
    const formatDateForAPI = (date) => {
      if (!date) return '';
      const d = new Date(date);
      return d.toISOString().split('T')[0];
    };

    let queryParams;
    let apiEndpoint;

    if(!pageSize) return;
    queryParams = new URLSearchParams({
      start: pagination.start,
      length: pageSize,
      ...(filters.dateFrom && { date_from: formatDateForAPI(filters.dateFrom) }),
      ...(filters.dateTo && { date_to: formatDateForAPI(filters.dateTo) }),
      type: "slot"
    }).toString();
    apiEndpoint = `/get-history?${queryParams}`;

    callApi(
      contextData,
      "GET",
      apiEndpoint,
      (response) => {        
        if (!response) {
          dispatch(clearUser());
          dispatch(clearToken());
          navigate(PATHS.home, { replace: true });
        }

        if (response.status === "0") {
          setTransactions(response.data);
          setPagination((prev) => ({
            ...prev,
            totalRecords: response.recordsTotal || 0,
          }));
        } else {
          setTransactions([]);
          console.error("API error:", response);
        }
        setLoading(false);
      },
      null
    );
  };

  const handleSubmit = (e) => {

    if (e && e.preventDefault) {
      e.preventDefault();
    }
    setPagination((prev) => ({ ...prev, start: 0, currentPage: 1 }));
    fetchHistory();
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const formatDateDisplay = (dateString) => {
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${hours}:${minutes} ${day} ${month} ${year}`;
  };

  const formatBalance = (value) => {
    const num = parseFloat(value);
    return num.toLocaleString('de-DE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const formatOperation = (operation) => {
    return operation === "change_balance" ? "change balance" : operation;
  };

  
  const handleFilterChange = (name, checked) => {
    setFilters((prev) => ({
      ...prev,
      status: { ...prev.status, [name]: checked },
    }));
  };

  return (
    <Stack width="100%" gap={4}>
      <div className="history-operations-filters_filters">
        <>
          <ul className="select-multi-desktop">
            <li className="select-multi-desktop__item">
              <div className="select-multi-desktop__checkbox">
                <label className="check-box-desktop">
                  <input
                    id="all-checkbox"
                    className="check-box-desktop__input"
                    type="checkbox"
                    name="all"
                    onChange={handleFilterChange}
                  />
                  <span className="check-box-desktop__checkmark"></span>
                </label>
              </div>
              <label className="select-multi-desktop__item-value" htmlFor="all-checkbox">Todos</label>
            </li>
            <li className="select-multi-desktop__item">
              <div className="select-multi-desktop__checkbox">
                <label className="check-box-desktop">
                  <input
                    id="win-checkbox"
                    className="check-box-desktop__input"
                    type="checkbox"
                    name="win"
                    onChange={handleFilterChange}
                  />
                  <span className="check-box-desktop__checkmark"></span>
                </label>
              </div>
              <label className="select-multi-desktop__item-value" htmlFor="win-checkbox">Ganado</label>
            </li>
            <li className="select-multi-desktop__item">
              <div className="select-multi-desktop__checkbox">
                <label className="check-box-desktop">
                  <input
                    id="lost-checkbox"
                    className="check-box-desktop__input"
                    type="checkbox"
                    name="lost"
                    onChange={handleFilterChange}
                  />
                  <span className="check-box-desktop__checkmark"></span>
                </label>
              </div>
              <label className="select-multi-desktop__item-value" htmlFor="lost-checkbox">Perdido</label>
            </li>
          </ul>
        </>

        <div className="history-operations-filters_filterItem">
          <CustomFromInput />
          {showFromCalendar && (
            <div className="calendar-popup">
              <Calendar
                value={filters.dateFrom}
                onChange={(date) => {
                  handleDateChange(date, "dateFrom");
                  setShowFromCalendar(false);
                }}
              />
            </div>
          )}
        </div>
        <div className="history-operations-filters_filterItem">
          <CustomToInput />
          {showToCalendar && (
            <div className="calendar-popup">
              <Calendar
                value={filters.dateTo}
                onChange={(date) => {
                  handleDateChange(date, "dateTo");
                  setShowToCalendar(false);
                }}
              />
            </div>
          )}
        </div>
        <button
          className="button_button button_zeusPrimary button_md history-operations-filters_filtersSubmitBtn"
          onClick={() => handleSubmit()}
        >
          Mostrar resultado
        </button>
      </div>
      {loading ? (
        <DivLoading />
      ) : (
        <TableContainer>
          <Table
            sx={{
              minWidth: 650,
              borderSpacing: "0 6px",
              borderCollapse: "separate",
            }}
            aria-label="transactions table"
          >
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "#AEC2FF4D" }}>
                  Fecha
                </TableCell>
                <TableCell sx={{ color: "#AEC2FF4D" }}>
                  Proveedor
                </TableCell>
                <TableCell sx={{ color: "#AEC2FF4D" }}>
                  Saldo antes
                </TableCell>
                <TableCell sx={{ color: "#AEC2FF4D" }}>
                  Saldo después
                </TableCell>
                <TableCell sx={{ color: "#AEC2FF4D" }}>
                  Monto
                </TableCell>
                <TableCell sx={{ color: "#AEC2FF4D" }}>
                  Resultado
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {transactions.map((transaction, index) => (
                <TableRow key={transaction.id + "-transfer-" + index}>
                  <TableCell>
                    <Typography
                      fontWeight="normal"
                      whiteSpace="nowrap"
                      textTransform="capitalize"
                    >
                      {formatDateDisplay(transaction.created_at)}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      fontWeight="normal"
                      whiteSpace="nowrap"
                      textTransform="capitalize"
                    >
                     
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      fontWeight="normal"
                      whiteSpace="nowrap"
                      textTransform="capitalize"
                    >
                      {formatBalance(transaction.value_before)}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      fontWeight="normal"
                      whiteSpace="nowrap"
                      textTransform="capitalize"
                    >
                      {formatBalance(transaction.value_after)}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      fontWeight="normal"
                      whiteSpace="nowrap"
                      textTransform="capitalize"
                    >
                     
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography
                      fontWeight="normal"
                      whiteSpace="nowrap"
                      textTransform="capitalize"
                    >
                      {formatBalance(transaction.value)}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}

              {!transactions?.length && (
                <TableRow>
                  {new Array(5).fill("").map((_, index) => (
                    <TableCell key={index}>
                      <Typography fontWeight="bold">-</Typography>
                    </TableCell>
                  ))}
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {!transactions?.length && (
        <Stack gap={2} width="100%" alignItems="center">
          <SentimentVeryDissatisfiedIcon
            fontSize="large"
            sx={{ color: "#AEC2FF4D" }}
          />
          <Typography fontWeight="bold">
            There is no game history here yet
          </Typography>
        </Stack>
      )}
    </Stack>
  );
};
