function BackgroundDecor() {
  return (
    <>
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-yellow-100 opacity-40 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-amber-100 opacity-20 blur-[100px]" />
      <div className="absolute top-24 right-24 h-32 w-32 rounded-full border border-[#D8C6B0] opacity-20"></div>
      <div className="absolute bottom-20 left-20 h-20 w-20 rounded-full border border-[#D8C6B0] opacity-20"></div>
    </>
  );
}

export default BackgroundDecor;
