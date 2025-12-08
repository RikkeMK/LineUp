import { useEffect, useState } from "react";
import ProfileCard from "../components/profile/ProfileCard/ProfileCard";
import "../components/profile/profile.css";
import AboutMe from "../components/profile/AboutSection/AboutMe";
import { supabase } from "../supabaseClient";
// Skal muligvis ændres til MyProfile

// Define theme styles as CSS variables for easy application of themes on the profile page
const themes = {
  black: {
    "--card-bg": "#1E1E1E",
    "--pill-bg": "#1E1E1E",
    "--see-all-bg": "#1E1E1E",
    "--input-border": "#1E1E1E",
    "--input-send": "#1E1E1E",
  },
  grey: {
    "--card-bg": "#575252",
    "--pill-bg": "#575252",
    "--see-all-bg": "#575252",
    "--input-border": "#575252",
    "--input-send": "#575252",
  },
  blue: {
    "--card-bg": "#3F4D54",
    "--pill-bg": "#3F4D54",
    "--see-all-bg": "#3F4D54",
    "--input-border": "#3F4D54",
    "--input-send": "#3F4D54",
  },
  purple: {
    "--card-bg": "#3F4254",
    "--pill-bg": "#3F4254",
    "--see-all-bg": "#3F4254",
    "--input-border": "#3F4254",
    "--input-send": "#3F4254",
  },
  taupe: {
    "--card-bg": "#4D3F54",
    "--pill-bg": "#4D3F54",
    "--see-all-bg": "#4D3F54",
    "--input-border": "#4D3F54",
    "--input-send": "#4D3F54",
  },
  red: {
    "--card-bg": "#543F40",
    "--pill-bg": "#543F40",
    "--see-all-bg": "#543F40",
    "--input-border": "#543F40",
    "--input-send": "#543F40",
  },
  brown: {
    "--card-bg": "#5D4C43",
    "--pill-bg": "#5D4C43",
    "--see-all-bg": "#5D4C43",
    "--input-border": "#5D4C43",
    "--input-send": "#5D4C43",
  },
};

// Function to apply theme styles to the document root by setting CSS variables
const applyTheme = (themeColor) => {
  const theme = themes[themeColor];
  Object.keys(theme).forEach((key) => {
    document.documentElement.style.setProperty(key, theme[key]);
  });
};

export default function Profile() {
  const [musician, setMusician] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("about"); // "about" or "notes"
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    async function fetchMusician() {
      try {
        // TEMPORARY: Skip auth and fetch first musician from database
        const { data, error } = await supabase
          .from("musician")
          .select("*")
          .limit(1)
          .single();

        // ORIGINAL AUTH CODE - Uncomment when ready to use auth:
        // // Get current user
        // const {
        //   data: { user },
        // } = await supabase.auth.getUser();

        // if (!user) {
        //   console.log("No user logged in");
        //   setLoading(false);
        //   return;
        // }

        // // Fetch musician profile
        // const { data, error } = await supabase
        //   .from("musician")
        //   .select("*")
        //   .eq("musician_id", user.id)
        //   .single();

        if (error) {
          console.error("Error fetching musician:", error);
        } else if (data) {
          console.log("Fetched musician data:", data);
          setMusician(data);
          applyTheme(data.theme);
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMusician();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!musician) {
    return <div>No musician profile found</div>;
  }

  return (
    <div className="">
      <ProfileCard musician={musician} />

      {!isDesktop ? (
        // Mobile: Toggle between About Me and Notes
        <div className="contentWrapper">
          <div className="contentToggle">
            <button
              className={activeTab === "about" ? "active" : ""}
              onClick={() => setActiveTab("about")}
            >
              About
            </button>
            <div className="toggleDivider"></div>
            <button
              className={activeTab === "notes" ? "active" : ""}
              onClick={() => setActiveTab("notes")}
            >
              Notes
            </button>
          </div>

          {activeTab === "about" && <AboutMe musician={musician} />}
          {activeTab === "notes" && <div>Notes Feed kommer her...</div>}
        </div>
      ) : (
        // Desktop: Show both side by side
        <div className="desktopContent">
          <AboutMe musician={musician} />
          <div>Notes Feed kommer her...</div>
        </div>
      )}
    </div>
  );
}
