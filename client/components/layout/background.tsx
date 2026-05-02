export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute top-[-10%] right-[-5%] w-72 h-72 rounded-full bg-[#F9B023]/10 dark:bg-[#F9B023]/5 blur-3xl" />
      <div className="absolute bottom-[-5%] left-[-5%] w-96 h-96 rounded-full bg-[#12322A]/5 dark:bg-white/5 blur-3xl" />
    </div>
  );
}
