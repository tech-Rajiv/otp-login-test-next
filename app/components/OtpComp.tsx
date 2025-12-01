import AddEmail from "./ui/AddEmail";

function OtpComp() {
  return (
    <div className=" p-5">
      <div className="wrap p-5 mt-5  max-w-sm mx-auto bg-white rounded-md shadow">
        <h2 className="text-xl font-semibold mb-2 text-center">
          Login via OTP
        </h2>
        {/* <p className=" text-sm text-gray-500 mb-5">
          Please enter your email to receive a One-Time Password (OTP).
        </p> */}
        <AddEmail />
      </div>
    </div>
  );
}

export default OtpComp;
