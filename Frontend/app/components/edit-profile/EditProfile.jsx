import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { supabase } from "../../lib/supabase.js";
import "./EditProfile.css";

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

const applyTheme = (themeColor) => {
  const theme = themes[themeColor];
  Object.keys(theme).forEach((key) => {
    document.documentElement.style.setProperty(key, theme[key]);
  });
};

export default function EditProfile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [userType, setUserType] = useState(null);
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({});
  const [editMode, setEditMode] = useState({});
  const [showThemeModal, setShowThemeModal] = useState(false);
  const [visibleSections, setVisibleSections] = useState({
    soMe: true,
    artists: true,
    myMusic: true,
    videos: true,
    collabs: true,
  });

  useEffect(() => {
    async function fetchProfile() {
      try {
        const { data: userData, error: userError } = await supabase
          .from("users")
          .select("*")
          .limit(1)
          .single();

        if (userError) {
          console.error("Error fetching user:", userError);
          setLoading(false);
          return;
        }

        setUserId(userData.user_id);
        setUserType(userData.user_type);

        let profileData = null;

        if (userData.user_type === "musician") {
          const { data, error } = await supabase
            .from("musician")
            .select("*")
            .eq("musician_id", userData.user_id)
            .single();

          if (error) {
            console.error("Error fetching musician profile:", error);
          } else if (data) {
            profileData = data;
            applyTheme(data.theme);
          }
        } else if (userData.user_type === "not_a_musician") {
          const { data, error } = await supabase
            .from("not_a_musician")
            .select("*")
            .eq("not_a_musician_id", userData.user_id)
            .single();

          if (error) {
            console.error("Error fetching not_a_musician profile:", error);
          } else if (data) {
            profileData = data;
            applyTheme(data.theme);
          }
        }

        if (profileData) {
          setProfile(profileData);
          setFormData(profileData);
        }
      } catch (error) {
        console.error("Error:", error);
        setError("Failed to load profile");
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  const toggleEdit = (field) => {
    setEditMode((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleArrayInputChange = (e, fieldName) => {
    const { value } = e.target;
    const arrayValue = value.split(",").map((item) => item.trim());
    setFormData((prev) => ({
      ...prev,
      [fieldName]: arrayValue,
    }));
  };

  const handleFieldSave = async (field) => {
    try {
      let value = formData[field];
      if (field === "genres" || field === "wants") {
        value = Array.isArray(value)
          ? value.map((v) => v.trim()).filter(Boolean)
          : typeof value === "string"
            ? value
                .split(",")
                .map((v) => v.trim())
                .filter(Boolean)
            : [];
      }

      const table = userType === "musician" ? "musician" : "not_a_musician";
      const idColumn =
        userType === "musician" ? "musician_id" : "not_a_musician_id";

      // Map field name for DB if needed
      const dbField = field;

      const updateData = { [dbField]: value };

      const { data, error } = await supabase
        .from(table)
        .update(updateData)
        .eq(idColumn, userId)
        .select("*")
        .single();

      if (error) throw error;

      setProfile(data);
      setFormData(data);
    } catch (e) {
      console.error("Inline save failed:", e);
      setError("Could not save changes. Please try again.");
    } finally {
      setEditMode((prev) => ({
        ...prev,
        [field]: false,
      }));
    }
  };

  const handleFieldCancel = (field) => {
    let originalValue = profile ? profile[field] : "";

    if (field === "genres" || field === "wants") {
      originalValue = Array.isArray(originalValue) ? originalValue : [];
    }

    setFormData((prev) => ({
      ...prev,
      [field]: originalValue ?? "",
    }));

    setEditMode((prev) => ({
      ...prev,
      [field]: false,
    }));
  };

  const handleThemeChange = (e) => {
    const newTheme = e.target.value;
    setFormData((prev) => ({
      ...prev,
      theme: newTheme,
    }));
    applyTheme(newTheme);
    // If the select variant is used anywhere, persist immediately too
    saveTheme(newTheme);
  };

  const openNameEdit = () => {
    setEditMode((prev) => ({ ...prev, first_name: true, last_name: true }));
  };

  const handleNameSave = async () => {
    try {
      const table = userType === "musician" ? "musician" : "not_a_musician";
      const idColumn =
        userType === "musician" ? "musician_id" : "not_a_musician_id";
      const updateData = {
        first_name: formData.first_name || "",
        last_name: formData.last_name || "",
      };

      const { data, error } = await supabase
        .from(table)
        .update(updateData)
        .eq(idColumn, userId)
        .select("*")
        .single();

      if (error) throw error;

      setProfile(data);
      setFormData(data);
    } catch (e) {
      console.error("Saving name failed:", e);
      setError("Failed to update name. Please try again.");
    } finally {
      setEditMode((prev) => ({ ...prev, first_name: false, last_name: false }));
    }
  };

  const handleNameCancel = () => {
    setFormData((prev) => ({
      ...prev,
      first_name: profile?.first_name || "",
      last_name: profile?.last_name || "",
    }));
    setEditMode((prev) => ({ ...prev, first_name: false, last_name: false }));
  };

  const toggleSectionVisibility = (sectionKey) => {
    setVisibleSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }));
  };

  const saveTheme = async (newTheme) => {
    try {
      const table = userType === "musician" ? "musician" : "not_a_musician";
      const idColumn =
        userType === "musician" ? "musician_id" : "not_a_musician_id";

      const { data, error } = await supabase
        .from(table)
        .update({ theme: newTheme })
        .eq(idColumn, userId)
        .select("*")
        .single();

      if (error) throw error;

      applyTheme(newTheme);
      setProfile(data);
      setFormData(data);
      setShowThemeModal(false);
    } catch (e) {
      console.error("Saving theme failed:", e);
      setError("Failed to update theme. Please try again.");
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);

    const payload = {
      ...formData,
      biography: formData.biography ?? "",
      genres: Array.isArray(formData.genres)
        ? formData.genres.map((g) => g.trim()).filter(Boolean)
        : formData.genres
          ? formData.genres
              .split(",")
              .map((g) => g.trim())
              .filter(Boolean)
          : [],
      wants: Array.isArray(formData.wants)
        ? formData.wants.map((w) => w.trim()).filter(Boolean)
        : formData.wants
          ? formData.wants
              .split(",")
              .map((w) => w.trim())
              .filter(Boolean)
          : [],
    };

    try {
      if (userType === "musician") {
        const allowed = [
          "first_name",
          "last_name",
          "birth_date",
          "phone_number",
          "location",
          "profile_picture_url",
          "biography",
          "about_me",
          "wants",
          "genres",
          "theme",
        ];
        const updateData = Object.fromEntries(
          Object.entries(payload).filter(([k, v]) => allowed.includes(k))
        );

        const { data, error: updateError } = await supabase
          .from("musician")
          .update(updateData)
          .eq("musician_id", userId)
          .select("*")
          .single();

        if (updateError) {
          throw updateError;
        }

        setProfile(data);
        setFormData(data);
      } else if (userType === "not_a_musician") {
        const allowed = [
          "company_name",
          "biography",
          "about_me",
          "wants",
          "theme",
        ];
        const updateData = Object.fromEntries(
          Object.entries(payload).filter(([k, v]) => allowed.includes(k))
        );

        const { data, error: updateError } = await supabase
          .from("not_a_musician")
          .update(updateData)
          .eq("not_a_musician_id", userId)
          .select("*")
          .single();

        if (updateError) {
          throw updateError;
        }

        setProfile(data);
        setFormData(data);
      }

      setEditMode({});
      navigate("/profile");
    } catch (err) {
      console.error("Error saving profile:", err);
      setError("Failed to save profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  if (!profile) {
    return <div className="container">No profile found</div>;
  }

  return (
    <>
      <div>
        {error && <div className="error">{error}</div>}

        <form className="form" onSubmit={(e) => e.preventDefault()}>
          {userType === "musician" && (
            <>
              <div className="profileImageSection">
                <div className="profileImageWrapper">
                  <img
                    src={
                      formData.profile_picture_url ||
                      formData.profile_image ||
                      `/users/${formData.first_name?.toLowerCase()}.png`
                    }
                    alt={`${formData.first_name} profile image`}
                    className="profileImage"
                  />
                </div>
                <button type="button" className="editFieldButton">
                  Edit picture
                </button>
              </div>

              <div className="formGroupContainer">
                <div className="formGroup">
                  <label htmlFor="first_name">Name</label>
                  {editMode.first_name || editMode.last_name ? (
                    <>
                      <div className="nameInputs">
                        <input
                          id="first_name"
                          name="first_name"
                          className="half"
                          type="text"
                          placeholder="First name"
                          value={formData.first_name || ""}
                          onChange={handleInputChange}
                        />
                        <input
                          id="last_name"
                          name="last_name"
                          className="half"
                          type="text"
                          placeholder="Last name"
                          value={formData.last_name || ""}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="inlineActions">
                        <button
                          type="button"
                          className="inlineCancelButton"
                          onClick={handleNameCancel}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="inlineSaveButton"
                          onClick={handleNameSave}
                        >
                          Save
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="fieldDisplay">
                      <span>
                        {[formData.first_name || "", formData.last_name || ""]
                          .filter(Boolean)
                          .join(" ") || "Not set"}
                      </span>
                      <button
                        type="button"
                        className="editFieldButton"
                        onClick={openNameEdit}
                      >
                        Edit
                      </button>
                    </div>
                  )}
                  <div className="formGroupDivider"></div>
                </div>

                <div className="formGroup">
                  <label htmlFor="biography">Bio</label>
                  {editMode.biography ? (
                    <>
                      <textarea
                        id="biography"
                        name="biography"
                        value={formData.biography || ""}
                        onChange={handleInputChange}
                        rows="3"
                      />
                      <div className="inlineActions">
                        <button
                          type="button"
                          className="inlineCancelButton"
                          onClick={() => handleFieldCancel("biography")}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="inlineSaveButton"
                          onClick={() => handleFieldSave("biography")}
                        >
                          Save
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="fieldDisplay">
                      <span>{formData.biography || "Not set"}</span>
                      <button
                        type="button"
                        className="editFieldButton"
                        onClick={() => toggleEdit("biography")}
                      >
                        Edit
                      </button>
                    </div>
                  )}
                  <div className="formGroupDivider"></div>
                </div>

                <div className="formGroup">
                  <label htmlFor="about_me">About Me</label>
                  {editMode.about_me ? (
                    <>
                      <textarea
                        id="about_me"
                        name="about_me"
                        value={formData.about_me || ""}
                        onChange={handleInputChange}
                        rows="5"
                      />
                      <div className="inlineActions">
                        <button
                          type="button"
                          className="inlineCancelButton"
                          onClick={() => handleFieldCancel("about_me")}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="inlineSaveButton"
                          onClick={() => handleFieldSave("about_me")}
                        >
                          Save
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="fieldDisplay">
                      <span>{formData.about_me || "Not set"}</span>
                      <button
                        type="button"
                        className="editFieldButton"
                        onClick={() => toggleEdit("about_me")}
                      >
                        Edit
                      </button>
                    </div>
                  )}
                  <div className="formGroupDivider"></div>
                </div>

                <div className="formGroup">
                  <label htmlFor="genres">Genres</label>
                  {editMode.genres ? (
                    <>
                      <textarea
                        id="genres"
                        name="genres"
                        value={
                          formData.genres ? formData.genres.join(", ") : ""
                        }
                        onChange={(e) => handleArrayInputChange(e, "genres")}
                        rows="3"
                        placeholder="e.g., Rock, Jazz, Electronic"
                      />
                      <div className="inlineActions">
                        <button
                          type="button"
                          className="inlineCancelButton"
                          onClick={() => handleFieldCancel("genres")}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="inlineSaveButton"
                          onClick={() => handleFieldSave("genres")}
                        >
                          Save
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="fieldDisplay">
                      <div className="profilePills">
                        {formData.genres && formData.genres.length ? (
                          formData.genres.map((genre, index) => (
                            <span key={index} className="pill">
                              {genre}
                            </span>
                          ))
                        ) : (
                          <span>Not set</span>
                        )}
                      </div>
                      <button
                        type="button"
                        className="editFieldButton"
                        onClick={() => toggleEdit("genres")}
                      >
                        Edit
                      </button>
                    </div>
                  )}
                  <div className="formGroupDivider"></div>
                </div>

                <div className="formGroup">
                  <label htmlFor="wants">What I am looking for</label>
                  {editMode.wants ? (
                    <>
                      <textarea
                        id="wants"
                        name="wants"
                        value={formData.wants ? formData.wants.join(", ") : ""}
                        onChange={(e) => handleArrayInputChange(e, "wants")}
                        rows="3"
                        placeholder="e.g., Producer, Manager, Collaborator"
                      />
                      <div className="inlineActions">
                        <button
                          type="button"
                          className="inlineCancelButton"
                          onClick={() => handleFieldCancel("wants")}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="inlineSaveButton"
                          onClick={() => handleFieldSave("wants")}
                        >
                          Save
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="fieldDisplay">
                      <div className="profilePills">
                        {formData.wants && formData.wants.length ? (
                          formData.wants.map((want, index) => (
                            <span key={index} className="pill">
                              {want}
                            </span>
                          ))
                        ) : (
                          <span>Not set</span>
                        )}
                      </div>
                      <button
                        type="button"
                        className="editFieldButton"
                        onClick={() => toggleEdit("wants")}
                      >
                        Edit
                      </button>
                    </div>
                  )}
                  <div className="formGroupDivider"></div>
                </div>

                <div className="formGroup">
                  <label htmlFor="theme">Theme</label>
                  <div className="fieldDisplay">
                    <div className="themeColorDisplay">
                      <div
                        className="themeCircle"
                        style={{
                          backgroundColor:
                            themes[formData.theme]?.["--card-bg"] || "#1E1E1E",
                        }}
                        onClick={() => setShowThemeModal(true)}
                        role="button"
                        tabIndex="0"
                      ></div>
                      <span>{formData.theme}</span>
                    </div>

                    <button
                      type="button"
                      className="editFieldButton"
                      onClick={() => setShowThemeModal(true)}
                    >
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {showThemeModal && (
            <div
              className="themeModalOverlay"
              onClick={() => setShowThemeModal(false)}
            >
              <div className="themeModal" onClick={(e) => e.stopPropagation()}>
                <h3>Select Theme</h3>
                <div className="themeOptions">
                  {Object.keys(themes).map((key) => (
                    <button
                      key={key}
                      type="button"
                      className={`themeOption ${formData.theme === key ? "active" : ""}`}
                      onClick={() => saveTheme(key)}
                      title={key.charAt(0).toUpperCase() + key.slice(1)}
                    >
                      <div
                        className="themeOptionCircle"
                        style={{
                          backgroundColor:
                            themes[key]?.["--card-bg"] || "#1E1E1E",
                        }}
                      ></div>
                      <span>{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                    </button>
                  ))}
                  <span
                    className="cancelButton"
                    onClick={() => setShowThemeModal(false)}
                    role="button"
                    tabIndex="0"
                  >
                    Cancel
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="optionalContent">
            <div
              className={`formGroup ${!visibleSections.soMe ? "inactive" : ""}`}
            >
              <div className="formGroupHeader">
                <label htmlFor="soMe">Social Media</label>
                <label className="toggleSwitch">
                  <input
                    type="checkbox"
                    checked={visibleSections.soMe}
                    onChange={() => toggleSectionVisibility("soMe")}
                  />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="fieldDisplay">
                <div className="soMeIcons">
                  <img src="/icons/instagram.png" alt="Instagram logo" />
                  <img src="/icons/x.png" alt="X logo" />
                  <img src="/icons/youtube.png" alt="YouTube logo" />
                  <img src="/icons/tiktok.png" alt="TikTok logo" />
                  <img src="/icons/facebook.png" alt="Facebook logo" />
                </div>

                {/* Ingen data */}
                <button
                  type="button"
                  className="editFieldButton"
                  onClick={() => toggleEdit("soMe")}
                >
                  Edit
                </button>
              </div>
            </div>

            <div
              className={`formGroup ${!visibleSections.artists ? "inactive" : ""}`}
            >
              <div className="formGroupHeader">
                <label htmlFor="artists">Artists I like</label>
                <label className="toggleSwitch">
                  <input
                    type="checkbox"
                    checked={visibleSections.artists}
                    onChange={() => toggleSectionVisibility("artists")}
                  />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="fieldDisplay">
                <div className="artistIcons">
                  <img
                    src="/artists/hayley-williams.png"
                    alt="Hayley Williams"
                  />
                  <img src="/artists/linkin-park.png" alt="Linkin Park" />
                  <img src="/artists/masked-artist.png" alt="Masked Artist" />
                  <div className="seeAllButton">+5</div>
                </div>
                {/* Ingen data */}
                <button
                  type="button"
                  className="editFieldButton"
                  onClick={() => toggleEdit("artists")}
                >
                  Edit
                </button>
              </div>
            </div>

            <div
              className={`formGroup ${!visibleSections.myMusic ? "inactive" : ""}`}
            >
              <div className="formGroupHeader">
                <label htmlFor="myMusic">My music</label>
                <label className="toggleSwitch">
                  <input
                    type="checkbox"
                    checked={visibleSections.myMusic}
                    onChange={() => toggleSectionVisibility("myMusic")}
                  />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="fieldDisplay">
                <div className="spotifyLink">
                  {/* Ingen data */}
                  Spotify linked
                </div>
                {/* Ingen data */}
                <button
                  type="button"
                  className="editFieldButton"
                  onClick={() => toggleEdit("myMusic")}
                >
                  Edit
                </button>
              </div>
            </div>

            <div
              className={`formGroup ${!visibleSections.videos ? "inactive" : ""}`}
            >
              <div className="formGroupHeader">
                <label htmlFor="videos">Videos</label>
                <label className="toggleSwitch">
                  <input
                    type="checkbox"
                    checked={visibleSections.videos}
                    onChange={() => toggleSectionVisibility("videos")}
                  />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="fieldDisplay">
                {/* Ingen data */}
                <div className="videoFiles profilePills">
                  <div className="pill">video 1</div>
                  <div className="pill">video 2</div>
                </div>
                {/* Ingen data */}
                <button
                  type="button"
                  className="editFieldButton"
                  onClick={() => toggleEdit("videos")}
                >
                  Edit
                </button>
              </div>
            </div>

            <div
              className={`formGroup ${!visibleSections.collabs ? "inactive" : ""}`}
            >
              <div className="formGroupHeader">
                <label htmlFor="collabs">Past collaborations</label>
                <label className="toggleSwitch">
                  <input
                    type="checkbox"
                    checked={visibleSections.collabs}
                    onChange={() => toggleSectionVisibility("collabs")}
                  />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="fieldDisplay">
                {/* Ingen data */}
                <div className="collabItem">
                  <img
                    src="/users/victorCollab.png"
                    alt="Victor Collaboration"
                  />
                  <img
                    src="/users/michalinaCollab.png"
                    alt="Michalina Collaboration"
                  />
                  <img
                    src="/users/felipeCollab.png"
                    alt="Felipe Collaboration"
                  />
                  <div className="seeAllButton">+14</div>
                </div>
                {/* Ingen data */}
                <button
                  type="button"
                  className="editFieldButton"
                  onClick={() => toggleEdit("artists")}
                >
                  Edit
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
