import React from "react";
import { AlertCircle, CheckCircle, Info, XCircle } from "lucide-react";

const Alert = ({
  children,
  variant = "info",
  title,
  className = "",
  icon = true,
}) => {
  const variantClasses = {
    info: "bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-100 dark:border-blue-700",
    success:
      "bg-green-50 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-100 dark:border-green-700",
    warning:
      "bg-yellow-50 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-100 dark:border-yellow-700",
    error:
      "bg-red-50 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-100 dark:border-red-700",
  };

  const variantIcons = {
    info: <Info className="h-5 w-5 text-blue-500 dark:text-blue-300" />,
    success: (
      <CheckCircle className="h-5 w-5 text-green-500 dark:text-green-300" />
    ),
    warning: (
      <AlertCircle className="h-5 w-5 text-yellow-500 dark:text-yellow-300" />
    ),
    error: <XCircle className="h-5 w-5 text-red-500 dark:text-red-300" />,
  };

  return (
    <div
      className={`rounded-md border p-4 ${variantClasses[variant]} ${className}`}
    >
      <div className="flex">
        {icon && (
          <div className="flex-shrink-0 mr-3">{variantIcons[variant]}</div>
        )}
        <div>
          {title && <h3 className="text-sm font-medium mb-1">{title}</h3>}
          <div className="text-sm">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Alert;
