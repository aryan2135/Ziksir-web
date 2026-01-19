import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "@/api/axios";
import { Helmet } from "react-helmet";
import equipmentStore from "@/store/equipmentStore";

export default function BookSlots() {
  const { equipmentName } = equipmentStore();
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const userId = user._id;
  const token = localStorage.getItem("token");
  const isGoogleUser = user.authProvider === "google";

  const [equipmentList, setEquipmentList] = useState([]);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alert, setAlert] = useState({ message: "", type: "", visible: false });

  const [bookingForm, setBookingForm] = useState({
    equipmentId: "",
    slotDate: null,
    status: "pending",
    contactNo: user.phone || "",
    emailId: user.email || "",
    sampleDescription: "",
    analysisRequired: "",
    timeSlot: "",
    name: user.name || "",
    organizationAddress: user.organizationAddress || "",
    state: user.state || "",
    country: user.country || "",
    gstin: user.gstin || "",
    gstinNo: user.gstinNo || "",
    panNo: user.panNo || "",
    pincode: user.pincode || "",
    referenceNo: "",
    remarks: "",
    organizationCategory: user.organizationCategory || "",
    noOfSamples: "",
    totalCharge: "",
  });

  const showAlert = (message, type = "info") => {
    setAlert({ message, type, visible: true });
    setTimeout(() => {
      setAlert((prev) => ({ ...prev, visible: false }));
    }, 3000);
  };

  useEffect(() => {
    // 🔒 IMPORTANT: manual selection guard
    if (bookingForm.equipmentId) return;

    const params = new URLSearchParams(location.search);
    const queryId = params.get("equipmentId");

    // 1️⃣ URL
    if (queryId) {
      setBookingForm((prev) => ({ ...prev, equipmentId: queryId }));

      fetch("/ziksir.equipment.json")
        .then((res) => res.json())
        .then(setEquipmentList)
        .catch(console.error);

      return;
    }

    // 2️⃣ Zustand
    if (equipmentName) {
      return;
    }

    // 3️⃣ Manual (no URL, no Zustand, no selection)
    fetch("/ziksir.equipment.json")
      .then((res) => res.json())
      .then(setEquipmentList)
      .catch(console.error);
  }, [equipmentName, location.search, bookingForm.equipmentId]);

  const handleBookingFormChange = (field, value) => {
    setBookingForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();

    // Authentication check using currentUser._id
    if (!userId) {
      showAlert("Please log in first.", "error");
      return;
    }

    setIsSubmitting(true);

    try {
      const selectedEq = equipmentList.find(
        (eq) => eq.id === bookingForm.equipmentId
      );

      const bookingPayload = {
        userId,
        equipmentId: bookingForm.equipmentId,
        equipmentName: selectedEq?.name || equipmentName,
        slotDate: bookingForm.slotDate?.toISOString(),
        bookingDate: new Date().toISOString(),
        status: "pending",
        timeSlot: bookingForm.timeSlot,
        sampleDescription: bookingForm.sampleDescription,
        analysisRequired: bookingForm.analysisRequired,
        referenceNo: bookingForm.referenceNo,
        remarks: bookingForm.remarks,
        Category: bookingForm.organizationCategory,
        sample: bookingForm.noOfSamples,
        totalCharge: bookingForm.totalCharge,
        email: bookingForm.emailId,
        organization: bookingForm.organizationAddress,
        name: bookingForm.name,
        phone: bookingForm.contactNo,
      };

      const headers =
        !isGoogleUser && token ? { Authorization: `Bearer ${token}` } : {};

      await axios.post(
        import.meta.env.VITE_API_URI + "/api/bookings/",
        bookingPayload,
        { headers }
      );

      showAlert("Booking request submitted successfully!", "success");

      setBookingForm((prev) => ({
        ...prev,
        equipmentId: equipmentName ? prev.equipmentId : "",
        slotDate: null,
        sampleDescription: "",
        analysisRequired: "",
        timeSlot: "",
        noOfSamples: "",
        totalCharge: "",
        referenceNo: "",
        remarks: "",
      }));
    } catch (error) {
      console.error("Submission error:", error.response?.data || error.message);
      showAlert("Submission failed. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-background p-3 sm:p-4 md:p-6">
      <Helmet>
        <title>Book Slots | Ziksir</title>
        <meta
          name="description"
          content="Book equipment slots for your research on Ziksir."
        />
      </Helmet>

      <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
          Book Slots
        </h2>

        <form onSubmit={handleBookingSubmit} className="space-y-4 sm:space-y-6">
          <fieldset disabled={isSubmitting} className="space-y-4 sm:space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base sm:text-lg text-muted-foreground">
                  📅 Booking Schedule
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    Equipment *
                  </label>
                  <Select
                    value={bookingForm.equipmentId}
                    onValueChange={(value) =>
                      handleBookingFormChange("equipmentId", value)
                    }
                    disabled={!!equipmentName}
                  >
                    <SelectTrigger className="text-xs sm:text-sm">
                      <SelectValue
                        placeholder={equipmentName || "Select equipment"}
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {equipmentList.map((eq, index) => (
                        <SelectItem key={eq._id.$oid} value={eq._id.$oid}>
                          {eq.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    Total Equipment Charge *
                  </label>
                  <Input
                    placeholder="Enter total charge"
                    value={bookingForm.totalCharge}
                    onChange={(e) =>
                      handleBookingFormChange("totalCharge", e.target.value)
                    }
                    required
                    className="text-xs sm:text-sm"
                  />
                </div>

                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    Booking Date *
                  </label>
                  <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal text-xs sm:text-sm",
                          !bookingForm.slotDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                        {bookingForm.slotDate
                          ? format(bookingForm.slotDate, "PPP")
                          : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={bookingForm.slotDate}
                        onSelect={(date) => {
                          handleBookingFormChange("slotDate", date);
                          setCalendarOpen(false);
                        }}
                        disabled={(date) => date < new Date()}
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    Time Slot *
                  </label>
                  <Select
                    value={bookingForm.timeSlot}
                    onValueChange={(value) =>
                      handleBookingFormChange("timeSlot", value)
                    }
                  >
                    <SelectTrigger className="text-xs sm:text-sm">
                      <SelectValue placeholder="Select time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        "09:00-10:00",
                        "10:00-11:00",
                        "11:00-12:00",
                        "14:00-15:00",
                        "15:00-16:00",
                        "16:00-17:00",
                      ].map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {slot.replace("-", " - ")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base sm:text-lg text-muted-foreground">
                  👤 Customer / Party Details
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    Full Name *
                  </label>
                  <Input
                    value={bookingForm.name}
                    onChange={(e) =>
                      handleBookingFormChange("name", e.target.value)
                    }
                    required
                  />
                </div>
                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    Organization Address *
                  </label>
                  <Input
                    value={bookingForm.organizationAddress}
                    onChange={(e) =>
                      handleBookingFormChange(
                        "organizationAddress",
                        e.target.value
                      )
                    }
                    required
                  />
                </div>
                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    State *
                  </label>
                  <Select
                    value={bookingForm.state}
                    onValueChange={(v) => handleBookingFormChange("state", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        "Andhra Pradesh",
                        "Arunachal Pradesh",
                        "Assam",
                        "Bihar",
                        "Chhattisgarh",
                        "Goa",
                        "Gujarat",
                        "Haryana",
                        "Himachal Pradesh",
                        "Jharkhand",
                        "Karnataka",
                        "Kerala",
                        "Madhya Pradesh",
                        "Maharashtra",
                        "Manipur",
                        "Meghalaya",
                        "Mizoram",
                        "Nagaland",
                        "Odisha",
                        "Punjab",
                        "Rajasthan",
                        "Sikkim",
                        "Tamil Nadu",
                        "Telangana",
                        "Tripura",
                        "Uttar Pradesh",
                        "Uttarakhand",
                        "West Bengal",
                        "Delhi",
                        "Jammu and Kashmir",
                      ].map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    Country *
                  </label>
                  <Select
                    value={bookingForm.country}
                    onValueChange={(v) => handleBookingFormChange("country", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      {[
                        "India",
                        "United States",
                        "United Kingdom",
                        "Australia",
                        "Canada",
                      ].map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    GSTIN?
                  </label>
                  <Select
                    value={bookingForm.gstin}
                    onValueChange={(v) => handleBookingFormChange("gstin", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    GSTIN No
                  </label>
                  <Input
                    value={bookingForm.gstinNo}
                    onChange={(e) =>
                      handleBookingFormChange("gstinNo", e.target.value)
                    }
                  />
                </div>
                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    Contact No *
                  </label>
                  <Input
                    value={bookingForm.contactNo}
                    onChange={(e) =>
                      handleBookingFormChange("contactNo", e.target.value)
                    }
                    required
                  />
                </div>
                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    Email ID *
                  </label>
                  <Input
                    type="email"
                    value={bookingForm.emailId}
                    onChange={(e) =>
                      handleBookingFormChange("emailId", e.target.value)
                    }
                    required
                  />
                </div>
                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    Pincode *
                  </label>
                  <Input
                    value={bookingForm.pincode}
                    onChange={(e) =>
                      handleBookingFormChange("pincode", e.target.value)
                    }
                    required
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base sm:text-lg text-muted-foreground">
                  🔬 Research Equipment Details
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    Organization Category *
                  </label>
                  <Select
                    value={bookingForm.organizationCategory}
                    onValueChange={(v) =>
                      handleBookingFormChange("organizationCategory", v)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Academic">Academic</SelectItem>
                      <SelectItem value="Industry">Industry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">
                    No. of Samples *
                  </label>
                  <Select
                    value={bookingForm.noOfSamples}
                    onValueChange={(v) =>
                      handleBookingFormChange("noOfSamples", v)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select number" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <SelectItem key={n} value={String(n)}>
                          {n}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="sm:col-span-2 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-4">
                  <div>
                    <label className="text-xs sm:text-sm font-medium mb-2 block">
                      Sample Description *
                    </label>
                    <Textarea
                      value={bookingForm.sampleDescription}
                      onChange={(e) =>
                        handleBookingFormChange(
                          "sampleDescription",
                          e.target.value
                        )
                      }
                      required
                      className="min-h-[100px]"
                    />
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-medium mb-2 block">
                      Analysis Required *
                    </label>
                    <Textarea
                      value={bookingForm.analysisRequired}
                      onChange={(e) =>
                        handleBookingFormChange(
                          "analysisRequired",
                          e.target.value
                        )
                      }
                      required
                      className="min-h-[100px]"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </fieldset>

          <div className="flex flex-col items-end space-y-3 pt-4 sm:pt-6">
            {alert.visible && (
              <div
                className={`px-4 py-2 rounded-md text-sm font-medium border ${
                  alert.type === "error"
                    ? "bg-red-100 text-red-700 border-red-300"
                    : "bg-green-100 text-green-700 border-green-300"
                }`}
              >
                {alert.message}
              </div>
            )}
            <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4 w-full">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/user")}
                disabled={isSubmitting}
                className="w-full sm:w-auto text-xs sm:text-sm"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-primary text-white hover:bg-primary/90 w-full sm:w-auto text-xs sm:text-sm min-w-[180px]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Submit Booking Request"
                )}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
