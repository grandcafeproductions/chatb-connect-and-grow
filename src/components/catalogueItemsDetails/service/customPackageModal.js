"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar as CalendarIcon, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { useRouter, useSearchParams } from "next/navigation";
import AlertModal from "@/components/ui/modal/alertModal";

// Default form configuration for JSON mode
const DEFAULT_FORM_CONFIG = {
  title: "Custom Request",
  description: "",
  // "Tell us about your dream vacation and we'll create a personalized package for you.",
  submitButtonText: "Send",
  fields: [
    // {
    //   id: "destination",
    //   // type: "select",
    //   type: "text",
    //   label: "Destination",
    //   placeholder: "Where would you like to go?",
    //   required: false,
    //   options: [
    //     { label: "Malaysia", value: "Malaysia" },
    //     { label: "Lakshadweep", value: "Lakshadweep" },
    //     { label: "Thailand", value: "Thailand" },
    //     { label: "Custom", value: "Custom" },
    //   ],
    // },
    // {
    //   id: "travel_date",
    //   type: "date",
    //   label: "Date",
    //   required: false,
    // },
    // {
    //   id: "duration",
    //   type: "number",
    //   label: "Duration",
    //   placeholder: "Duration in days",
    //   required: false,
    //   min: 1,
    //   max: 200,
    // },
    // {
    //   id: "travelers",
    //   type: "counter",
    //   label: "Number of Travelers",
    //   required: false,
    //   min: 1,
    //   max: 200,
    // },
    {
      id: "budget",
      type: "text",
      label: "Budget",
      required: false,
      placeholder: "What is your budget?",
    },

    {
      id: "special_notes",
      type: "textarea",
      label: "Special Requirements",
      placeholder: "Any special requests or requirements?",
    },
  ],
};

export function CustomPackageModal({
  open,
  onOpenChange,
  formConfig = DEFAULT_FORM_CONFIG,
}) {
  const [submitting, setSubmitting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // Initialize form data based on configuration
  const [formData, setFormData] = useState(() => {
    const initialData = {};
    formConfig.fields?.forEach((field) => {
      initialData[field.id] =
        field.defaultValue ||
        (field.type === "counter"
          ? field.min || 1
          : field.type === "number"
          ? field.min || 1
          : field.type === "date"
          ? undefined
          : "");
    });
    return initialData;
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleFieldChange = (fieldId, value) => {
    setFormData((prev) => ({
      ...prev,
      [fieldId]: value,
    }));
  };
  const generateChatMessage = (data) => {
    const title = formConfig.title || "Custom Package Request";

    let messageContent = `
    <div class="flex flex-col gap-3 
      bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-700 dark:to-gray-800
      border border-blue-200 dark:border-gray-600
      rounded-lg p-4 text-sm 
      text-gray-700 dark:text-gray-200 max-w-sm">
      
      <!-- Header -->
      <div class="flex items-start gap-3 border-b border-blue-200 dark:border-gray-600 pb-3">
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-1">
            <div class="w-6 h-6 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
            <h3 class="font-semibold text-blue-600 dark:text-blue-400 text-base">
              ${title}
            </h3>
          </div>
          
          <div class="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            <span>Submitted: ${new Date().toLocaleDateString()}</span>
          </div>
        </div>
      </div>
      
      <!-- Form Data -->
      <div class="space-y-4">
  `;

    // Add all form fields to message
    formConfig.fields?.forEach((field) => {
      const value = data[field.id];
      if (value !== undefined && value !== null && value !== "") {
        let displayValue = value;

        // Format date
        if (field.type === "date" && value) {
          try {
            const date = new Date(value);
            displayValue = date.toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            });
          } catch (error) {
            displayValue = value;
          }
        }

        // Find label for select options
        if (field.type === "select" && field.options) {
          const option = Array.isArray(field.options[0])
            ? field.options.find((opt) => opt.value === value)
            : field.options.find((opt) => opt === value);

          if (option) {
            displayValue = typeof option === "object" ? option.label : option;
          }
        }

        // Special handling for textarea fields (like special requirements)
        if (field.type === "textarea") {
          messageContent += `
          <div class="space-y-1">
            <div class="font-medium text-gray-600 dark:text-gray-300">
              ${field.label}:
            </div>
            <div class="bg-white/50 dark:bg-gray-800/50 p-1 rounded-lg border border-gray-200 dark:border-gray-700">
              <div class="text-gray-700  dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                ${displayValue}
              </div>
            </div>
          </div>
        `;
        } else {
          // Regular inline display for other fields
          messageContent += `
          <div class="flex justify-between items-start">
            <span class="font-medium text-gray-600 dark:text-gray-300">${
              field.label
            }:</span>
            <span class="text-right ${
              field.required
                ? "font-semibold text-blue-600 dark:text-blue-400"
                : "text-gray-700 dark:text-gray-300"
            } ${field.type === "textarea" ? "text-left max-w-[60%]" : ""}">
              ${displayValue}
            </span>
          </div>
        `;
        }
      }
    });

    messageContent += `
      </div>
    </div>
  `;

    return messageContent;
  };
  const renderField = (field) => {
    const value = formData[field.id] || field.defaultValue;

    switch (field.type) {
      case "text":
      case "email":
      case "tel":
        return (
          <Input
            type={field.type}
            placeholder={field.placeholder}
            value={value || ""}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            required={field.required}
          />
        );

      case "textarea":
        return (
          <Textarea
            placeholder={field.placeholder}
            value={value || ""}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            rows={3}
          />
        );

      case "select":
        const options = field.options || [];
        return (
          <Select
            value={value || ""}
            onValueChange={(val) => handleFieldChange(field.id, val)}
          >
            <SelectTrigger>
              <SelectValue
                placeholder={`Select ${field.label.toLowerCase()}`}
              />
            </SelectTrigger>
            <SelectContent>
              {options.map((option, index) => {
                if (typeof option === "string") {
                  return (
                    <SelectItem key={index} value={option}>
                      {option}
                    </SelectItem>
                  );
                } else {
                  return (
                    <SelectItem key={index} value={option.value}>
                      {option.label}
                    </SelectItem>
                  );
                }
              })}
            </SelectContent>
          </Select>
        );

      case "date":
        return (
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {value ? format(new Date(value), "PPP") : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={value ? new Date(value) : undefined}
                onSelect={(date) => handleFieldChange(field.id, date)}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        );

      case "number":
        return (
          <Input
            type="number"
            placeholder={field.placeholder}
            value={value || ""}
            onChange={(e) =>
              handleFieldChange(field.id, parseInt(e.target.value) || 0)
            }
            min={field.min}
            max={field.max}
            required={field.required}
          />
        );

      case "counter":
        return (
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                handleFieldChange(
                  field.id,
                  Math.max(field.min || 1, (value || 0) - 1)
                )
              }
            >
              -
            </Button>
            <span className="flex-1 text-center font-semibold">
              {value || field.min || 1}
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                handleFieldChange(
                  field.id,
                  Math.min(field.max || 99, (value || 0) + 1)
                )
              }
            >
              +
            </Button>
          </div>
        );

      case "checkbox":
        return (
          <div className="flex items-center space-x-2">
            <Checkbox
              id={field.id}
              checked={value || false}
              onCheckedChange={(checked) =>
                handleFieldChange(field.id, checked)
              }
            />
            <label
              htmlFor={field.id}
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              {field.label}
            </label>
          </div>
        );

      case "radio":
        const radioOptions = field.options || [];
        return (
          <RadioGroup
            value={value || ""}
            onValueChange={(val) => handleFieldChange(field.id, val)}
          >
            {radioOptions.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem
                  value={typeof option === "string" ? option : option.value}
                  id={`${field.id}-${index}`}
                />
                <Label htmlFor={`${field.id}-${index}`}>
                  {typeof option === "string" ? option : option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        );

      default:
        return (
          <Input
            placeholder={field.placeholder}
            value={value || ""}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            required={field.required}
          />
        );
    }
  };

  const showErrorToast = (title, description) => {
    setTimeout(() => {
      setSnackbar({
        open: true,
        message: description,
        severity: "error",
      });
    }, 100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate required fields
    const missingFields = formConfig.fields
      ?.filter((field) => field.required && !formData[field.id])
      .map((field) => field.label);

    if (missingFields && missingFields.length > 0) {
      showErrorToast(
        "Missing Information",
        `Please fill in: ${missingFields.join(", ")}`
      );
      return;
    }

    // Validate that at least one field has been filled
    const isAnyFieldFilled = formConfig.fields?.some((field) => {
      const value = formData[field.id];
      // Check against common "empty" values
      return value !== undefined && value !== null && value !== "";
    });

    if (!isAnyFieldFilled) {
      showErrorToast(
        "Empty Form",
        "Please fill in at least one field to submit your request."
      );
      return;
    }
    setSubmitting(true);

    try {
      // Format data before sending
      const formattedData = {};
      formConfig.fields?.forEach((field) => {
        const value = formData[field.id];
        if (value !== undefined && value !== null && value !== "") {
          if (field.type === "date" && value) {
            formattedData[field.id] = format(new Date(value), "yyyy-MM-dd");
          } else {
            formattedData[field.id] = value;
          }
        }
      });

      // Generate chat message
      const chatMessage = generateChatMessage(formattedData);

      // Store in localStorage for chat widget
      const chatData = {
        _id: `custom_${Date.now()}`,
        name: formConfig.title || "Custom Package Request",
        type: "custom_request",
        formData: formattedData,
        formConfig: formConfig,
        chatMessage: chatMessage,
        timestamp: new Date().toISOString(),
        source: "customPackageModal",
      };

      localStorage.setItem(
        "webProductDetailsRequest",
        JSON.stringify(chatData)
      );

      // Navigate to chat
      const currentPath = window.location.pathname;
      const params = new URLSearchParams(searchParams?.toString() || "");
      params.set("chat", "open");
      params.set("source", "customPackageRequest");

      const newUrl = `${
        window.innerWidth < 768 ? "/chat" : currentPath
      }?${params.toString()}`;

      router.push(newUrl);
      setSnackbar({
        open: true,
        message: "Your request has been sent to our team.",
        severity: "success",
      });
      // Reset form
      const resetData = {};
      formConfig.fields?.forEach((field) => {
        resetData[field.id] =
          field.defaultValue ||
          (field.type === "counter"
            ? field.min || 1
            : field.type === "number"
            ? field.min || 1
            : field.type === "date"
            ? undefined
            : "");
      });
      setFormData(resetData);

      onOpenChange(false);
    } catch (error) {
      console.error("Error submitting request:", error);
      setSnackbar({
        open: true,
        message: "There was an error submitting your request.",
        severity: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const formContent = (
    <div className="space-y-6">
      <div className="space-y-4">
        {formConfig.fields?.map((field) => (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id}>
              {field.label}{" "}
              {field.required && <span className="text-red-500">*</span>}
            </Label>
            {renderField(field)}
          </div>
        ))}
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side="bottom"
          className="min-h-[50vh] max-h-[80vh] flex overflow-y-auto flex-col p-0"
        >
          <SheetHeader className="px-6 pt-6 pb-4 border-b">
            <SheetTitle className="text-xl">{formConfig.title}</SheetTitle>
          </SheetHeader>

          <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
            <div className="flex-1 overflow-y-auto px-6 py-4 pb-24">
              {formContent}
            </div>

            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-4 flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="flex-1"
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  formConfig.submitButtonText || "Send "
                )}
              </Button>
            </div>
          </form>
        </SheetContent>
        <AlertModal setSnackbar={setSnackbar} snackbar={snackbar} />
      </Sheet>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{formConfig.title}</DialogTitle>
          {formConfig.description && (
            <p className="text-sm text-gray-500 mt-1">
              {formConfig.description}
            </p>
          )}
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {formContent}

          <div className="flex gap-3 pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                formConfig.submitButtonText || "Submit Request"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
      <AlertModal setSnackbar={setSnackbar} snackbar={snackbar} />
    </Dialog>
  );
}
