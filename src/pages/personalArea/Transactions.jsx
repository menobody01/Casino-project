import { useEffect } from "react";
import { Stack } from "@mui/material";
import { useTransactions } from "./../../features/transactions/useTransactions";
import { getNumberParam } from "./../../features/common_funcs";
import { setGamePageSize } from "./../../features/gameHistory/gameHistorySlice";
import { useLocation } from "react-router-dom";
import { useAppDispatch } from "./../../utils/store";
import { useUser } from "./../../features/user/useUser";
import { useCommonMediaQueries } from "./../../features/common_funcs/useCommonMediaQueries";
import { Paginator } from "./../../components/common/paginator/Paginator";
import { PageSizeSwitcher } from "./../../components/common/pageSizeSwitcher/PageSizeSwitcher";
import { Transactions } from "./../../components/transactionsTable/Transactions";

export const TransactionsPage = () => {
    const location = useLocation();
    const dispatch = useAppDispatch();
    const { pageSize, currentPage, transactions, clearTransactions, totalPages } = useTransactions();
    const { user, token } = useUser();
    const { smallScreen } = useCommonMediaQueries();

    if (!(user && token)) return null;

    return (
        <Stack alignItems='flex-end' gap={5}>
            <Transactions />

            {transactions.length > 0 && (
                <>
                    {smallScreen && <PageSizeSwitcher />}
                    {/* <Paginator totalPages={totalPages} currentPage={currentPage} /> */}
                </>
            )}
        </Stack>
    );
};
