export default function MiniScheduleCard({
  time,
  status,
  editOrDelete,
}: {
  time: string;
  status: "available" | "scheduled" | "unavailable";
  editOrDelete: "edit" | "delete" | undefined;
}) {
  const statusSchedule =
    status === "available"
      ? "Disponível"
      : status === "scheduled"
        ? "Agendado"
        : "Indisponível";

  return (
    <button
      className={`flex flex-col justify-center items-center ${editOrDelete === "delete" ? "hover:bg-red-300 hover:brightness-50" : "hover:bg-secondary"} bg-zinc-300 w-30 rounded-lg cursor-pointer`}
    >
      <div className="p-1 text-[1.1rem]">{time.slice(0, 5)}</div>
      <div
        className={`text-[0.8rem] font-bold w-full text-center rounded-bl-md rounded-br-md ${status === "available" ? "bg-green-500" : status === "unavailable" ? "bg-red-500" : "bg-zinc-400"}`}
      >
        {statusSchedule}
      </div>
    </button>
  );
}
