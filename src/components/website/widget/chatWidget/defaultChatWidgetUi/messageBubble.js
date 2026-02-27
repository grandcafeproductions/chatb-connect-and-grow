import React, { useState } from "react";
import { format, isToday, isYesterday } from "date-fns";
import ImageViewer from "@/components/agency/order/layout/messageLayout/imageViewer";
import AudioPlayer from "@/components/agency/order/layout/messageLayout/audioPlayer";
import FileMessage from "@/components/agency/order/layout/messageLayout/fileMessage";

const MessageBubble = ({ allMessages = [] }) => {
  const groupedMessages = groupMessagesByDate(allMessages);
  const [selectedImage, setSelectedImage] = useState(null);
  const data = {};

  const checkSender = (chat) => {
    if (!chat.senderId || !chat.clientId) {
      return true;
    }
    if (chat?.senderId == chat?.clientId) {
      return false;
    }
    return true;
  };

  const checkViewPermission = (chat) => {
    if (chat?.messageView) {
      if (chat?.messageView == data?.accountType?.accountTypeId?._id) {
        return true;
      } else {
        return false;
      }
    }
    return true;
  };

  return (
    <div className="flex flex-col space-y-4">
      {Object.entries(groupedMessages).map(([date, messages]) => (
        <div key={date}>
          {/* Date Header */}
          <div className="flex justify-center mb-2">
            <span className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs px-2 py-1 rounded-full">
              {formatDateHeader(new Date(date))}
            </span>
          </div>

          {/* Messages */}
          {messages.map(
            (chat) =>
              checkViewPermission(chat) && (
                <div
                  key={chat?._id}
                  className={`flex w-full ${
                    checkSender(chat) ? "justify-start" : "justify-end"
                  } mb-2`}
                >
                  <div className="flex flex-col max-w-[80%]">
                    {chat?.type === "component" ? (
                      <div
                        dangerouslySetInnerHTML={{ __html: chat?.message }}
                        className="text-sm dark:text-gray-100 max-w-2xl"
                      />
                    ) : (
                      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-4 shadow-sm max-w-sm">
                        {(chat?.type === "text" || !chat?.type) && (
                          <div className="text-sm whitespace-pre-wrap break-words dark:text-gray-100">
                            {" "}
                            {/* break-all */}
                            {chat?.message}
                          </div>
                        )}

                        {/* HTML Component */}
                        {chat?.type === "component" && (
                          <div
                            dangerouslySetInnerHTML={{ __html: chat?.message }}
                            className="text-sm dark:text-gray-100"
                          />
                        )}

                        {/* Audio Message */}
                        {chat?.type === "audio" && (
                          <AudioPlayer src={chat?.message} />
                        )}

                        {/* Image Message */}
                        {chat?.type === "image" && (
                          <div>
                            <div
                              className="cursor-pointer"
                              onClick={() => setSelectedImage(chat?.message)}
                            >
                              <img
                                src={chat?.message}
                                alt="Message"
                                className="w-48 h-48 object-cover rounded-lg"
                              />
                              {/* <Image
                                src={chat?.message}
                                width={300}
                                height={300}
                                alt="Message"
                                className="w-48 h-48 object-cover rounded-lg"
                              /> */}
                            </div>
                            {chat?.caption && (
                              <div className="text-sm mt-1 break-words w-48 dark:text-gray-300">
                                {chat?.caption}
                              </div>
                            )}
                          </div>
                        )}

                        {/* File Message */}
                        {chat?.type === "file" && (
                          <FileMessage
                            url={chat?.message}
                            contentType={
                              chat?.contentType || "application/octet-stream"
                            }
                          />
                        )}

                        {/* Video Message */}
                        {chat?.type === "video" && (
                          <div className="w-full max-w-xs">
                            <video
                              controls
                              className="rounded-lg w-full h-auto max-h-[500px] object-cover"
                              src={chat?.message}
                            >
                              Your browser does not support the video tag.
                            </video>
                            {chat?.caption && (
                              <div className="text-sm mt-1 break-words dark:text-gray-300">
                                {chat?.caption}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                    <div
                      className={`flex items-center mt-2 space-x-1 ${
                        checkSender(chat)
                          ? "text-gray-500 dark:text-gray-400 justify-start"
                          : "text-gray-500 dark:text-gray-400 justify-end"
                      }`}
                    >
                      <span className="text-xs">
                        {format(new Date(chat?.createdAt), "hh:mm a")}
                      </span>
                    </div>
                  </div>
                </div>
              )
          )}
        </div>
      ))}

      {/* Image Viewer Modal */}
      <ImageViewer
        src={selectedImage || ""}
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </div>
  );
};

function groupMessagesByDate(messages) {
  return messages.reduce((groups, message) => {
    const date = new Date(message.createdAt).toDateString();
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(message);
    return groups;
  }, {});
}

function formatDateHeader(date) {
  if (isToday(date)) {
    return "Today";
  } else if (isYesterday(date)) {
    return "Yesterday";
  } else {
    return format(date, "MMMM d, yyyy");
  }
}

export default MessageBubble;
