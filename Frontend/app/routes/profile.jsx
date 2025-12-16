import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import ProfileCard from "../components/profile/ProfileCard/ProfileCard";
import "../components/profile/profile.css";
import AboutMe from "../components/profile/AboutSection/AboutMe";
import { supabase } from "../supabaseClient";
import { apiFetch } from "../lib/apiFetch";
import NotesFeed from "../components/profile/NotesFeed/NotesFeed";
import { requireAuth } from "../lib/authLoader";
// Skal muligvis ændres til MyProfile

// Protect this route - runs before component renders
export async function clientLoader() {
  const user = await requireAuth();
  return { user }; 
}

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
  const [profile, setProfile] = useState(null);
  const [userType, setUserType] = useState(null);
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("about"); // "about" or "notes"
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  const { user } = useLoaderData();

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    async function fetchProfile() {
      try {
        // TEMPORARY: Skip auth and fetch first user from database
        // const { data: userData, error: userError } = await supabase
        //   .from("users")
        //   .select("*")
        //   .limit(1)
        //   .single();

        // ORIGINAL AUTH CODE - Uncomment when ready to use auth:
        // Get current user

        // if (!user) {
        //    console.log("No user logged in");
        //    setLoading(false);
        //    return;
        //  }

        // if (userError) {
        //   console.error("Error fetching user:", userError);
        //   setLoading(false);
        //   return;
        // }

        // setUserId(userData.user_id);
        // setUserType(userData.user_type);

        // Fetch profile based on user_type
        

        // if (userData.user_type === "musician") {
        //   const { data, error } = await supabase
        //     .from("musician")
        //     .select("*")
        //     .eq("musician_id", userData.user_id)
        //     .single();

        //   if (error) {
        //     console.error("Error fetching musician profile:", error);
        //   } else if (data) {
        //     console.log("Fetched musician data:", data);
        //     profileData = data;
        //   }
        // } else if (userData.user_type === "not_a_musician") {
        //   const { data, error } = await supabase
        //     .from("not_a_musician")
        //     .select("*")
        //     .eq("not_a_musician_id", userData.user_id)
        //     .single();

        //   if (error) {
        //     console.error("Error fetching not_a_musician profile:", error);
        //   } else if (data) {
        //     console.log("Fetched not_a_musician data:", data);
        //     profileData = data;
        //   }
        // }


        // ========== Re-done profile fetching ========== //
        
        
      
        const response = await apiFetch(`/api/users/${user.id}`);

        const profileData = await response.json();

        if (profileData) {
          setUserId(user.id);
          setUserType(profileData.user.user_type);
          setProfile(profileData.profile);
          applyTheme(profileData.profile.theme);
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!profile) {
    return <div>No profile found</div>;
  }

  return (
    <div className="">
      {userType === "musician" && (
        <>
          <ProfileCard musician={profile} userId={userId} />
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

              {activeTab === "about" && <AboutMe musician={profile} />}
              {activeTab === "notes" && (
                <NotesFeed userId={profile.musician_id} />
              )}
            </div>
          ) : (
            // Desktop: Show both side by side
            <div className="desktopContent">
              <NotesFeed userId={profile.musician_id} />
              <AboutMe musician={profile} />
            </div>
          )}
        </>
      )}
      {userType === "not_a_musician" && (
        <>
          <ProfileCard notAMusician={profile} userId={userId} />
          {/* TODO: Add not_a_musician specific components here */}
        </>
      )}
    </div>
  );
}
