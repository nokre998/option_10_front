import { useState } from "react";
import type { UserCreate } from "../../api/userApi";
import { useUserStore } from "../../store/userStore";
import { Link } from "react-router-dom";

export const RegisterPage = () => {
  const [form, setForm] = useState<UserCreate>({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
  })
  
  const { registerUser, loading, userRegistered } = useUserStore()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await registerUser(form)
  }


return (
  <div className="min-h-screen flex items-center justify-center bg-[#f5f1eb] px-4">
    <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6 space-y-5">
      
      <h2 className="text-xl font-semibold text-center text-gray-800">
        Тіркелу
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="first_name"
          value={form.first_name}
          onChange={handleChange}
          placeholder="Аты"
          className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-[#faf7f2] outline-none focus:border-gray-500"
        />

        <input
          type="text"
          name="last_name"
          value={form.last_name}
          onChange={handleChange}
          placeholder="Тегі"
          className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-[#faf7f2] outline-none focus:border-gray-500"
        />

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-[#faf7f2] outline-none focus:border-gray-500"
        />

        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Құпия сөз"
          className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-[#faf7f2] outline-none focus:border-gray-500"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 rounded-lg bg-[#d6cfc4] text-gray-800 font-medium hover:bg-[#c8bfb2] transition"
        >
          {loading ? "Тіркелу..." : "Тіркелу"}
        </button>

        {userRegistered && (
          <div className="text-center text-sm text-green-600">
            Тіркелу сәтті өтті
          </div>
        )}

        <div className="text-center text-sm text-gray-600">
          Аккаунтыңыз бар ма?{" "}
          <Link to="/login" className="underline">
            Кіру
          </Link>
        </div>

      </form>
    </div>
  </div>
);
};
