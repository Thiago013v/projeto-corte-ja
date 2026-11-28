import MiniScheduleCard from "./MiniScheduleCard";

export default function ScheduleCard() {
  return (
    <div className="flex flex-col justify-center items-center  bg-surface rounded-lg w-[40%] shadow-lg p-4">
      <p className="mb-8">Clique em qualquer horário para agendar seu corte</p>

      <div className="flex flex-row flex-wrap justify-center items-center gap-4">
        <MiniScheduleCard time={6} status="available"></MiniScheduleCard>
        <MiniScheduleCard time={7} status="available"></MiniScheduleCard>
        <MiniScheduleCard time={8} status="available"></MiniScheduleCard>
        <MiniScheduleCard time={9} status="available"></MiniScheduleCard>
        <MiniScheduleCard time={10} status="available"></MiniScheduleCard>
        <MiniScheduleCard time={11} status="available"></MiniScheduleCard>
        <MiniScheduleCard time={12} status="unavailable"></MiniScheduleCard>
        <MiniScheduleCard time={13} status="unavailable"></MiniScheduleCard>
        <MiniScheduleCard time={14} status="available"></MiniScheduleCard>
        <MiniScheduleCard time={15} status="available"></MiniScheduleCard>
        <MiniScheduleCard time={16} status="available"></MiniScheduleCard>
        <MiniScheduleCard time={17} status="scheduled"></MiniScheduleCard>
        <MiniScheduleCard time={18} status="scheduled"></MiniScheduleCard>
        <MiniScheduleCard time={19} status="available"></MiniScheduleCard>
        <MiniScheduleCard time={20} status="scheduled"></MiniScheduleCard>
        <MiniScheduleCard time={21} status="available"></MiniScheduleCard>
        <MiniScheduleCard time={22} status="available"></MiniScheduleCard>
      </div>
    </div>
  );
}
