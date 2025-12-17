import { useCallback } from "react";
import { Form, useActionData, useNavigate, redirect, useSearchParams, } from "react-router";
import "./login.css";
import { supabase } from "../lib/supabase";
import { apiFetch } from "../lib/apiFetch";

export function meta() {
  return [
    { title: "Login - LineUp" },
    { name: "description", content: "Login to your LineUp account" },
  ];
}

/**
 * Handles the login form submission.
 * Validates email and password, authenticates with Supabase,
 * and fetches user profile information from the backend API.
 * Should redirect to the home page on success.
 * Returns user info on success or error messages on failure.
 */
export async function clientAction({ request }) {
  const formData = await request.formData();
  const email = formData.get("email");
  const password = formData.get("password");

  const errors = {};

  if (!email) {
    errors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    errors.email = "Email is invalid";
  }

  if (!password) {
    errors.password = "Password is required";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new Error(error.message);
    }


    // Successful login - fetch user information from backend
    // const userId = data.user.id;
    // const userInfoResponse = await apiFetch(`/api/users/${userId}`);
    
    // if (!userInfoResponse.ok) {
    //   throw new Error("Failed to fetch user information");
    // }
    
    // const userInfo = await userInfoResponse.json();

    //TODO:
    //do something with userInfo so rest of app gets it

    // Redirect to home page after successful login
    return redirect("/home");
  } catch (error) {
    return {
      errors: { general: `Login failed: ${error.message}` },
    };
  }
}

export default function Login() {
  const actionData = useActionData();
  const navigate = useNavigate();
  const errors = actionData?.errors || {};

  // Check URL parameters
  const [searchParams] = useSearchParams();
  const justRegistered = searchParams.get("registered") === "true";
  const wasRedirected = searchParams.has("redirect");

  const onDontHaveAnClick = useCallback(() => {
    navigate("/register");
  }, [navigate]);

  return (
    <div className="login-container">
      <Form method="post" className="loginParent">
        <b className="login">Login</b>

        {justRegistered && (
          <div className="success-message">
            Account created successfully! Please log in.
          </div>
        )}

        {wasRedirected && (
          <div className="info-message">
            Your session has expired. Please log in again.
          </div>
        )}

        {errors.general && <p className="error-general">{errors.general}</p>}

        <div className="frameParent">
          <div className="frameGroup">
            <div className="enterYourEmailWrapper">
              <input
                type="email"
                name="email"
                className="enterYourEmail"
                placeholder="Enter your email"
              />
            </div>
            {errors.email && <p className="form-error">{errors.email}</p>}

            <div className="enterYourEmailWrapper">
              <input
                type="password"
                name="password"
                className="enterYourEmail"
                placeholder="Enter your password"
              />
            </div>
            {errors.password && <p className="form-error">{errors.password}</p>}
          </div>

          <div className="buttonYellowParent">
            <button type="submit" className="buttonYellow">
              <div className="enterYourEmail">Continue</div>
            </button>
            <div className="or">or</div>
          </div>

          <div className="alternativeSignUp">
            <button type="button" className="buttonYellow2">
              <b className="enterYourEmail">Login with Google</b>
            </button>
            <button type="button" className="buttonYellow2">
              <b className="enterYourEmail">Login with AppleID</b>
            </button>
          </div>
        </div>

        <div className="dontHaveAnContainer" onClick={onDontHaveAnClick}>
          <span className="dontHaveAnContainer2">
            <span>{`Don't have an account? `}</span>
            <span className="signUp">Sign Up</span>
          </span>
        </div>
      </Form>
    </div>
  );
}
