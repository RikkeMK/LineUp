import { useState, useEffect } from "react";
import { supabase } from "../../../supabaseClient";
import "./NotesFeed.css";

export default function NotesFeed({ userId }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openOptionsId, setOpenOptionsId] = useState(null);
  const [openCommentsId, setOpenCommentsId] = useState(null);
  const [likedNotes, setLikedNotes] = useState(new Set());
  const [commentInputs, setCommentInputs] = useState({});
  const [likedComments, setLikedComments] = useState(new Set());
  const [likedReplies, setLikedReplies] = useState(new Set());
  const [replyInputs, setReplyInputs] = useState({});
  const [openReplyId, setOpenReplyId] = useState(null);

  // Helper function to fetch user profile information
  const fetchUserProfile = async (userId, userType) => {
    if (userType === "musician") {
      const { data } = await supabase
        .from("musician")
        .select("first_name, last_name, profile_picture_url")
        .eq("musician_id", userId)
        .single();

      return data
        ? {
            userName: `${data.first_name} `.trim(),
            userImage:
              data.profile_picture_url ||
              `/users/${data.first_name?.toLowerCase() || "default"}.png`,
          }
        : null;
    } else if (userType === "not_a_musician") {
      const { data } = await supabase
        .from("not_a_musician")
        .select("company_name, profile_image")
        .eq("not_a_musician_id", userId)
        .single();

      return data
        ? {
            userName: data.company_name,
            userImage: data.profile_image || "/users/default.png",
          }
        : null;
    }
    return null;
  };

  // Fetch profiles for multiple users
  const enrichWithProfiles = async (items) => {
    if (!items?.length) return [];

    const userIds = [...new Set(items.map((item) => item.user_owner))];

    const [usersRes, musiciansRes, companiesRes] = await Promise.all([
      supabase
        .from("users")
        .select("user_id, user_type")
        .in("user_id", userIds),
      supabase
        .from("musician")
        .select("musician_id, first_name, last_name, profile_picture_url")
        .in("musician_id", userIds),
      supabase
        .from("not_a_musician")
        .select("not_a_musician_id, company_name, profile_image")
        .in("not_a_musician_id", userIds),
    ]);

    const typeMap = new Map(
      (usersRes.data || []).map((u) => [u.user_id, u.user_type])
    );
    const musicianMap = new Map(
      (musiciansRes.data || []).map((m) => [m.musician_id, m])
    );
    const companyMap = new Map(
      (companiesRes.data || []).map((c) => [c.not_a_musician_id, c])
    );

    return items.map((item) => {
      const type = typeMap.get(item.user_owner);
      let profile = {
        userName: "Unknown User",
        userImage: "/users/default.png",
      };

      if (type === "musician") {
        const m = musicianMap.get(item.user_owner);
        if (m) {
          profile = {
            userName: `${m.first_name} `.trim(),
            userImage:
              m.profile_picture_url ||
              `/users/${m.first_name?.toLowerCase() || "default"}.png`,
          };
        }
      } else if (type === "not_a_musician") {
        const c = companyMap.get(item.user_owner);
        if (c) {
          profile = {
            userName: c.company_name,
            userImage: c.profile_image || "/users/default.png",
          };
        }
      }

      return { ...item, ...profile };
    });
  };

  useEffect(() => {
    const fetchNotes = async () => {
      const fetchCommentsWithProfiles = async (noteId) => {
        const { data: commentsRows, error } = await supabase
          .from("comments")
          .select("*")
          .eq("note_owner", noteId)
          .order("created_at", { ascending: true });

        if (error || !commentsRows?.length) return [];
        return enrichWithProfiles(commentsRows);
      };

      const fetchRepliesWithProfiles = async (commentId) => {
        const { data: repliesRows, error } = await supabase
          .from("replies")
          .select("*")
          .eq("comment_id", commentId)
          .order("created_at", { ascending: true });

        if (error || !repliesRows?.length) return [];
        return enrichWithProfiles(repliesRows);
      };

      try {
        setLoading(true);

        // Fetch current user profile
        const { data: user } = await supabase
          .from("users")
          .select("user_id, user_type")
          .eq("user_id", userId)
          .single();

        let currentUserProfile = null;
        if (user) {
          const profile = await fetchUserProfile(userId, user.user_type);
          if (profile) {
            currentUserProfile = {
              id: userId,
              name: profile.userName,
              image: profile.userImage,
            };
          }
        }

        // Fetch notes from Supabase
        const { data: notesData, error: notesError } = await supabase
          .from("notes")
          .select("*")
          .eq("user_id", userId)
          .order("created_at", { ascending: true });

        if (notesError) throw notesError;

        // Fetch comments and replies for each note
        const notesWithComments = await Promise.all(
          notesData.map(async (note) => {
            const comments = await fetchCommentsWithProfiles(note.id);

            // Fetch replies for each comment
            const commentsWithReplies = await Promise.all(
              comments.map(async (comment) => {
                const replies = await fetchRepliesWithProfiles(comment.id);
                return { ...comment, replies, reply_count: replies.length };
              })
            );

            // Build featured people array
            let featuredPeople = [];
            if (currentUserProfile) {
              featuredPeople.push(currentUserProfile);
            }

            if (note.people && Array.isArray(note.people)) {
              note.people.forEach((person) => {
                const rawName =
                  typeof person === "string"
                    ? person
                    : (person?.name ??
                      person?.userName ??
                      person?.id ??
                      person);
                const name = rawName ? String(rawName) : "";
                if (!name) return;

                featuredPeople.push({
                  id: person?.id ?? name,
                  name,
                  image: `/users/${name.toLowerCase()}.png`,
                });
              });
            }

            return {
              ...note,
              comments: commentsWithReplies,
              featuredPeople,
            };
          })
        );

        setNotes(notesWithComments);
      } catch (err) {
        console.error("Error fetching notes:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchNotes();
    }
  }, [userId]);

  const handleLike = async (noteId) => {
    const isCurrentlyLiked = likedNotes.has(noteId);

    // Optimistic UI update
    setLikedNotes((prev) => {
      const newLiked = new Set(prev);
      isCurrentlyLiked ? newLiked.delete(noteId) : newLiked.add(noteId);
      return newLiked;
    });

    setNotes((prev) =>
      prev.map((note) =>
        note.id === noteId
          ? { ...note, likes: (note.likes || 0) + (isCurrentlyLiked ? -1 : 1) }
          : note
      )
    );

    // Persist to database
    try {
      const { data: note } = await supabase
        .from("notes")
        .select("likes")
        .eq("id", noteId)
        .single();

      if (note) {
        await supabase
          .from("notes")
          .update({ likes: (note.likes || 0) + (isCurrentlyLiked ? -1 : 1) })
          .eq("id", noteId);
      }
    } catch (err) {
      console.error("Error updating note likes:", err);
    }
  };

  const handleCommentInputChange = (noteId, value) => {
    setCommentInputs((prev) => ({
      ...prev,
      [noteId]: value,
    }));
  };

  const handlePostComment = async (noteId) => {
    const commentText = commentInputs[noteId]?.trim();
    if (!commentText) return;

    try {
      const { data, error } = await supabase
        .from("comments")
        .insert([
          {
            note_owner: noteId,
            user_owner: userId,
            message: commentText,
            likes: 0,

            created_at: new Date().toISOString(),
          },
        ])
        .select();

      if (error) throw error;

      setCommentInputs((prev) => ({
        ...prev,
        [noteId]: "",
      }));

      setNotes((prev) =>
        prev.map((note) =>
          note.id === noteId
            ? {
                ...note,
                comments: [
                  ...note.comments,
                  {
                    ...data[0],
                    userName: "You",
                    userImage: "/users/default.png",
                    replies: [],
                    reply_count: 0,
                  },
                ],
              }
            : note
        )
      );
    } catch (err) {
      console.error("Error posting comment:", err);
    }
  };

  const handleCommentLike = async (commentId) => {
    const isCurrentlyLiked = likedComments.has(commentId);

    // Optimistic UI update
    setLikedComments((prev) => {
      const newLiked = new Set(prev);
      isCurrentlyLiked ? newLiked.delete(commentId) : newLiked.add(commentId);
      return newLiked;
    });

    setNotes((prev) =>
      prev.map((note) => ({
        ...note,
        comments: note.comments.map((comment) =>
          comment.id === commentId
            ? {
                ...comment,
                likes: (comment.likes || 0) + (isCurrentlyLiked ? -1 : 1),
              }
            : comment
        ),
      }))
    );

    // Persist to database
    try {
      const { data: comment } = await supabase
        .from("comments")
        .select("likes")
        .eq("id", commentId)
        .single();

      if (comment) {
        await supabase
          .from("comments")
          .update({ likes: (comment.likes || 0) + (isCurrentlyLiked ? -1 : 1) })
          .eq("id", commentId);
      }
    } catch (err) {
      console.error("Error updating comment likes:", err);
    }
  };

  const handleReplyLike = async (replyId) => {
    const isCurrentlyLiked = likedReplies.has(replyId);

    // Optimistic UI update
    setLikedReplies((prev) => {
      const newLiked = new Set(prev);
      isCurrentlyLiked ? newLiked.delete(replyId) : newLiked.add(replyId);
      return newLiked;
    });

    setNotes((prev) =>
      prev.map((note) => ({
        ...note,
        comments: note.comments.map((comment) => ({
          ...comment,
          replies: comment.replies.map((reply) =>
            reply.id === replyId
              ? {
                  ...reply,
                  likes: (reply.likes || 0) + (isCurrentlyLiked ? -1 : 1),
                }
              : reply
          ),
        })),
      }))
    );

    // Persist to database
    try {
      const { data: reply } = await supabase
        .from("replies")
        .select("likes")
        .eq("id", replyId)
        .single();

      if (reply) {
        await supabase
          .from("replies")
          .update({ likes: (reply.likes || 0) + (isCurrentlyLiked ? -1 : 1) })
          .eq("id", replyId);
      }
    } catch (err) {
      console.error("Error updating reply likes:", err);
    }
  };

  const handleReplyInputChange = (commentId, value) => {
    setReplyInputs((prev) => ({
      ...prev,
      [commentId]: value,
    }));
  };

  const handlePostReply = async (commentId) => {
    const replyText = replyInputs[commentId]?.trim();
    if (!replyText) return;

    try {
      const { data, error } = await supabase
        .from("replies")
        .insert([
          {
            comment_id: commentId,
            user_owner: userId,
            message: replyText,
            likes: 0,
            created_at: new Date().toISOString(),
          },
        ])
        .select();

      if (error) throw error;

      setReplyInputs((prev) => ({
        ...prev,
        [commentId]: "",
      }));
      setOpenReplyId(null);

      setNotes((prev) =>
        prev.map((note) => ({
          ...note,
          comments: note.comments.map((comment) =>
            comment.id === commentId
              ? {
                  ...comment,
                  replies: [
                    ...comment.replies,
                    {
                      ...data[0],
                      userName: "You",
                      userImage: "/users/default.png",
                    },
                  ],
                }
              : comment
          ),
        }))
      );
    } catch (err) {
      console.error("Error posting reply:", err);
    }
  };

  if (loading) return <div className="notesFeed">Loading notes...</div>;
  if (error) return <div className="notesFeed">Error: {error}</div>;

  return (
    <div className="notesFeed">
      {notes.length === 0 ? (
        <p>No notes yet</p>
      ) : (
        notes.map((note) => (
          <div key={note.id} className="noteItem">
            <div className="noteHeader">
              <div className="notePeople">
                {note.featuredPeople &&
                  note.featuredPeople.map((user) => (
                    <img
                      key={user.id}
                      src={user.image}
                      alt={user.name}
                      title={user.name}
                    />
                  ))}
                {note.featuredPeople && note.featuredPeople.length > 0 && (
                  <span className="notePeopleNames">
                    {note.featuredPeople.map((user, index) => (
                      <span key={user.id}>
                        {index > 0 &&
                          index === note.featuredPeople.length - 1 &&
                          " and "}
                        {index > 0 &&
                          index < note.featuredPeople.length - 1 &&
                          ", "}
                        {user.name}
                      </span>
                    ))}
                  </span>
                )}
              </div>
              <div className="noteOptions">
                <button
                  type="button"
                  className="optionsTrigger"
                  aria-haspopup="menu"
                  aria-expanded={openOptionsId === note.id}
                  onClick={() =>
                    setOpenOptionsId(openOptionsId === note.id ? null : note.id)
                  }
                >
                  <img src="/icons/three-dots.png" alt="options menu" />
                </button>
                {openOptionsId === note.id && (
                  <div className="noteOptionsMenu" role="menu">
                    <button
                      type="button"
                      className="optionsItem"
                      role="menuitem"
                    >
                      <img src="/icons/saveNote.svg" alt="Save note" />
                      Save note
                    </button>
                    <div className="optionsDivider"></div>
                    <button
                      type="button"
                      className="optionsItem"
                      role="menuitem"
                    >
                      <img src="/icons/shareNote.svg" alt="Share note" />
                      Share note
                    </button>
                    <div className="optionsDivider"></div>
                    <button
                      type="button"
                      className="optionsItem"
                      role="menuitem"
                    >
                      <img
                        src="/icons/hideNotes.svg"
                        alt="Hide notes from this user"
                      />
                      Hide notes from this user
                    </button>
                    <div className="optionsDivider"></div>
                    <button
                      type="button"
                      className="optionsItem"
                      role="menuitem"
                    >
                      <img src="/icons/reportNote.svg" alt="Report note" />
                      Report note
                    </button>
                  </div>
                )}
              </div>
            </div>
            <h3 className="noteTitle">{note.title}</h3>

            {/* Placeholder for note image */}
            <img
              className="noteImage"
              src="/post-images/band-playing-outside.png"
              alt="Band playing outside"
            />
            <p className="noteDescription">{note.description}</p>
            <div className="noteFooter">
              <div className="noteStats">
                <button
                  type="button"
                  className={`likes ${likedNotes.has(note.id) ? "liked" : ""}`}
                  onClick={() => handleLike(note.id)}
                >
                  <svg
                    className="likeIcon"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      d="M18.3332 7.38518C18.3332 8.67395 17.8384 9.91177 16.9547 10.8274C14.9206 12.9359 12.9477 15.1344 10.8376 17.1664C10.3539 17.6254 9.58663 17.6086 9.12383 17.1289L3.04463 10.8274C1.20713 8.92267 1.20713 5.84769 3.04463 3.94298C4.9002 2.01954 7.92312 2.01954 9.77869 3.94298L9.99964 4.17201L10.2205 3.9431C11.1102 3.02042 12.3219 2.5 13.5876 2.5C14.8533 2.5 16.065 3.02037 16.9547 3.94298C17.8384 4.8587 18.3332 6.09647 18.3332 7.38518Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                  {note.likes || 0}
                </button>
                <button
                  type="button"
                  className={`commentCountButton ${
                    openCommentsId === note.id ? "active" : ""
                  }`}
                  onClick={() =>
                    setOpenCommentsId(
                      openCommentsId === note.id ? null : note.id
                    )
                  }
                >
                  <svg
                    className="commentIcon"
                    width="19"
                    height="19"
                    viewBox="0 0 19 19"
                    aria-hidden="true"
                  >
                    <path
                      d="M12.8337 17.4167C10.3024 17.4167 8.25033 15.3646 8.25033 12.8333C8.25033 10.302 10.3024 8.25 12.8337 8.25C15.365 8.25 17.417 10.302 17.417 12.8333C17.417 13.6682 17.1938 14.4509 16.8038 15.125L17.1878 17.1875L15.1253 16.8035C14.4512 17.1935 13.6685 17.4167 12.8337 17.4167Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6.348 13.9981C5.53445 13.8671 4.77016 13.5888 4.08333 13.1915L1.08333 13.75L1.64188 10.75C1.07465 9.76942 0.75 8.63096 0.75 7.41667C0.75 3.73477 3.73477 0.75 7.41667 0.75C10.7728 0.75 13.5497 3.22998 14.0148 6.45737"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {note.comments?.length || 0}
                </button>
                <button className="noteShare">
                  <img src="/icons/share.png" alt="Share note" />
                </button>
              </div>
              <button className="noteRepost">
                {" "}
                <img src="/icons/repost.png" alt="Repost note" />
              </button>
            </div>

            {/* Comments */}
            <div
              className={`comments ${openCommentsId === note.id ? "open" : ""}`}
            >
              {openCommentsId === note.id && (
                <div className="commentInputDivider" />
              )}

              {/* Comment Input Section */}
              {openCommentsId === note.id && (
                <div className="commentInputSection">
                  <input
                    type="text"
                    className="commentInput"
                    placeholder="Leave a comment"
                    value={commentInputs[note.id] || ""}
                    onChange={(e) =>
                      handleCommentInputChange(note.id, e.target.value)
                    }
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        handlePostComment(note.id);
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="postCommentButton"
                    onClick={() => handlePostComment(note.id)}
                  >
                    <img src="/icons/post-comment.png" alt="Post comment" />
                  </button>
                </div>
              )}

              {note.comments &&
                note.comments.map((comment) => (
                  <div key={comment.id} className="comment">
                    <div className="commentHeader">
                      <img
                        src={comment.userImage}
                        alt={comment.userName}
                        className="commentUserImage"
                      />
                      <span className="commentUsername">
                        {comment.userName}
                      </span>
                    </div>
                    <p className="commentMessage">{comment.message}</p>
                    <div className="commentStats">
                      <button
                        type="button"
                        className={`likes ${likedComments.has(comment.id) ? "liked" : ""}`}
                        onClick={() => handleCommentLike(comment.id)}
                      >
                        <svg
                          className="likeIcon"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path
                            d="M18.3332 7.38518C18.3332 8.67395 17.8384 9.91177 16.9547 10.8274C14.9206 12.9359 12.9477 15.1344 10.8376 17.1664C10.3539 17.6254 9.58663 17.6086 9.12383 17.1289L3.04463 10.8274C1.20713 8.92267 1.20713 5.84769 3.04463 3.94298C4.9002 2.01954 7.92312 2.01954 9.77869 3.94298L9.99964 4.17201L10.2205 3.9431C11.1102 3.02042 12.3219 2.5 13.5876 2.5C14.8533 2.5 16.065 3.02037 16.9547 3.94298C17.8384 4.8587 18.3332 6.09647 18.3332 7.38518Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                            fill="none"
                          />
                        </svg>
                        {comment.likes || 0}
                      </button>{" "}
                      <button
                        className="reply"
                        onClick={() =>
                          setOpenReplyId(
                            openReplyId === comment.id ? null : comment.id
                          )
                        }
                      >
                        <img src="/icons/reply.png" alt="Reply to comment" />
                        Reply
                      </button>
                    </div>

                    {/* Reply Input Section */}
                    {openReplyId === comment.id && (
                      <div className="replyInputSection">
                        <input
                          type="text"
                          className="replyInput"
                          placeholder="Write a reply"
                          value={replyInputs[comment.id] || ""}
                          onChange={(e) =>
                            handleReplyInputChange(comment.id, e.target.value)
                          }
                          onKeyPress={(e) => {
                            if (e.key === "Enter") {
                              handlePostReply(comment.id);
                            }
                          }}
                        />
                        <button
                          type="button"
                          className="postReplyButton"
                          onClick={() => handlePostReply(comment.id)}
                        >
                          <img src="/icons/post-comment.png" alt="Post Reply" />
                        </button>
                      </div>
                    )}

                    {/* Replies */}
                    {comment.replies && comment.replies.length > 0 && (
                      <div className="commentReplies">
                        {comment.replies.map((reply) => (
                          <div key={reply.id} className="commentReply">
                            <div className="commentHeader">
                              <img
                                src={reply.userImage}
                                alt={reply.userName}
                                className="commentUserImage"
                              />
                              <span className="commentUsername">
                                {reply.userName}
                              </span>
                            </div>
                            <p className="commentMessage">{reply.message}</p>
                            <div className="commentStats">
                              <button
                                type="button"
                                className={`likes ${likedReplies.has(reply.id) ? "liked" : ""}`}
                                onClick={() => handleReplyLike(reply.id)}
                              >
                                <svg
                                  className="likeIcon"
                                  viewBox="0 0 20 20"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="M18.3332 7.38518C18.3332 8.67395 17.8384 9.91177 16.9547 10.8274C14.9206 12.9359 12.9477 15.1344 10.8376 17.1664C10.3539 17.6254 9.58663 17.6086 9.12383 17.1289L3.04463 10.8274C1.20713 8.92267 1.20713 5.84769 3.04463 3.94298C4.9002 2.01954 7.92312 2.01954 9.77869 3.94298L9.99964 4.17201L10.2205 3.9431C11.1102 3.02042 12.3219 2.5 13.5876 2.5C14.8533 2.5 16.065 3.02037 16.9547 3.94298C17.8384 4.8587 18.3332 6.09647 18.3332 7.38518Z"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinejoin="round"
                                    fill="none"
                                  />
                                </svg>
                                {reply.likes || 0}
                              </button>
                              <button className="reply">
                                <img
                                  src="/icons/reply.png"
                                  alt="Reply to comment"
                                />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
