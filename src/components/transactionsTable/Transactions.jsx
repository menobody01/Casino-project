import { useEffect } from "react";
import { useCommonMediaQueries } from "../../features/common_funcs/useCommonMediaQueries";
import { useAppDispatch } from "../../utils/store";
import { clearTransactions } from "../../features/transactions/transactionsSlice";
import { TransactionsCards } from "./TransactionCards";
import { TransactionsTable } from "./TransactionsTable";

export const Transactions = () => {
  const { xxSmallScreen } = useCommonMediaQueries();
  const dispatch = useAppDispatch();

  useEffect(() => {

    return () => {
      dispatch(clearTransactions());
    };
  }, [dispatch]);

  if (xxSmallScreen) return <TransactionsCards />;

  return <TransactionsTable />;
};
