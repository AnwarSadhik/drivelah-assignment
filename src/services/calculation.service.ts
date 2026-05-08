import { BookingCompletedEvent } from "../types/booking";

export function calculateSettlement(event: BookingCompletedEvent) {
    const overUsageUnits = Math.max(0, event.actualUnits - event.includedUnits);
    const overUsageChargeCents = overUsageUnits * 25; // $0.25 per unit overage

    const scheduledEnd = new Date(event.scheduledEnd).getTime();
    const actualEnd = new Date(event.actualEnd).getTime();
    let lateHours = 0;
    if (actualEnd > scheduledEnd) {
        lateHours = Math.ceil((actualEnd - scheduledEnd) / (1000 * 60 * 60)); // get extra hours
    }
    const lateFeeCents = lateHours * 1500; // $15 per hour late fee

    return (
        event.baseFareCents + overUsageChargeCents + lateFeeCents
    )
}