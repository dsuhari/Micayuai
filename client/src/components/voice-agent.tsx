import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Phone, PhoneOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Conversation } from "@elevenlabs/client";
import { useToast } from "@/hooks/use-toast";

export default function VoiceAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [conversation, setConversation] = useState<any>(null);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'connected' | 'speaking' | 'listening' | 'disconnected'>('idle');
  const [isMuted, setIsMuted] = useState(false);
  const { toast } = useToast();

  const startConversation = async () => {
    try {
      setStatus('connecting');
      
      // Get signed URL from backend
      const response = await fetch('/api/elevenlabs/signed-url', { 
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to get signed URL');
      }
      
      const { signedUrl } = await response.json();
      
      // Start ElevenLabs conversation
      const conv = await Conversation.startSession({
        signedUrl,
        onConnect: () => {
          console.log('Voice agent connected');
          setStatus('connected');
          toast({
            title: "Connected",
            description: "Voice agent is ready. Start speaking!",
          });
        },
        onDisconnect: () => {
          console.log('Voice agent disconnected');
          setStatus('disconnected');
          setConversation(null);
        },
        onError: (error) => {
          console.error('Voice agent error:', error);
          toast({
            title: "Error",
            description: "Voice agent encountered an error. Please try again.",
            variant: "destructive",
          });
          setStatus('idle');
          setConversation(null);
        },
        onModeChange: (mode) => {
          console.log('Mode changed:', mode);
          if (mode.mode === 'speaking') {
            setStatus('speaking');
          } else if (mode.mode === 'listening') {
            setStatus('listening');
          }
        },
      });
      
      setConversation(conv);
    } catch (error: any) {
      console.error('Failed to start conversation:', error);
      toast({
        title: "Connection Failed",
        description: error.message || "Could not connect to voice agent. Please try again.",
        variant: "destructive",
      });
      setStatus('idle');
    }
  };

  const endConversation = async () => {
    if (conversation) {
      await conversation.endSession();
      setConversation(null);
      setStatus('idle');
      setIsOpen(false);
      toast({
        title: "Disconnected",
        description: "Voice conversation ended.",
      });
    }
  };

  const toggleMute = () => {
    if (conversation) {
      if (isMuted) {
        // Unmute - implementation depends on SDK capabilities
        setIsMuted(false);
      } else {
        // Mute - implementation depends on SDK capabilities
        setIsMuted(true);
      }
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'connecting':
        return 'Connecting...';
      case 'connected':
        return 'Connected - Ready to talk';
      case 'speaking':
        return 'Agent is speaking...';
      case 'listening':
        return 'Listening...';
      case 'disconnected':
        return 'Disconnected';
      default:
        return 'Start voice conversation';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'connecting':
        return 'bg-yellow-500';
      case 'connected':
      case 'listening':
        return 'bg-green-500';
      case 'speaking':
        return 'bg-blue-500';
      case 'disconnected':
        return 'bg-gray-500';
      default:
        return 'bg-primary';
    }
  };

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (conversation) {
        conversation.endSession();
      }
    };
  }, [conversation]);

  return (
    <>
      {/* Voice Agent Toggle Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Button
          onClick={() => conversation ? endConversation() : setIsOpen(!isOpen)}
          className={`h-14 w-14 rounded-full ${getStatusColor()} hover:opacity-90 text-white shadow-lg relative`}
          data-testid="button-voice-agent-toggle"
        >
          {conversation ? (
            <PhoneOff className="h-6 w-6" />
          ) : (
            <Phone className="h-6 w-6" />
          )}
          
          {/* Pulsing indicator when speaking/listening */}
          {(status === 'speaking' || status === 'listening') && (
            <span className="absolute inset-0 rounded-full bg-white opacity-25 animate-ping" />
          )}
        </Button>
      </motion.div>

      {/* Voice Agent Control Panel */}
      <AnimatePresence>
        {isOpen && !conversation && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 z-40 w-80 bg-white rounded-lg shadow-2xl border-2 border-primary/20 overflow-hidden"
          >
            <div className="bg-primary text-white p-4">
              <h3 className="text-lg font-semibold flex items-center">
                <Phone className="h-5 w-5 mr-2" />
                Micayu Voice Agent
              </h3>
              <p className="text-sm text-white/80 mt-1">
                Talk to our AI assistence about our book and our upcoming Enterprise Architecture course
              </p>
            </div>
            
            <div className="p-6">
              <div className="mb-4">
                <div className="flex items-center justify-center mb-3">
                  <div className={`h-16 w-16 rounded-full ${getStatusColor()} flex items-center justify-center`}>
                    <Mic className="h-8 w-8 text-white" />
                  </div>
                </div>
                <p className="text-center text-sm text-slate-600">
                  {getStatusText()}
                </p>
              </div>

              <Button
                onClick={startConversation}
                disabled={status === 'connecting'}
                className="w-full"
                data-testid="button-start-conversation"
              >
                {status === 'connecting' ? 'Connecting...' : 'Start Conversation'}
              </Button>

              <p className="text-xs text-slate-500 text-center mt-4">
                Click to start a voice conversation. Make sure your microphone is enabled.
              </p>
            </div>
          </motion.div>
        )}

        {/* Active Conversation Panel */}
        {conversation && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 z-40 w-80 bg-white rounded-lg shadow-2xl border-2 border-primary/20 overflow-hidden"
          >
            <div className="bg-primary text-white p-4">
              <h3 className="text-lg font-semibold flex items-center">
                <Phone className="h-5 w-5 mr-2" />
                In Conversation
              </h3>
            </div>
            
            <div className="p-6">
              <div className="mb-6">
                <div className="flex items-center justify-center mb-3">
                  <div className={`h-24 w-24 rounded-full ${getStatusColor()} flex items-center justify-center relative`}>
                    {status === 'speaking' && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-white"
                        animate={{ opacity: [0.3, 0.1, 0.3] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                    <Mic className="h-12 w-12 text-white relative z-10" />
                  </div>
                </div>
                <p className="text-center font-medium text-slate-900 mb-1">
                  {getStatusText()}
                </p>
                <p className="text-center text-sm text-slate-600">
                  Speak naturally - the agent is listening
                </p>
              </div>

              <div className="space-y-2">
                <Button
                  onClick={endConversation}
                  variant="destructive"
                  className="w-full"
                  data-testid="button-end-conversation"
                >
                  <PhoneOff className="h-4 w-4 mr-2" />
                  End Conversation
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
