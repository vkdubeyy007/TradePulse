import type {
    AppDispatch,
    RootState,
} from "../../store/store";
import { marketSelectors } from
    "../../features/market/marketSlice";
import { executeOrder } from "./tradingSlice";
import { validateOrder } from "./tradingUtils";
import type {
    Order,
    OrderRequest,
    OrderResult,
} from "./tradingTypes";

export const placeOrder =
    (request: OrderRequest) =>
        (
            dispatch: AppDispatch,
            getState: () => RootState
        ): OrderResult => {
            const state = getState();

            const stock = marketSelectors.selectById(
                state.market,
                request.symbol
            );

            if (!stock) {
                return {
                    success: false,
                    error: "Stock not found.",
                };
            }

            const error = validateOrder(
                state.trading,
                request,
                stock.pricePaise
            );

            if (error) {
                return {
                    success: false,
                    error,
                };
            }

            const order: Order = {
                ...request,
                id: crypto.randomUUID(),
                pricePaise: stock.pricePaise,
                totalPaise:
                    stock.pricePaise * request.quantity,
                executedAt: new Date().toISOString(),
                status: "EXECUTED",
            };

            dispatch(executeOrder(order));

            return {
                success: true,
                order,
            };
        };
