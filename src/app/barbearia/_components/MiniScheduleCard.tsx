export default function MiniScheduleCard({
  time,
  status,
}: {
  time: number;
  status: "available" | "scheduled" | "unavailable";
}) {
  const statusSchedule =
    status === "available"
      ? "Disponível"
      : status === "scheduled"
        ? "Agendado"
        : "Indisponível";

  return (
    <button className="flex flex-col justify-center items-center bg-zinc-300 w-30 rounded-lg cursor-pointer">
      <div className="p-1">{time}:00</div>
      <div
        className={`text-[0.8rem] font-bold w-full text-center rounded-bl-md rounded-br-md ${status === "available" ? "bg-green-500" : status === "unavailable" ? "bg-red-500" : "bg-zinc-400"}`}
      >
        {statusSchedule}
      </div>
    </button>
  );
}
