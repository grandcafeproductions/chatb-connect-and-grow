"use client";

import React from "react";
import clsx from "clsx";
// Usage expects Lucide React icon components to be passed in via props,
// e.g. import { Home, ChevronRight } from "lucide-react";

export const Breadcrumb = ({
  items,
  ariaLabel = "Breadcrumb",
  rtl = false,
  className,
  separatorIcon: SeparatorIcon, // optional Lucide icon as separator
  separatorClassName,
  linkClassName,
  currentClassName,
}) => {
  if (!items || items.length === 0) return null;

  const defaultLink =
    "inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-400 dark:hover:text-white";
  const defaultCurrent =
    "ms-1 text-sm font-medium text-gray-500 md:ms-2 dark:text-gray-400 inline-flex items-center";
  const sepBase = "w-3 h-3 text-gray-400 mx-1";

  return (
    <nav
      className={clsx("flex", className)}
      aria-label={ariaLabel}
      dir={rtl ? "rtl" : "ltr"}
    >
      <ol
        className={clsx(
          "inline-flex items-center space-x-1 md:space-x-2",
          rtl && "space-x-reverse"
        )}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const Icon = item.icon;

          return (
            <li
              key={idx}
              className={clsx("inline-flex items-center  text-xl h-fit", !isLast && "shrink-0")}
              aria-current={isLast ? "page" : undefined}
            >
              {idx > 0 && (
                <div className="flex items-center">
                  {SeparatorIcon ? (
                    <SeparatorIcon
                      className={clsx(sepBase, separatorClassName, rtl && "rotate-180")}
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className={clsx(sepBase, separatorClassName, rtl && "rotate-180")}
                      aria-hidden="true"
                    />
                  )}
                </div>
              )}

              {isLast || !item.href ? (
                <span className={clsx(defaultCurrent, currentClassName)}>
                  {Icon ? <Icon className="w-3 h-3 me-2.5" aria-hidden="true" /> : null}
                  {item.label}
                </span>
              ) : (
                <a href={item.href} className={clsx(defaultLink, linkClassName)}>
                  {Icon ? <Icon className="w-3 h-3 me-2.5" aria-hidden="true" /> : null}
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
