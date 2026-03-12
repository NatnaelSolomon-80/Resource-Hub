import { useState, useEffect, useRef, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container } from '../../components/ui/Container';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ArrowLeft, Send, Users, FileText, UserPlus, X, Plus, Edit2, Reply, Trash2, Smile } from 'lucide-react';
import api from '../../utils/api';
import { AuthContext } from '../../context/AuthContext';
import io from 'socket.io-client';

const socket = io('http://localhost:5000'); // Connect to backend Socket.IO

export default function GroupDetail() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [group, setGroup] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [isMember, setIsMember] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [allUsers, setAllUsers] = useState([]);
  const [addingUser, setAddingUser] = useState(false);
  
  // New State for Upgraded UI
  const [toast, setToast] = useState(null);
  const [replyingTo, setReplyingTo] = useState(null);
  const [editingMessage, setEditingMessage] = useState(null);
  const [hoveredMessage, setHoveredMessage] = useState(null);

  const messagesEndRef = useRef(null);

  const showToast = (msg, type='success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    fetchGroupData();

    socket.emit('join_group', id);
    socket.on('receive_message', (message) => {
      if (message.group === id || message.groupId === id) setMessages((prev) => [...prev, message]);
    });
    socket.on('update_message', (updated) => {
      if (updated.group === id || updated.groupId === id) setMessages(prev => prev.map(m => m._id === updated._id ? updated : m));
    });
    socket.on('delete_message', ({ messageId, groupId }) => {
      if (groupId === id) setMessages(prev => prev.filter(m => m._id !== messageId));
    });

    return () => {
      socket.off('receive_message');
      socket.off('update_message');
      socket.off('delete_message');
    };
  }, [id]);

  useEffect(() => {
    if (isMember) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isMember]);

  const fetchGroupData = async () => {
    try {
      setLoading(true);
      const { data: groupData } = await api.get(`/groups/${id}`);
      setGroup(groupData);

      const memberStatus = groupData.members.some(m => m._id === user?._id);
      setIsMember(memberStatus);

      if (memberStatus) {
        const { data: chatData } = await api.get(`/groups/${id}/chat`);
        setMessages(chatData);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinGroup = async () => {
    try {
      await api.put(`/groups/${id}/join`);
      window.location.reload(); 
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to join group', 'error');
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Group link copied to clipboard!');
  };

  const handleOpenAddModal = async () => {
    try {
      const { data } = await api.get('/auth/users');
      setAllUsers(data);
      setShowAddModal(true);
    } catch (err) {
      showToast('Failed to load users', 'error');
    }
  };

  const handleAddUser = async (userId) => {
    try {
      setAddingUser(true);
      await api.post(`/groups/${id}/add-user`, { userId });
      // Now it adds to pending members
      setGroup(prev => ({
        ...prev,
        pendingMembers: [...(prev.pendingMembers || []), { _id: userId }]
      }));
      showToast('Invitation sent successfully!');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to send invite', 'error');
    } finally {
      setAddingUser(false);
    }
  };

  const handleLeaveGroup = async () => {
    if(!window.confirm("Are you sure you want to leave this group?")) return;
    try {
      await api.post(`/groups/${id}/leave`);
      showToast('You have left the group.');
      setTimeout(() => window.location.href = '/groups', 1000);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to leave group', 'error');
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !isMember) return;

    try {
      if (editingMessage) {
         const { data } = await api.put(`/groups/${id}/chat/${editingMessage._id}`, { content: newMessage });
         socket.emit('update_message', { ...data, groupId: id });
         setEditingMessage(null);
      } else {
         const { data } = await api.post(`/groups/${id}/chat`, { content: newMessage, replyTo: replyingTo?._id });
         socket.emit('send_message', { ...data, groupId: id });
         setReplyingTo(null);
      }
      setNewMessage('');
    } catch (err) {
      showToast('Failed to send message', 'error');
    }
  };

  const handleDelete = async (msgId) => {
    if (!window.confirm("Delete this message?")) return;
    try {
      await api.delete(`/groups/${id}/chat/${msgId}`);
      socket.emit('delete_message', { messageId: msgId, groupId: id });
    } catch(err) { 
      showToast('Could not delete', 'error'); 
    }
  };

  const handleReact = async (msgId, emoji) => {
    try {
      const { data } = await api.post(`/groups/${id}/chat/${msgId}/react`, { emoji });
      socket.emit('update_message', { ...data, groupId: id });
    } catch(err) {
      showToast('Reaction failed', 'error');
    }
  };

  if (loading) return <div className="text-center py-20 text-slate-500">Loading group...</div>;
  if (!group) return <div className="text-center py-20 text-slate-500">Group not found</div>;

  if (!isMember) {
    return (
      <div className="min-h-screen bg-slate-50 pt-20 pb-24">
        <Container className="max-w-2xl text-center">
           <Card className="p-12">
             <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10" />
             </div>
             <h1 className="text-3xl font-bold text-slate-900 mb-2">{group.name}</h1>
             <p className="text-slate-500 mb-8">{group.description}</p>
             <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/groups">
                  <Button variant="outline" className="w-full">Cancel</Button>
                </Link>
                <Button onClick={handleJoinGroup} className="w-full">Join Group to View Chat</Button>
             </div>
           </Card>
        </Container>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-slate-50 pt-16 relative overflow-hidden">
      
      {/* Toast Notification replacing alert() */}
      {toast && (
         <div className={`absolute top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-lg shadow-lg text-white font-medium transition-all ${toast.type === 'error' ? 'bg-red-500' : 'bg-slate-900'}`}>
           {toast.msg}
         </div>
      )}

      <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between shrink-0 z-20 shadow-sm relative">
         <div className="flex items-center gap-4">
            <Link to="/groups" className="text-slate-400 hover:text-slate-800 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
               <h1 className="text-lg font-bold text-slate-900">{group.name}</h1>
               <div className="text-xs text-slate-500 flex items-center gap-1"><Users className="w-3 h-3"/> {group.members.length} members</div>
            </div>
         </div>
         <div className="flex gap-2">
           <Button variant="outline" onClick={handleLeaveGroup} className="text-sm py-1 h-8 flex items-center gap-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors">
             Leave Group
           </Button>
           <Button variant="outline" onClick={handleCopyLink} className="text-sm py-1 h-8 hidden md:flex items-center gap-2">
             <UserPlus className="w-4 h-4" /> Share Link
           </Button>
           <Button onClick={handleOpenAddModal} className="text-sm py-1 h-8 flex items-center gap-2">
             <Plus className="w-4 h-4" /> Add Member
           </Button>
         </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-3">
         {messages.map((msg, index) => {
            const isMe = msg.sender?._id === user?._id;
            const showAvatar = index === 0 || messages[index - 1].sender?._id !== msg.sender?._id;

            return (
              <div 
                key={msg._id} 
                className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-1`}
                onMouseEnter={() => setHoveredMessage(msg._id)}
                onMouseLeave={() => setHoveredMessage(null)}
              >
                 {!isMe && showAvatar ? (
                    <div className="w-8 h-8 rounded-full bg-slate-300 text-slate-700 flex items-center justify-center text-xs font-bold mr-2 mt-auto shrink-0 shadow-sm">
                      {msg.sender?.firstName?.charAt(0)}
                    </div>
                 ) : (!isMe && <div className="w-10"></div>)}

                 <div className={`relative flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-[85%] md:max-w-2xl group`}>
                    
                    {/* Hover Actions (Reply, React, Edit, Delete) */}
                    <div className={`absolute top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 ${isMe ? '-left-24 flex-row-reverse' : '-right-24'} px-2 z-10`}>
                        <button onClick={() => setReplyingTo(msg)} className="p-1.5 text-slate-400 hover:text-blue-500 bg-white rounded-full shadow-md hover:scale-110 transition-transform"><Reply size={14}/></button>
                        
                        {!isMe && (
                          <div className="relative inline-block group/react">
                             <button className="p-1.5 text-slate-400 hover:text-yellow-500 bg-white rounded-full shadow-md hover:scale-110 transition-transform"><Smile size={14}/></button>
                             <div className={`hidden group-hover/react:flex absolute bottom-full mb-1 ${isMe ? 'right-0' : 'left-0'} bg-white shadow-xl rounded-full px-2 py-1 gap-1 border border-slate-100`}>
                               {['👍','❤️','😂','🔥','💯'].map(em => (
                                 <button key={em} onClick={() => handleReact(msg._id, em)} className="hover:bg-slate-100 p-1.5 rounded-full hover:scale-125 transition-transform">{em}</button>
                               ))}
                             </div>
                          </div>
                        )}
                        
                        {isMe && <button onClick={() => { setEditingMessage(msg); setNewMessage(msg.content); setReplyingTo(null); }} className="p-1.5 text-slate-400 hover:text-blue-500 bg-white rounded-full shadow-md hover:scale-110 transition-transform"><Edit2 size={14}/></button>}
                        {isMe && <button onClick={() => handleDelete(msg._id)} className="p-1.5 text-slate-400 hover:text-red-500 bg-white rounded-full shadow-md hover:scale-110 transition-transform"><Trash2 size={14}/></button>}
                    </div>

                    <div className={`${isMe ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-800'} rounded-2xl p-3 ${isMe ? 'rounded-br-sm' : 'rounded-bl-sm shadow-sm'}`}>
                       {!isMe && showAvatar && (
                         <div className="text-xs font-bold text-blue-600 mb-1">{msg.sender?.firstName} {msg.sender?.lastName}</div>
                       )}

                       {/* Telegram-style Reply UI */}
                       {msg.replyTo && (
                         <div className={`mb-2 pl-2 border-l-[3px] text-xs rounded-r-md py-1 pr-2 cursor-pointer opacity-90 ${isMe ? 'bg-blue-700/50 border-blue-300 text-blue-100' : 'bg-slate-100 border-blue-400 text-slate-600'}`}>
                           <span className="font-semibold">{msg.replyTo.sender?.firstName || 'Unknown'}</span>
                           <div className="truncate max-w-[200px]">{msg.replyTo.content}</div>
                         </div>
                       )}

                       <p className="text-sm whitespace-pre-wrap break-words">{msg.content}</p>
                       
                       <div className={`flex items-center justify-end gap-1 mt-1 ${isMe ? 'text-blue-200' : 'text-slate-400'} text-[10px]`}>
                          {msg.isEdited && <span className="italic mr-1">(edited)</span>}
                          <span>{new Date(msg.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                       </div>
                    </div>

                    {/* Emoji Reactions below message */}
                    {msg.reactions && msg.reactions.length > 0 && (
                       <div className={`flex gap-1 mt-1 flex-wrap ${isMe ? 'justify-end' : 'justify-start'}`}>
                          {msg.reactions.map(r => (
                             <button onClick={() => handleReact(msg._id, r.emoji)} key={r.emoji} className={`flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full border ${r.users.includes(user?._id) ? 'bg-blue-50 border-blue-300' : 'bg-white border-slate-200'} shadow-sm hover:bg-slate-50 transition-colors`}>
                               <span>{r.emoji}</span>
                               <span className="font-semibold text-slate-600">{r.users.length}</span>
                             </button>
                          ))}
                       </div>
                    )}
                 </div>
              </div>
            )
         })}
      <div ref={messagesEndRef} className="pt-2" />
      </div>

      <div className="bg-white p-4 border-t border-slate-200 z-10 shrink-0">
         
         {/* Top bar when replying or editing */}
         {(replyingTo || editingMessage) && (
           <div className="max-w-4xl mx-auto mb-2 flex items-center justify-between bg-slate-50 border border-slate-200 text-sm px-4 py-2 rounded-lg">
             <div className="flex items-center gap-3 text-slate-600 truncate">
                {replyingTo ? <Reply className="w-4 h-4 text-blue-500"/> : <Edit2 className="w-4 h-4 text-blue-500"/>}
                <div className="flex flex-col">
                  <span className="font-semibold text-blue-600">{replyingTo ? `Replying to ${replyingTo.sender?.firstName}` : 'Editing message'}</span> 
                  <span className="truncate max-w-[300px] md:max-w-md text-xs text-slate-500">{replyingTo ? replyingTo.content : newMessage}</span>
                </div>
             </div>
             <button type="button" onClick={() => { setReplyingTo(null); setEditingMessage(null); setNewMessage(''); }} className="text-slate-400 hover:text-slate-700 bg-slate-200 p-1.5 rounded-full transition-colors">
               <X className="w-4 h-4" />
             </button>
           </div>
         )}

         <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto relative flex items-center gap-2">
            <input
              type="text"
              placeholder={editingMessage ? "Edit your message..." : "Type a message..."}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="flex-1 bg-slate-100 border-none rounded-full py-3 px-6 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition-shadow"
            />
            <Button type="submit" disabled={!newMessage.trim()} className="rounded-full w-12 h-12 flex items-center justify-center p-0 shrink-0 shadow-sm hover:shadow-md transition-all">
               <Send className="w-5 h-5 ml-1" />
            </Button>
         </form>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-all">
          <Card className="w-full max-w-md p-6 max-h-[80vh] flex flex-col shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900">Add Member</h2>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 justify-end hover:text-slate-700">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
              {allUsers.length === 0 ? (
                <div className="text-center text-slate-500 py-4">No users available to add</div>
              ) : (
                allUsers.filter(u => u._id !== user._id && !group.members.some(m => m._id === u._id)).map((candidate) => {
                  const isInvited = group.pendingMembers && group.pendingMembers.some(pm => pm._id === candidate._id);
                  return (
                  <div key={candidate._id} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-lg hover:border-blue-200 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                        {candidate.firstName?.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 text-sm">{candidate.firstName} {candidate.lastName}</div>
                      </div>
                    </div>
                    {isInvited ? (
                      <Button size="sm" variant="outline" disabled className="bg-slate-100 text-slate-400 border-slate-200">
                        Invited
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => handleAddUser(candidate._id)} disabled={addingUser} className="hover:bg-blue-50 hover:text-blue-600">
                        Invite
                      </Button>
                    )}
                  </div>
                  );
                })
              )}
              {allUsers.filter(u => u._id !== user._id && !group.members.some(m => m._id === u._id)).length === 0 && allUsers.length > 0 && (
                <div className="text-center text-slate-500 py-6 text-sm bg-slate-50 rounded-lg">All registered platform peers are already your study buddies!</div>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
