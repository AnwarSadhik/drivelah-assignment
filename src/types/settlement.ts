export interface Settlement {
    id: string;
    bookingId: string;
    userId: string;
    amountCents: number;
    status: "SUCCESS" | "FAILED";
    paymentRef: string;
    createdAt: string;
}