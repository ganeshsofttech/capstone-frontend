function ReservationCard({ reservation }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-5 border hover:shadow-lg transition">
      <h3 className="text-xl font-semibold text-green-700">
        Table #{reservation.tableNumber}
      </h3>

      <div className="mt-3 space-y-2 text-gray-600">
        <p>
          <span className="font-medium">📅 Date:</span> {reservation.date}
        </p>

        <p>
          <span className="font-medium">🕒 Time:</span> {reservation.time}
        </p>

        <p>
          <span className="font-medium">👥 Guests:</span> {reservation.guests}
        </p>
      </div>

      <div className="mt-4">
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
          Reserved
        </span>
      </div>
    </div>
  );
}

export default ReservationCard;
