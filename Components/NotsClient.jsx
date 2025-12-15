"use client";
import { useState } from 'react';
import React from 'react'

const NotsClient = ({initailNots}) => {
    const [nots,setNots]=useState(initailNots);
    const[title,setTitle]=useState("");
    const[content,setContent]=useState("");
    const[loading,setLoading]=useState(false);
    const[deleteLoading,setDeleteLoading]=useState(null);
    const[editingId,setEditingId]=useState(null);
    const[editTitle,setEditTitle]=useState("");
    const[editContent,setEditContent]=useState("");
    const[updateLoading,setUpdateLoading]=useState(false);

    const creatnote=async (e)=>{
        e.preventDefault();
        if(!title.trim() || !content.trim()) return;
        setLoading(true);
        try {
            const response= await fetch('/api/notes',{
                method :"POST",
                headers:{'Content-type':'application/json'},
                body:JSON.stringify({title,content}),
            })
            const result=await response.json();
            
            if(result.success) {
                // Add the new note to the list with animation
                setNots(prev => [result.note, ...(prev || [])]);
                setTitle("");
                setContent("");
                
                // Show success message
                const successMsg = document.createElement('div');
                successMsg.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce';
                successMsg.textContent = 'Note created successfully!';
                document.body.appendChild(successMsg);
                setTimeout(() => document.body.removeChild(successMsg), 3000);
            }
            setLoading(false);
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }

    const deleteNote = async (id, title) => {
        if (!confirm(`Are you sure you want to delete "${title}"?`)) {
            return;
        }

        setDeleteLoading(id);
        try {
            const response = await fetch(`/api/notes/${id}`, {
                method: "DELETE",
            });
            const result = await response.json();

            if (result.success) {
                // Animate out before removing
                setNots(prev => prev.filter((note) => note._id !== id));
                
                // Show success message
                const successMsg = document.createElement('div');
                successMsg.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
                successMsg.textContent = 'Note deleted successfully!';
                document.body.appendChild(successMsg);
                setTimeout(() => document.body.removeChild(successMsg), 3000);
            }
            setDeleteLoading(null);
        } catch (error) {
            console.log("Error deleting note:", error);
            setDeleteLoading(null);
        }
    }

    const startEdit = (note) => {
        setEditingId(note._id);
        setEditTitle(note.title);
        setEditContent(note.content);
    }

    const cancelEdit = () => {
        setEditingId(null);
        setEditTitle("");
        setEditContent("");
    }

    const updateNote = async (id) => {
        if (!editTitle.trim() || !editContent.trim()) return;
        
        setUpdateLoading(true);
        try {
            const response = await fetch(`/api/notes/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title: editTitle, content: editContent })
            });
            
            const result = await response.json();
            if (result.success) {
                setNots(prev => prev.map(note => 
                    note._id === id ? { ...note, title: editTitle, content: editContent, updatedAt: new Date() } : note
                ));
                setEditingId(null);
                setEditTitle("");
                setEditContent("");
                
                // Show success message
                const successMsg = document.createElement('div');
                successMsg.className = 'fixed top-4 right-4 bg-blue-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
                successMsg.textContent = 'Note updated successfully!';
                document.body.appendChild(successMsg);
                setTimeout(() => document.body.removeChild(successMsg), 3000);
            }
            setUpdateLoading(false);
        } catch (error) {
            console.error("Error updating note:", error);
            setUpdateLoading(false);
        }
    }

  return ( 
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4'>
        {/* Header Section */}
        <div className='text-center mb-12'>
            <h1 className='text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4'>
                📝 Notes App
            </h1>
            <p className='text-gray-600 dark:text-gray-300 text-lg'>
                Capture your thoughts, organize your ideas
            </p>
        </div>

        {/* Create Note Form */}
        <div className='max-w-2xl mx-auto mb-16'>
            <form onSubmit={creatnote} className='bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 space-y-6 border border-white/20'>
                <div className='text-center mb-8'>
                    <h2 className='text-3xl font-bold text-gray-800 dark:text-white mb-2'>
                        ✨ Create a New Note
                    </h2>
                    <div className='w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full'></div>
                </div>
                
                <div className='space-y-2'>
                    <label className='block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2'>
                        📌 Title
                    </label>
                    <input 
                        type="text" 
                        className='w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 dark:bg-gray-700/50 dark:text-white transition-all duration-300 outline-none text-lg placeholder-gray-400' 
                        placeholder='Enter an amazing title...' 
                        value={title} 
                        onChange={(e)=>setTitle(e.target.value)}
                        required
                    />
                </div>

                <div className='space-y-2'>
                    <label className='block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2'>
                        📝 Content
                    </label>
                    <textarea 
                        className='w-full px-6 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 dark:bg-gray-700/50 dark:text-white transition-all duration-300 outline-none resize-none text-lg placeholder-gray-400' 
                        placeholder='Write your thoughts here...' 
                        value={content} 
                        onChange={(e)=>setContent(e.target.value)} 
                        rows={6}
                        required
                    ></textarea>
                </div>

                <button 
                    type='submit'
                    disabled={loading} 
                    className='w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98] text-lg'
                >
                    {loading ? (
                        <div className='flex items-center justify-center gap-3'>
                            <div className='w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin'></div>
                            Creating Magic...
                        </div>
                    ) : (
                        <div className='flex items-center justify-center gap-2'>
                            <span>✨</span>
                            Create Note
                            <span>🚀</span>
                        </div>
                    )}
                </button>
            </form>
        </div> 

        {/* Notes Display Section */}
        <div className='max-w-7xl mx-auto'>
            <div className='bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20'>
                <div className='flex items-center justify-between mb-10'>
                    <div>
                        <h2 className='text-3xl font-bold text-gray-800 dark:text-white mb-2'>
                            📚 Your Notes Collection
                        </h2>
                        <p className='text-gray-600 dark:text-gray-300'>
                            {nots?.length || 0} {(nots?.length || 0) === 1 ? 'note' : 'notes'} in your collection
                        </p>
                    </div>
                    <div className='bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-3 rounded-2xl shadow-lg'>
                        <span className='text-white font-bold text-lg'>
                            {nots?.length || 0} 📝
                        </span>
                    </div>
                </div>
                
                {!nots || nots.length === 0 ? (
                    <div className='text-center py-20'>
                        <div className='w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center shadow-lg'>
                            <div className='text-6xl'>📝</div>
                        </div>
                        <h3 className='text-2xl font-bold text-gray-600 dark:text-gray-300 mb-4'>
                            No notes yet! 🌟
                        </h3>
                        <p className='text-gray-500 dark:text-gray-400 text-lg mb-6'>
                            Start your journey by creating your first note above
                        </p>
                        <div className='inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold'>
                            <span>👆</span>
                            <span>Click the form above to get started</span>
                            <span>✨</span>
                        </div>
                    </div>
                ) : (
                    <div className='grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                        {nots.map((note, index) => (
                            <div 
                                key={note._id} 
                                className='bg-gradient-to-br from-white to-gray-50 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-6 border-2 border-gray-100 dark:border-gray-600 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 group relative overflow-hidden'
                                style={{
                                    animationDelay: `${index * 100}ms`
                                }}
                            >
                                {/* Gradient overlay */}
                                <div className='absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl'></div>
                                
                                <div className='relative z-10'>
                                    {editingId === note._id ? (
                                        // Edit Mode
                                        <div className='space-y-4'>
                                            <input
                                                type="text"
                                                value={editTitle}
                                                onChange={(e) => setEditTitle(e.target.value)}
                                                className='w-full px-4 py-3 border-2 border-indigo-300 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 dark:bg-gray-600 dark:text-white transition-all duration-300 outline-none text-lg font-semibold'
                                                placeholder='Edit title...'
                                            />
                                            <textarea
                                                value={editContent}
                                                onChange={(e) => setEditContent(e.target.value)}
                                                rows={4}
                                                className='w-full px-4 py-3 border-2 border-indigo-300 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 dark:bg-gray-600 dark:text-white transition-all duration-300 outline-none resize-none'
                                                placeholder='Edit content...'
                                            />
                                            <div className='flex gap-2 justify-end'>
                                                <button
                                                    onClick={cancelEdit}
                                                    className='px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-all duration-200'
                                                >
                                                    Cancel
                                                </button>
                                                <button
                                                    onClick={() => updateNote(note._id)}
                                                    disabled={updateLoading}
                                                    className='px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-all duration-200 disabled:opacity-50 flex items-center gap-2'
                                                >
                                                    {updateLoading ? (
                                                        <>
                                                            <div className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin'></div>
                                                            Saving...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <span>💾</span>
                                                            Save
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        // View Mode
                                        <>
                                            <div className='flex justify-between items-start mb-4'>
                                                <h3 className='text-xl font-bold text-gray-800 dark:text-white line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300 flex-1 mr-2'>
                                                    {note.title}
                                                </h3>
                                                <div className='flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0'>
                                                    <button 
                                                        onClick={() => startEdit(note)}
                                                        className='p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/50 rounded-xl transition-all duration-200 transform hover:scale-110'
                                                        title="Edit note"
                                                    >
                                                        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' />
                                                        </svg>
                                                    </button>
                                                    <button 
                                                        onClick={() => deleteNote(note._id, note.title)} 
                                                        disabled={deleteLoading === note._id}
                                                        className='p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/50 rounded-xl transition-all duration-200 transform hover:scale-110 disabled:opacity-50'
                                                        title="Delete note"
                                                    >
                                                        {deleteLoading === note._id ? (
                                                            <div className='w-5 h-5 border-2 border-red-300 border-t-red-600 rounded-full animate-spin'></div>
                                                        ) : (
                                                            <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' />
                                                            </svg>
                                                        )}
                                                    </button>
                                                </div>
                                            </div>
                                            
                                            <p className='text-gray-600 dark:text-gray-300 text-sm mb-6 line-clamp-4 leading-relaxed'>
                                                {note.content}
                                            </p>
                                        </>
                                    )}
                                    
                                    <div className='flex justify-between items-center text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-600'>
                                        <div className='flex items-center gap-2'>
                                            <div className='w-2 h-2 bg-green-400 rounded-full animate-pulse'></div>
                                            <span className='font-medium'>
                                                {new Date(note.createdAt).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </span>
                                        </div>
                                        {note.updatedAt !== note.createdAt && (
                                            <div className='flex items-center gap-2'>
                                                <div className='w-2 h-2 bg-blue-400 rounded-full'></div>
                                                <span className='font-medium'>
                                                    Updated {new Date(note.updatedAt).toLocaleDateString('en-US', {
                                                        month: 'short',
                                                        day: 'numeric'
                                                    })}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>

        {/* Footer */}
        <div className='text-center mt-16 pb-8'>
            <p className='text-gray-500 dark:text-gray-400'>
                Made with ❤️ for organizing your thoughts
            </p>
        </div>
    </div>
  )
}

export default NotsClient