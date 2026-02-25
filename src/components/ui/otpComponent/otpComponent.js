import { useEffect, useState } from "react";

const OtpComponent = ({ handleOtpSubmit, error, resendOtp }) => {
  const [seconds, setSeconds] = useState(60);
  const [isActive, setIsActive] = useState(true);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [otpLength, setOtpLength] = useState(false);
  const [error_message, setError_message] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (error && error !== "") {
      setError_message(error);
    }
  }, [error]);

  useEffect(() => {
    let intervalId;

    if (isActive && seconds > 0) {
      intervalId = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds - 1);
      }, 1000);
    }

    if (seconds === 0) {
      clearInterval(intervalId);
    }

    return () => clearInterval(intervalId);
  }, [isActive, seconds]);
  const handleResend = async (e) => {
    setSeconds(60);
    setIsActive(true);
    resendOtp(e);
  };

  const handleSubmit = async (otpValue) => {
    try {
      if(otpValue?.length != 4) return null
      await handleOtpSubmit(otpValue);
    } catch (error) {
      console.error(error);
      setError_message(
        "An error occurred while verifying your phone number. Please try again."
      );
    }
  };

  useEffect(() => {
    const otpFilled = otp.every((digit) => digit !== "");
    const otpLengthValid = otp.length === 4;

    setOtpLength(otpFilled && otpLengthValid);
  }, [otp]);

  const handleChange = (index, value) => {
    if (value.length > 1) return;
    if (!isNaN(value)) {
      setOtp((prevOtp) => {
        const newOtp = [...prevOtp];
        newOtp[index] = value;

        // if (newOtp.every((num) => num !== "") && !isSubmitting) {
        //   setIsSubmitting(true); // Set submitting state to true
        //     handleSubmit(newOtp.join(""));
        // }

        return newOtp;
      });

      // Move focus to next input field if the value is a number
      if (value !== "" && index < otp.length - 1) {
        const nextSibling = document.querySelector(
          `input[name=otp${index + 1}]`
        );
        if (nextSibling !== null) {
          nextSibling.focus();
        }
      }
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace" && otp[index] === "") {
      const prevSibling = document.querySelector(`input[name=otp${index - 1}]`);
      if (prevSibling !== null) {
        prevSibling.focus();
      }
    }
  };

  return (
    <div className="px-6">
      <div className="flex justify-center gap-4">
        {otp.map((value, index) => (
          <input
            key={index}
            name={`otp${index}`}
            type="tel"
            value={value}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className="w-12 text-black h-12 text-2xl text-center border-2 border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
            maxLength={1}
          />
        ))}
      </div>
      <div className="flex justify-center items-center">
        <button
          type="submit"
          className={`${
            otpLength ? "bg-blue-500 hover:bg-blue-600" : "bg-blue-300"
          } text-white px-6 py-3 rounded-md w-60  full mt-5 mb-3 font-medium`}
          disabled={!otpLength}
          onClick={() => {
            if (otp.every((num) => num !== "")) {
              handleSubmit(otp.join(""));
            }
          }}
        >
          VERIFY & PROCEED
        </button>
      </div>
      <div className="w-full text-center ">
        <p className="text-red-500 text-sm">{error_message}</p>
      </div>
      <div className="flex justify-center items-center">
        <div className="flex text-blue-700 text-sm font-medium">
          {seconds === 0 ? (
            <span className="cursor-pointer" onClick={handleResend}>
              RESEND OTP
            </span>
          ) : (
            <span>
              RESEND
              <span className="text-white -900 px-1">
                {" "}
                {/* Changed text color for better contrast */} 00:
                {seconds < 10 ? `0${seconds}` : seconds}s
              </span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default OtpComponent;
