import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container } from '../../components/ui/Container';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ArrowLeft, Send, Mic, User } from 'lucide-react';
import api from '../../utils/api';

export default function ThreadDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [thread, setThread] = useState(null);
  const [replies, setReplies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyContent, setReplyContent] = useState('');
  const [voiceFile, setVoiceFile] = useState(null);

  useEffect(() => {
    fetchThread();
  }, [id]);

  const fetchThread = async () => {
    try {
      const { data } = await api.get(`/forum/${id}`);
      setThread(data.thread);
      setReplies(data.replies);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const submitReply = async (e) => {
    e.preventDefault();
    if (!replyContent && !voiceFile) return;

    try {
      const formData = new FormData();
      formData.append('content', replyContent);
      if (voiceFile) {
        formData.append('voiceMemo', voiceFile);
      }

      await api.post(`/forum/${id}/reply`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setReplyContent('');
      setVoiceFile(null);
      fetchThread(); // refresh to show new reply
    } catch (err) {
      console.error(err);
      alert('Failed to post reply.');
    }
  };

  if (loading) return <div className="text-center py-20">Loading thread...</div>;
  if (!thread) return <div className="text-center py-20">Thread not found</div>;

  return (
    <div className="min-h-screen bg-slate-50 pt-12 pb-24">
      <Container>
        <button onClick={() => navigate('/forum')} className="flex items-center text-slate-500 hover:text-blue-600 mb-6 transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Forum
        </button>

        <Card className="p-8 mb-8 border-t-4 border-t-blue-600 shadow-sm">
           <div className="mb-4">
             <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{thread.category}</span>
           </div>
           <h1 className="text-3xl font-bold text-slate-900 mb-6">{thread.title}</h1>
           
           <div className="flex items-center gap-3 mb-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
             <div className="w-10 h-10 bg-slate-300 rounded-full flex items-center justify-center font-bold text-slate-700">
               {thread.author?.firstName?.charAt(0)}
             </div>
             <div>
               <div className="font-semibold text-slate-900">{thread.author?.firstName} {thread.author?.lastName}</div>
               <div className="text-xs text-slate-500">{new Date(thread.createdAt).toLocaleString()}</div>
             </div>
           </div>

           <div className="prose max-w-none text-slate-700 whitespace-pre-wrap">
             {thread.content}
           </div>
        </Card>

        {/* Replies Section */}
        <div className="space-y-6 mb-12 pl-4 md:pl-12 border-l-2 border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">{replies.length} Replies</h3>
          
          {replies.map((reply) => (
            <Card key={reply._id} className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold shrink-0 mt-1">
                  {reply.author?.firstName?.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="font-semibold text-slate-900">{reply.author?.firstName} {reply.author?.lastName}</span>
                    <span className="text-xs text-slate-400">{new Date(reply.createdAt).toLocaleString()}</span>
                  </div>
                  {reply.content && <p className="text-slate-700 whitespace-pre-wrap mb-4">{reply.content}</p>}
                  
                  {reply.voiceMemoUrl && (
                    <div className="bg-slate-100 p-3 rounded-lg inline-flex items-center gap-3 w-full max-w-sm">
                      <Mic className="w-5 h-5 text-blue-600" />
                      <audio controls className="h-8 w-full" src={`http://localhost:5000${reply.voiceMemoUrl}`}>
                        Your browser does not support the audio element.
                      </audio>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Reply Form */}
        <Card className="p-6 bg-blue-50/50 border border-blue-100">
          <h4 className="font-bold text-slate-800 mb-4">Post a Reply</h4>
          <form onSubmit={submitReply}>
            <textarea 
              className="w-full p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none mb-4"
              rows="4"
              placeholder="Type your reply here..."
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
            />
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2">
                <Mic className="w-5 h-5 text-slate-500" />
                <input 
                  type="file" 
                  accept="audio/*" 
                  className="text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  onChange={(e) => setVoiceFile(e.target.files[0])}
                />
              </div>
              <Button type="submit" className="flex items-center gap-2 w-full sm:w-auto">
                <Send className="w-4 h-4" /> Post Reply
              </Button>
            </div>
          </form>
        </Card>
      </Container>
    </div>
  );
}