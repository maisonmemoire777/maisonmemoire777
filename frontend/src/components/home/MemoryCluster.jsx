// function MemoryCluster() {
//   return (
//     <>
//       <div className="absolute left-16 top-16 rotate-[-8deg] opacity-20">
//         <div className="h-24 w-24 rounded-full border border-[#CDB9A5]" />
//       </div>

//       <div className="absolute right-16 bottom-16 rotate-6 opacity-20">
//         <div className="h-28 w-20 rounded bg-[#EFE2CF] shadow-md" />
//       </div>

//       <div className="absolute left-32 bottom-20 rotate-3 bg-[#FFF4D8] px-4 py-2 rounded-sm shadow">
//         <p className="text-xs italic text-[#7B5B47]">
//           someday ♡
//         </p>
//       </div>
//     </>
//   );
// }

// export default MemoryCluster;
function MemoryCluster({ className = '' }) {
  return (
    <div className={`memory-cluster ${className}`} aria-hidden="true">
      {/* Faint ink ring */}
      <div className="cluster-ring absolute left-16 top-16 rotate-[-8deg] opacity-20">
        <div className="h-24 w-24 rounded-full border border-[#CDB9A5]" />
      </div>

      {/* Stray paper scrap */}
      <div className="cluster-paper absolute right-16 bottom-16 rotate-6 opacity-20">
        <div className="h-28 w-20 rounded bg-[#EFE2CF]" />
      </div>

      {/* Little handwritten note */}
      <div className="cluster-note absolute left-32 bottom-20 rotate-3 bg-[#FFF4D8] px-4 py-2 rounded-sm">
        <p className="cluster-note-text text-xs italic text-[#7B5B47]">
          someday ♡
        </p>
      </div>
    </div>
  );
}

export default MemoryCluster;