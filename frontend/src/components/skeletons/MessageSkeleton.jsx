const MessageSkeleton = () => {
  // Create 6 skeleton items representing alternate messages
  const skeletonItems = Array(6).fill(null);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {skeletonItems.map((_, idx) => (
        <div key={idx} className={`chat ${idx % 2 === 0 ? "chat-start" : "chat-end"}`}>
          {/* Avatar Skeleton */}
          <div className="chat-image avatar">
            <div className="w-10 h-10 rounded-full skeleton" />
          </div>

          {/* Header Skeleton */}
          <div className="chat-header mb-1">
            <div className="skeleton h-4 w-16" />
          </div>

          {/* Bubble Skeleton */}
          <div className="chat-bubble bg-transparent p-0">
            <div className="skeleton h-16 w-[200px]" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default MessageSkeleton;
