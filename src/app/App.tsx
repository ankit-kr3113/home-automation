import React, { useState, useEffect } from 'react';
import { 
  Sun, 
  Moon, 
  Thermometer, 
  Droplets, 
  Lightbulb, 
  AirVent, 
  ShieldCheck, 
  Video, 
  Lock, 
  Search, 
  Bell, 
  Coffee, 
  Tv,
  Mic,
  Plus,
  Zap,
  LayoutGrid,
  Home,
  Shield,
  Settings,
  HelpCircle,
  LogOut,
  Camera,
  Speaker,
  X,
  ChevronRight,
  Wifi,
  Smartphone,
  ShieldAlert,
  Info
} from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { StatCard, DeviceCard } from './components/DeviceControl';
import { EnergyChart } from './components/EnergyChart';
import { SceneCard } from './components/SceneCard';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Toaster, toast } from 'sonner';

export const App = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSupport, setShowSupport] = useState(false);
  const [showProfileEditor, setShowProfileEditor] = useState(false);
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [members, setMembers] = useState([
    { id: 1, name: "Sarah Johnson", role: "Family Member", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" },
    { id: 2, name: "Mike Smith", role: "Guest", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200" }
  ]);
  const [userProfile, setUserProfile] = useState({
    name: "Alex Johnson",
    role: "Home Owner",
    email: "alex.j@example.com",
    avatar: "https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzA5ODgzMTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
  });
  const [settings, setSettings] = useState({
    voiceControl: true,
    pushNotifications: true,
    energySaving: false,
    autoArm: true
  });

  const [devices, setDevices] = useState([
    { id: 1, name: "Living Light", room: "Living Room", icon: Lightbulb, status: true, value: "80%" },
    { id: 2, name: "Air Purifier", room: "Bedroom", icon: AirVent, status: true, value: "Active" },
    { id: 3, name: "Smart TV", room: "Living Room", icon: Tv, status: false, value: "Off" },
    { id: 4, name: "Thermostat", room: "Hallway", icon: Thermometer, status: true, value: "24°C" },
    { id: 5, name: "CCTV Cam", room: "Entrance", icon: Camera, status: true, value: "Recording" },
    { id: 6, name: "Speakers", room: "Living Room", icon: Speaker, status: false, value: "Off" },
    { id: 7, name: "Coffee Maker", room: "Kitchen", icon: Coffee, status: false, value: "Off" },
    { id: 8, name: "Door Lock", room: "Entrance", icon: ShieldCheck, status: true, value: "Locked" },
  ]);

  const [notifications] = useState([
    { id: 1, title: "Motion Detected", time: "2 min ago", type: "security", desc: "Front Door sensor triggered" },
    { id: 2, title: "Energy Peak", time: "1 hour ago", type: "energy", desc: "Usage is 20% higher than usual" },
    { id: 3, title: "System Update", time: "4 hours ago", type: "info", desc: "FigmaHub updated to v4.2.1" },
  ]);

  const toggleDevice = (id: number) => {
    setDevices(prev => prev.map(dev => {
      if (dev.id === id) {
        const newStatus = !dev.status;
        toast.success(`${dev.name} turned ${newStatus ? 'on' : 'off'}`);
        return { ...dev, status: newStatus };
      }
      return dev;
    }));
  };

  const handleLogout = () => {
    toast.error("Logging out of SmartHome...");
    setTimeout(() => setIsLoggedOut(true), 1000);
  };

  const handleLogin = () => {
    setIsLoggedOut(false);
    toast.success("Welcome back, Alex!");
  };

  if (isLoggedOut) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-center">
        <Toaster position="top-right" richColors />
        <div className="w-20 h-20 bg-blue-600 rounded-[28px] flex items-center justify-center mb-8 shadow-2xl shadow-blue-500/20">
          <Home className="text-white w-10 h-10" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">SmartHome</h1>
        <p className="text-slate-400 mb-10 max-w-xs">Securely control your home from anywhere in the world.</p>
        <button 
          onClick={handleLogin}
          className="w-full max-w-sm py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/20 active:scale-95"
        >
          Sign In as Alex
        </button>
        <button className="mt-4 text-slate-500 text-sm font-medium hover:text-white transition-colors">
          Use another account
        </button>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'Rooms':
        return (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <Home className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold">Rooms Management</h2>
            <p className="text-slate-500 max-w-md">Configure and manage your home devices organized by specific rooms and zones.</p>
            <div className="grid grid-cols-2 gap-4 mt-8 w-full max-w-lg">
              {['Living Room', 'Bedroom', 'Kitchen', 'Garage'].map(room => (
                <div key={room} className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm hover:border-blue-500 cursor-pointer transition-colors text-left group">
                  <p className="font-bold text-lg group-hover:text-blue-600 transition-colors">{room}</p>
                  <p className="text-sm text-slate-500">4 Devices active</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'Security':
        return (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Security Center</h2>
              <button 
                onClick={() => setSettings(s => ({ ...s, autoArm: !s.autoArm }))}
                className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-colors ${settings.autoArm ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}
              >
                <ShieldCheck className="w-4 h-4" /> {settings.autoArm ? 'System Armed' : 'System Disarmed'}
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="aspect-video bg-slate-900 rounded-3xl relative overflow-hidden group border border-slate-200 shadow-lg">
                <ImageWithFallback src="https://images.unsplash.com/photo-1557597774-9d2739f85a76?auto=format&fit=crop&q=80&w=1000" alt="Camera 1" className="w-full h-full object-cover opacity-60" />
                <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> LIVE - ENTRANCE
                </div>
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="bg-white/20 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/30 transition-colors">
                     <Plus className="w-6 h-6" />
                   </button>
                </div>
              </div>
              <div className="aspect-video bg-slate-900 rounded-3xl relative overflow-hidden group border border-slate-200 shadow-lg">
                <ImageWithFallback src="https://images.unsplash.com/photo-1558002038-1037906d99cd?auto=format&fit=crop&q=80&w=1000" alt="Camera 2" className="w-full h-full object-cover opacity-60" />
                <div className="absolute top-4 left-4 bg-slate-800 text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                  LIVE - BACKYARD
                </div>
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="bg-white/20 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/30 transition-colors">
                     <Plus className="w-6 h-6" />
                   </button>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="font-bold mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {notifications.filter(n => n.type === 'security').concat(notifications).slice(0, 3).map((n, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                        <Bell className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-sm">{n.title}</p>
                        <p className="text-xs text-slate-500">{n.time}</p>
                      </div>
                    </div>
                    <button className="text-xs font-bold text-blue-600 hover:underline" onClick={() => toast.info(`Viewing details for: ${n.title}`)}>View</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'Energy':
        return (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Energy Insights</h2>
              <select className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-medium outline-none cursor-pointer focus:ring-2 focus:ring-blue-500/20 transition-all">
                <option>This Week</option>
                <option>This Month</option>
                <option>Last 3 Months</option>
              </select>
            </div>
            <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
              <div className="h-[350px] w-full">
                <EnergyChart />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Highest Consumer', val: 'AC Unit', icon: AirVent, color: 'text-orange-600', bg: 'bg-orange-50' },
                { label: 'Solar Generation', val: '4.2 kWh', icon: Sun, color: 'text-yellow-600', bg: 'bg-yellow-50' },
                { label: 'Battery Level', val: '92%', icon: Zap, color: 'text-blue-600', bg: 'bg-blue-50' }
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer">
                  <div className={`w-12 h-12 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">{item.label}</p>
                    <p className="text-lg font-bold">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'Settings':
        return (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">System Settings</h2>
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                <Settings className="w-6 h-6 animate-spin-slow" />
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
              {/* Account Profile Section */}
              <div 
                className="p-6 flex items-center justify-between hover:bg-slate-50 cursor-pointer border-b border-slate-50 transition-colors group"
                onClick={() => setShowProfileEditor(true)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm ring-1 ring-slate-100">
                    <ImageWithFallback 
                      src={userProfile.avatar} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-bold group-hover:text-blue-600 transition-colors">{userProfile.name}</p>
                    <p className="text-sm text-slate-500">{userProfile.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">Edit</span>
                  <ChevronRight className="w-5 h-5 text-slate-300" />
                </div>
              </div>

              {/* Network & Hub Section */}
              <div 
                className="p-6 flex items-center justify-between hover:bg-slate-50 cursor-pointer border-b border-slate-50 transition-colors"
                onClick={() => {
                   toast.info("Network: Connected to 'FigmaHome_5G'. Signal: Strong.");
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                    <Wifi className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold">Network & Hub</p>
                    <p className="text-sm text-slate-500">FigmaHub v4.2 - Connected & Online</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">Active</span>
              </div>

              {/* Voice Control Toggle */}
              <div className="p-6 flex items-center justify-between border-b border-slate-50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600">
                    <Mic className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold">Voice Control</p>
                    <p className="text-sm text-slate-500">Alexa, Google Home, Siri</p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setSettings(s => ({ ...s, voiceControl: !s.voiceControl }));
                    toast.success(`Voice Control ${!settings.voiceControl ? 'Enabled' : 'Disabled'}`);
                  }}
                  className={`w-12 h-6 rounded-full relative transition-colors duration-200 focus:outline-none ${settings.voiceControl ? 'bg-blue-600' : 'bg-slate-200'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${settings.voiceControl ? 'left-7' : 'left-1'}`} />
                </button>
              </div>

              {/* App Notifications Toggle */}
              <div className="p-6 flex items-center justify-between border-b border-slate-50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600">
                    <Bell className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold">App Notifications</p>
                    <p className="text-sm text-slate-500">Push alerts for security events</p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setSettings(s => ({ ...s, pushNotifications: !s.pushNotifications }));
                    toast.success(`Push Notifications ${!settings.pushNotifications ? 'Enabled' : 'Disabled'}`);
                  }}
                  className={`w-12 h-6 rounded-full relative transition-colors duration-200 focus:outline-none ${settings.pushNotifications ? 'bg-blue-600' : 'bg-slate-200'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${settings.pushNotifications ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            </div>

            {/* Manage Members Section */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden mt-6">
              <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                <div>
                  <h3 className="font-bold">Home Members</h3>
                  <p className="text-sm text-slate-500">People with access to your home</p>
                </div>
                <button 
                  onClick={() => setShowMemberModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 text-sm font-bold rounded-xl hover:bg-blue-100 transition-colors"
                >
                  <Plus className="w-4 h-4" /> Add Member
                </button>
              </div>
              <div className="divide-y divide-slate-50">
                {members.map((member) => (
                  <div key={member.id} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-100">
                        <ImageWithFallback src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">{member.name}</p>
                        <p className="text-xs text-slate-500">{member.role}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        setMembers(members.filter(m => m.id !== member.id));
                        toast.error(`${member.name} removed from home access`);
                      }}
                      className="text-xs font-bold text-red-500 hover:text-red-700 px-3 py-1.5 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      Revoke
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={handleLogout}
              className="w-full py-4 bg-red-50 text-red-600 font-bold rounded-2xl hover:bg-red-100 transition-colors flex items-center justify-center gap-2 mt-8 active:scale-95"
            >
              <LogOut className="w-5 h-5" /> Sign Out
            </button>
          </div>
        );
      default:
        return (
          <>
            {/* Top Section: Overview & Energy */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-8">
              {/* Weather & Summary */}
              <div className="md:col-span-12 lg:col-span-8 space-y-6 md:space-y-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                  <StatCard 
                    icon={Thermometer} 
                    label="Indoor" 
                    value="24" 
                    unit="°C" 
                    color="blue"
                  />
                  <StatCard 
                    icon={Droplets} 
                    label="Humidity" 
                    value="48" 
                    unit="%" 
                    color="blue"
                  />
                  <StatCard 
                    icon={Sun} 
                    label="Outdoor" 
                    value="28" 
                    unit="°C" 
                    color="orange"
                  />
                  <StatCard 
                    icon={ShieldCheck} 
                    label="Security" 
                    value="Safe" 
                    color="green"
                  />
                </div>

                {/* Hero Banner */}
                <div className="relative h-48 md:h-64 rounded-3xl md:rounded-[40px] overflow-hidden group shadow-xl">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1717323454555-f053c31ff4b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbWFydCUyMGhvbWUlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzEwNTA4MjV8MA&ixlib=rb-4.1.0&q=80&w=1080" 
                    alt="Living Room" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex flex-col justify-end p-5 md:p-8">
                    <div className="flex justify-between items-end">
                      <div>
                        <span className="inline-block px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-[10px] font-bold mb-2 border border-white/20 uppercase tracking-widest">
                          Living Room
                        </span>
                        <h3 className="text-xl md:text-3xl font-bold text-white leading-tight">Comfort is Set</h3>
                        <p className="text-slate-300 text-xs md:text-sm font-medium">4 Devices are running perfectly</p>
                      </div>
                      <button 
                        onClick={() => setActiveTab('Rooms')}
                        className="px-4 py-2 md:px-6 md:py-3 bg-white text-slate-900 text-xs md:text-base font-bold rounded-xl md:rounded-2xl hover:bg-slate-100 transition-colors shadow-lg active:scale-95"
                      >
                        Manage
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Energy usage card */}
              <div className="md:col-span-12 lg:col-span-4 flex flex-col">
                <div className="bg-white p-6 md:p-8 rounded-3xl md:rounded-[40px] border border-slate-100 shadow-sm flex-1 flex flex-col">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-lg md:text-xl font-bold">Energy Usage</h3>
                      <p className="text-xs md:text-sm text-slate-400 font-medium">Monthly efficiency is high</p>
                    </div>
                    <div 
                      className="w-10 h-10 md:w-12 md:h-12 bg-blue-50 rounded-xl md:rounded-2xl flex items-center justify-center cursor-pointer hover:bg-blue-100 transition-colors active:scale-95"
                      onClick={() => setActiveTab('Energy')}
                    >
                      <Zap className="text-blue-600 w-5 h-5 md:w-6 md:h-6" />
                    </div>
                  </div>
                  
                  <div key="dashboard-chart" className="h-[250px] w-full mb-6">
                    <EnergyChart />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 md:gap-4">
                    <div 
                      className="p-3 md:p-4 bg-slate-50 rounded-2xl md:rounded-3xl text-center md:text-left cursor-pointer hover:bg-slate-100 transition-colors active:scale-95"
                      onClick={() => setActiveTab('Energy')}
                    >
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Cost</p>
                      <p className="text-lg md:text-xl font-bold text-slate-900">$124</p>
                    </div>
                    <div 
                      className="p-3 md:p-4 bg-slate-50 rounded-2xl md:rounded-3xl text-center md:text-left cursor-pointer hover:bg-slate-100 transition-colors active:scale-95"
                      onClick={() => toast.success("Home performance is at its peak")}
                    >
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Status</p>
                      <p className="text-lg md:text-xl font-bold text-green-600">Optimal</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Scenes */}
            <section className="mb-10 overflow-hidden">
              <div className="flex justify-between items-center mb-4 md:mb-6">
                <h3 className="text-xl md:text-2xl font-bold">Quick Scenes</h3>
                <button 
                  onClick={() => toast.info("Scene Management features are under maintenance")}
                  className="text-blue-600 text-sm font-bold hover:underline"
                >
                  View all
                </button>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-4 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide">
                <SceneCard icon={Sun} name="Good Morning" devices={12} active onClick={() => toast.success("Scene 'Good Morning' activated")} />
                <SceneCard icon={Moon} name="Night Mode" devices={8} onClick={() => toast.success("Scene 'Night Mode' activated")} />
                <SceneCard icon={Tv} name="Movie Night" devices={5} onClick={() => toast.success("Scene 'Movie Night' activated")} />
                <SceneCard icon={AirVent} name="Eco Mode" devices={15} onClick={() => toast.success("Scene 'Eco Mode' activated")} />
                <SceneCard icon={Coffee} name="Break Time" devices={2} onClick={() => toast.success("Scene 'Break Time' activated")} />
                <button 
                  onClick={() => toast.info("New scene editor coming soon in v5.0!")}
                  className="flex items-center justify-center min-w-[140px] md:min-w-[180px] border-2 border-dashed border-slate-200 rounded-2xl hover:border-blue-400 transition-colors group active:scale-95"
                >
                  <Plus className="w-5 h-5 text-slate-300 group-hover:text-blue-500" />
                </button>
              </div>
            </section>

            {/* All Devices */}
            <section className="pb-8">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
                <div className="flex items-center gap-3 overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide">
                  <h3 className="text-xl md:text-2xl font-bold shrink-0">Devices</h3>
                  <div className="flex bg-slate-100 p-1 rounded-xl shrink-0">
                    <button 
                      onClick={() => toast.info("Filter applied: All")}
                      className="px-3 md:px-4 py-1.5 bg-white text-xs md:text-sm font-bold rounded-lg shadow-sm"
                    >
                      All
                    </button>
                    <button 
                      onClick={() => toast.info("Filter applied: Living Room")}
                      className="px-3 md:px-4 py-1.5 text-xs md:text-sm font-bold text-slate-500 hover:text-slate-700"
                    >
                      Living
                    </button>
                    <button 
                      onClick={() => toast.info("Filter applied: Bedroom")}
                      className="px-3 md:px-4 py-1.5 text-xs md:text-sm font-bold text-slate-500 hover:text-slate-700"
                    >
                      Bed
                    </button>
                    <button 
                      onClick={() => toast.info("Filter applied: Kitchen")}
                      className="px-3 md:px-4 py-1.5 text-xs md:text-sm font-bold text-slate-500 hover:text-slate-700"
                    >
                      Kitchen
                    </button>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => toast.info("Listening... Say something like 'Turn on the lights'")}
                    className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-500 hover:text-slate-900 shadow-sm md:hidden active:scale-95"
                  >
                    <Mic className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => toast.info("Scanning for new devices on network...")}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors active:scale-95"
                  >
                    <Plus className="w-4 h-4" />
                    Add Device
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
                {devices.map((device) => (
                  <DeviceCard 
                    key={device.id}
                    icon={device.icon}
                    name={device.name}
                    room={device.room}
                    status={device.status}
                    value={device.value}
                    onToggle={() => toggleDevice(device.id)}
                  />
                ))}
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 font-sans text-slate-900 relative">
      <Toaster position="top-right" richColors />
      
      {/* Side Panels Overlays */}
      {showNotifications && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[100] flex justify-end">
          <div className="absolute inset-0" onClick={() => setShowNotifications(false)} />
          <div className="w-full max-w-sm bg-white h-screen shadow-2xl relative flex flex-col p-6 animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold">Notifications</h2>
              <button onClick={() => setShowNotifications(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="space-y-4 overflow-y-auto">
              {notifications.map(n => (
                <div key={n.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-blue-200 transition-all cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider">{n.type}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{n.time}</span>
                  </div>
                  <h4 className="font-bold text-slate-900">{n.title}</h4>
                  <p className="text-sm text-slate-500 mt-1">{n.desc}</p>
                </div>
              ))}
            </div>
            <button className="mt-auto w-full py-4 text-blue-600 font-bold text-sm hover:underline">Mark all as read</button>
          </div>
        </div>
      )}

      {showSupport && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0" onClick={() => setShowSupport(false)} />
          <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl relative p-8 animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                <HelpCircle className="w-6 h-6" />
              </div>
              <button onClick={() => setShowSupport(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <h2 className="text-2xl font-bold mb-2">Need help?</h2>
            <p className="text-slate-500 mb-8">Our support team is available 24/7 to help you with your SmartHome system.</p>
            <div className="space-y-3">
              <button 
                onClick={() => { setShowSupport(false); toast.success("Connecting to a live agent..."); }}
                className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all active:scale-95"
              >
                Chat with Support
              </button>
              <button 
                onClick={() => { setShowSupport(false); toast.info("Support ticket #SH-9921 created."); }}
                className="w-full py-4 bg-slate-50 text-slate-900 font-bold rounded-2xl hover:bg-slate-100 transition-all active:scale-95"
              >
                Create a Ticket
              </button>
            </div>
          </div>
        </div>
      )}

      {showProfileEditor && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4 md:p-6">
          <div className="absolute inset-0" onClick={() => setShowProfileEditor(false)} />
          <div className="w-full max-w-lg bg-white rounded-[40px] shadow-2xl relative overflow-hidden animate-in zoom-in duration-300">
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">Edit Profile</h2>
                <button onClick={() => setShowProfileEditor(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col items-center mb-8">
                <div className="relative group">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl ring-1 ring-slate-100 mb-4">
                    <ImageWithFallback 
                      src={userProfile.avatar} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button 
                    onClick={() => toast.info("Image upload coming soon!")}
                    className="absolute bottom-4 right-0 bg-blue-600 text-white p-2 rounded-full shadow-lg hover:bg-blue-700 transition-all scale-90"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Profile Picture</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    value={userProfile.name}
                    onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    value={userProfile.email}
                    onChange={(e) => setUserProfile({...userProfile, email: e.target.value})}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Role / Designation</label>
                  <input 
                    type="text" 
                    value={userProfile.role}
                    onChange={(e) => setUserProfile({...userProfile, role: e.target.value})}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-10">
                <button 
                  onClick={() => setShowProfileEditor(false)}
                  className="flex-1 py-4 bg-slate-100 text-slate-900 font-bold rounded-2xl hover:bg-slate-200 transition-all active:scale-95"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    setShowProfileEditor(false);
                    toast.success("Profile updated successfully!");
                  }}
                  className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showMemberModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4 md:p-6">
          <div className="absolute inset-0" onClick={() => setShowMemberModal(false)} />
          <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl relative overflow-hidden animate-in zoom-in duration-300">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Add Home Member</h2>
                <button onClick={() => setShowMemberModal(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-2xl flex gap-3 items-start mb-6">
                  <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-blue-700 leading-relaxed font-medium">
                    Members will receive an invitation email to join your home. They will have control over all connected devices.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Member Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Emily Watson"
                    id="new-member-name"
                    className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Role</label>
                  <select 
                    id="new-member-role"
                    className="w-full px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer"
                  >
                    <option value="Family Member">Family Member</option>
                    <option value="Guest">Guest</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button 
                  onClick={() => setShowMemberModal(false)}
                  className="flex-1 py-4 bg-slate-100 text-slate-900 font-bold rounded-2xl hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    const nameInput = document.getElementById('new-member-name') as HTMLInputElement;
                    const roleInput = document.getElementById('new-member-role') as HTMLSelectElement;
                    
                    if (!nameInput.value) {
                      toast.error("Please enter a member name");
                      return;
                    }

                    const newMember = {
                      id: Date.now(),
                      name: nameInput.value,
                      role: roleInput.value,
                      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 1000000)}?auto=format&fit=crop&q=80&w=200`
                    };

                    setMembers([...members, newMember]);
                    setShowMemberModal(false);
                    toast.success(`Invitation sent to ${nameInput.value}!`);
                  }}
                  className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                >
                  Send Invite
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout}
        onShowNotifications={() => setShowNotifications(true)}
        onShowSupport={() => setShowSupport(true)}
      />
      
      <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8 overflow-y-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
          <div className="flex items-center justify-between md:block">
            <div className="cursor-pointer group" onClick={() => setActiveTab('Dashboard')}>
              <h2 className="text-2xl md:text-3xl font-bold group-hover:text-blue-600 transition-colors">Hello, {userProfile.name.split(' ')[0]}! 👋</h2>
              <p className="text-sm md:text-base text-slate-500 font-medium">Welcome back home.</p>
            </div>
            <div 
              className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm ring-1 ring-slate-100 md:hidden cursor-pointer"
              onClick={() => setActiveTab('Settings')}
            >
              <ImageWithFallback 
                src={userProfile.avatar} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-3 md:gap-6">
            <div className="relative group flex-1 md:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
              <input 
                type="text" 
                placeholder="Search..." 
                onKeyDown={(e) => e.key === 'Enter' && toast.info(`Searching for: ${e.currentTarget.value}`)}
                className="w-full md:w-64 pl-10 pr-4 py-2.5 bg-white border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
              />
            </div>
            
            <button 
              onClick={() => setShowNotifications(true)}
              className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-slate-900 transition-colors shadow-sm relative shrink-0 active:scale-95"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            
            <div 
              className="hidden md:flex items-center gap-3 pl-6 border-l border-slate-200 cursor-pointer group"
              onClick={() => setActiveTab('Settings')}
            >
              <div className="text-right">
                <p className="text-sm font-bold group-hover:text-blue-600 transition-colors">{userProfile.name}</p>
                <p className="text-xs text-slate-500 font-medium">{userProfile.role}</p>
              </div>
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm ring-1 ring-slate-100 group-hover:ring-blue-500 transition-all">
                <ImageWithFallback 
                  src={userProfile.avatar} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
};

export default App;
