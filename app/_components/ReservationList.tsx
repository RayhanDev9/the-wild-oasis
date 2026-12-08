"use client";

import { useOptimistic } from "react";
import ReservationCard from "./ReservationCard";
import type { Booking } from "@/app/_lib/data-service";
import { deletReservation } from "../_lib/actions";

export default function ReservationList({ bookings }: { bookings: Booking[] }) {
  const [optimisticBookings, optimisticDelete] = useOptimistic(
    bookings,
    (curBookings, bookingId: number | string) =>
      curBookings.filter((booking) => booking.id !== Number(bookingId)),
  );

  async function handleDelete(bookingId: string | number) {
    optimisticDelete(bookingId);
    await deletReservation(bookingId);
  }

  return (
    <ul className="space-y-6">
      {optimisticBookings.map((booking) => (
        <ReservationCard
          onDelete={handleDelete}
          booking={booking}
          key={booking.id}
        />
      ))}
    </ul>
  );
}
