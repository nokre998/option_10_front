import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/userStore";
import type { UserLogin } from "../../api/userApi";

export const LoginPage = () => {

    const navigate = useNavigate()

    const [loginForm, setLoginForm] = useState<UserLogin>({
        email: "",
        password: ""
    })

    const { loginUser, loading } = useUserStore()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLoginForm({ ...loginForm, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        await loginUser(loginForm)
    }

    const userLogined = useUserStore((state) => state.userLogined)

    useEffect(() => {
        if (userLogined) {
            navigate("/all")
        }
    }, [userLogined, navigate])
return (
  <div className="min-h-screen flex items-center justify-center bg-[#f5f1eb] px-4">
    <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6 space-y-5">
      
      <h2 className="text-xl font-semibold text-center text-gray-800">
        Кіру
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <input
          type="email"
          value={loginForm.email}
          name="email"
          onChange={handleChange}
          placeholder="Email"
          className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-[#faf7f2] outline-none focus:border-gray-500"
        />

        <input
          type="password"
          value={loginForm.password}
          name="password"
          onChange={handleChange}
          placeholder="Құпия сөз"
          className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-[#faf7f2] outline-none focus:border-gray-500"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 rounded-lg bg-[#d6cfc4] text-gray-800 font-medium hover:bg-[#c8bfb2] transition"
        >
          {loading ? "Кіру..." : "Кіру"}
        </button>

        <div className="text-center text-sm text-gray-600">
          Аккаунтыңыз жоқ па?{" "}
          <Link to="/register" className="underline">
            Тіркелу
          </Link>
        </div>

      </form>
    </div>
  </div>
    );
 };

