const DetailsSkeleton = () => {
  return (
    <div className="space-y-4 flex items-start gap-5 animate-pulse">
      {/* Image placeholder */}
      <div className="relative sm:h-[450px] h-[350px] sm:w-[318px] w-[250px] bg-gray-200 rounded-md" />

      {/* Text placeholders */}
      <div className="flex-1 space-y-3">
        <div className="h-10 w-2/3 bg-gray-200 rounded"></div>
        <div className="h-4 w-40 bg-gray-200 rounded"></div>
        <div className="h-4 w-52 bg-gray-200 rounded"></div>
        <div className="h-4 w-64 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
};


export default DetailsSkeleton