import { dehydrate, queryOptions, useQuery } from "@tanstack/react-query"
import axios from "axios";
import { GetServerSideProps } from "next"
import { queryClient } from "../_app";

export function getTicketPrice(symbol: string | string[]) {
    return queryOptions({
        queryKey: ['ticket-price', symbol],
        queryFn: () => axios.get('https://api.binance.com/api/v3/ticker/price', {
            params: { symbol }
        }).then(response => response.data)
    })
}

export const getServerSideProps: GetServerSideProps = async (context) => {
    const { symbol } = context.params!;

    if (!symbol) return { props: {} };
    else {
        await queryClient.ensureQueryData(getTicketPrice(symbol));
        return {
            props: {
                symbol,
                dehydratedState: dehydrate(queryClient)
            }
        }
    }
}

export default function Index({ symbol }: { symbol: string }) {
    const { data, isLoading } = useQuery(
        getTicketPrice(symbol)
    );
    
    if (isLoading) return <>loading...</>
    else return <>{data.symbol}, {data.price}</>
}