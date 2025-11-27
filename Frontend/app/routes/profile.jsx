import { useEffect, useState } from "react";
import ProfileCard from "../components/profile/ProfileCard/ProfileCard";
import "../components/profile/profile.css";

// Skal muligvis ændres til MyProfile

// Define theme styles as CSS variables for easy application of themes on the profile page
const themes = {
  black: {
    "--card-bg": "#1E1E1E",
    "--pill-bg": "#1E1E1E",
    "--see-all-bg": "#1E1E1E",
  },
  grey: {
    "--card-bg": "#575252",
    "--pill-bg": "#575252",
    "--see-all-bg": "#575252",
  },
  blue: {
    "--card-bg": "#3F4D54",
    "--pill-bg": "#3F4D54",
    "--see-all-bg": "#3F4D54",
  },
  purple: {
    "--card-bg": "#3F4254",
    "--pill-bg": "#3F4254",
    "--see-all-bg": "#3F4254",
  },
  taupe: {
    "--card-bg": "#4D3F54",
    "--pill-bg": "#4D3F54",
    "--see-all-bg": "#4D3F54",
  },
  red: {
    "--card-bg": "#543F40",
    "--pill-bg": "#543F40",
    "--see-all-bg": "#543F40",
  },
  brown: {
    "--card-bg": "#5D4C43",
    "--pill-bg": "#5D4C43",
    "--see-all-bg": "#5D4C43",
  },
};

// Function to apply theme styles to the document root by setting CSS variables
// const applyTheme = (themeColor) => {
//   const theme = themes[themeColor];
//   Object.keys(theme).forEach((key) => {
//     document.documentElement.style.setProperty(key, theme[key]);
//   });
// };

export default function Profile() {
  //   const [musician, setMusician] = useState(null);
  //   const currentUser = "freja"; // Placeholder for current user ID

  //   useEffect(() => {
  //     async function fetchMusician() {
  //       const { data } = await supabase
  //         .from("musicians")
  //         .select("*")
  //         .eq("user_id", currentUser.id)
  //         .single();

  //       if (data) {
  //         setMusician(data);
  //         applyTheme(data.theme);
  //       }
  //     }
  //     fetchMusician();
  //   }, [currentUser]);

  //   if (!musician) {
  //     return <div>Loading...</div>;
  //   }

  return (
    <div className="">
      {/* userId={musician.user_id}  */}
      <ProfileCard />
    </div>
  );
}
