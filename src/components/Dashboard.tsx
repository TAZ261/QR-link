// src/components/Dashboard.tsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import QRCode from 'react-qr-code';
import { X, Check } from 'lucide-react';
import { cn } from '../lib/utils';

interface DashboardProps {
  user: any;
  onClose: () => void;
}

export function Dashboard({ user, onClose }: DashboardProps) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'qr' | 'nfc'>('qr');
  const [qrValue, setQrValue] = useState('https://nexlink.ai/user/123');
  const [nfcStatus, setNfcStatus] = useState<'idle' | 'writing' | 'success'>('idle');

  const handleNfcWrite = async () => {
    setNfcStatus('writing');
    
    if ('NDEFReader' in window) {
      try {
        // @ts-ignore - Experimental web API
        const ndef = new NDEFReader();
        await ndef.scan();
        // @ts-ignore
        await ndef.write({
          records: [{ recordType: "url", data: qrValue }]
        });
        setNfcStatus('success');
      } catch (error) {
        console.error(error);
        setNfcStatus('idle'); // Or 'error'
        alert("NFC Error: " + error);
      }
    } else {
      // Simulation mode
      setTimeout(() => {
        setNfcStatus('success');
      }, 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/95 z-50 overflow-y-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold text-white">{t('dashboard.title')}</h1>
            <span className="bg-white/10 px-3 py-1 rounded-full text-xs text-blue-400 font-mono">
              USER: {user.email}
            </span>
          </div>
          <button onClick={onClose} className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="bg-zinc-900 border border-white/5 p-6 rounded-2xl">
            <div className="flex gap-4 mb-6 border-b border-white/5 pb-4">
              <button 
                onClick={() => setActiveTab('qr')}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  activeTab === 'qr' ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"
                )}
              >
                QR Code
              </button>
              <button 
                onClick={() => setActiveTab('nfc')}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  activeTab === 'nfc' ? "bg-purple-600 text-white" : "text-gray-400 hover:text-white"
                )}
              >
                NFC Tag
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Target URL / Data</label>
                <input 
                  type="text" 
                  value={qrValue}
                  onChange={(e) => setQrValue(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors font-mono text-sm"
                />
              </div>

              {activeTab === 'nfc' && (
                <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                  <h4 className="text-purple-400 font-medium mb-2">{t('nfc.programming')}</h4>
                  <p className="text-sm text-gray-400 mb-4">{t('nfc.instructions')}</p>
                  
                  <button 
                    onClick={handleNfcWrite}
                    disabled={nfcStatus === 'writing' || nfcStatus === 'success'}
                    className={cn(
                      "w-full py-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2",
                      nfcStatus === 'idle' ? "bg-purple-600 hover:bg-purple-500 text-white" :
                      nfcStatus === 'writing' ? "bg-purple-900 text-purple-200" :
                      "bg-green-600 text-white"
                    )}
                  >
                    {nfcStatus === 'idle' && "Write to Tag"}
                    {nfcStatus === 'writing' && (
                      <>
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1 }}
                          className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
                        />
                        Writing...
                      </>
                    )}
                    {nfcStatus === 'success' && (
                      <>
                        <Check className="w-4 h-4" />
                        Success!
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Preview */}
          <div className="bg-white/5 border border-white/5 p-8 rounded-2xl flex items-center justify-center min-h-[400px]">
             <div className="bg-white p-4 rounded-xl shadow-2xl">
               <QRCode 
                 value={qrValue}
                 size={256}
                 style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                 viewBox={`0 0 256 256`}
               />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
