import React, { useCallback, useEffect, useState } from "react";
import {
  MapPin,
  Plus,
  Edit2,
  Trash2,
  Home,
  Building,
  Check,
  X,
  Star,
} from "lucide-react";
import {
  websiteAddDeliveryAddressApi,
  websiteDeleteDeliveryAddressApi,
  websiteGetCustomerDeliveryAddressApi,
  websiteUpdateDeliveryAddressApi,
} from "@/api/businessWebsite/chatWidget/chatWidgetApi";
import AlertModal from "@/components/ui/modal/alertModal";
import { countryOptions } from "@/utils/countryOptions/countryOptions";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/businessProfileTemplate/context/v1CartContext";
import LeafletSelectCoordinates from "@/components/leaflet/coordinates/leafletSelectCoordinates";

const DeliveryAddressUI = ({ pageDetails }) => {
  const { customerAuthData } = useCart();
  const [addresses, setAddresses] = useState([]);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showAddAddressForm, setShowAddAddressForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [newAddress, setNewAddress] = useState({
    type: "home",
    name: "Home",
    fullName: "",
    countryCode: "+91",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    isDefault: false,
    lat: null,
    lng: null,
  });

  const [pincodeValidating, setPincodeValidating] = useState(false);
  const [pincodeError, setPincodeError] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState(null);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [pincodeValid, setPincodeValid] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [showSelectCoordinates, setShowSelectCoordinates] = useState(false);
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (addresses.length > 0) {
      setSelectedAddress(
        addresses.find((addr) => addr.isDefault) || addresses[0],
      );
    }
  }, [addresses]);

  const getCustomerDeliveryAddress = useCallback(async () => {
    try {
      setLoading(true);
      const response = await websiteGetCustomerDeliveryAddressApi({
        customerId: customerAuthData?.customerId,
      });
      if (response?.message === "success" && response?.data) {
        setAddresses(response?.data || []);
        setSelectedAddress(
          response?.data?.find((addr) => addr?.isDefault) ||
            response?.data[0] ||
            null,
        );
      } else {
        setAddresses([]);
      }
    } catch (error) {
      console.error(error);
      setSnackbar({
        open: true,
        message: "Failed to load addresses",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  }, [customerAuthData]);

  useEffect(() => {
    if (customerAuthData) {
      getCustomerDeliveryAddress();
    }
  }, [customerAuthData]);

  const validatePincode = async (pincode) => {
    setPincodeValidating(true);
    setPincodeError("");

    try {
      const response = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`,
      );
      const data = await response.json();

      if (
        data[0].Status === "Success" &&
        data[0].PostOffice &&
        data[0].PostOffice.length > 0
      ) {
        setDeliveryLocation(data[0].PostOffice[0]);
        setNewAddress((prev) => ({
          ...prev,
          city: data?.[0]?.PostOffice?.[0]?.District || "",
          state: data?.[0]?.PostOffice?.[0]?.State || "",
        }));
        setPincodeError("");
        setPincodeValid(true);
      } else {
        setDeliveryLocation(null);
        setPincodeError("Not found");
        setPincodeValid(true);
      }
    } catch (error) {
      setPincodeError("Unable to validate pincode");
      setDeliveryLocation(null);
      setPincodeValid(true);
    } finally {
      setPincodeValidating(false);
    }
  };

  const handlePincodeChange = (pincode) => {
    const onlyNumbers = pincode.replace(/[^0-9]/g, "");
    const cleanPincode = onlyNumbers.slice(0, 6);
    setNewAddress((prev) => ({ ...prev, pincode: cleanPincode }));
    if (cleanPincode.length === 6) {
      validatePincode(cleanPincode);
    } else {
      setPincodeValid(null);
    }
  };

  const handleAddAddress = async () => {
    try {
      setPincodeError("");
      // Basic validation
      if (!newAddress?.fullName?.trim()) {
        return setSnackbar({
          open: true,
          message: "Please enter your full name.",
          severity: "error",
        });
      }
      if (!newAddress?.phone || newAddress.phone.length < 10) {
        return setSnackbar({
          open: true,
          message: "Please enter a valid phone number.",
          severity: "error",
        });
      }
      if (!newAddress?.addressLine1?.trim()) {
        return setSnackbar({
          open: true,
          message: "Please enter your address.",
          severity: "error",
        });
      }
      if (!newAddress?.pincode || !/^\d{6}$/.test(newAddress?.pincode)) {
        return setSnackbar({
          open: true,
          message: "Please enter a valid 6-digit pincode.",
          severity: "error",
        });
      }
      if (!newAddress?.city?.trim()) {
        return setSnackbar({
          open: true,
          message: "Please enter your city.",
          severity: "error",
        });
      }
      if (!newAddress?.state?.trim()) {
        return setSnackbar({
          open: true,
          message: "Please enter your state.",
          severity: "error",
        });
      }

      if (!newAddress?.lat || !newAddress?.lng) {
        return setSnackbar({
          open: true,
          message: "Please select a location on map.",
          severity: "error",
        });
      }

      // Send to API
      const response = await websiteAddDeliveryAddressApi({
        customerId: customerAuthData?.customerId,
        deliveryAddress: newAddress,
      });

      if (response?.message === "success" && response?.data) {
        setAddresses(response?.data || []);
        resetForm();
        setSnackbar({
          open: true,
          message: "Address added successfully!",
          severity: "success",
        });
      } else {
        setSnackbar({
          open: true,
          message: response.message || "Failed to add address",
          severity: "error",
        });
      }
    } catch (error) {
      console.error(error);
      setSnackbar({
        open: true,
        message: error.message || "Failed to add address",
        severity: "error",
      });
    }
  };

  const handleEditAddress = (address) => {
    if (!address) return;
    setEditingAddressId(address?._id);
    setNewAddress({
      ...address,
      countryCode: address.countryCode || "+91",
    });
    setShowAddAddressForm(true);
    setPincodeValid(true);
    setShowAddressModal(false);
  };

  const handleUpdateAddress = async () => {
    try {
      setPincodeError("");
      if (
        !newAddress?.fullName?.trim() ||
        !newAddress?.phone ||
        !newAddress?.addressLine1?.trim() ||
        !newAddress?.pincode ||
        !/^\d{6}$/.test(newAddress?.pincode) ||
        !newAddress?.city?.trim() ||
        !newAddress?.state?.trim()
      ) {
        return setSnackbar({
          open: true,
          message: "Please enter valid details",
          severity: "error",
        });
      }

      if (!newAddress?.lat || !newAddress?.lng) {
        return setSnackbar({
          open: true,
          message: "Please select a location on map.",
          severity: "error",
        });
      }

      const response = await websiteUpdateDeliveryAddressApi({
        customerId: customerAuthData?.customerId,
        addressId: editingAddressId,
        updatedAddress: newAddress,
      });
      if (response?.message === "success" && response?.data) {
        setAddresses(response?.data || []);
        resetForm();
        setSnackbar({
          open: true,
          message: "Address updated successfully!",
          severity: "success",
        });
      } else {
        setSnackbar({
          open: true,
          message: response.message || "Failed to update address",
          severity: "error",
        });
      }
    } catch (error) {
      console.error(error);
      setSnackbar({
        open: true,
        message: "Failed to update address",
        severity: "error",
      });
    }
  };

  const handleDeleteAddress = async (addressId) => {
    try {
      const response = await websiteDeleteDeliveryAddressApi({
        customerId: customerAuthData?.customerId,
        addressId: addressId,
      });

      if (response?.success) {
        setAddresses((prev) => prev.filter((addr) => addr?._id !== addressId));
        setSelectedAddress((prev) => (prev?._id === addressId ? null : prev));
        setSnackbar({
          open: true,
          message: "Address deleted successfully!",
          severity: "success",
        });
      } else {
        setSnackbar({
          open: true,
          message: "Failed to delete address",
          severity: "error",
        });
      }
    } catch (error) {
      console.error("Error deleting address:", error);
      setSnackbar({
        open: true,
        message: "Failed to delete address",
        severity: "error",
      });
    }
  };

  const handleSetDefaultAddress = async (addressId) => {
    try {
      const addressToUpdate = addresses.find((addr) => addr._id === addressId);
      if (!addressToUpdate) return;

      const updatedAddress = { ...addressToUpdate, isDefault: true };

      const response = await websiteUpdateDeliveryAddressApi({
        customerId: customerAuthData?.customerId,
        addressId: addressId,
        updatedAddress: updatedAddress,
      });

      if (response?.message === "success" && response?.data) {
        setAddresses(response.data);
        setSelectedAddress(updatedAddress);
        setSnackbar({
          open: true,
          message: "Default address updated!",
          severity: "success",
        });
      }
    } catch (error) {
      console.error("Error setting default address:", error);
      setSnackbar({
        open: true,
        message: "Failed to set default address",
        severity: "error",
      });
    }
  };

  const resetForm = () => {
    setNewAddress({
      type: "home",
      name: "",
      fullName: "",
      countryCode: "+91",
      phone: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      pincode: "",
      isDefault: false,
      lat: null,
      lng: null,
    });
    setShowAddAddressForm(false);
    setEditingAddressId(null);
    setPincodeValid(null);
    setDeliveryLocation(null);
    setPincodeError("");
  };

  const getAddressIcon = (type) => {
    switch (type) {
      case "home":
        return <Home className="w-5 h-5" />;
      case "work":
        return <Building className="w-5 h-5" />;
      default:
        return <MapPin className="w-5 h-5" />;
    }
  };

  const getAddressTypeColor = (type) => {
    switch (type) {
      case "home":
        return "text-green-600 bg-green-50 border-green-200";
      case "work":
        return "text-blue-600 bg-blue-50 border-blue-200";
      default:
        return "text-purple-600 bg-purple-50 border-purple-200";
    }
  };

  return (
    <>
      {/* Main Address Management Section */}
      <div className="max-w-4xl min-h-screen  mx-auto p-6">
        {/* Header */}
        {/* <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Addresses</h1>
            <p className="text-gray-600 mt-1">Manage your delivery addresses</p>
          </div>
          <button
            onClick={() => setShowAddAddressForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add New Address
          </button>
        </div> */}
        <div className="flex items-center mb-6">
          {/* Back Button for Mobile */}
          {/* <button
            onClick={() => router.back()} // or your custom back handler
            className="lg:hidden mr-3 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg
              className="w-5 h-5 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button> */}

          {/* Title Section */}
          <div className="flex-1">
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900">
              My Addresses
            </h1>
            <p className="text-gray-600 text-sm lg:text-base mt-1">
              Manage your delivery addresses
            </p>
          </div>

          {/* Add Address Button */}
          <button
            onClick={() => setShowAddAddressForm(true)}
            className="bg-blue-600 text-white px-3 lg:px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1 lg:gap-2 text-sm lg:text-base"
          >
            <Plus className="w-4 h-4 lg:w-5 lg:h-5" />
            <span className="hidden sm:inline">Add New Address</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}

        {/* Empty State */}
        {!loading && addresses.length === 0 && (
          <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
            <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No addresses yet
            </h3>
            <p className="text-gray-600 mb-4">
              Add your first delivery address to get started
            </p>
            <button
              onClick={() => setShowAddAddressForm(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add Your First Address
            </button>
          </div>
        )}

        {/* Addresses Grid */}
        {!loading && addresses.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {addresses.map((address) => (
              <div
                key={address?._id}
                className={`border rounded-xl p-4 transition-all ${
                  address?.isDefault
                    ? "border-blue-500 bg-blue-50 shadow-sm"
                    : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                }`}
              >
                {/* Header */}
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <div
                      className={`p-2 rounded-lg ${getAddressTypeColor(
                        address?.type,
                      )}`}
                    >
                      {getAddressIcon(address?.type)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {address?.name || "Address"}
                      </h3>
                      {address?.isDefault && (
                        <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                          <Star className="w-3 h-3 fill-current" />
                          Default
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    {!address?.isDefault && (
                      <button
                        onClick={() => handleSetDefaultAddress(address?._id)}
                        className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Set as default"
                      >
                        <Star className="w-4 h-4 text-gray-400 hover:text-yellow-500" />
                      </button>
                    )}
                    <button
                      onClick={() => handleEditAddress(address)}
                      className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Edit address"
                    >
                      <Edit2 className="w-4 h-4 text-gray-600" />
                    </button>
                    {addresses.length > 1 && (
                      <button
                        onClick={() => handleDeleteAddress(address?._id)}
                        className="p-1 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete address"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Address Details */}
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="font-medium">{address?.fullName}</div>
                  <div>
                    {address?.addressLine1}
                    {address?.addressLine2 && `, ${address?.addressLine2}`}
                  </div>
                  <div>
                    {address?.city}, {address?.state} - {address?.pincode}
                  </div>
                  <div className="text-gray-600">
                    {address?.countryCode || "+91"} {address?.phone}
                  </div>
                </div>

                {/* Selection Button */}
                <div className="mt-4 pt-3 border-t border-gray-200">
                  <button
                    onClick={() => {
                      setSelectedAddress(address);
                      setShowAddressModal(false);
                    }}
                    className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                      selectedAddress?._id === address?._id
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {selectedAddress?._id === address?._id
                      ? "Selected"
                      : "Select this address"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Address Form Modal */}
      {showAddAddressForm && (
        // <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center mb-10   z-50 animate-in fade-in duration-300">
          <div className="bg-white w-full rounded-t-xl mb-4 max-h-[80vh] overflow-aouto animate-in slide-in-from-bottom duration-300">
            <div className="p-6 border-b flex items-center justify-between">
              <h3 className="text-xl font-semibold">
                {editingAddressId ? "Edit Address" : "Add New Address"}
              </h3>
              <button
                onClick={resetForm}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {showSelectCoordinates ? (
              <>
                <LeafletSelectCoordinates
                  onAddressSelect={(addressData) => {
                    setNewAddress((prev) => ({ ...prev, ...addressData }));
                  }}
                  initialLocation={{
                    lat: newAddress?.lat || 10.1632,
                    lng: newAddress?.lng || 76.6413,
                    locationAddress: newAddress?.locationAddress || {},
                  }} // Optional initial location
                  onBack={() => setShowSelectCoordinates(false)}
                  needDefaultLocation={!newAddress?.lat && !newAddress?.lng}
                />
              </>
            ) : (
              <>
                <div className="overflow-y-auto max-h-[60vh] p-6 space-y-6">
                  {/* Address Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Address Type
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { value: "home", label: "Home", icon: Home },
                        { value: "work", label: "Work", icon: Building },
                        { value: "other", label: "Other", icon: MapPin },
                      ].map(({ value, label, icon: Icon }) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() =>
                            setNewAddress((prev) => ({
                              ...prev,
                              type: value,
                              name: label,
                            }))
                          }
                          className={`p-4 border-2 rounded-xl flex flex-col items-center gap-2 transition-all ${
                            newAddress?.type === value
                              ? "border-blue-500 bg-blue-50 text-blue-600"
                              : "border-gray-200 hover:border-gray-300 text-gray-600"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                          <span className="text-sm font-medium">{label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Form Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Address Label */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address Label
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Home, Office, etc."
                        value={newAddress?.name}
                        onChange={(e) =>
                          setNewAddress((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    {/* Full Name */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="Enter full name"
                        value={newAddress?.fullName}
                        onChange={(e) =>
                          setNewAddress((prev) => ({
                            ...prev,
                            fullName: e.target.value,
                          }))
                        }
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    {/* Phone */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <div className="flex">
                        <select
                          value={newAddress.countryCode}
                          onChange={(e) =>
                            setNewAddress((prev) => ({
                              ...prev,
                              countryCode: e.target.value,
                            }))
                          }
                          className="w-1/3 px-3 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 border-r-0"
                        >
                          {countryOptions.map((country, index) => (
                            <option
                              key={`${country.code}-${country.country}-${index}`}
                              value={country.code}
                            >
                              {country.code}
                            </option>
                          ))}
                        </select>
                        <input
                          type="tel"
                          value={newAddress?.phone}
                          onChange={(e) => {
                            const value = e.target.value
                              .replace(/\D/g, "")
                              .slice(0, 10);
                            setNewAddress((prev) => ({
                              ...prev,
                              phone: value,
                            }));
                          }}
                          required
                          placeholder="Phone number"
                          className="flex-1 px-3 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    {/* Address Line 1 */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address Line 1 *
                      </label>
                      <input
                        type="text"
                        placeholder="House No, Building, Street"
                        value={newAddress?.addressLine1}
                        onChange={(e) =>
                          setNewAddress((prev) => ({
                            ...prev,
                            addressLine1: e.target.value,
                          }))
                        }
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    {/* Address Line 2 */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address Line 2
                      </label>
                      <input
                        type="text"
                        placeholder="Landmark, Area (Optional)"
                        value={newAddress?.addressLine2}
                        onChange={(e) =>
                          setNewAddress((prev) => ({
                            ...prev,
                            addressLine2: e.target.value,
                          }))
                        }
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Delivery Location *
                      </label>

                      {newAddress?.lat && newAddress?.lng ? (
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div
                            onClick={() => setShowSelectCoordinates(true)}
                            className="flex items-start gap-3 cursor-pointer"
                          >
                            <div className="flex-shrink-0">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <svg
                                  className="w-5 h-5 text-blue-600"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                  />
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                  />
                                </svg>
                              </div>
                            </div>

                            <div className="flex-1">
                              {/* Display fullAddress if available */}
                              {newAddress?.locationAddress?.fullAddress && (
                                <div className="mb-2 flex justify-between gap-2">
                                  <p className="text-sm text-gray-700 bg-white p-2 rounded border border-gray-200">
                                    {newAddress.locationAddress.fullAddress}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div
                          className="p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300 text-center hover:bg-gray-100 transition-colors cursor-pointer"
                          onClick={() => setShowSelectCoordinates(true)}
                        >
                          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-3">
                            <svg
                              className="w-6 h-6 text-blue-500"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                            </svg>
                          </div>
                          <p className="text-sm font-medium text-gray-700 mb-1">
                            Select Delivery Location
                          </p>
                          <p className="text-xs text-gray-500">
                            Click to set your location on the map
                          </p>
                        </div>
                      )}
                    </div>
                    {/* Pincode */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Pincode *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="400001"
                          value={newAddress?.pincode}
                          onChange={(e) => handlePincodeChange(e.target.value)}
                          className={`w-full p-3 pr-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            pincodeValid === false
                              ? "border-red-300 bg-red-50"
                              : pincodeValid === true
                                ? "border-green-300 bg-green-50"
                                : "border-gray-300"
                          }`}
                          maxLength={6}
                          required
                        />
                        {pincodeValidating && (
                          <div className="absolute right-3 top-3">
                            <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
                          </div>
                        )}
                        <div className="absolute right-3 top-3">
                          {pincodeValid === true && (
                            <Check className="w-4 h-4 text-green-500" />
                          )}
                          {pincodeValid === false && (
                            <X className="w-4 h-4 text-red-500" />
                          )}
                        </div>
                      </div>
                      {pincodeValid === false && (
                        <p className="text-red-500 text-sm mt-1">
                          Please enter a valid 6-digit pincode
                        </p>
                      )}
                      {pincodeError && (
                        <p className="mt-1 text-sm text-yellow-600 dark:text-red-400">
                          {pincodeError}
                        </p>
                      )}
                    </div>

                    {/* City & State */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        placeholder="Mumbai"
                        value={newAddress?.city}
                        onChange={(e) =>
                          setNewAddress((prev) => ({
                            ...prev,
                            city: e.target.value,
                          }))
                        }
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        State *
                      </label>
                      <input
                        type="text"
                        placeholder="Maharashtra"
                        value={newAddress?.state}
                        onChange={(e) =>
                          setNewAddress((prev) => ({
                            ...prev,
                            state: e.target.value,
                          }))
                        }
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  {/* Delivery Location Info */}
                  {deliveryLocation && (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm text-green-800">
                        <strong>Delivery Area:</strong>{" "}
                        {deliveryLocation.District}, {deliveryLocation.State}
                        <br />
                        <span className="text-green-600">
                          Circle: {deliveryLocation.Circle}
                        </span>
                      </p>
                    </div>
                  )}

                  {/* Default Address */}
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="isDefault"
                      checked={newAddress?.isDefault}
                      onChange={(e) =>
                        setNewAddress((prev) => ({
                          ...prev,
                          isDefault: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label
                      htmlFor="isDefault"
                      className="ml-2 text-sm text-gray-700"
                    >
                      Set as default address
                    </label>
                  </div>
                </div>

                <div className="p-6 border-t bottom-0 mb-10 bg-white sticky  flex gap-3">
                  <button
                    onClick={resetForm}
                    className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={
                      editingAddressId ? handleUpdateAddress : handleAddAddress
                    }
                    disabled={
                      !newAddress?.fullName?.trim() ||
                      !newAddress?.phone ||
                      newAddress.phone.length < 10 ||
                      !newAddress?.addressLine1?.trim() ||
                      !newAddress?.pincode ||
                      !/^\d{6}$/.test(newAddress?.pincode) ||
                      !newAddress?.city?.trim() ||
                      !newAddress?.state?.trim() ||
                      pincodeValidating
                    }
                    className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    {pincodeValidating
                      ? "Validating..."
                      : editingAddressId
                        ? "Update Address"
                        : "Save Address"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <AlertModal setSnackbar={setSnackbar} snackbar={snackbar} />
    </>
  );
};

export default DeliveryAddressUI;
