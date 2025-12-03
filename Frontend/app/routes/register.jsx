import { useState, useEffect } from "react";
import { Form, useActionData, redirect } from "react-router";
import "./register.css";
// import { supabase } from "../lib/supabase";

export function meta() {
  return [
    { title: "Register - Jumron" },
    { name: "description", content: "Create your Jumron account" },
  ];
}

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
      if (!formData.get("location")) errors.location = "Location is required";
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
    // Validate step 4 (wants/preferences) - this step is optional
    const wants = formData.getAll("wants");

    // No validation needed for step 4 since it's optional
    // Just proceed with final submission

    try {
      // Here you would submit to Supabase
      const finalData = Object.fromEntries(formData);
      finalData.wants = wants; // Add wants array to final data

      console.log("=== FORM SUBMISSION ===");
      console.log("Final form data:", finalData);
      console.log("User type:", finalData.userType);
      console.log("Selected wants:", finalData.wants);
      console.log("Step 4 completed - Ready for API submission");
      console.log("========================");

      // Example submission logic:
      // 1. Create user account with supabase.auth.signUp
      // 2. Insert user data into appropriate table based on userType

      return redirect("/"); // Redirect to home or dashboard after successful registration
    } catch (error) {
      console.error("Registration error:", error);
      return {
        errors: { general: "Registration failed. Please try again." },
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
    if (actionData?.formData) return actionData.formData;
    return {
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
  });

  // Update form data when action data changes
  useEffect(() => {
    if (actionData?.formData) {
      setFormData(actionData.formData);
    }
  }, [actionData]);

  const errors = actionData?.errors || {};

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

      <div className="form-section">
        <div className="form-header">
          <h1 className="form-title">Create Account</h1>
          <p className="form-subtitle">Get started with your Jumron account</p>
        </div>

        <div className="form-fields">
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={(e) => updateFormData("email", e.target.value)}
              className={`form-input ${errors.email ? "form-input--error" : ""}`}
              placeholder="Enter your email"
            />
            {errors.email && <p className="form-error">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={(e) => updateFormData("password", e.target.value)}
              className={`form-input ${errors.password ? "form-input--error" : ""}`}
              placeholder="Enter your password"
            />
            {errors.password && <p className="form-error">{errors.password}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="repeatPassword" className="form-label">
              Repeat Password
            </label>
            <input
              type="password"
              id="repeatPassword"
              name="repeatPassword"
              value={formData.repeatPassword}
              onChange={(e) => updateFormData("repeatPassword", e.target.value)}
              className={`form-input ${errors.repeatPassword ? "form-input--error" : ""}`}
              placeholder="Repeat your password"
            />
            {errors.repeatPassword && (
              <p className="form-error">{errors.repeatPassword}</p>
            )}
          </div>
        </div>

        <button type="submit" className="button button--primary button--full">
          Continue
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
            />
            <div className="symbol">I am a musician</div>
            <div className="symbol2">
              I'm an artist looking to connect and collaborate
            </div>
            {formData.userType === "musician" && (
              <img className="frameChild" alt="" src="/icons/check.svg" />
            )}
          </div>

          <div
            onClick={() => updateFormData("userType", "not_a_musician")}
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
            />
            <div className="symbol3">I am not a musician</div>
            <div className="symbol4">
              I represent a business or organization
            </div>
            {formData.userType === "not_a_musician" && (
              <img className="frameItem" alt="" src="/icons/check.svg" />
            )}
          </div>
        </div>
      </div>

      {errors.userType && <p className="error-center">{errors.userType}</p>}

      <div className="buttonYellow">
        <button type="submit" className="button">
          Continue
        </button>
      </div>
    </Form>
  );

  const renderMusicianStep = () => (
    <Form method="post">
      <input type="hidden" name="step" value="3" />
      {Object.entries(formData).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}

      <div className="form-section">
        <div className="form-header">
          <h1 className="form-title form-title--secondary">
            Tell Us About Yourself
          </h1>
          <p className="form-subtitle form-subtitle--secondary">
            Complete your musician profile
          </p>
        </div>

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
              placeholder="Your first name"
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
              placeholder="Your last name"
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
              placeholder="Your phone number"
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
              Location
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={(e) => updateFormData("location", e.target.value)}
              className={`form-input ${errors.location ? "form-input--error" : ""}`}
              placeholder="City, Country"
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
      {Object.entries(formData).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}

      <div className="form-section">
        <div className="form-header">
          <h1 className="form-title form-title--secondary">
            Business Information
          </h1>
          <p className="form-subtitle form-subtitle--secondary">
            Complete your business profile
          </p>
        </div>

        <div className="form-fields">
          <div className="form-group">
            <label
              htmlFor="companyName"
              className="form-label form-label--secondary"
            >
              Name of Business
            </label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={(e) => updateFormData("companyName", e.target.value)}
              className={`form-input ${errors.companyName ? "form-input--error" : ""}`}
              placeholder="Your business name"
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
              placeholder="Your phone number"
            />
            {errors.phoneNumber && (
              <p className="form-error">{errors.phoneNumber}</p>
            )}
          </div>

          <div className="form-group">
            <label className="checkbox-group">
              <input
                type="checkbox"
                name="remote"
                checked={formData.remote}
                onChange={(e) => updateFormData("remote", e.target.checked)}
                className="checkbox"
              />
              <span className="checkbox-label">Remote work available</span>
            </label>
          </div>

          <div className="form-group">
            <label
              htmlFor="location"
              className="form-label form-label--secondary"
            >
              Location
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={(e) => updateFormData("location", e.target.value)}
              className={`form-input ${errors.location ? "form-input--error" : ""}`}
              placeholder="City, Country"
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
      // Skip step 4 and go directly to submission
      updateFormData("wants", []);
      // Trigger form submission with empty wants
      const form = document.querySelector('form[data-step="4"]');
      if (form) form.requestSubmit();
    };

    return (
      <Form method="post" data-step="4">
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
          <div className="alternativeSignUp">
            {wantOptions.map((option, index) => {
              const isSelected = formData.wants?.includes(option) || false;
              return (
                <div
                  key={index}
                  className={`optionChoice ${isSelected ? "optionChoice--selected" : ""}`}
                  onClick={() => toggleWant(option)}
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
            
            <div className="skipForNow" onClick={handleSkip}>
              Skip for now
            </div>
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
    <div
      className={
        currentStep === 2 || currentStep === 4
          ? "onboarding-mobile"
          : "register-container"
      }
    >
      {currentStep === 2 || currentStep === 4 ? (
        <>
          {/* Progress Bar */}
          <div className="progressBar">
            <div className="progressBarChild"></div>
            <div
              className={`progressBarItem progressBarItem--step${currentStep}`}
            ></div>
          </div>

          {/* Main Content */}
          {renderCurrentStep()}
        </>
      ) : (
        <>
          <div className="register-card-wrapper">
            <div className="register-card">{renderCurrentStep()}</div>
          </div>

          {/* Progress Bar */}
          <div className="progress-container">
            <div className="progress-bar-bg"></div>
            <div
              className={`progress-bar-fill progress-bar-fill--step${currentStep}`}
            ></div>
          </div>
        </>
      )}
    </div>
  );
}
