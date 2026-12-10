"use client";
import { getBusinessProfileWebsiteContactDataApi } from "@/api/businessProfileWebsite/businessProfileWebsitePublicApi";
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  Phone,
  Mail,
  Globe,
  MapPin,
  Building,
  FileText,
  Loader2,
  X,
  ExternalLink,
  ChevronRight,
  Clock,
  Shield,
  Copy,
  Check,
} from "lucide-react";

const ContactModal = ({ pageDetails }) => {
  const searchParams = useSearchParams();
  const modalQuery = searchParams.get("contact-modal");
  const [contactData, setContactData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (modalQuery === "open") {
      setOpen(true);
      const params = new URLSearchParams(searchParams.toString());
      params.delete("contact-modal");
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }
  }, [modalQuery]);

  const onOpenChange = (open) => {
    if (!open) {
      setOpen(false);
      setContactData(null);
    }
  };

  const getBusinessProfileWebsiteContactData = useCallback(async () => {
    if (!open || contactData) return;

    setIsLoading(true);
    try {
      const response = await getBusinessProfileWebsiteContactDataApi({
        accountTypeId: pageDetails?.accountTypeId,
      });
      setContactData(response?.data);
    } catch (error) {
      console.error("Error fetching contact data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [open, contactData, pageDetails?.accountTypeId]);

  useEffect(() => {
    if (open) {
      getBusinessProfileWebsiteContactData();
    }
  }, [open]);

  const copyToClipboard = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {}
  };

  // Extract GSTIN from address
  const extractGSTIN = (address) => {
    if (!address) return null;
    const gstinMatch = address.match(/GSTIN:?\s*([A-Z0-9]{15})/i);
    return gstinMatch ? gstinMatch[1] : null;
  };

  // Format phone number
  const formatPhone = (phone) => {
    if (!phone) return "";
    const cleaned = phone.toString().replace(/\D/g, "");
    if (cleaned.length === 10) {
      return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
    }
    return phone;
  };

  const gstin = contactData?.address ? extractGSTIN(contactData.address) : null;
  const formattedPhone = formatPhone(contactData?.businessPhone);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="h-[85vh] flex flex-col p-0 rounded-t-3xl overflow-hidden border-t border-gray-200"
      >
        {/* Pull Handle */}
        <div className="absolute top-3 left-1/2 transform -translate-x-1/2">
          <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
        </div>

        {/* Header - Sticky */}
        <div className="sticky top-0 z-20 bg-white border-b border-gray-100 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Building className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <SheetTitle className="text-lg font-bold text-gray-900">
                  Contact Details
                </SheetTitle>
                <p className="text-xs text-gray-500">
                  {contactData?.businessName
                    ? contactData.businessName
                    : "Get in touch"}
                </p>
              </div>
            </div>
            <button
              onClick={() => onOpenChange(false)}
              className="p-2 hover:bg-gray-100 active:bg-gray-200 rounded-full transition-colors"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto pb-20">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-64 px-4">
              <div className="relative mb-6">
                <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 blur-xl opacity-20 rounded-full"></div>
              </div>
              <p className="text-gray-600 font-medium">
                Loading contact info...
              </p>
              <p className="text-sm text-gray-400 mt-2">Just a moment</p>
            </div>
          ) : contactData ? (
            <div className="px-4 py-4 space-y-4">
              {/* Business Card */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-5 border border-blue-100">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900 mb-1 truncate">
                      {contactData.businessName}
                    </h2>
                    {gstin && (
                      <div className="flex items-center space-x-2 mt-2">
                        <Shield className="h-4 w-4 text-green-600" />
                        <span className="text-xs font-medium text-green-700 bg-green-50 px-2 py-1 rounded-full">
                          GST: {gstin}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-2 bg-white/80 rounded-xl backdrop-blur-sm">
                    <Building className="h-6 w-6 text-blue-600" />
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>Verified Business</span>
                </div>
              </div>

              {/* Contact List */}
              <div className="space-y-3">
                {/* Phone */}
                {contactData.businessPhone && (
                  <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm active:scale-[0.98] transition-transform">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className="p-2 bg-blue-50 rounded-lg">
                          <Phone className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 text-sm">
                            Phone Number
                          </h3>
                          <a
                            href={`tel:${contactData.businessPhone}`}
                            className="text-base text-blue-600 font-medium block mt-1"
                          >
                            {formattedPhone}
                          </a>
                          <p className="text-xs text-gray-500 mt-2">
                            Tap to call directly
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() =>
                            copyToClipboard(contactData.businessPhone, "Phone")
                          }
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          {copiedField === "Phone" ? (
                            <Check className="h-4 w-4 text-green-600" />
                          ) : (
                            <Copy className="h-4 w-4 text-gray-400" />
                          )}
                        </button>
                        <ChevronRight className="h-5 w-5 text-gray-300" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Email */}
                {contactData.businessEmail && (
                  <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm active:scale-[0.98] transition-transform">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className="p-2 bg-purple-50 rounded-lg">
                          <Mail className="h-5 w-5 text-purple-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 text-sm">
                            Email Address
                          </h3>
                          <a
                            href={`mailto:${contactData.businessEmail}`}
                            className="text-base text-purple-600 font-medium block mt-1 truncate"
                          >
                            {contactData.businessEmail}
                          </a>
                          <p className="text-xs text-gray-500 mt-2">
                            Tap to send email
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() =>
                            copyToClipboard(contactData.businessEmail, "Email")
                          }
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          {copiedField === "Email" ? (
                            <Check className="h-4 w-4 text-green-600" />
                          ) : (
                            <Copy className="h-4 w-4 text-gray-400" />
                          )}
                        </button>
                        <ChevronRight className="h-5 w-5 text-gray-300" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Website */}
                {contactData.businessWebsite && (
                  <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm active:scale-[0.98] transition-transform">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className="p-2 bg-green-50 rounded-lg">
                          <Globe className="h-5 w-5 text-green-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 text-sm">
                            Website
                          </h3>
                          <a
                            href={
                              contactData.businessWebsite.startsWith("http")
                                ? contactData.businessWebsite
                                : `https://${contactData.businessWebsite}`
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-base text-green-600 font-medium block mt-1 truncate flex items-center space-x-1"
                          >
                            <span className="truncate">
                              {contactData.businessWebsite.replace(
                                /^https?:\/\//,
                                ""
                              )}
                            </span>
                            <ExternalLink className="h-4 w-4 flex-shrink-0" />
                          </a>
                          <p className="text-xs text-gray-500 mt-2">
                            Tap to visit
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Address */}
                {contactData.address && (
                  <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-orange-50 rounded-lg">
                        <MapPin className="h-5 w-5 text-orange-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-sm mb-2">
                          Business Address
                        </h3>
                        <div className="text-gray-700 text-sm space-y-1 whitespace-pre-line">
                          {contactData.address
                            .split("\n")
                            .map((line, index) => (
                              <p
                                key={index}
                                className={index === 0 ? "font-medium" : ""}
                              >
                                {line}
                              </p>
                            ))}
                        </div>
                        <button
                          onClick={() =>
                            copyToClipboard(contactData.address, "Address")
                          }
                          className="mt-3 text-xs text-blue-600 font-medium flex items-center space-x-1"
                        >
                          {copiedField === "Address" ? (
                            <>
                              <Check className="h-3 w-3" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy Address</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 px-4">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Building className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">
                No Contact Information
              </h3>
              <p className="text-gray-500 text-center text-sm px-4">
                This business hasn't provided contact details yet. Check back
                soon.
              </p>
              <button
                onClick={() => onOpenChange(false)}
                className="mt-6 px-6 py-3 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 rounded-xl font-medium transition-colors"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default ContactModal;
