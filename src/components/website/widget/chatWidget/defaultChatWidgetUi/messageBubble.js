import React, { useState } from "react";
import { format, isToday, isYesterday } from "date-fns";
import ImageViewer from "@/components/agency/order/layout/messageLayout/imageViewer";
import AudioPlayer from "@/components/agency/order/layout/messageLayout/audioPlayer";
import FileMessage from "@/components/agency/order/layout/messageLayout/fileMessage";
import { formatToINR } from "@/utils/price/priceUtil";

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
                    ) : (chat?.type === "enquiry_request" || chat?.type === "enquiry") ? (
                      <EnquiryMessage message={chat?.message} />
                    ) : chat?.type === "quick_reply" ? (
                      <QuickReplyMessage message={chat?.message} />
                    ) : chat?.type === "order_summary" ||
                      chat?.type === "order_success" ? (
                      <OrderMessage message={chat?.message} />
                    ) : chat?.type === "payment_initiation" ? (
                      <PaymentInitiationMessage message={chat?.message} />
                    ) : chat?.type === "custom_topic" ? (
                      <CustomTopicMessage message={chat?.message} />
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
              ),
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

const EnquiryMessage = ({ message }) => {
  const renderEnquiryContent = () => {
    // Check if it's a multi-item enquiry (with price) or single item enquiry
    const hasMultipleItems = message?.items && Array.isArray(message.items);

    if (hasMultipleItems) {
      // Multi-item enquiry with pricing
      return (
        <div className="flex flex-col gap-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-4 text-sm text-gray-700 dark:text-gray-200 max-w-md">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-blue-200 dark:border-blue-600 pb-2">
            <h3 className="font-semibold text-blue-700 dark:text-blue-300">
              {message?.title || "Enquiry Request"}
            </h3>
            <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
              {message?.status || "Pending"}
            </span>
          </div>

          {/* Items List */}
          <div className="space-y-3">
            {message.items.map((item, idx) => (
              <div key={item.id || idx} className="flex items-start gap-3">
                {/* Media */}
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-10 h-10 object-cover rounded"
                  />
                ) : item.video ? (
                  <video
                    src={item.video}
                    className="w-10 h-10 object-cover rounded"
                    controls
                    muted
                  />
                ) : (
                  <div className="w-10 h-10 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center">
                    <span className="text-gray-500 dark:text-gray-400 text-xs">
                      No Image
                    </span>
                  </div>
                )}

                {/* Item Details */}
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{item.name}</h4>
                  {item.variant?.name && (
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Variant: {item.variant.name}
                    </p>
                  )}
                  {item.package?.name && (
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Package: {item.package.name}
                    </p>
                  )}
                  <div className="flex justify-between items-start mt-1">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Qty: {item.quantity}
                    </span>
                    <div className="flex flex-wrap gap-1 text-right">
                      {item.pricing.totalPrice.discount > 0 && (
                        <div className="text-xs text-gray-500 dark:text-gray-400 line-through">
                          {formatToINR(
                            item.pricing.totalPrice.original.toFixed(2),
                          )}
                        </div>
                      )}
                      <div className="text-xs font-medium">
                        {formatToINR(item.pricing.totalPrice.final.toFixed(2))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          {message.summary && (
            <div className="border-t border-blue-200 dark:border-blue-600 pt-3 mt-2">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-600 dark:text-gray-400">
                  Total Items:
                </span>
                <span className="font-medium">
                  {message.summary.totalItems}
                </span>
              </div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-600 dark:text-gray-400">
                  Total Quantity:
                </span>
                <span className="font-medium">
                  {message.summary.totalQuantity}
                </span>
              </div>
              {message.summary.pricing && (
                <div className="flex justify-between text-xs font-medium pt-1 border-t border-blue-200 dark:border-blue-600 mt-1">
                  <span>Total Amount:</span>
                  <span className="text-blue-700 dark:text-blue-300">
                    {formatToINR(message.summary.pricing.finalTotal.toFixed(2))}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Buyer Message */}
          {message.buyerMessage && (
            <div className="border-t border-blue-200 dark:border-blue-600 pt-3 mt-2">
              <div className="bg-white dark:bg-gray-700 rounded-md p-3 border border-gray-200 dark:border-gray-600">
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 font-medium">
                  Buyer's Message:
                </p>
                <p className="text-xs text-gray-700 dark:text-gray-300 leading-tight">
                  {message.buyerMessage.text}
                </p>
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
                <p>Enquiry request sent for review and quotation</p>
              </div>
            </div>
          )}
        </div>
      );
    } else {
      // Single item enquiry without pricing
      const item = message?.item;
      if (!item) return null;

      return (
        <div className="flex items-start gap-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-3 text-left text-gray-800 dark:text-gray-100 max-w-sm">
          {/* Media */}
          {item.image ? (
            <img
              src={item.image}
              alt={item.name}
              className="w-12 h-12 object-cover rounded-lg flex-shrink-0 border border-gray-200 dark:border-gray-600"
            />
          ) : item.video ? (
            <video
              src={item.video}
              className="w-12 h-12 object-cover rounded-lg flex-shrink-0 border border-gray-200 dark:border-gray-600"
              controls
            />
          ) : null}

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start mb-2 gap-2">
              <h3 className="font-semibold text-sm truncate">{item.name}</h3>
              <span className="bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-200 text-xs px-2 py-1 rounded-full whitespace-nowrap flex-shrink-0 capitalize">
                {item.type === "service" ? "Service" : "Product"} Enquiry
              </span>
            </div>

            {item.description && (
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 line-clamp-2 leading-relaxed">
                {item.description}
              </p>
            )}

            {item.variant && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                Variant: {item.variant.name}
              </p>
            )}

            {item.package && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                Package: {item.package.name}
              </p>
            )}

            <div className="bg-white dark:bg-gray-600 rounded-md p-2 text-xs border border-gray-200 dark:border-gray-500">
              <p className="text-gray-600 dark:text-gray-300 mb-1 font-medium">
                Buyer's Message:
              </p>
              <p className="text-gray-700 dark:text-gray-200 leading-tight">
                {message.buyerMessage?.text ||
                  `I'm interested in this ${
                    item.type === "service" ? "service" : "product"
                  }. Please share more details about availability, pricing, and delivery options.`}
              </p>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="flex flex-col min-w-60 max-w-md">
      {renderEnquiryContent()}
    </div>
  );
};

// Quick Reply Component
const QuickReplyMessage = ({ message }) => {
  const icon = message?.icon || "";
  const getIcon = () => {
    switch (icon) {
      case "clock":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        );
      case "check":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
        );
      case "info":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        );
      default:
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        );
    }
  };
  return (
    <div className="flex flex-col min-w-60 max-w-md">
      <div className="flex items-start gap-2 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-3 text-sm text-gray-700 dark:text-gray-300 mx-auto max-w-md">
        {getIcon()}
        <div>
          <p className="font-medium">{message?.title || ""}</p>
          <p className="mt-1 text-xs">{message?.message || ""}</p>
        </div>
      </div>
    </div>
  );
};

const OrderMessage = ({ message }) => {
  const {
    type,
    title,
    orderId,
    orderIds,
    items,
    orderSummary,
    status,
    trackOrderUrl,
    thankYouMessage,
  } = message;

  const getStatusColor = () => {
    if (status === "completed" || status === "success") {
      return "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200";
    }
    if (status === "pending") {
      return "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200";
    }
    if (status === "failed") {
      return "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200";
    }
    return "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200";
  };

  const getStatusText = () => {
    if (status === "completed") return "Payment Received";
    if (status === "success") return "Success";
    if (status === "pending") return "Pending";
    if (status === "failed") return "Failed";
    return status || "Processing";
  };

  const renderMedia = (item) => {
    if (item.image) {
      return (
        <img
          src={item.image}
          alt={item.name}
          className="w-10 h-10 object-cover rounded"
        />
      );
    }
    if (item.video) {
      return (
        <video
          src={item.video}
          className="w-10 h-10 object-cover rounded"
          controls
          muted
        />
      );
    }
    return (
      <div className="w-10 h-10 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center">
        <span className="text-gray-500 dark:text-gray-400 text-xs">
          No Image
        </span>
      </div>
    );
  };

  const renderItemDetails = (item) => {
    return (
      <div className="flex-1">
        <h4 className="font-medium text-sm">{item.name}</h4>
        {item.variant?.name && (
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Variant: {item.variant.name}
          </p>
        )}
        {item.package?.name && (
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Package: {item.package.name}
          </p>
        )}
        <div className="flex justify-between items-start mt-1">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Qty: {item.quantity}
          </span>
          <div className="flex flex-wrap gap-1 text-right">
            {item.pricing?.totalPrice?.discount > 0 && (
              <div className="text-xs text-gray-500 dark:text-gray-400 line-through">
                {formatToINR(item.pricing.totalPrice.original.toFixed(2))}
              </div>
            )}
            <div className="text-xs font-medium">
              {formatToINR(
                (
                  item.pricing?.totalPrice?.final ||
                  item.pricing?.totalPrice?.final
                ).toFixed(2),
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col min-w-60 max-w-md">
      <div className="flex flex-col gap-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4 text-sm text-gray-700 dark:text-gray-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-blue-600 dark:text-blue-400">
              {title}
            </h3>
          </div>
          <span className={`text-xs px-2 py-1 rounded ${getStatusColor()}`}>
            {getStatusText()}
          </span>
        </div>

        {/* Order IDs */}
        {orderIds && orderIds.length > 0 && (
          <div className="flex flex-col gap-2">
            {orderIds.map((id, index) => (
              <div key={id} className="flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  Order #{index + 1}:
                </span>
                <span className="text-xs font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                  {id}
                </span>
              </div>
            ))}
          </div>
        )}

        {orderId && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">Order ID:</span>
            <span className="text-xs font-mono bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
              {orderId}
            </span>
          </div>
        )}

        {/* Items List */}
        {items && items.length > 0 && (
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {items.map((item, idx) => (
              <div key={item.id || idx} className="flex items-start gap-3">
                {renderMedia(item)}
                {renderItemDetails(item)}
              </div>
            ))}
          </div>
        )}

        {/* Order Summary */}
        {orderSummary && (
          <div className="border-t border-gray-200 dark:border-gray-600 pt-3 mt-2">
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <span>Subtotal:</span>
                <span>{formatToINR(orderSummary.subtotal || 0)}</span>
              </div>
              {orderSummary.totalDiscount > 0 && (
                <div className="flex justify-between items-center text-green-500 dark:text-green-400">
                  <span>Discount:</span>
                  <span>-{formatToINR(orderSummary.totalDiscount)}</span>
                </div>
              )}
              {orderSummary.isShippingAvailable &&
                !orderSummary.shippingIssues && (
                  <div className="flex justify-between items-center">
                    <span>Shipping Cost:</span>
                    {orderSummary.shippingCost === 0 ? (
                      <span className="text-green-500 dark:text-green-400">
                        Free Shipping
                      </span>
                    ) : (
                      <span>{formatToINR(orderSummary.shippingCost)}</span>
                    )}
                  </div>
                )}
              <div className="flex justify-between items-center font-medium border-t border-gray-200 dark:border-gray-600 pt-2">
                <span>Total:</span>
                <span>{formatToINR(orderSummary.total || 0)}</span>
              </div>
            </div>

            {thankYouMessage && (
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                <p>{thankYouMessage}</p>
              </div>
            )}

            {trackOrderUrl && (
              <div className="text-center mt-3">
                <a
                  href={trackOrderUrl}
                  className="inline-block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 no-underline dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  Track Your Order
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const PaymentInitiationMessage = ({ message }) => {
  const { title, items, orderSummary } = message;

  const renderMedia = (item) => {
    if (item.image) {
      return (
        <img
          src={item.image}
          alt={item.name}
          className="w-12 h-12 object-cover rounded-lg"
        />
      );
    }
    if (item.video) {
      return (
        <div className="relative w-12 h-12 bg-gray-200 rounded-lg overflow-hidden dark:bg-gray-700">
          <video
            src={item.video}
            className="w-full h-full object-cover"
            muted
          />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <svg
              className="w-4 h-4 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      );
    }
    return (
      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center dark:bg-gray-700">
        <svg
          className="w-5 h-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>
    );
  };

  return (
    <div className="flex flex-col min-w-60 max-w-md">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-sm dark:bg-blue-900/20 dark:border-blue-800">
        <div className="text-center">
          <h3 className="font-bold text-blue-800 text-lg mb-1 dark:text-blue-300">
            {title || "Payment Initiated"}
          </h3>
          <p className="text-blue-600 text-sm mb-3 dark:text-blue-400">
            Your payment session is ready
          </p>
        </div>

        <div className="mb-4">
          <h4 className="font-medium text-gray-700 mb-2 dark:text-gray-300">
            Order Items ({items?.length || 0})
          </h4>
          <div className="space-y-2">
            {items?.map((item, idx) => (
              <div
                key={item.id || idx}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors dark:hover:bg-gray-700/50"
              >
                {renderMedia(item)}
                <div className="flex-1 min-w-0">
                  <h5 className="font-medium text-gray-900 truncate dark:text-white">
                    {item.name}
                  </h5>
                  <div className="flex items-center space-x-2 mt-1">
                    {item.variant?.name && (
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full dark:bg-blue-900 dark:text-blue-200">
                        {item.variant.name}
                      </span>
                    )}
                    {item.package?.name && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full dark:bg-green-900 dark:text-green-200">
                        {item.package.name}
                      </span>
                    )}
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      ×{item.quantity}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  {item.pricing?.totalPrice?.discount > 0 && (
                    <div className="text-xs text-gray-400 line-through dark:text-gray-500">
                      {formatToINR(item.pricing.totalPrice.original.toFixed(2))}
                    </div>
                  )}
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {formatToINR(item.pricing.totalPrice.final.toFixed(2))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-600 pt-3 mt-2 text-sm text-gray-700 dark:text-gray-300">
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <span>Subtotal:</span>
              <span>{formatToINR(orderSummary?.subtotal || 0)}</span>
            </div>
            {orderSummary?.totalDiscount > 0 && (
              <div className="flex justify-between items-center text-green-500 dark:text-green-400">
                <span>Discount:</span>
                <span>-{formatToINR(orderSummary?.totalDiscount)}</span>
              </div>
            )}
            {orderSummary?.isShippingAvailable &&
              !orderSummary?.shippingIssues && (
                <div className="flex justify-between items-center">
                  <span>Shipping Cost:</span>
                  {orderSummary?.shippingCost === 0 ? (
                    <span className="text-green-500 dark:text-green-400">
                      Free Shipping
                    </span>
                  ) : (
                    <span>{formatToINR(orderSummary?.shippingCost)}</span>
                  )}
                </div>
              )}
            <div className="flex justify-between items-center font-medium border-t border-gray-200 dark:border-gray-600 pt-2">
              <span>Total:</span>
              <span>{formatToINR(orderSummary?.total || 0)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


const CustomTopicMessage = ({ message }) => {
  const { title, description, image, price } = message;

  return (
    <div className="flex flex-col min-w-60 max-w-md">
      <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-3 text-left text-sm text-gray-700 dark:text-gray-200">
        {image && (
          <img
            src={image}
            alt={title}
            className="w-6 h-6 object-contain"
          />
        )}
        <div className="flex-1">
          {title && <h3 className="font-medium">{title}</h3>}
          {description && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {description}
            </p>
          )}
        </div>
        {price && (
          <span className="text-xs bg-white dark:bg-gray-800 text-[var(--primary-color)] dark:text-[var(--primary-color-dark)] px-2 py-1 rounded">
            {price}
          </span>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
