import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { updateProfile } from 'firebase/auth';
import { toast } from 'react-toastify';
import Lottie from 'lottie-react';
import registerLottie from '../assets/lotties/register.json';
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";



const Register = () => {
  const { createUser, setUser, signInWithGoogle } = useContext(AuthContext);
  const [nameError, setNameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state || '/';

  const handleGoogleLogin = () => {
    signInWithGoogle()
      .then((result) => { 
        fetch("https://b11-a12-server.vercel.app/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name:result.user.displayName,
          email:result.user.email,
          role: 'user',
          membership:'no',
          postCount:'0',
          createdAt: new Date().toISOString()
        }),
      });
        toast.success("Google login successful!");
        navigate(from);
        console.log(result)
      })
      .catch(err => toast.error(err.message));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photoFile = form.photo.files[0];
    const email = form.email.value;
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    // Name validation
    if (name.length < 5) {
      setNameError("Name should be more than 5 characters");
      return;
    } else {
      setNameError("");
    }

    // Password validation
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const minLength = password.length >= 8;
    const notContainEmail = !password.includes(email.split("@")[0]);
    const matchConfirm = password === confirmPassword;

    if (!hasUpper || !hasLower || !hasSpecial || !hasNumber || !minLength || !notContainEmail || !matchConfirm) {
      let msg = "❌ Password must meet:\n";
      if (!minLength) msg += "• At least 8 characters\n";
      if (!hasUpper) msg += "• One uppercase letter\n";
      if (!hasLower) msg += "• One lowercase letter\n";
      if (!hasNumber) msg += "• One number\n";
      if (!hasSpecial) msg += "• One special character\n";
      if (!notContainEmail) msg += "• Cannot contain part of your email\n";
      if (!matchConfirm) msg += "• Passwords do not match";
      setPasswordError(msg);
      return;
    } else {
      setPasswordError("");
    }

    try {
      // Upload photo to imgbb
      const imageFormData = new FormData();
      imageFormData.append('image', photoFile);

      const imgUploadRes = await fetch(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_imbb_key}`, {
        method: "POST",
        body: imageFormData
      });

      const imgData = await imgUploadRes.json();
      if (!imgData.success) throw new Error("Image upload failed");

      const photoURL = imgData.data.url;

      // Create user
      const result = await createUser(email, password);
      const user = result.user;

      // Update profile
      await updateProfile(user, {
        displayName: name,
        photoURL,
      });

      setUser({ ...user, displayName: name, photoURL });

      // Save user to DB
      await fetch("https://b11-a12-server.vercel.app/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          role: 'user',
          membership:'no',
          postCount:'0',
          createdAt: new Date().toISOString()
        }),
      });

      toast.success("Registration successful!");
      navigate(from, { replace: true });

    } catch (err) {
      console.error(err);
      toast.error(err.message || "Registration failed");
    }
  };

  return (
    <>
      <div className='bg-gradient-to-bl from-violet-200 to-violet-300 p-16'>
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center bg-gray-50 rounded-2xl py-5">
          <div><Lottie animationData={registerLottie} loop={true} /></div>
          <div className="card bg-gray-50 w-full max-w-sm shadow-2xl">
            <h2 className='font-semibold text-2xl text-center text-primary'>Register now!</h2>
            <form onSubmit={handleRegister} className="card-body">
              <label>Name</label>
              <input name='name' type="text" placeholder='Enter Your Name' className="input input-bordered" required />
              {nameError && <p className="text-xs text-error">{nameError}</p>}

              <label>Upload Photo</label>
              <input name='photo' type="file" accept="image/*"  className="file-input file-input-bordered" required />

              <label>Email</label>
              <input name='email' type="email" placeholder='Enter your Email' className="input input-bordered" required />

              <label>Password</label>
              <div className="relative">
                <input name='password' placeholder='Enter password' type={showPassword ? "text" : "password"} className="input input-bordered w-full pr-10" />
                <span onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 cursor-pointer">
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              <label>Confirm Password</label>
              <div className="relative">
                <input name='confirmPassword' placeholder='Enter Password' type={showConfirmPassword ? "text" : "password"} className="input input-bordered w-full pr-10" />
                <span onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-3 cursor-pointer">
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              {passwordError && <p className="text-xs text-red-500 whitespace-pre-line">{passwordError}</p>}

              <button type="submit" className="btn btn-primary mt-4">Register</button>
              <div className="divider text-red-500">OR</div>
              <button type="button" onClick={handleGoogleLogin} className="btn bg-primary"><FaGoogle /> Sign in with Google</button>
              <p className='text-center pt-5 text-primary'>
                Already have an account? <Link to='/login' className='text-secondary'>Login</Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
