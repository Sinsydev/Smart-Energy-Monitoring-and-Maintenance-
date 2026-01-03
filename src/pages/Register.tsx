 import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  state: string;
  lga: string;
  password: string;
  confirmPassword: string;
  agreed: boolean;
}

const lgasByState: Record<string, string[]> = {
  Katsina: [
    "Batagarawa", "Batsari", "Baure", "Bindawa", "Charanchi", "Danja",
    "Dandume", "Dustin-ma", "Faskari", "Funtua", "Ingawa", "Jibia",
    "Kafur", "Kaita", "Kankara", "Kankia", "Katsina", "Kurfi", "Kusada",
    "Mai’adua", "Malumfashi", "Mani", "Mashi", "Matazu", "Musawa",
    "Rimi", "Sabuwa", "Safana", "Sandamu", "Zango"
  ],
  Lagos: [
    "Agege", "Alimosho", "Apapa", "Eti-Osa", "Ikeja", "Ikorodu",
    "Kosofe", "Lagos Island", "Lagos Mainland", "Mushin", "Oshodi-Isolo",
    "Shomolu", "Surulere"
  ],
  Kaduna: [
    "Birnin Gwari", "Chikun", "Giwa", "Igabi", "Ikara", "Jaba", "Jema’a",
    "Kachia", "Kaduna North", "Kaduna South", "Kagarko", "Kajuru", "Kaura",
    "Kauru", "Kubau", "Kudan", "Lere", "Makarfi", "Sabon Gari", "Sanga",
    "Soba", "Zangon Kataf", "Zaria"
  ],
};

export default function Register() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    state: "",
    lga: "",
    password: "",
    confirmPassword: "",
    agreed: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target;
    const { name, value } = target;
    const newValue = target instanceof HTMLInputElement && target.type === "checkbox"
      ? target.checked
      : value;
    setFormData({ ...formData, [name]: newValue });
  };

  const validateStep = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = "Full name is required.";
      if (!/^\d{11}$/.test(formData.phone))
        newErrors.phone = "Phone number must be 11 digits.";
      if (!/\S+@\S+\.\S+/.test(formData.email))
        newErrors.email = "Enter a valid email address.";
    } else if (step === 2) {
      if (!formData.address.trim()) newErrors.address = "Address is required.";
      if (!formData.state) newErrors.state = "Please select your state.";
      if (!formData.lga) newErrors.lga = "Please select your LGA.";
    } else if (step === 3) {
      if (formData.password.length < 6)
        newErrors.password = "Password must be at least 6 characters.";
      if (formData.password !== formData.confirmPassword)
        newErrors.confirmPassword = "Passwords do not match.";
      if (!formData.agreed)
        newErrors.agreed = "You must agree to the terms and privacy policy.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) setStep(step + 1);
  };

  const handleBack = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep()) {
      setSuccess(true);
      setTimeout(() => {
        navigate("/login");
      }, 2500);
    }
  };

  const availableLgas = formData.state ? lgasByState[formData.state] || [] : [];

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background: `linear-gradient(135deg, oklch(12.9% 0.042 264.695), oklch(13% 0.028 261.692))`,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-xl shadow-2xl rounded-2xl p-8 w-full max-w-md space-y-6 border border-white/20"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-3xl font-bold text-center text-white drop-shadow-md mb-4">
          Create an Account
        </h2>

        {/* Step indicators */}
        <div className="flex justify-center gap-2 mb-4">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`w-3 h-3 rounded-full ${
                s === step ? "bg-white" : "bg-gray-400/40"
              }`}
            ></div>
          ))}
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
            >
              <div>
                <label className="block text-white mb-1">Full Name</label>
                <input
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-md bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-white"
                  placeholder="Enter your full name"
                />
                {errors.fullName && <p className="text-red-400 text-sm">{errors.fullName}</p>}
              </div>

              <div className="mt-3">
                <label className="block text-white mb-1">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-md bg-white/20 text-white focus:ring-2 focus:ring-white"
                  placeholder="e.g. 08012345678"
                />
                {errors.phone && <p className="text-red-400 text-sm">{errors.phone}</p>}
              </div>

              <div className="mt-3">
                <label className="block text-white mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-md bg-white/20 text-white focus:ring-2 focus:ring-white"
                  placeholder="Enter your email"
                />
                {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}
              </div>

              <motion.button
                type="button"
                onClick={handleNext}
                whileTap={{ scale: 0.95 }}
                className="mt-6 w-full py-2 bg-white/30 hover:bg-white/40 text-white rounded-md font-semibold transition"
              >
                Next
              </motion.button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
            >
              <div>
                <label className="block text-white mb-1">Address</label>
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-md bg-white/20 text-white focus:ring-2 focus:ring-white"
                  placeholder="Enter your address"
                />
                {errors.address && <p className="text-red-400 text-sm">{errors.address}</p>}
              </div>

              <div className="mt-3">
                <label className="block text-white mb-1">State</label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-md bg-white/20 text-white focus:ring-2 focus:ring-white"
                >
                  <option value="">Select your state</option>
                  {Object.keys(lgasByState).map((state) => (
                    <option key={state} value={state} className="text-black">
                      {state}
                    </option>
                  ))}
                </select>
                {errors.state && <p className="text-red-400 text-sm">{errors.state}</p>}
              </div>

              <div className="mt-3">
                <label className="block text-white mb-1">Local Government</label>
                <select
                  name="lga"
                  value={formData.lga}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-md bg-white/20 text-white focus:ring-2 focus:ring-white"
                  disabled={!formData.state}
                >
                  <option value="">Select your LGA</option>
                  {availableLgas.map((lga) => (
                    <option key={lga} value={lga} className="text-black">
                      {lga}
                    </option>
                  ))}
                </select>
                {errors.lga && <p className="text-red-400 text-sm">{errors.lga}</p>}
              </div>

              <div className="flex justify-between mt-6">
                <motion.button
                  type="button"
                  onClick={handleBack}
                  whileTap={{ scale: 0.95 }}
                  className="py-2 px-5 bg-white/20 text-white rounded-md"
                >
                  Back
                </motion.button>
                <motion.button
                  type="button"
                  onClick={handleNext}
                  whileTap={{ scale: 0.95 }}
                  className="py-2 px-5 bg-white/30 hover:bg-white/40 text-white rounded-md"
                >
                  Next
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
            >
              <div>
                <label className="block text-white mb-1">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-md bg-white/20 text-white focus:ring-2 focus:ring-white"
                    placeholder="Enter password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2 text-gray-200"
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
                {errors.password && <p className="text-red-400 text-sm">{errors.password}</p>}
              </div>

              <div className="mt-3">
                <label className="block text-white mb-1">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-md bg-white/20 text-white focus:ring-2 focus:ring-white"
                    placeholder="Re-enter password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-2 text-gray-200"
                  >
                    {showConfirm ? "🙈" : "👁️"}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-400 text-sm">{errors.confirmPassword}</p>
                )}
              </div>

              <div className="flex items-start gap-2 text-gray-200 text-sm mt-3">
                <input
                  type="checkbox"
                  name="agreed"
                  checked={formData.agreed}
                  onChange={handleChange}
                />
                <span>
                  I agree to the{" "}
                  <span className="underline cursor-pointer">terms</span> and{" "}
                  <span className="underline cursor-pointer">privacy policy</span>.
                </span>
              </div>
              {errors.agreed && <p className="text-red-400 text-sm">{errors.agreed}</p>}

              <div className="flex justify-between mt-6">
                <motion.button
                  type="button"
                  onClick={handleBack}
                  whileTap={{ scale: 0.95 }}
                  className="py-2 px-5 bg-white/20 text-white rounded-md"
                >
                  Back
                </motion.button>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.95 }}
                  className="py-2 px-5 bg-white/30 hover:bg-white/40 text-white rounded-md"
                >
                  Register
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.form>

      {/* ✅ Success Modal */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-white/10 text-white p-8 rounded-2xl text-center border border-white/20 shadow-xl"
            >
              <h2 className="text-2xl font-bold mb-2">🎉 Registration Successful!</h2>
              <p>Redirecting you to login...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}







