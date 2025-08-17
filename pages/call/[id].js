"use client";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import Link from "next/link";
import { PhoneCall, Bell } from "lucide-react";

export default function CallSimulation() {
  const router = useRouter();
  const { id } = router.query;

  // 💳 Customer data (matches Dashboard)
  const customers = [
    { id: 1, name: "Rahul Sharma", emi: 2500, due: "20 Aug 2025" },
    { id: 2, name: "Priya Verma", emi: 3200, due: "22 Aug 2025" },
    { id: 3, name: "Amit Singh", emi: 1500, due: "25 Aug 2025" },
  ];

  const [currentCustomer, setCurrentCustomer] = useState(null);
  const [paid, setPaid] = useState(false);
  const [reminder, setReminder] = useState(false);

  // Find customer by ID + speak EMI reminder
  useEffect(() => {
    if (id) {
      const found = customers.find((c) => c.id === Number(id));
      setCurrentCustomer(found);

      if (found) {
        const msg = `Hello ${found.name}, this is your EMI reminder. 
        Your EMI amount is Rupees ${found.emi}, due on ${found.due}. 
        Please make the payment on time.`;
        speak(msg);
      }
    }
  }, [id]);

  // 🔊 Speak function
  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  // 🔔 Auto reminder if unpaid after 15s
  useEffect(() => {
    if (!paid && currentCustomer) {
      const timer = setTimeout(() => {
        setReminder(true);
        const reminderMsg = `Reminder for ${currentCustomer.name}! 
        Please pay Rupees ${currentCustomer.emi} before ${currentCustomer.due}.`;
        speak(reminderMsg);
      }, 15000);

      return () => clearTimeout(timer);
    }
  }, [paid, currentCustomer]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-6">
      <div className="max-w-md w-full bg-gray-900 rounded-2xl shadow-lg p-6 space-y-6">
        {/* Call Simulation */}
        {currentCustomer ? (
          <div className="flex flex-col items-center text-center space-y-4">
            <PhoneCall className="w-12 h-12 text-green-400 animate-pulse" />
            <h2 className="text-xl font-bold">
              📞 Call with {currentCustomer.name}
            </h2>
            <p className="text-gray-300">
              EMI: <span className="text-green-400 font-semibold">
                ₹{currentCustomer.emi}
              </span>{" "}
              | Due: {currentCustomer.due}
            </p>
          </div>
        ) : (
          <p className="text-gray-400">Invalid Customer</p>
        )}

        {/* Demo Payment Gateway */}
        {currentCustomer && (
          <div className="mt-6 p-4 bg-gray-800 rounded-xl text-center">
            <h3 className="text-lg font-bold">Payment Section</h3>
            {!paid ? (
              <>
                <p className="text-gray-300">
                  Amount Due:{" "}
                  <span className="text-green-400 font-semibold">
                    ₹{currentCustomer.emi}
                  </span>
                </p>
                <button
                  onClick={() => {
                    setPaid(true);
                    setReminder(false);
                    speak("Payment successful! Thank you.");
                  }}
                  className="mt-3 w-full py-2 rounded-lg bg-green-500 text-black font-bold hover:bg-green-400 transition"
                >
                  Pay Now
                </button>
              </>
            ) : (
              <p className="mt-3 text-green-400 font-bold">
                ✅ Payment Successful!
              </p>
            )}
          </div>
        )}

        {/* Reminder Box */}
        {reminder && !paid && (
          <div className="mt-4 flex items-center justify-center gap-2 bg-red-600 p-3 rounded-lg text-white">
            <Bell className="w-5 h-5 animate-bounce" />
            <span className="font-semibold">
              Reminder: Please complete your EMI payment!
            </span>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <Link
            href="/"
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg"
          >
            ⬅ Dashboard
          </Link>
          <Link
            href="/analytics"
            className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg"
          >
            📊 Analytics
          </Link>
        </div>
      </div>
    </div>
  );
}
