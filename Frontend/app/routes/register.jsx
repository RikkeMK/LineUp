import { useState, useEffect, useRef } from "react";
import { Form, useActionData, redirect } from "react-router";
import "./register.css";
import { supabase } from "../lib/supabase";

export function meta() {
  return [
    { title: "Register - LineUp" },
    { name: "description", content: "Create your LineUp account" },
  ];
}

/**
 * Handles multi-step registration form submission with validation and user creation.
 *
 * Steps:
 * 1. Authentication - Validates email/password and checks password match
 * 2. User Type - Validates selection between musician and not_a_musician (business)
 * 3. Profile Details - Validates user-specific fields (name, phone, location)
 *    - Musicians: firstName, lastName, phoneNumber, birthDate, location
 *    - Businesses: companyName, phoneNumber, remote toggle, location (conditionally required)
 * 4. Preferences - Collects optional wants/preferences, creates Supabase auth account,
 *    and inserts user data into appropriate database table via API
 *
 * @param {Object} request - React Router request object containing form data
 * @returns {Object} Validation errors and step info, or redirect on successful completion
 */
export async function clientAction({ request }) {
  const formData = await request.formData();
  const step = formData.get("step");

  if (step === "1") {
    // Validate step 1 (authentication)
    const email = formData.get("email");
    const password = formData.get("password");
    const repeatPassword = formData.get("repeatPassword");

    const errors = {};

    if (!email) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = "Email is invalid";
    }

    if (!password) {
      errors.password = "Password is required";
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    if (!repeatPassword) {
      errors.repeatPassword = "Please repeat your password";
    } else if (password !== repeatPassword) {
      errors.repeatPassword = "Passwords don't match";
    }

    if (Object.keys(errors).length > 0) {
      return { errors, step: 1 };
    }

    return {
      success: true,
      nextStep: 2,
      formData: Object.fromEntries(formData),
    };
  }

  if (step === "2") {
    // Validate step 2 (user type)
    const userType = formData.get("userType");

    if (!userType) {
      return { errors: { userType: "Please select a user type" }, step: 2 };
    }

    return {
      success: true,
      nextStep: 3,
      formData: Object.fromEntries(formData),
    };
  }

  if (step === "3") {
    // Validate step 3 (profile details)
    const userType = formData.get("userType");
    const remoteValue = formData.get("remote");
    const remote = remoteValue === "true" || remoteValue === true;
    const errors = {};

    if (userType === "musician") {
      if (!formData.get("firstName"))
        errors.firstName = "First name is required";
      if (!formData.get("lastName")) errors.lastName = "Last name is required";
      if (!formData.get("phoneNumber"))
        errors.phoneNumber = "Phone number is required";
      if (!formData.get("birthDate"))
        errors.birthDate = "Birth date is required";
      if (!formData.get("location")) errors.location = "Location is required";
    } else if (userType === "not_a_musician") {
      if (!formData.get("companyName"))
        errors.companyName = "Business name is required";
      if (!formData.get("phoneNumber"))
        errors.phoneNumber = "Phone number is required";
      if (!remote && !formData.get("location"))
        errors.location = "Location is required";
    }

    if (Object.keys(errors).length > 0) {
      return { errors, step: 3 };
    }

    return {
      success: true,
      nextStep: 4,
      formData: Object.fromEntries(formData),
    };
  }

  if (step === "4") {
    // Step 4 (wants/preferences) is optional - no validation required
    const wants = formData.getAll("wants");

    // Map wants to specific values or "tags"
    const wantsMapping = {
      "Connect to fellow musicians": "New Friends",
      "Promote my music": "Promote",
      "Find a band to play with": "Band",
      "Find services for my music": "Find Service",
    };

    const transformedWants = wants.map((want) => wantsMapping[want] || want);

    // No validation needed for step 4 since it's optional
    // Just proceed with final submission

    try {
      const finalData = Object.fromEntries(formData);
      finalData.wants = transformedWants; // Add transformed wants array to final data

      // Create user account with Supabase auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: finalData.email,
        password: finalData.password,
      });

      if (authError) {
        console.error("Supabase auth error during registration:", authError);
        throw new Error(
          "Failed to create account. Please try again or contact support."
        );
      }

      //UUID for user created in supabase
      const userId = authData.user.id;

      // Insert user data into appropriate table based on userType
      let apiResponse;
      const apiUrl = import.meta.env.VITE_API_URL;

      if (finalData.userType === "musician") {
        apiResponse = await fetch(`${apiUrl}/api/users/musician`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: userId,
            first_name: finalData.firstName,
            last_name: finalData.lastName,
            phone_number: finalData.phoneNumber,
            birth_date: finalData.birthDate,
            location: finalData.location,
            wants: finalData.wants || [],
          }),
        });
      } else if (finalData.userType === "not_a_musician") {
        // Convert remote string to boolean
        const remoteBoolean =
          finalData.remote === "true" || finalData.remote === true;

        const requestBody = {
          user_id: userId,
          company_name: finalData.companyName,
          phone_number: finalData.phoneNumber,
          remote: remoteBoolean,
          location: finalData.location || null,
          wants: finalData.wants || [],
        };

        apiResponse = await fetch(`${apiUrl}/api/users/not-a-musician`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        });
      }

      if (!apiResponse.ok) {
        const errorData = await apiResponse.json();
        console.error("API error details:", errorData);
        throw new Error("Unable to complete registration. Please try again.");
      }

      const userData = await apiResponse.json();
      

      //Routing stuff, disregard for review

      //return redirect("/login?registered=true");
      //should redirect to home with this? or to login?

      //TODO
      //figure out passing the user on to the rest of the app after registration

      return redirect("/"); // Redirect to home or dashboard after successful registration
    } catch (error) {
      console.error("Registration error:", error);
      return {
        errors: { general: "Registration failed. Please try again later." },
        step: 4,
      };
    }
  }

  return { errors: { general: "Invalid step" }, step: 1 };
}

export default function Register() {
  const actionData = useActionData();

  // Initialize step based on action data
  const [currentStep, setCurrentStep] = useState(1);

  // Update step when action data changes
  useEffect(() => {
    if (actionData?.nextStep) {
      setCurrentStep(actionData.nextStep);
    } else if (actionData?.step) {
      setCurrentStep(actionData.step);
    }
  }, [actionData]);

  const [formData, setFormData] = useState(() => {
    const defaultFormData = {
      // Step 1: Authentication
      email: "",
      password: "",
      repeatPassword: "",

      // Step 2: User Type
      userType: "musician", // "musician" or "not_a_musician"

      // Step 3a: Musician fields
      firstName: "",
      lastName: "",
      phoneNumber: "",
      birthDate: "",
      location: "",

      // Step 3b: Not a musician fields
      companyName: "",
      remote: false,

      // Step 4: Wants/Preferences
      wants: [],
    };

    return actionData?.formData || defaultFormData;
  });

  // Update form data when action data changes
  useEffect(() => {
    if (actionData?.formData) {
      setFormData(actionData.formData);
    }
  }, [actionData]);

  const errors = actionData?.errors || {};

  const step4FormRef = useRef(null);

  const updateFormData = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const prevStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const renderStep1 = () => (
    <Form method="post">
      <input type="hidden" name="step" value="1" />
      {Object.entries(formData).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}

      <div className="signUpParent">
        <b className="signUp">Sign up</b>
        <div className="frameParent">
          <div className="byContinuingYouAgreeToLinParent">
            <div className="byContinuingYou">
              By continuing you agree to LineUp! Terms of use and Privacy Policy
            </div>
            <div className="enterYourEmailWrapper">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={(e) => updateFormData("email", e.target.value)}
                className="enterYourEmail"
                placeholder="Enter your email"
              />
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>
            <div className="enterYourEmailWrapper">
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={(e) => updateFormData("password", e.target.value)}
                className="enterYourEmail"
                placeholder="Enter your password"
              />
              {errors.password && (
                <p className="form-error">{errors.password}</p>
              )}
            </div>
            <div className="enterYourEmailWrapper">
              <input
                type="password"
                id="repeatPassword"
                name="repeatPassword"
                value={formData.repeatPassword}
                onChange={(e) =>
                  updateFormData("repeatPassword", e.target.value)
                }
                className="enterYourEmail"
                placeholder="Repeat your password"
              />
              {errors.repeatPassword && (
                <p className="form-error">{errors.repeatPassword}</p>
              )}
            </div>
          </div>
          <div className="buttonYellowParent">
            <button type="submit" className="buttonYellow">
              <div className="enterYourEmail">Continue</div>
            </button>
            <div className="or">or</div>
          </div>
          <div className="alternativeSignUp">
            <div className="buttonYellow2">
              <b className="enterYourEmail">Sign up with Google</b>
            </div>
            <div className="buttonYellow3">
              <b className="enterYourEmail">Sign up with AppleID</b>
            </div>
          </div>
        </div>
        <div className="alreadyHaveAnContainer">
          <span className="alreadyHaveAnContainer2">
            <span>Already have an account? </span>
            <span className="logIn">Log In</span>
          </span>
        </div>
        <button type="button" className="skipForNow">
          Skip for now
        </button>
      </div>
    </Form>
  );

  const renderStep2 = () => (
    <Form method="post">
      <input type="hidden" name="step" value="2" />
      {Object.entries(formData).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}

      <div className="jgv1Parent">
        <img className="jgv1Icon" alt="" src="/icons/jgv1.svg" />

        <div className="typeOfUserSelection">
          <div
            onClick={() => updateFormData("userType", "musician")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                updateFormData("userType", "musician");
              }
            }}
            role="radio"
            aria-checked={formData.userType === "musician"}
            aria-label="I am a musician looking for collaborations and services"
            tabIndex={0}
            className={`symbolParent ${
              formData.userType === "musician" ? "symbolParent--selected" : ""
            }`}
          >
            <input
              type="radio"
              name="userType"
              value="musician"
              checked={formData.userType === "musician"}
              onChange={(e) => updateFormData("userType", e.target.value)}
              style={{ display: "none" }}
              aria-hidden="true"
              tabIndex={-1}
            />
            <div className="symbol">I am a musician</div>
            <div className="symbol2">
              I am a musician looking for collaborations and services
            </div>
            <img
              className="frameChild"
              alt=""
              src={
                formData.userType === "musician"
                  ? "/icons/check.svg"
                  : "/icons/unchecked.svg"
              }
            />
          </div>

          <div
            onClick={() => updateFormData("userType", "not_a_musician")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                updateFormData("userType", "not_a_musician");
              }
            }}
            role="radio"
            aria-checked={formData.userType === "not_a_musician"}
            aria-label="Not a musician - I want to provide services for musicians"
            tabIndex={0}
            className={`symbolGroup ${
              formData.userType === "not_a_musician"
                ? "symbolGroup--selected"
                : ""
            }`}
          >
            <input
              type="radio"
              name="userType"
              value="not_a_musician"
              checked={formData.userType === "not_a_musician"}
              onChange={(e) => updateFormData("userType", e.target.value)}
              style={{ display: "none" }}
              aria-hidden="true"
              tabIndex={-1}
            />
            <div className="symbol3">Not a musician</div>
            <div className="symbol4">
              I want to provide services for musicians
            </div>
            <img
              className="frameItem"
              alt=""
              src={
                formData.userType === "not_a_musician"
                  ? "/icons/check.svg"
                  : "/icons/unchecked.svg"
              }
            />
          </div>
        </div>
      </div>

      {errors.userType && <p className="error-center">{errors.userType}</p>}

      <button type="submit" className="buttonYellow step2-button">
        <div className="buttonText">Continue</div>
      </button>
    </Form>
  );

  const renderMusicianStep = () => (
    <Form method="post">
      <input type="hidden" name="step" value="3" />
      {Object.entries(formData).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}

      <div className="form-section">
        <div className="form-grid">
          <div className="form-group">
            <label
              htmlFor="firstName"
              className="form-label form-label--secondary"
            >
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={(e) => updateFormData("firstName", e.target.value)}
              className={`form-input ${errors.firstName ? "form-input--error" : ""}`}
              placeholder="First name"
            />
            {errors.firstName && (
              <p className="form-error">{errors.firstName}</p>
            )}
          </div>

          <div className="form-group">
            <label
              htmlFor="lastName"
              className="form-label form-label--secondary"
            >
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={(e) => updateFormData("lastName", e.target.value)}
              className={`form-input ${errors.lastName ? "form-input--error" : ""}`}
              placeholder="Last name"
            />
            {errors.lastName && <p className="form-error">{errors.lastName}</p>}
          </div>

          <div className="form-group">
            <label
              htmlFor="phoneNumber"
              className="form-label form-label--secondary"
            >
              Phone Number
            </label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={(e) => updateFormData("phoneNumber", e.target.value)}
              className={`form-input ${errors.phoneNumber ? "form-input--error" : ""}`}
              placeholder="Phone number"
            />
            {errors.phoneNumber && (
              <p className="form-error">{errors.phoneNumber}</p>
            )}
          </div>

          <div className="form-group">
            <label
              htmlFor="birthDate"
              className="form-label form-label--secondary"
            >
              Birth Date
            </label>
            <input
              type="date"
              id="birthDate"
              name="birthDate"
              value={formData.birthDate}
              onChange={(e) => updateFormData("birthDate", e.target.value)}
              className={`form-input ${errors.birthDate ? "form-input--error" : ""}`}
            />
            {errors.birthDate && (
              <p className="form-error">{errors.birthDate}</p>
            )}
          </div>

          <div className="form-group form-grid--full">
            <label
              htmlFor="location"
              className="form-label form-label--secondary"
            >
              Where do you live?
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={(e) => updateFormData("location", e.target.value)}
              className={`form-input ${errors.location ? "form-input--error" : ""}`}
              placeholder="Enter your city"
            />
            {errors.location && <p className="form-error">{errors.location}</p>}
          </div>
        </div>

        <div className="button-group">
          <button
            type="button"
            onClick={prevStep}
            className="button button--secondary"
          >
            Back
          </button>
          <button type="submit" className="button button--primary">
            Continue
          </button>
        </div>
      </div>
    </Form>
  );

  const renderBusinessStep = () => (
    <Form method="post">
      <input type="hidden" name="step" value="3" />
      {Object.entries(formData).map(([key, value]) => {
        if (key === "remote") return null;
        return <input key={key} type="hidden" name={key} value={value} />;
      })}

      <div className="form-section">
        <div className="form-fields">
          <div className="form-group">
            <label
              htmlFor="companyName"
              className="form-label form-label--secondary"
            >
              Name of your Business
            </label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={(e) => updateFormData("companyName", e.target.value)}
              className={`form-input ${errors.companyName ? "form-input--error" : ""}`}
              placeholder="Enter the name of your business"
            />
            {errors.companyName && (
              <p className="form-error">{errors.companyName}</p>
            )}
          </div>

          <div className="form-group">
            <label
              htmlFor="phoneNumber"
              className="form-label form-label--secondary"
            >
              Phone Number
            </label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={(e) => updateFormData("phoneNumber", e.target.value)}
              className={`form-input ${errors.phoneNumber ? "form-input--error" : ""}`}
              placeholder="Phone number"
            />
            {errors.phoneNumber && (
              <p className="form-error">{errors.phoneNumber}</p>
            )}
          </div>

          <div className="form-group">
            <label
              htmlFor="location"
              className="form-label form-label--secondary"
            >
              Where are you located?
            </label>
            <div className="remote-wrapper">
              <input
                type="hidden"
                name="remote"
                value={
                  formData.remote === true || formData.remote === "true"
                    ? "true"
                    : "false"
                }
              />
              <label className="remote-toggle">
                <input
                  type="checkbox"
                  checked={
                    formData.remote === true || formData.remote === "true"
                  }
                  onChange={(e) => updateFormData("remote", e.target.checked)}
                  className="remote-checkbox"
                />
              </label>
              <span className="remote-label">Remote</span>
            </div>
          </div>

          <div
            className={`form-group location-field ${formData.remote === true || formData.remote === "true" ? "location-field--hidden" : ""}`}
          >
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={(e) => updateFormData("location", e.target.value)}
              className={`form-input ${errors.location ? "form-input--error" : ""}`}
              placeholder="Enter your city"
            />
            {errors.location && <p className="form-error">{errors.location}</p>}
          </div>
        </div>

        <div className="button-group">
          <button
            type="button"
            onClick={prevStep}
            className="button button--secondary"
          >
            Back
          </button>
          <button type="submit" className="button button--primary">
            Continue
          </button>
        </div>
      </div>
    </Form>
  );

  const renderStep4 = () => {
    const wantOptions = [
      "Connect to fellow musicians",
      "Promote my music",
      "Find a band to play with",
      "Find services for my music",
    ];

    const toggleWant = (want) => {
      const currentWants = formData.wants || [];
      const isSelected = currentWants.includes(want);

      if (isSelected) {
        updateFormData(
          "wants",
          currentWants.filter((w) => w !== want)
        );
      } else {
        updateFormData("wants", [...currentWants, want]);
      }
    };

    const handleSkip = () => {
      // Skip step 4 and go directly to submission with empty wants
      updateFormData("wants", []);
      // Use ref to trigger form submission
      if (step4FormRef.current) {
        step4FormRef.current.requestSubmit();
      }
    };

    return (
      <Form method="post" ref={step4FormRef}>
        <input type="hidden" name="step" value="4" />
        {Object.entries(formData).map(([key, value]) => {
          if (key === "wants" && Array.isArray(value)) {
            return value.map((want, index) => (
              <input
                key={`${key}-${index}`}
                type="hidden"
                name="wants"
                value={want}
              />
            ));
          }
          return <input key={key} type="hidden" name={key} value={value} />;
        })}

        <div className="iAmLookingToParent">
          <b className="iAmLooking">I am looking to</b>
          <div className="wantsSelection">
            {wantOptions.map((option, index) => {
              const isSelected = formData.wants?.includes(option) || false;
              return (
                <div
                  key={index}
                  className={`optionChoice ${isSelected ? "optionChoice--selected" : ""}`}
                  onClick={() => toggleWant(option)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleWant(option);
                    }
                  }}
                  role="checkbox"
                  aria-checked={isSelected}
                  aria-label={option}
                  tabIndex={0}
                >
                  <img
                    className="optionChoiceChild"
                    alt=""
                    src={
                      isSelected ? "/icons/check.svg" : "/icons/unchecked.svg"
                    }
                  />
                  <div className="connectToFellow">{option}</div>
                </div>
              );
            })}
          </div>
          <div className="buttonYellowParent">
            <button type="submit" className="button button--primary">
              Continue
            </button>

            <button type="button" className="skipForNow" onClick={handleSkip}>
              Skip for now
            </button>
          </div>
        </div>
      </Form>
    );
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        if (formData.userType === "musician") {
          return renderMusicianStep();
        } else {
          return renderBusinessStep();
        }
      case 4:
        return renderStep4();
      default:
        return renderStep1();
    }
  };

  return (
    <div className="register-container">
      <div className="progress-bar">
        <div className="progress-bar-bg"></div>
        <div
          className={`progress-bar-fill progress-bar-fill--step${currentStep}`}
        ></div>
      </div>

      {renderCurrentStep()}
    </div>
  );
}
