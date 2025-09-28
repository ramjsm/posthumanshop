import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import type { Route } from './+types/confirmation';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Welcome to Post-Humanity - Become Post Human' },
    { name: 'description', content: 'Congratulations! You have successfully joined the Post-Human Enhancement Program. Schedule your transformation today.' },
  ];
}

export default function Confirmation() {
  const [progress, setProgress] = useState(0);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [showScheduling, setShowScheduling] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [appointmentConfirmed, setAppointmentConfirmed] = useState(false);
  
  const formatPrice = (price: number) => {
    return `₡${price.toLocaleString()}`;
  };

  const phases = [
    "Initializing neural pathways...",
    "Synchronizing biomarkers...",
    "Uploading genetic templates...",
    "Finalizing enhancement protocols...",
    "Welcome to Post-Humanity!"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setShowScheduling(true), 1000);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const phaseIndex = Math.floor(progress / 20);
    setCurrentPhase(Math.min(phaseIndex, phases.length - 1));
  }, [progress, phases.length]);

  const confirmationCode = `BPH-${Date.now().toString(36).toUpperCase()}`;
  const schedulingId = `SCH-${Math.random().toString(36).substr(2, 8).toUpperCase()}`;
  
  // Calendar logic
  const today = new Date();
  const maxDate = new Date(today.getTime() + (72 * 60 * 60 * 1000)); // 72 hours from now
  
  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];
  
  const generateCalendarDays = () => {
    const days = [];
    const current = new Date(today);
    
    // Start from tomorrow
    current.setDate(current.getDate() + 1);
    
    for (let i = 0; i < 5; i++) { // Next 5 days
      if (current <= maxDate) {
        days.push(new Date(current));
      }
      current.setDate(current.getDate() + 1);
    }
    return days;
  };
  
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric' 
    });
  };
  
  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour24 = parseInt(hours);
    const ampm = hour24 >= 12 ? 'PM' : 'AM';
    const hour12 = hour24 % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };
  
  const handleScheduleAppointment = () => {
    if (selectedDate && selectedTime) {
      setAppointmentConfirmed(true);
    }
  };

  return (
    <div className="min-h-screen bg-dark-500 relative overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-400/30 via-primary-900/5 to-dark-500" />
        <div className="absolute inset-0 bg-scan-lines opacity-5 animate-pulse" />
        
        {/* Floating particles */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-primary-500 rounded-full animate-float" />
        <div className="absolute top-40 right-32 w-1 h-1 bg-accent-cyan rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-primary-400 rounded-full animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-60 right-20 w-1 h-1 bg-primary-300 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8 min-h-screen flex items-center">
        <div className="w-full">
          {!showScheduling ? (
            // Loading/Initialization Phase
            <div className="text-center animate-fade-in">
              <div className="mb-12">
                <div className="text-8xl mb-6 animate-pulse-glow">🧬</div>
                <h1 className="text-5xl font-bold text-primary-500 mb-4 animate-glitch">
                  INITIALIZING...
                </h1>
                <p className="text-xl text-gray-300">
                  Preparing your transformation protocols
                </p>
              </div>

              {/* Progress Bar */}
              <div className="mb-8">
                <div className="bg-dark-300 rounded-full h-4 mb-4 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary-600 to-primary-400 transition-all duration-300 ease-out animate-pulse-glow"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-primary-400 font-mono text-lg">
                  {phases[currentPhase]}
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  {progress}% Complete
                </p>
              </div>

              {/* System Messages */}
              <div className="bg-dark-200 border border-gray-800 rounded-lg p-6 max-w-2xl mx-auto">
                <div className="text-left space-y-2 font-mono text-sm">
                  <div className="text-primary-400">[SYSTEM] Processing payment commitment... ✓</div>
                  <div className="text-primary-400">[SYSTEM] Reserving enhancement slots... ✓</div>
                  <div className="text-primary-400">[SYSTEM] Generating pre-authorization... ✓</div>
                  {progress > 60 && (
                    <div className="text-primary-400">[SYSTEM] Scheduling body scan protocols... ✓</div>
                  )}
                  {progress > 80 && (
                    <div className="text-primary-400">[SYSTEM] Finalizing commitment matrix... ✓</div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            // Welcome/Scheduling Phase
            <div className="text-center animate-fade-in">
              <div className="mb-12">
                <div className="text-8xl mb-8 animate-pulse-glow">🎉</div>
                <h1 className="text-6xl font-bold text-primary-500 mb-6">
                  WELCOME TO
                  <br />
                  <span className="text-white">POST-HUMANITY</span>
                </h1>
                <p className="text-2xl text-gray-300 mb-8">
                  Congratulations! You have successfully joined our enhancement program.
                </p>
              </div>

              {/* Confirmation Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="bg-dark-200 border border-primary-500 rounded-lg p-8 animate-pulse-glow">
                  <h3 className="text-xl font-bold text-primary-400 mb-4">CONFIRMATION CODE</h3>
                  <div className="text-3xl font-mono text-white mb-2">{confirmationCode}</div>
                  <p className="text-sm text-gray-400">
                    Save this code for your records
                  </p>
                </div>

                <div className="bg-dark-200 border border-gray-800 rounded-lg p-8">
                  <h3 className="text-xl font-bold text-primary-400 mb-4">PROGRAM STATUS</h3>
                  <div className="space-y-3 text-left">
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                      <span className="text-gray-300">Payment Commitment Secured</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                      <span className="text-gray-300">Enhancement Pre-Authorization</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></span>
                      <span className="text-gray-300">Awaiting Body Scan</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                      <span className="text-gray-500">Final Payment Processing</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                      <span className="text-gray-500">Enhancement Installation</span>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 bg-dark-300 border border-yellow-500/30 rounded">
                    <p className="text-xs text-yellow-400 font-semibold mb-1">⚠️ PAYMENT NOTICE</p>
                    <p className="text-xs text-gray-400">
                      Your payment commitment reserves your enhancement slots. Final payment of {formatPrice(Math.round(45000 * 1.2))} 
                      will be automatically processed upon successful body scan completion.
                    </p>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="bg-gradient-to-r from-primary-900/20 to-primary-800/20 border border-primary-500 rounded-lg p-8 mb-8">
                <h2 className="text-3xl font-bold text-white mb-4">
                  NEXT STEP: BODY SCAN PROCEDURE
                </h2>
                <p className="text-lg text-gray-300 mb-6 max-w-3xl mx-auto">
                  Your <strong className="text-primary-400">payment commitment</strong> has reserved your enhancement slots. 
                  To proceed with final payment processing and begin your transformation, we need to conduct a 
                  comprehensive body scan to map your current biological state and optimize the enhancement process. 
                  This procedure is <strong className="text-primary-400"> mandatory</strong> and must be completed within 
                  <strong className="text-primary-400"> 72 hours</strong> of commitment.
                </p>

                <div className="space-y-6">
                  {!showCalendar && !appointmentConfirmed ? (
                    <button 
                      onClick={() => setShowCalendar(true)}
                      className="btn-primary text-xl px-12 py-4 animate-pulse-glow"
                    >
                      SCHEDULE BODY SCAN NOW
                    </button>
                  ) : appointmentConfirmed ? (
                    <div className="bg-green-900/20 border border-green-500 rounded-lg p-6 animate-pulse-glow">
                      <div className="text-center">
                        <div className="text-4xl mb-4">✓</div>
                        <h3 className="text-xl font-bold text-green-400 mb-2">APPOINTMENT CONFIRMED</h3>
                        <p className="text-gray-300 mb-4">
                          Your body scan is scheduled for <strong>{selectedDate && formatDate(selectedDate)}</strong> at <strong>{selectedTime && formatTime(selectedTime)}</strong>
                        </p>
                        <div className="bg-dark-300 border border-gray-700 rounded p-4 text-left">
                          <div className="text-green-400 text-sm font-mono mb-2">APPOINTMENT CODE:</div>
                          <div className="text-white font-mono text-lg">BSA-{Date.now().toString(36).toUpperCase().substr(-8)}</div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-dark-200 border border-primary-500 rounded-lg p-6">
                      <h3 className="text-2xl font-bold text-primary-400 mb-6 text-center">SELECT APPOINTMENT TIME</h3>
                      
                      {/* Date Selection */}
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-white mb-4">Available Dates:</h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {generateCalendarDays().map((date, index) => (
                            <button
                              key={index}
                              onClick={() => setSelectedDate(date)}
                              className={`p-4 rounded-lg border-2 transition-all ${
                                selectedDate && selectedDate.toDateString() === date.toDateString()
                                  ? 'border-primary-500 bg-primary-500/20 text-primary-400'
                                  : 'border-gray-600 bg-dark-300 text-gray-300 hover:border-primary-400 hover:text-primary-400'
                              }`}
                            >
                              <div className="font-semibold">{formatDate(date)}</div>
                              <div className="text-xs mt-1">
                                {date.toDateString() === new Date(today.getTime() + 24*60*60*1000).toDateString() ? 'Tomorrow' : 
                                 `+${Math.ceil((date.getTime() - today.getTime()) / (24*60*60*1000))} days`}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      {/* Time Selection */}
                      {selectedDate && (
                        <div className="mb-6">
                          <h4 className="text-lg font-semibold text-white mb-4">Available Times:</h4>
                          <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                            {timeSlots.map((time) => {
                              const isUnavailable = Math.random() > 0.7; // Randomly make some slots unavailable
                              return (
                                <button
                                  key={time}
                                  onClick={() => !isUnavailable && setSelectedTime(time)}
                                  disabled={isUnavailable}
                                  className={`p-3 rounded-lg border-2 transition-all font-mono ${
                                    isUnavailable
                                      ? 'border-gray-700 bg-gray-800 text-gray-600 cursor-not-allowed'
                                      : selectedTime === time
                                      ? 'border-primary-500 bg-primary-500/20 text-primary-400'
                                      : 'border-gray-600 bg-dark-300 text-gray-300 hover:border-primary-400 hover:text-primary-400'
                                  }`}
                                >
                                  {formatTime(time)}
                                  {isUnavailable && <div className="text-xs">BOOKED</div>}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                      
                      {/* Confirm Button */}
                      {selectedDate && selectedTime && (
                        <div className="text-center">
                          <button
                            onClick={handleScheduleAppointment}
                            className="btn-primary text-lg px-8 py-3 animate-pulse-glow"
                          >
                            CONFIRM APPOINTMENT
                          </button>
                          <p className="text-xs text-gray-500 mt-2">
                            You will receive a confirmation email with preparation instructions
                          </p>
                        </div>
                      )}
                      
                      <div className="mt-6 pt-4 border-t border-gray-700">
                        <button
                          onClick={() => setShowCalendar(false)}
                          className="btn-ghost text-sm px-4 py-2"
                        >
                          ← Back to Overview
                        </button>
                      </div>
                    </div>
                  )}
                  
                  <div className="text-sm text-gray-400 text-center">
                    Scheduling ID: <span className="font-mono text-primary-400">{schedulingId}</span>
                  </div>
                </div>
              </div>

              {/* Important Information */}
              <div className="bg-dark-200 border border-yellow-500 rounded-lg p-6 mb-8">
                <h3 className="text-lg font-bold text-yellow-400 mb-4 flex items-center gap-2">
                  ⚠️ IMPORTANT PREPARATION INSTRUCTIONS
                </h3>
                <div className="text-left space-y-3 text-gray-300">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Before Your Scan:</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Fast for 12 hours prior</li>
                        <li>• Remove all metal objects</li>
                        <li>• Wear provided hospital gown</li>
                        <li>• Arrive 30 minutes early</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Bring With You:</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Government-issued ID</li>
                        <li>• Confirmation code</li>
                        <li>• Medical history records</li>
                        <li>• Emergency contact info</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Legal Disclaimer */}
              <div className="bg-dark-300 border border-gray-700 rounded-lg p-6 mb-8">
                <h3 className="text-sm font-bold text-gray-400 mb-3">FINAL LEGAL REMINDER</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  By proceeding with the body scan procedure, you confirm your understanding that all 
                  enhancements are permanent and irreversible. Become Post Human Corp. maintains the right 
                  to monitor enhanced individuals for research purposes. Any deviation from prescribed 
                  protocols may void your warranty and support services. Enhanced individuals may experience 
                  social integration challenges and are advised to join our Post-Human Support Network.
                </p>
              </div>

              {/* Navigation */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link to="/" className="btn-ghost px-8 py-3">
                  Return to Catalog
                </Link>
                <button className="btn-ghost px-8 py-3">
                  Contact Support
                </button>
                <button className="btn-secondary px-8 py-3">
                  Download Receipt
                </button>
              </div>

              {/* Emergency Contact */}
              <div className="mt-12 text-center">
                <p className="text-xs text-gray-600 mb-2">
                  24/7 Post-Human Emergency Hotline
                </p>
                <p className="text-sm font-mono text-primary-400">
                  1-800-POST-HUMAN (1-800-767-8486)
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}