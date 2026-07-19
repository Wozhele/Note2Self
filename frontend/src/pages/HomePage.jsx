//import React from 'react'
import { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import RateLimitedUI from "../components/RateLimitedUI";
import api from "../lib/axios";
import toast from 'react-hot-toast';
import NoteCard from "../components/NoteCard";
import NotesNotFound from "../components/NotesNotFound";

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get('/notes');
        console.log(res.data);
        setNotes(res.data);
        setIsRateLimited(false);
      } catch (error) {
        console.error('Error fetching notes', error);
        // Optional chaining (?.) prevents crashes if error.response is undefined
        if (error.response?.status === 429) {
          setIsRateLimited(true);
        } else {
          // Show the actual error message on your screen
          toast.error('Failed to loadnotes');
        }
      } finally {
        setLoading(false);
        // The loading state is a boolean var that tracks when an async operation is in progress, 
        // allowing you to display a spinner or message to the user
      }
    };

    fetchNotes();
  }, []);    // array is a 2nd args to useEffect. runs exactly once.

  return (
    <div className="min-h-screen">
      <NavBar />

      {isRateLimited && <RateLimitedUI />}

      <div className="max-w-7xl mx-auto p-4 mt-6">
        {loading && <div className="text-center text-primary py-10">Loading notes...</div>}
        
        {notes.length === 0 && !loading && !isRateLimited && <NotesNotFound />}

        {notes.length > 0 && !isRateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
export default HomePage;