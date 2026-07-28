'use client';
import { useRef, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from '@/context/AuthContext';

export function VideoCall({ appointmentId, recipientId }: { appointmentId: string; recipientId: string }) {
  const { user } = useAuth();
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [socket, setSocket] = useState<any>(null);

  useEffect(() => {
    // Connect Socket.IO
    const socketInstance = io(process.env.NEXT_PUBLIC_SOCKET_URL!, {
      extraHeaders: { Authorization: `Bearer ${localStorage.getItem('accessToken')}` }
    });
    setSocket(socketInstance);

    // WebRTC Setup (simplified - in production you'd handle peerConnection)
    const startVideo = async () => {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (localVideoRef.current) localVideoRef.current.srcObject = stream;
      // ... Signaling logic would go here (emit offers/answers)
    };
    startVideo();

    return () => {
      socketInstance.disconnect();
      if (localVideoRef.current?.srcObject) {
        (localVideoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden">
      {/* Remote Video (Full screen behind) */}
      <video ref={remoteVideoRef} autoPlay playsInline className="w-full h-full object-cover" />

      {/* Local Video (Picture-in-Picture) */}
      <video ref={localVideoRef} autoPlay muted playsInline className="absolute bottom-6 right-6 w-48 h-32 rounded-xl shadow-2xl border-2 border-white/20 bg-black object-cover" />

      {/* Elegant Floating Controls */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center space-x-4 bg-black/40 backdrop-blur-lg px-6 py-3 rounded-full border border-white/10">
        <button onClick={() => setIsMuted(!isMuted)} className={`p-3 rounded-full ${isMuted ? 'bg-red-500' : 'bg-white/10 hover:bg-white/20'} transition-all`}>
          {isMuted ? '🔇' : '🎤'}
        </button>
        <button onClick={() => setIsCameraOff(!isCameraOff)} className={`p-3 rounded-full ${isCameraOff ? 'bg-red-500' : 'bg-white/10 hover:bg-white/20'} transition-all`}>
          {isCameraOff ? '📷❌' : '📷'}
        </button>
        <button className="p-3 rounded-full bg-red-500 hover:bg-red-600 transition-all">
          📞 (End)
        </button>
      </div>
    </div>
  );
}