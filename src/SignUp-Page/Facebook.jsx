import React, { useState } from "react";
import "./Facebook.css"
export default function FacebookSignup() {
    const initial = {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        day: "",
        month: "",
        year: "",
        gender: "",
    };

    const [form, setForm] = useState(initial);
    const [users, setUsers] = useState([]);

    const months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];

    const years = Array.from(
        { length: 100 },
        (_, i) => new Date().getFullYear() - i
    );

    const days = Array.from({ length: 31 }, (_, i) => i + 1);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        setUsers([...users, form]);
        setForm(initial);
    }

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">

            {/* Facebook Logo */}
            <h1 className="text-5xl font-bold text-blue-600 mb-6">facebook</h1>

            {/* Signup Box */}
            <div className="bg-white w-full max-w-xl rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-center">Create a new account</h2>
                <p className="text-gray-600 text-center mb-3">It's quick and easy.</p>

                <div className="border-b mb-4" />

                <form onSubmit={handleSubmit} className="space-y-3">

                    {/* First + Last Name */}
                    <div className="grid grid-cols-2 gap-3">
                        <input
                            type="text"
                            name="firstName"
                            placeholder="First name"
                            value={form.firstName}
                            onChange={handleChange}
                            required
                            className="border p-2  w-full focus:ring-2 focus:ring-blue-400"
                        />

                        <input
                            type="text"
                            name="lastName"
                            placeholder="Surname"
                            value={form.lastName}
                            onChange={handleChange}
                            required
                            className="border p-2  w-full focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    {/* DOB */}
                    <label className="text-sm font-semibold">Date of birth</label>
                    <div className="grid grid-cols-3 gap-3">
                        <select
                            name="day"
                            value={form.day}
                            onChange={handleChange}
                            required
                            className="border p-2  focus:ring-2 focus:ring-blue-400"
                        >
                            <option value="">Day</option>
                            {days.map((d) => (
                                <option key={d}>{d}</option>
                            ))}
                        </select>

                        <select
                            name="month"
                            value={form.month}
                            onChange={handleChange}
                            required
                            className="border p-2  focus:ring-2 focus:ring-blue-400"
                        >
                            <option value="">Month</option>
                            {months.map((m) => (
                                <option key={m}>{m}</option>
                            ))}
                        </select>

                        <select
                            name="year"
                            value={form.year}
                            onChange={handleChange}
                            required
                            className="border p-2  focus:ring-2 focus:ring-blue-400"
                        >
                            <option value="">Year</option>
                            {years.map((y) => (
                                <option key={y}>{y}</option>
                            ))}
                        </select>
                    </div>

                    {/* Gender */}
                    <label className="text-sm font-semibold">Gender</label>
                    <div className="grid grid-cols-3 gap-3">
                        {["Female", "Male", "Custom"].map((g) => (
                            <label
                                key={g}
                                className="border  p-2 flex items-center gap-2 cursor-pointer"
                            >
                                <input
                                    type="radio"
                                    name="gender"
                                    value={g}
                                    checked={form.gender === g}
                                    onChange={handleChange}
                                    required
                                />
                                {g}
                            </label>
                        ))}
                    </div>

                    <input
                        type="email"
                        name="email"
                        placeholder="Mobile number or email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="border p-2  w-full focus:ring-2 focus:ring-blue-400"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="New password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        className="border p-2  w-full focus:ring-2 focus:ring-blue-400"
                    />
                    <div
                        className=" fontchange text-x  font-extralight">
                        <p className="  my-1">People who use our service may have uploaded your contact information to Facebook. Learn more.
                        </p>
                        <p>By clicking Sign Up, you agree to our Terms, Privacy Policy and Cookies Policy. You may receive SMS notifications from us and can opt out at any time.
                        </p>
                    </div>
                    <div className="  flex-column  align-middle justify-center text-center
 ">
                        <button
                            type="submit"
                            className="w-1/3  bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold cursor-pointe ">
                            Sign Up
                        </button>
                        <p className="ffjjj 
">Already have an account?</p>
                    </div>

                </form>
            </div >

            {
                users.length > 0 && (
                    <div className="bg-white w-full max-w-xl mt-10  shadow-md p-6">
                        <h3 className="text-xl font-bold mb-4 text-center">All Submitted Users</h3>

                        {users.map((u, index) => (
                            <div
                                key={index}
                                className="border-b pb-3 mb-3 last:border-none last:pb-0 last:mb-0"
                            >
                                <p><strong>Name:</strong> {u.firstName} {u.lastName}</p>
                                <p><strong>Email:</strong> {u.email}</p>
                                <p>
                                    <strong>Birth:</strong> {u.day} {u.month} {u.year}
                                </p>
                                <p><strong>Gender:</strong> {u.gender}</p>
                            </div>
                        ))}
                    </div>
                )
            }
        </div >
    );
}
